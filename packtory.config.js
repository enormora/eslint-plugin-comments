import path from 'node:path';
import packageManifest from './package.json' with { type: 'json' };

const projectFolder = import.meta.dirname;

export function buildConfiguration() {
    return {
        changelog: {
            packageTagFormat: '{packageName}@{version}',
            outputs: [ { kind: 'repository-file', path: 'CHANGELOG.md' } ]
        },
        commonPackageSettings: {
            sourcesFolder: path.join(projectFolder, 'target/build/source'),
            mainPackageManifest: packageManifest,
            publishSettings: { access: 'public' },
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
            versioning: { automatic: true, minimumVersion: packageManifest.version },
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
            requiredFiles: { enabled: true, files: [ 'LICENSE', 'README.md' ] },
            typeScriptIntegrity: { enabled: true, declarations: 'all' }
        }
    };
}
