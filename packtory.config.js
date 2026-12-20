import { execFile } from 'node:child_process';
import path from 'node:path';
import { promisify } from 'node:util';
import packageManifest from './package.json' with { type: 'json' };

const projectFolder = import.meta.dirname;

async function findReleaseTagFormat() {
    const { stdout } = await promisify(execFile)('git', [ 'tag', '--list', `${packageManifest.name}@*` ], {
        cwd: projectFolder,
        timeout: 5000
    });

    return stdout.trim() === '' ? '{version}' : '{packageName}@{version}';
}

/**
 * @returns {Promise<import('@packtory/cli').PacktoryConfiguration>}
 */
export async function buildConfiguration() {
    return {
        registrySettings: {
            authentication: {
                publish: { type: 'npm-open-identity-connect', provider: 'github-actions' },
                metadata: 'anonymous'
            }
        },
        changelog: {
            packageTagFormat: await findReleaseTagFormat(),
            pullRequestLog: { ignoredLabels: [ 'release' ] },
            outputs: [ { kind: 'repository-file', path: 'CHANGELOG.md' }, { kind: 'github-release' } ]
        },
        releasePullRequest: {
            branch: 'release/eslint-plugin-comments',
            defaultBranch: 'master',
            title: 'Prepare release',
            body: 'Updates CHANGELOG.md for the next eslint-plugin-comments release.',
            label: 'release',
            githubActionsContinuousIntegration: {
                trigger: 'workflow-dispatch',
                workflowFile: 'main.yml',
                requiredStatusContexts: [ 'Verify code', 'Workflow security analysis', 'Release PR policy' ]
            }
        },
        commonPackageSettings: {
            sourcesFolder: path.join(projectFolder, 'target/build/source'),
            mainPackageManifest: packageManifest,
            publishSettings: { access: 'public', provenance: { type: 'automatic' } },
            additionalPackageManifestAttributes: {
                author: packageManifest.author,
                description: packageManifest.description,
                keywords: packageManifest.keywords,
                license: packageManifest.license,
                repository: packageManifest.repository,
                engines: packageManifest.engines
            },
            additionalFiles: [ 'LICENSE', 'README.md' ].map(function (file) {
                return {
                    inputFilePath: path.join(projectFolder, file),
                    targetFilePath: file
                };
            })
        },
        packages: [ {
            name: packageManifest.name,
            versioning: { automatic: false, source: 'pull-request-labels' },
            roots: {
                main: {
                    javaScript: 'all-rules.js',
                    declarationFile: 'all-rules.d.ts'
                }
            },
            packageInterface: { modules: [ { root: 'main', export: '.' } ] }
        } ],
        checks: {
            noDevelopmentDependencyImports: { enabled: true },
            noUnusedBundleDependencies: { enabled: true },
            uniqueTargetPaths: { enabled: true },
            noUnexposedExecutables: { enabled: true },
            nodeEngineCompatibility: { enabled: true },
            noDuplicatedFiles: { enabled: true },
            noSideEffects: { enabled: true },
            maximumBundleSize: { enabled: true, bytes: 16_384 },
            requiredFiles: { enabled: true, files: [ 'LICENSE', 'README.md' ] },
            typeScriptIntegrity: { enabled: true, declarations: 'all' }
        }
    };
}
