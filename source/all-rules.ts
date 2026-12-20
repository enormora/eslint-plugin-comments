import { noJsdoc } from './rules/no-jsdoc.ts';

export const meta = { name: 'eslint-plugin-comments', namespace: 'comments' };

export const rules = {
    'no-jsdoc': noJsdoc
};
