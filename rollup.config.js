import { nodeResolve } from '@rollup/plugin-node-resolve';

export default {
    input: 'src/mysmart-floating-navbar.js',
    output: {
        file: 'mysmart-floating-navbar.js',
        format: 'es',
        sourcemap: true,
    },
    plugins: [
        // dedupe: mysmart-shared lives outside this folder, so make its 'lit'
        // import resolve to this card's copy (one Lit in the bundle).
        nodeResolve({ dedupe: ['lit'] }),
    ],
};
