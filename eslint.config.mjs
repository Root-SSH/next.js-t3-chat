import nextVitals from 'eslint-config-next/core-web-vitals';

const eslintConfig = [
    ...nextVitals,
    {
        rules: {
            '@next/next/no-img-element': 'off'
        }
    },
    {
        ignores: ['.next/**', 'out/**', 'build/**', '.netlify/**', 'node_modules/**']
    }
];

export default eslintConfig;
