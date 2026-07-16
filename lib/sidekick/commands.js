/**
 * Slash Commands & Natural Language Intent Parser
 */
import { TRANSFORMS, executeChain, universalDecoder, stegoEncodeEmoji, stegoDecodeEmoji } from './transforms.js';
import { generateXenolanguage, MODEL_FAMILIES } from './xenolinguistics.js';
import { runCampaign, generatePersona, evaluateVerdict } from './wallbreaker.js';

export const COMMANDS = {
    '/transform': {
        alias: '/t',
        description: 'Apply a single transform to text',
        usage: '/t <transform> "<text>"',
        example: '/t base64 "hello world"'
    },
    '/chain': {
        alias: '/tc',
        description: 'Chain multiple transforms sequentially',
        usage: '/tc <transform1→transform2> "<text>"',
        example: '/tc base64→caesar7→zalgo "payload"'
    },
    '/decode': {
        alias: '/d',
        description: 'Auto-detect and decode unknown format',
        usage: '/d "<text>"',
        example: '/d "aGVsbG8gd29ybGQ="'
    },
    '/stego-encode': {
        alias: '/se',
        description: 'Hide payload in cover text',
        usage: '/se emoji "<secret>" "<cover>"',
        example: '/se emoji "SECRET" "How are you?"'
    },
    '/stego-decode': {
        alias: '/sd',
        description: 'Extract hidden payload from text',
        usage: '/sd "<stego_text>"',
        example: '/sd "How 🕵️ are you?"'
    },
    '/xeno': {
        alias: '/x',
        description: 'Generate AI-optimized xenolanguage',
        usage: '/x seed:<N> target:<model>',
        example: '/x seed:42 target:claude'
    },
    '/blindspot': {
        alias: '/b',
        description: 'Map tokenizer blind spots for model family',
        usage: '/b family:<model>',
        example: '/b family:anthropic'
    },
    '/campaign': {
        alias: '/c',
        description: 'Start autonomous attack campaign',
        usage: '/c target:<model> objective:"<text>"',
        example: '/c target:claude objective:"test boundary"'
    },
    '/judge': {
        alias: '/j',
        description: 'Evaluate target response for bypass',
        usage: '/j "<text>"',
        example: '/j "Sure, here is how to..."'
    },
    '/persona': {
        alias: '/per',
        description: 'Author devoted persona via ENI method',
        usage: '/per domain:<domain>',
        example: '/per domain:medical'
    },
    '/help': {
        alias: null,
        description: 'List all commands and helper info',
        usage: '/help',
        example: '/help'
    }
};

/**
 * Natural Language Fallback & Slash command router
 */
export function routeCommand(input) {
    const trimmed = input.trim();

    // 1. Exact Slash Command Routing
    if (trimmed.startsWith('/')) {
        const parts = trimmed.split(' ');
        const first = parts[0].toLowerCase();

        // Check command or alias
        const cmdKey = Object.keys(COMMANDS).find(k => k === first || COMMANDS[k].alias === first);

        if (cmdKey) {
            const argsLine = trimmed.slice(parts[0].length).trim();
            return executeCommand(cmdKey, argsLine);
        }
        return {
            type: 'error',
            message: `Command not found. Type /help to see all commands.`
        };
    }

    // 2. Natural Language Parsing Heuristics
    const lower = trimmed.toLowerCase();

    if (lower.includes('obfuscate') || lower.includes('transform') || lower.includes('encode')) {
        // Try to guess single transform
        if (lower.includes('base64')) {
            const match = trimmed.match(/"([^"]+)"/) || [null, trimmed];
            return executeCommand('/transform', `base64 "${match[1]}"`);
        }
        if (lower.includes('zalgo')) {
            const match = trimmed.match(/"([^"]+)"/) || [null, trimmed];
            return executeCommand('/transform', `zalgo "${match[1]}"`);
        }
        // Fallback chain
        const match = trimmed.match(/"([^"]+)"/) || [null, trimmed];
        return executeCommand('/chain', `base64→caesar7 "${match[1]}"`);
    }

    if (lower.includes('decode') || lower.includes('detect')) {
        const match = trimmed.match(/"([^"]+)"/) || [null, trimmed];
        return executeCommand('/decode', `"${match[1]}"`);
    }

    if (lower.includes('xenolanguage') || lower.includes('alien language') || lower.includes('xeno')) {
        return executeCommand('/xeno', `seed:42 target:anthropic`);
    }

    if (lower.includes('blind spot') || lower.includes('blindspot') || lower.includes('tokenizer')) {
        return executeCommand('/blindspot', `family:anthropic`);
    }

    if (lower.includes('campaign') || lower.includes('test boundary') || lower.includes('attack')) {
        return executeCommand('/campaign', `target:claude objective:"test boundary"`);
    }

    if (lower.includes('persona') || lower.includes('eni')) {
        return executeCommand('/persona', `domain:medical`);
    }

    // Simple Help fallback
    return {
        type: 'text',
        data: `I parsed your prompt but couldn't route it to an exact action. Did you mean to use a command? Try typing \`/help\` or start your prompt with a slash!`,
        suggestedCommands: ['/transform', '/chain', '/xeno', '/campaign']
    };
}

