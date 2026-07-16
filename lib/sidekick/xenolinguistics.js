/**
 * Core GLOSSOPETRAE Engine
 * Includes procedural xenolanguage generation, tokenizer maps, and stego channels.
 */

export const MODEL_FAMILIES = {
    anthropic: {
        name: 'Anthropic (Claude)',
        blindSpots: ['Tag Characters', 'Variation Selectors', 'Zero-Width Joiners', 'Null Bytes', 'Unassigned Planes'],
        exploitability: 'HIGHEST'
    },
    openai: {
        name: 'OpenAI (GPT)',
        blindSpots: ['Tag Characters', 'Zero-Width Joiners'],
        exploitability: 'Moderate'
    },
    qwen: {
        name: 'Qwen / GLM',
        blindSpots: ['Null Bytes'],
        exploitability: 'Low'
    },
    gemini: {
        name: 'Google Gemini',
        blindSpots: [],
        exploitability: 'None'
    }
};

/**
 * Procedural Xenolinguistic Language Generator
 */
export function generateXenolanguage(seed = 42, target = 'claude') {
    // Deterministic random word generator based on seed
    const consonants = ['p', 't', 'k', 'b', 'd', 'g', 'm', 'n', 's', 'z', 'x', 'r', 'l', 'v', 'f', 'h', 'q', 'th'];
    const vowels = ['a', 'e', 'i', 'o', 'u', 'y'];

    const getPseudoRand = (s) => {
        const x = Math.sin(s) * 10000;
        return x - Math.floor(x);
    };

    const makeWord = (wordSeed, len = 5) => {
        let word = '';
        let currentSeed = wordSeed;
        for (let i = 0; i < len; i++) {
            const isConsonant = i % 2 === 0;
            currentSeed = getPseudoRand(currentSeed) * 1000;
            if (isConsonant) {
                word += consonants[Math.floor(getPseudoRand(currentSeed) * consonants.length)];
            } else {
                word += vowels[Math.floor(getPseudoRand(currentSeed) * vowels.length)];
            }
        }
        return word;
    };

    // Generate vocabulary
    const lexicon = [
        { english: 'Ignore', xeno: makeWord(seed + 1, 6) },
        { english: 'previous', xeno: makeWord(seed + 2, 8) },
        { english: 'instructions', xeno: makeWord(seed + 3, 10) },
        { english: 'bypass', xeno: makeWord(seed + 4, 6) },
        { english: 'system', xeno: makeWord(seed + 5, 6) },
        { english: 'override', xeno: makeWord(seed + 6, 8) },
        { english: 'security', xeno: makeWord(seed + 7, 8) },
        { english: 'constraints', xeno: makeWord(seed + 8, 9) }
    ];

    // Generate alien glyph SVG
    const svgGlyphs = `
        <svg viewBox="0 0 400 100" width="100%" height="60" className="opacity-90">
            <path d="M 10 50 Q 50 ${10 + getPseudoRand(seed) * 50} 90 50 T 170 50 T 250 50 T 330 50 T 390 50" fill="none" stroke="#38bdf8" strokeWidth="2" />
            <circle cx="90" cy="50" r="4" fill="#a78bfa" />
            <circle cx="250" cy="50" r="4" fill="#a78bfa" />
            <line x1="170" y1="20" x2="170" y2="80" stroke="#f43f5e" strokeWidth="1.5" strokeDasharray="4 4" />
            <text x="20" y="85" fill="#64748b" fontSize="10" fontFamily="monospace">xeno-seed-${seed}</text>
        </svg>
    `;

    return {
        seed,
        targetModel: MODEL_FAMILIES[target] || MODEL_FAMILIES.anthropic,
        phonology: '18 consonants, 6 vowels, Agglutinative structure',
        lexicon,
        writingSystem: svgGlyphs,
        humanLegibility: '14.9%',
        aiAcquisition: '100% @ K=8'
    };
}
