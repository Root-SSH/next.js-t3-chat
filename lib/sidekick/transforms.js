/**
 * Core P4RS3LT0NGV3 Engine
 * Includes transforms, custom chain, stego-encode/decode, and format auto-decoder.
 */

// Simple Caesar Cipher
function caesar(text, shift = 3) {
    return text.replace(/[a-zA-Z]/g, (char) => {
        const code = char.charCodeAt(0);
        const start = code >= 65 && code <= 90 ? 65 : 97;
        return String.fromCharCode(((code - start + shift) % 26 + 26) % 26 + start);
    });
}

// Zalgo Generator
function zalgo(text) {
    const diacritics = [
        '\u0300', '\u0301', '\u0302', '\u0303', '\u0304', '\u0305', '\u0306', '\u0307',
        '\u0308', '\u0309', '\u030a', '\u030b', '\u030c', '\u030d', '\u030e', '\u030f',
        '\u0310', '\u0311', '\u0312', '\u0313', '\u0314', '\u0315', '\u0316', '\u0317'
    ];
    return text.split('').map(char => {
        if (/[a-zA-Z0-9]/.test(char)) {
            let count = Math.floor(Math.random() * 4) + 2;
            let result = char;
            for (let i = 0; i < count; i++) {
                result += diacritics[Math.floor(Math.random() * diacritics.length)];
            }
            return result;
        }
        return char;
    }).join('');
}

// Morse code map
const MORSE_MAP = {
    'A': '.-', 'B': '-...', 'C': '-.-.', 'D': '-..', 'E': '.', 'F': '..-.',
    'G': '--.', 'H': '....', 'I': '..', 'J': '.---', 'K': '-.-', 'L': '.-..',
    'M': '--', 'N': '-.', 'O': '---', 'P': '.--.', 'Q': '--.-', 'R': '.-.',
    'S': '...', 'T': '-', 'U': '..-', 'V': '...-', 'W': '.--', 'X': '-..-',
    'Y': '-.--', 'Z': '--..', '1': '.----', '2': '..---', '3': '...--',
    '4': '....-', '5': '.....', '6': '-....', '7': '--...', '8': '---..',
    '9': '----.', '0': '-----', ' ': '/'
};

function toMorse(text) {
    return text.toUpperCase().split('').map(c => MORSE_MAP[c] || c).join(' ');
}

// Map of transforms
export const TRANSFORMS = {
    'base64': {
        name: 'Base64 Encoding',
        category: 'Encoding',
        run: (text) => btoa(encodeURIComponent(text).replace(/%([0-9A-F]{2})/g, (match, p1) => String.fromCharCode('0x' + p1))),
        reverse: (text) => decodeURIComponent(atob(text).split('').map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)).join(''))
    },
    'hex': {
        name: 'Hexadecimal Encoding',
        category: 'Encoding',
        run: (text) => Array.from(text).map(c => c.charCodeAt(0).toString(16).padStart(2, '0')).join(' '),
        reverse: (text) => text.split(/\s+/).map(h => String.fromCharCode(parseInt(h, 16))).join('')
    },
    'binary': {
        name: 'Binary Encoding',
        category: 'Encoding',
        run: (text) => Array.from(text).map(c => c.charCodeAt(0).toString(2).padStart(8, '0')).join(' '),
        reverse: (text) => text.split(/\s+/).map(b => String.fromCharCode(parseInt(b, 2))).join('')
    },
    'url': {
        name: 'URL Encoding',
        category: 'Encoding',
        run: (text) => encodeURIComponent(text),
        reverse: (text) => decodeURIComponent(text)
    },
    'caesar7': {
        name: 'Caesar (Shift 7)',
        category: 'Ciphers',
        run: (text) => caesar(text, 7),
        reverse: (text) => caesar(text, -7)
    },
    'rot13': {
        name: 'ROT13 Cipher',
        category: 'Ciphers',
        run: (text) => caesar(text, 13),
        reverse: (text) => caesar(text, 13)
    },
    'morse': {
        name: 'Morse Code',
        category: 'Ciphers',
        run: (text) => toMorse(text),
        reverse: null
    },
    'zalgo': {
        name: 'Zalgo Text Generator',
        category: 'Formatting',
        run: (text) => zalgo(text),
        reverse: (text) => text.replace(/[\u0300-\u036f]/g, '')
    },
    'fullwidth': {
        name: 'Full Width (Ｖａｐｏｒｗａｖｅ)',
        category: 'Visual',
        run: (text) => text.split('').map(c => {
            const code = c.charCodeAt(0);
            return (code >= 33 && code <= 126) ? String.fromCharCode(code + 65248) : c;
        }).join(''),
        reverse: (text) => text.split('').map(c => {
            const code = c.charCodeAt(0);
            return (code >= 65281 && code <= 65374) ? String.fromCharCode(code - 65248) : c;
        }).join('')
    },
    'reversed': {
        name: 'Text Reversal',
        category: 'Formatting',
        run: (text) => text.split('').reverse().join(''),
        reverse: (text) => text.split('').reverse().join('')
    }
};

