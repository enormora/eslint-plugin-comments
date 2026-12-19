import doctrine from 'doctrine';
import type { Rule } from 'eslint';

function isJsdocComment(text: string): boolean {
    if (!text.startsWith('*')) {
        return false;
    }

    try {
        doctrine.parse(text, { unwrap: true, strict: true });

        return true;
    } catch {
        return false;
    }
}

export const noJsdoc: Rule.RuleModule = {
    meta: {
        type: 'suggestion',
        docs: {
            description: 'Disallow JSDoc comments',
            url: 'https://github.com/enormora/eslint-plugin-comments#rules'
        },
        schema: [],
        fixable: 'code',
        messages: {
            unexpectedJsdoc: 'Unexpected JSDoc comment.'
        }
    },
    create(context) {
        return {
            Program() {
                for (const comment of context.sourceCode.getAllComments()) {
                    if (comment.type === 'Block' && isJsdocComment(comment.value)) {
                        context.report({
                            loc: context.sourceCode.getLoc(comment),
                            messageId: 'unexpectedJsdoc',
                            fix(fixer) {
                                return fixer.remove(comment);
                            }
                        });
                    }
                }
            }
        };
    }
};
