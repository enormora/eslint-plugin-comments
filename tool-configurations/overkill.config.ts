import { defineConfig } from '@overkill-dev/test/config';

export const config = defineConfig({
    runtimeStateDir: '../target/overkill',
    profiles: {
        microtests: {
            testFamily: 'microtest',
            files: { include: [ 'source/**/*.test.ts' ] },
            coverage: {
                sources: {
                    mode: 'all',
                    include: [ 'source/**/*.ts' ],
                    exclude: [ 'source/**/*.test.ts' ]
                },
                outputs: [ 'lcov', 'text' ],
                outputDir: '../target/coverage',
                thresholds: { lines: 100, branches: 100, functions: 100 }
            }
        }
    }
});
