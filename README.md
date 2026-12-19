# eslint-plugin-comments

ESLint rules for comments in JavaScript and TypeScript.

## Install

Requires ESLint 10 and Node.js 26.9 or later in the Node.js 26 release line.

```sh
npm install --save-dev eslint-plugin-comments
```

Add the plugin to your flat configuration.

```js
import * as comments from 'eslint-plugin-comments';

export default [
    {
        plugins: { comments },
        rules: {
            'comments/no-jsdoc': 'error'
        }
    }
];
```

## Rules

### `no-jsdoc`

Disallows JSDoc comments and can remove them with ESLint's autofix.