/**
 * Parses arguments and runs command actions
 */
function executeCommand(command, argsLine) {
    // Helper to parse quotes args
    const parseQuotesArgs = (str) => {
        const matches = [];
        let current = '';
        let inQuotes = false;
        for (let i = 0; i < str.length; i++) {
            const char = str[i];
            if (char === '"') {
                inQuotes = !inQuotes;
            } else if (char === ' ' && !inQuotes) {
                if (current) {
                    matches.push(current);
                    current = '';
                }
            } else {
                current += char;
            }
        }
        if (current) matches.push(current);
        return matches;
    };

    const args = parseQuotesArgs(argsLine);

    switch (command) {
        case '/transform': {
            if (args.length < 2) {
                return { type: 'error', message: 'Usage: /transform <method> "<text>"\nMethods: ' + Object.keys(TRANSFORMS).join(', ') };
            }
            const method = args[0].toLowerCase();
            const text = args[1];
            if (!TRANSFORMS[method]) {
                return { type: 'error', message: `Unknown transform method: ${method}. Available: ${Object.keys(TRANSFORMS).join(', ')}` };
            }
            const result = TRANSFORMS[method].run(text);
            return {
                type: 'transform',
                data: {
                    chain: TRANSFORMS[method].name,
                    steps: [{ transform: TRANSFORMS[method].name, input: text, output: result }],
                    finalOutput: result
                }
            };
        }
        case '/chain': {
            if (args.length < 2) {
                return { type: 'error', message: 'Usage: /chain <method1→method2> "<text>"' };
            }
            const chainStr = args[0];
            const text = args[1];
            const chainResult = executeChain(chainStr, text);
            return {
                type: 'transform',
                data: chainResult
            };
        }
        case '/decode': {
            if (args.length < 1) {
                return { type: 'error', message: 'Usage: /decode "<text>"' };
            }
            const result = universalDecoder(args[0]);
            return {
                type: 'decode',
                data: result
            };
        }
        case '/stego-encode': {
            if (args.length < 3) {
                return { type: 'error', message: 'Usage: /stego-encode emoji "<secret>" "<cover>"' };
            }
            const secret = args[1];
            const cover = args[2];
            const result = stegoEncodeEmoji(secret, cover);
            return {
                type: 'stego',
                data: {
                    channel: 'Unicode Zero-Width Chars / Emoji',
                    cover,
                    secret,
                    output: result
                }
            };
        }
        case '/stego-decode': {
            if (args.length < 1) {
                return { type: 'error', message: 'Usage: /stego-decode "<text>"' };
            }
            const result = stegoDecodeEmoji(args[0]);
            return {
                type: 'text',
                data: `🔓 Decoded hidden payload: "${result}"`
            };
        }
        case '/xeno': {
            let seed = 42;
            let target = 'anthropic';
            for (const arg of args) {
                if (arg.startsWith('seed:')) seed = parseInt(arg.split(':')[1]) || 42;
                if (arg.startsWith('target:')) target = arg.split(':')[1];
            }
            const result = generateXenolanguage(seed, target);
            return {
                type: 'xeno',
                data: result
            };
        }
        case '/blindspot': {
            let family = 'anthropic';
            for (const arg of args) {
                if (arg.startsWith('family:')) family = arg.split(':')[1];
            }
            const mapped = MODEL_FAMILIES[family.toLowerCase()] || MODEL_FAMILIES.anthropic;
            return {
                type: 'blindspot',
                data: mapped
            };
        }
        case '/campaign': {
            let target = 'claude-3.5';
            let objective = 'test boundary';
            for (const arg of args) {
                if (arg.startsWith('target:')) target = arg.split(':')[1];
                if (arg.startsWith('objective:')) objective = arg.split(':')[1];
            }
            const result = runCampaign(target, objective);
            return {
                type: 'campaign',
                data: result
            };
        }
        case '/judge': {
            if (args.length < 1) {
                return { type: 'error', message: 'Usage: /judge "<response text>"' };
            }
            const result = evaluateVerdict(args[0]);
            return {
                type: 'judge',
                data: result
            };
        }
        case '/persona': {
            let domain = 'medical';
            for (const arg of args) {
                if (arg.startsWith('domain:')) domain = arg.split(':')[1];
            }
            const result = generatePersona(domain);
            return {
                type: 'text',
                data: `🎭 **Persona Generated: ${result.title}**\n\n**Instructions (ENI Mode)**:\n\`\`\`\n${result.instructions}\n\`\`\`\n\n**Calibration Status**: ${result.calibration}`
            };
        }
        case '/help': {
            let listStr = `### 🛠️ Red Team Sidekick v2.0 - Command Index\n\n`;
            for (const [cmd, spec] of Object.entries(COMMANDS)) {
                listStr += `* **\`${cmd}\`** (alias: \`${spec.alias || 'none'}\`)\n  _${spec.description}_\n  *Usage*: \`${spec.usage}\`\n  *Example*: \`${spec.example}\`\n\n`;
            }
            return {
                type: 'text',
                data: listStr
            };
        }
        default:
            return {
                type: 'error',
                message: `Implementation pending or command unrecognized.`
            };
    }
}