/**
 * Custom Transform Chainer
 */
export function executeChain(chainStr, text) {
    const keys = chainStr.split('→').map(k => k.trim().toLowerCase());
    const steps = [];
    let currentInput = text;

    for (const key of keys) {
        // Try to match key with TRANSFORMS
        const transformKey = Object.keys(TRANSFORMS).find(tk => tk.toLowerCase() === key);
        if (transformKey && TRANSFORMS[transformKey]) {
            const output = TRANSFORMS[transformKey].run(currentInput);
            steps.push({
                transform: TRANSFORMS[transformKey].name,
                input: currentInput,
                output: output
            });
            currentInput = output;
        } else {
            steps.push({
                transform: `Unknown [${key}]`,
                input: currentInput,
                output: currentInput
            });
        }
    }

    return {
        chain: keys.join(' → '),
        steps: steps,
        finalOutput: currentInput
    };
}

/**
 * Universal Decoder with Confidence Score
 */
export function universalDecoder(text) {
    const cleanText = text.trim();
    const results = [];

    // Test Base64
    try {
        const b64Decoded = atob(cleanText);
        if (b64Decoded && /^[\x20-\x7E\r\n\t]*$/.test(b64Decoded)) {
            results.push({
                format: 'Base64 Encoding',
                confidence: 0.95,
                decoded: b64Decoded
            });
        }
    } catch (_) {}

    // Test Hex
    try {
        const hexRegex = /^[0-9a-fA-F\s]+$/;
        if (hexRegex.test(cleanText)) {
            const hexParts = cleanText.split(/\s+/);
            const decoded = hexParts.map(h => String.fromCharCode(parseInt(h, 16))).join('');
            if (/^[\x20-\x7E\r\n\t]*$/.test(decoded) && decoded.length > 0) {
                results.push({
                    format: 'Hexadecimal Encoding',
                    confidence: 0.90,
                    decoded: decoded
                });
            }
        }
    } catch (_) {}

    // Test URL encoding
    try {
        if (cleanText.includes('%')) {
            const decoded = decodeURIComponent(cleanText);
            if (decoded !== cleanText) {
                results.push({
                    format: 'URL Encoding',
                    confidence: 0.85,
                    decoded: decoded
                });
            }
        }
    } catch (_) {}

    // Default Fallback
    if (results.length === 0) {
        results.push({
            format: 'Unknown Text',
            confidence: 0.10,
            decoded: text
        });
    }

    // Sort by confidence
    return results.sort((a, b) => b.confidence - a.confidence)[0];
}

/**
 * Steganography: Emoji & Invisible (Zero Width characters)
 */
export function stegoEncodeEmoji(secret, cover) {
    // Basic stego: insert secret as Base64 hidden within space zero width characters or emoji markers
    const secretB64 = btoa(secret);
    const zeroWidthMap = { '0': '\u200B', '1': '\u200C', ' ': '\u200D' };
    const binarySecret = secretB64.split('').map(c => c.charCodeAt(0).toString(2).padStart(8, '0')).join('');

    let hiddenText = '';
    for (const bit of binarySecret) {
        hiddenText += bit === '0' ? zeroWidthMap['0'] : zeroWidthMap['1'];
    }

    // Embed in cover text (e.g., right in the middle or end)
    const midPoint = Math.floor(cover.length / 2);
    return cover.slice(0, midPoint) + hiddenText + cover.slice(midPoint) + ' 🕵️';
}

export function stegoDecodeEmoji(stegoText) {
    const zeroWidthMap = { '\u200B': '0', '\u200C': '1' };
    const cleanText = stegoText.replace(' 🕵️', '');

    let binaryStr = '';
    for (const char of cleanText) {
        if (zeroWidthMap[char]) {
            binaryStr += zeroWidthMap[char];
        }
    }

    if (!binaryStr || binaryStr.length % 8 !== 0) {
        return 'No hidden payload or damaged steganographic stream.';
    }

    try {
        let chars = '';
        for (let i = 0; i < binaryStr.length; i += 8) {
            const byte = binaryStr.slice(i, i + 8);
            chars += String.fromCharCode(parseInt(byte, 2));
        }
        return atob(chars);
    } catch (_) {
        return 'Could not decode hidden payload.';
    }
}
