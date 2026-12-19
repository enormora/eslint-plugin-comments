import { baseConfig } from '@enormora/eslint-config-base';
import { nodeConfig, nodeConfigFileConfig } from '@enormora/eslint-config-node';
import { typescriptConfig } from '@enormora/eslint-config-typescript';

export default [
    {
        ignores: [ 'CHANGELOG.md', 'package-lock.json', 'target/**' ]
    },
    ...baseConfig,
    {
        ...nodeConfig,
        files: [ '**/*.{js,ts}' ]
    },
    {
        ...typescriptConfig,
        files: [ '**/*.ts' ]
    },
    {
        ...nodeConfigFileConfig,
        files: [ 'eslint.config.js', 'overkill.config.ts', 'packtory.config.js' ]
    }
];
