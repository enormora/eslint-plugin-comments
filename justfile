export PATH := './node_modules/.bin:' + env_var('PATH')

default:
    @just --list

compile:
    npm run build

lint: compile
    npm run lint

test-unit:
    npm test

test: lint test-unit packtory-dry-run

packtory-dry-run: compile
    packtory publish
