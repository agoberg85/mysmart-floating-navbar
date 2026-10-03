import { nodeResolve } from '@rollup/plugin-node-resolve';

export default {
    input: 'src/mysmart-floating-navbar.js',
    output: {
        file: 'mysmart-floating-navbar.js',
        format: 'es',
        sourcemap: true,
    },
    plugins: [
        nodeResolve(),
    ],
};
