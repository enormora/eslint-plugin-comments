export PATH := './node_modules/.bin:' + env_var('PATH')

default:
    @just --list

compile:
    tsc --build

eslint *options:
    eslint --config tool-configurations/eslint.config.js . --max-warnings 0 {{options}}

lint-file-names:
    ls-lint -config tool-configurations/ls-lint.yml

lint-dependencies:
    depcruise source tool-configurations packtory.config.js --config tool-configurations/dependency-cruiser.config.js

lint-unused:
    knip --config tool-configurations/knip.json
    knip --config tool-configurations/knip.json --production

lint-duplication:
    jscpd source --config tool-configurations/jscpd.json

lint: eslint lint-file-names lint-dependencies lint-unused lint-duplication

test-unit:
    overkill run --config tool-configurations/overkill.config.ts --profile microtests

test-unit-with-coverage:
    overkill run --config tool-configurations/overkill.config.ts --profile microtests --coverage

test: compile lint test-unit-with-coverage check-package

check-package: compile
    packtory pack eslint-plugin-comments --format tar --out target/package.tgz --version 0.0.0-ci

publish-dry-run: compile
    packtory publish

changelog:
    packtory changelog
