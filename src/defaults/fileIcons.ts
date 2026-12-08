/**
 * Default file icon associations
 * Keys are icon file basenames
 */

type FileIcons = Record<string, {
  languageIds?: Array<string>
  fileExtensions?: Array<string>
  fileNames?: Array<string>
}>

// @keep-sorted
const fileIcons: FileIcons = {
  '3d': {
    fileExtensions: ['fbx', 'glb', 'gltf', 'ma', 'mb', 'obj', 'prc', 'stl', 'u3d', 'usd'],
  },
  'abap': {
    fileExtensions: [
      'abap',
      'acds',
      'asddls',
    ],
  },

  'abc': {
    fileExtensions: ['abc'],
  },

  'actionscript': {
    fileExtensions: ['as'],
  },

  'ada': {
    fileExtensions: [
      'ada',
      'adb',
      'ads',
      'ali',
    ],
  },

  'adobe-ae': {
    fileExtensions: ['aep'],
  },
  'adobe-ai': {
    fileExtensions: ['ai'],
  },
  'adobe-id': {
    fileExtensions: [
      'indd',
      'indl',
      'indb',
    ],
  },
  'adobe-illustrator': {
    fileExtensions: ['ait'],
  },

  'adobe-photoshop': {
    fileExtensions: ['psdt'],
  },

  'adobe-ps': {
    fileExtensions: [
      'psd',
      'psb',
    ],
  },
  'adobe-swc': {
    fileExtensions: ['swc'],
  },

  'adobe-xd': {
    fileExtensions: ['xd'],
  },
  'adonis': {
    fileNames: [
      '.adonisrc.json',
      'ace',
    ],
  },
  'advpl': {
    fileExtensions: ['prw', 'prx', 'ptm', 'tlpp', 'ch'],
  },
  'alex': {
    fileNames: [
      '.alexrc',
      '.alexrc.yaml',
      '.alexrc.yml',
      '.alexrc.js',
    ],
  },
  'amber': {
    languageIds: ['amber'],
    fileExtensions: ['ab', 'amber'],
  },
  'amplify': {
    fileNames: ['amplify.yml'],
  },

  'android': {
    fileNames: ['androidmanifest.xml'],
    fileExtensions: [
      'apk',
      'smali',
      'dex',
    ],
  },

  'angular-interceptor': {
    fileExtensions: [
      'interceptor.ts',
      'interceptor.js',
    ],
  },

  'angular-resolver': {
    fileExtensions: [
      'resolver.ts',
      'resolver.js',
    ],
  },
  'angular': {
    fileExtensions: ['ng-template'],
    fileNames: [
      'angular-cli.json',
      '.angular-cli.json',
      'angular.json',
      'ng-package.json',
    ],
  },

  'ansible-lint': {
    fileNames: [
      '.ansible-lint',
      'ansible-lint.yml',
      'ansible-lint.yaml',
    ],
  },

  'antlr': {
    fileExtensions: ['g4'],
  },

  'apache': {
    fileNames: [
      'maven.config',
      'jvm.config',
      'pom.xml',
    ],
    fileExtensions: [
      'thrift',
    ],
  },

  'api-blueprint': {
    fileExtensions: [
      'apib',
      'apiblueprint',
    ],
  },

  'apl': {
    fileExtensions: [
      'apl',
    ],
  },

  'apollo': {
    fileNames: [
      'apollo.config.js',
      'apollo.config.ts',
    ],
  },

  'apple': {
    fileNames: [
      'apple-app-site-association',
      'apple-developer-merchantid-domain-association',
    ],
  },

  'applescript': {
    fileExtensions: [
      'applescript',
      'ipa',
    ],
  },

  'apps-script': {
    fileExtensions: [
      'gs',
    ],
  },

  'appveyor': {
    fileNames: [
      '.appveyor.yml',
      'appveyor.yml',
    ],
  },

  'appwrite': {
    fileNames: [
      'appwrite.json',
      'appwrite.js',
      'appwrite.ts',
    ],
  },

  'architecture': {
    fileNames: [
      'architecture.md',
      'architecture.rst',
      'architecture.txt',
      'architecture',
    ],
  },

  'arduino': {
    languageIds: ['arduino'],
    fileExtensions: ['ino'],
  },

  'asciidoc': {
    fileExtensions: ['adoc', 'asciidoc'],
  },

  'assembly': {
    fileExtensions: [
      'asm',
      'a51',
      'inc',
      'nasm',
      's',
      'ms',
      'agc',
      'ags',
      'aea',
      'argus',
      'mitigus',
      'binsource',
    ],
  },

  'astro-config': {
    fileNames: [
      'astro.config.js',
      'astro.config.mjs',
      'astro.config.cjs',
      'astro.config.ts',
      'astro.config.cts',
      'astro.config.mts',
    ],
  },

  'astro': {
    fileExtensions: ['astro'],
    languageIds: ['astro'],
  },

  'astyle': {
    fileNames: ['.astylerc'],
  },

  'audio': {
    fileExtensions: [
      'aac',
      'aiff',
      'alac',
      'flac',
      'm4a',
      'm4p',
      'mogg',
      'mp3',
      'oga',
      'opus',
      'wav',
      'wma',
      'wv',
    ],
  },

  'aurelia': {
    fileNames: [
      'aurelia.json',
    ],
  },

  'authors': {
    fileNames: [
      'authors.md',
      'authors.rst',
      'authors.txt',
      'authors',
      'contributors.md',
      'contributors.rst',
      'contributors.txt',
      'contributors',
    ],
  },

  'auto': {
    fileNames: [
      '.autorc',
      'auto.config.js',
      'auto.config.ts',
      'auto-config.json',
      'auto-config.yaml',
      'auto-config.yml',
      'auto-config.ts',
      'auto-config.js',
    ],
  },

  'autohotkey': {
    fileExtensions: ['ahk'],
    languageIds: ['ahk'],
  },

  'autoit': {
    fileExtensions: [
      'au3',
      'a3x',
    ],
  },

  'azure-pipelines': {
    fileNames: [
      'azure-pipelines.yml',
      'azure-pipelines.yaml',
      'azure-pipelines-main.yml',
      'azure-pipelines-main.yaml',
    ],
    fileExtensions: [
      'azure-pipelines.yml',
      'azure-pipelines.yaml',
      'azure-pipelines-main.yml',
      'azure-pipelines-main.yaml',
    ],
  },

  'azure': {
    fileExtensions: ['azcli'],
  },

  'babel': {
    fileNames: [
      '.babelrc',
      '.babelrc.cjs',
      '.babelrc.js',
      '.babelrc.mjs',
      '.babelrc.json',
      'babel.config.cjs',
      'babel.config.js',
      'babel.config.mjs',
      'babel.config.json',
      'babel-transform.js',
      '.babel-plugin-macrosrc',
      '.babel-plugin-macrosrc.json',
      '.babel-plugin-macrosrc.yaml',
      '.babel-plugin-macrosrc.yml',
      '.babel-plugin-macrosrc.js',
      'babel-plugin-macros.config.js',
    ],
  },

  'ballerina': {
    fileExtensions: [
      'bal',
      'balx',
    ],
  },

  'bash': {
    languageIds: [
      'awk',
      'shellscript',
    ],
    fileExtensions: [
      'sh',
      'ksh',
      'csh',
      'tcsh',
      'zsh',
      'bash',
      'awk',
      'fish',
    ],
    fileNames: [
      'applypatch-msg',
      'pre-applypatch',
      'post-applypatch',
      'pre-commit',
      'prepare-commit-message',
      'commit-msg',
      'post-commit',
      'pre-rebase',
      'post-checkout',
      'post-merge',
      'pre-receive',
      'update',
      'post-receive',
      'post-update',
      'pre-auto-gc',
      'post-rewrite',
      'pre-push',
    ],
  },

  'batch': {
    languageIds: ['bat'],
    fileExtensions: [
      'bat',
      'cmd',
    ],
  },

  'bazel': {
    fileExtensions: ['bzl', 'bazel'],
    fileNames: ['.bazelrc'],
  },

  'bbx': {
    fileExtensions: ['bbx'],
  },

  'beancount': {
    fileExtensions: [
      'beancount',
      'bean',
    ],
  },

  'bench-js': {
    fileExtensions: [
      'bench.js',
      'bench.cjs',
      'bench.mjs',
    ],
  },

  'bench-jsx': {
    fileExtensions: [
      'bench.jsx',
      'bench.tsx',
    ],
  },

  'bench-ts': {
    fileExtensions: [
      'bench.ts',
      'bench.cts',
      'bench.mts',
    ],
  },

  'benchmark': {
    fileNames: [
      'benchmark.md',
      'benchmark.rst',
      'benchmark.txt',
      'benchmarks.md',
      'benchmarks.rst',
      'benchmarks.txt',
    ],
  },

  'bibliography': {
    fileExtensions: [
      'bbl',
      'bcf',
      'blg',
    ],
  },

  'bibtex-style': {
    fileExtensions: ['bst'],
  },

  'bicep': {
    languageIds: ['bicep'],
    fileExtensions: [
      'bicep',
      'bicepparam',
    ],
    fileNames: ['bicepconfig.json'],
  },

  'binary': {
    languageIds: ['code-text-binary'],
    fileExtensions: ['bin'],
  },

  'biome': {
    fileNames: ['biome.json', 'biome.jsonc'],
  },

  'bitbucket': {
    fileNames: [
      'bitbucket-pipelines.yaml',
      'bitbucket-pipelines.yml',
    ],
  },

  'bithound': {
    fileNames: [
      '.bithoundrc',
    ],
  },

  'blender': {
    fileExtensions: [
      'blend',
      'blend1',
      'blend2',
    ],
  },

  'blink': {
    fileExtensions: ['blink'],
  },

  'blitz': {
    fileNames: [
      'blitz.config.js',
      'blitz.config.ts',
      '.blitz.config.compiled.js',
    ],
  },

  'bower': {
    fileNames: [
      '.bowerrc',
      'bower.json',
    ],
  },

  'brainfuck': {
    fileExtensions: [
      'b',
      'bf',
    ],
  },

  'browserslist': {
    fileNames: [
      'browserslist',
      '.browserslistrc',
    ],
  },

  'bruno': {
    fileExtensions: ['bru'],
  },

  'buck': {
    fileNames: [
      '.buckconfig',
    ],
  },

  'bucklescript': {
    fileExtensions: ['cmj'],
  },

  'buildkite': {
    fileNames: ['buildkite.yml', 'buildkite.yaml'],
  },

  'bun-lock': {
    fileNames: ['bun.lock', 'bun.lockb'],
  },

  'bun': {
    fileNames: ['bunfig.toml'],
  },

  'c': {
    languageIds: ['c'],
    fileExtensions: [
      'c',
      'i',
      'mi',
    ],
  },

  'c3': {
    fileExtensions: ['c3'],
  },

  'cabal': {
    fileExtensions: ['cabal'],
    fileNames: ['cabal.project'],
  },

  'caddy': {
    fileExtensions: ['caddyfile'],
    fileNames: ['caddyfile'],
  },

  'cadence': {
    fileExtensions: ['cdc'],
  },

  'cairo': {
    fileExtensions: ['cairo'],
  },

  'cake': {
    fileExtensions: ['cake'],
  },

  'cakephp': {
    fileNames: ['cake'],
  },

  'capacitor': {
    fileNames: [
      'capacitor.config.json',
      'capacitor.config.ts',
    ],
  },

  'capnp': {
    fileExtensions: ['capnp'],
  },

  'cargo-lock': {
    fileNames: ['cargo.lock'],
  },

  'cargo': {
    fileNames: ['cargo.toml'],
  },

  'cbx': {
    fileExtensions: ['cbx'],
  },

  'cds': {
    fileExtensions: ['cds'],
  },

  'certificate': {
    fileExtensions: [
      'cer',
      'cert',
      'crt',
      'pfx',
      'entitlements',
    ],
  },

  'changelog': {
    fileNames: [
      'changelog',
      'changelog.md',
      'changelog.rst',
      'changelog.txt',
      'changes',
      'changes.md',
      'changes.rst',
      'changes.txt',
    ],
  },

  'chess': {
    fileExtensions: [
      'pgn',
      'fen',
    ],
  },

  'chromatic': {
    fileNames: ['chromatic.config.json'],
  },

  'chromium': {
    fileExtensions: ['crx'],
  },

  'circle-ci': {
    fileNames: ['circle.yml'],
  },

  'citation': {
    fileNames: ['citation.cff'],
  },

  'clangd': {
    fileNames: ['.clangd'],
  },

  'claude': {
    fileNames: [
      'claude.md',
      'claude.local.md',
    ],
  },

  'cline': {
    fileNames: ['.clinerules'],
  },

  'clojure': {
    languageIds: ['clojure'],
    fileExtensions: [
      'clj',
      'cljs',
      'cljc',
    ],
  },

  'cloudfoundry': {
    fileNames: ['.cfignore'],
  },

  'cmake-in': {
    fileExtensions: [
      'cmake.in',
      'mk.in',
    ],
  },

  'cmake': {
    fileExtensions: ['cmake'],
    fileNames: [
      'cmakelists.txt',
      'cmakecache.txt',
    ],
  },

  'coala': {
    fileExtensions: [
      'coarc',
      'coafile',
    ],
  },

  'cobol': {
    languageIds: ['cobol'],
    fileExtensions: [
      'cob',
      'cbl',
    ],
  },

  'cocoapods-lock': {
    fileNames: [
      'podfile.lock',
    ],
  },

  'cocoapods': {
    fileNames: [
      'podfile',
    ],
  },

  'coconut': {
    fileExtensions: [
      'coco',
    ],
  },

  'code-climate': {
    fileNames: ['.codeclimate.yml'],
  },

  'code-of-conduct': {
    fileNames: [
      'code_of_conduct.md',
      'code_of_conduct.txt',
      'code_of_conduct',
    ],
  },

  'codecov': {
    fileNames: [
      '.codecov.yml',
      'codecov.yml',
    ],
  },

  'codeowners': {
    fileNames: ['codeowners', 'owners'],
  },

  'coderabbit-ai': {
    fileNames: [
      '.coderabbit.yml',
      '.coderabbit.yaml',
    ],
  },

  'coffeescript': {
    languageIds: ['coffeescript'],
    fileExtensions: [
      'coffee',
      'cson',
      'iced',
    ],
  },

  'coldfusion': {
    fileExtensions: [
      'cfml',
      'cfc',
      'lucee',
      'cfm',
    ],
  },

  'coloredpetrinets': {
    fileExtensions: [
      'cpn',
      'pnml',
    ],
  },

  'commitizen': {
    fileNames: [
      '.czrc',
      '.cz.json',
      '.cz.toml',
      '.cz.yaml',
      '.cz.yml',
      'cz.json',
      'cz.toml',
      'cz.yaml',
      'cz.yml',
    ],
  },

  'commitlint': {
    fileNames: [
      '.commitlintrc',
      '.commitlintrc.js',
      '.commitlintrc.cjs',
      '.commitlintrc.ts',
      '.commitlintrc.cts',
      '.commitlintrc.json',
      '.commitlintrc.yaml',
      '.commitlintrc.yml',
      '.commitlint.yaml',
      '.commitlint.yml',
      'commitlint.config.js',
      'commitlint.config.cjs',
      'commitlint.config.ts',
      'commitlint.config.cts',
    ],
  },

  'concourse': {
    fileNames: ['concourse.yml'],
  },

  'console': {
    fileNames: [
      '.hushlogin',
      'APKBUILD',
      'PKGBUILD',
      'bashrc_Apple_Terminal',
      'zlogin',
      'zlogout',
      'zprofile',
      'zshenv',
      'zshrc',
      'zshrc_Apple_Terminal',
    ],
    fileExtensions: [
      'exp',
      'nu',
      'xsh',
      'bash_aliases',
      'bash_login',
      'bash_logout',
      'bash_profile',
      'bashrc',
      'cshrc',
      'ebuild',
      'eclass',
      'profile',
      'tcshrc',
      'xprofile',
      'xsession',
      'xsessionrc',
      'yash_profile',
      'yashrc',
      'zlogin',
      'zlogout',
      'zprofile',
      'zsh-theme',
      'zshenv',
      'zshrc',
    ],
  },

  'container': {
    fileNames: [
      'devcontainer-lock.json',
    ],
  },

  'context': {
    fileExtensions: ['ctx'],
  },

  'contributing': {
    fileNames: [
      'contributing.md',
      'contributing.rst',
      'contributing.txt',
      'contributing',
    ],
  },

  'controller': {
    fileExtensions: [
      'controller.js',
      'controller.ts',
    ],
  },

  'copilot': {
    fileNames: ['copilot-instructions.md'],
  },

  'cpp': {
    languageIds: ['cpp'],
    fileExtensions: [
      'cc',
      'cpp',
      'cxx',
      'c++',
      'cp',
      'mii',
      'ii',
    ],
  },

  'credits': {
    fileNames: [
      'credits.md',
      'credits.rst',
      'credits.txt',
      'credits',
    ],
  },

  'crystal': {
    languageIds: ['crystal', 'ecr'],
    fileExtensions: ['cr', 'ecr'],
  },

  'csharp': {
    languageIds: ['csharp'],
    fileExtensions: [
      'cs',
      'csx',
      'csharp',
    ],
  },

  'cspell': {
    fileNames: [
      'cspell.json',
      'cspell.yml',
      'cspell.yaml',
      '.cspell.json',
      '.cspell.yml',
      '.cspell.yaml',
      'cspell.config.js',
      'cspell.config.cjs',
      'cspell.config.yml',
      'cspell.config.yaml',
    ],
  },

  'css-map': {
    fileExtensions: ['css.map'],
  },

  'css': {
    languageIds: ['css'],
    fileExtensions: ['css'],
  },

  'csv': {
    languageIds: [
      'csv',
      'tsv',
      'psv',

    ],
    fileExtensions: [
      'csv',
      'tsv',
      'psv',
    ],
  },

  'cucumber': {
    languageIds: ['cucumber'],
    fileExtensions: [
      'feature',
      'features',
    ],
  },

  'cuda': {
    languageIds: ['cuda-cpp'],
    fileExtensions: [
      'cu',
      'cuh',
    ],
  },

  'cue': {
    languageIds: ['cue'],
    fileExtensions: ['cue'],
  },

  'cursor-ignore': {
    fileNames: [
      '.cursorignore',
      '.cursorindexingignore',
    ],
  },

  'cursor': {
    fileNames: ['.cursorrules'],
  },

  'cypress': {
    fileNames: [
      'cypress.json',
      'cypress.env.json',
      'cypress.config.ts',
      'cypress.config.js',
      'cypress.config.cjs',
      'cypress.config.mjs',
    ],
  },

  'd': {
    languageIds: ['d'],
    fileExtensions: ['d', 'di'],
  },

  'darklua': {
    fileExtensions: ['darklua.json', 'darklua.json5'],
  },

  'dart-generated': {
    fileExtensions: [
      'config.dart',
      'freezed.dart',
      'gr.dart',
      'g.dart',
    ],
  },

  'dart': {
    languageIds: ['dart'],
    fileExtensions: ['dart'],
  },

  'database': {
    languageIds: ['sql'],
    fileExtensions: [
      'pdb',
      'sql',
      'pks',
      'pkb',
      'accdb',
      'mdb',
      'sqlite',
      'sqlite3',
      'pgsql',
      'postgres',
      'plpgsql',
      'psql',
      'db',
      'db3',
      'dat',
    ],
  },

  'deepsource': {
    fileNames: ['.deepsource.toml'],
  },

  'denizenscript': {
    fileExtensions: ['dsc'],
  },

  'deno_lock': {
    fileNames: ['deno.lock'],
  },

  'deno': {
    fileNames: [
      'deno.json',
      'deno.jsonc',
    ],
  },

  'dependabot': {
    fileNames: [
      'dependabot.yml',
      'dependabot.yaml',
    ],
  },

  'dependencies-update': {
    fileExtensions: [
      'ncurc.json',
      'ncurc.yml',
      'ncurc.js',
    ],
  },

  'detox': {
    fileNames: [
      '.detoxrc',
      '.detoxrc.js',
      '.detoxrc.json',
      'detox.config.js',
      'detox.config.json',
    ],
  },

  'devcontainer': {
    fileNames: [
      'devcontainer.json',
      '.devcontainer.json',
    ],
  },

  'dhall': {
    languageIds: ['dhall'],
    fileExtensions: [
      'dhall',
      'dhallb',
    ],
  },

  'diff': {
    languageIds: ['diff'],
  },

  'dinophp': {
    fileExtensions: [
      'bubble',
      'html.bubble',
      'php.bubble',
    ],
  },

  'disc': {
    fileExtensions: [
      'iso',
      'vcd',
      'dmg',
      'hdd',
      'vmdk',
      'qcow',
      'qcow2',
      'qed',
    ],
  },

  'django': {
    languageIds: [
      'django-html',
      'django-txt',
    ],
    fileExtensions: ['djt'],
  },

  'dll': {
    fileExtensions: [
      'dll',
      'ilk',
      'so',
    ],
  },

  'docker-compose': {
    fileExtensions: [
      'docker-compose.yml',
      'docker-compose.yaml',

      'compose.yaml',
      'compose.yml',
    ],
    fileNames: [
      'docker-compose.yml',
      'docker-compose.override.yml',
      'docker-compose.prod.yml',
      'docker-compose.production.yml',
      'docker-compose.alpha.yml',
      'docker-compose.beta.yml',
      'docker-compose.stage.yml',
      'docker-compose.staging.yml',
      'docker-compose.dev.yml',
      'docker-compose.development.yml',
      'docker-compose.local.yml',
      'docker-compose.test.yml',
      'docker-compose.testing.yml',
      'docker-compose.ci.yml',
      'docker-compose.web.yml',
      'docker-compose.worker.yml',

      'docker-compose.yaml',
      'docker-compose.override.yaml',
      'docker-compose.prod.yaml',
      'docker-compose.production.yaml',
      'docker-compose.alpha.yaml',
      'docker-compose.beta.yaml',
      'docker-compose.stage.yaml',
      'docker-compose.staging.yaml',
      'docker-compose.dev.yaml',
      'docker-compose.development.yaml',
      'docker-compose.local.yaml',
      'docker-compose.test.yaml',
      'docker-compose.testing.yaml',
      'docker-compose.ci.yaml',
      'docker-compose.web.yaml',
      'docker-compose.worker.yaml',

      'compose.yaml',
      'compose.override.yaml',
      'compose.prod.yaml',
      'compose.production.yaml',
      'compose.alpha.yaml',
      'compose.beta.yaml',
      'compose.stage.yaml',
      'compose.staging.yaml',
      'compose.dev.yaml',
      'compose.development.yaml',
      'compose.local.yaml',
      'compose.test.yaml',
      'compose.testing.yaml',
      'compose.ci.yaml',
      'compose.web.yaml',
      'compose.worker.yaml',

      'compose.yml',
      'compose.override.yml',
      'compose.prod.yml',
      'compose.production.yml',
      'compose.alpha.yml',
      'compose.beta.yml',
      'compose.stage.yml',
      'compose.staging.yml',
      'compose.dev.yml',
      'compose.development.yml',
      'compose.local.yml',
      'compose.test.yml',
      'compose.testing.yml',
      'compose.ci.yml',
      'compose.web.yml',
      'compose.worker.yml',
    ],
  },

  'docker-ignore': {
    fileExtensions: [
      'dockerignore',
      'containerignore',
    ],
  },

  'docker': {
    fileExtensions: [
      'dockerfile',
      'containerfile',
    ],
    fileNames: [
      'dockerfile',
      'dockerfile.prod',
      'dockerfile.production',
      'dockerfile.alpha',
      'dockerfile.beta',
      'dockerfile.stage',
      'dockerfile.staging',
      'dockerfile.dev',
      'dockerfile.development',
      'dockerfile.local',
      'dockerfile.test',
      'dockerfile.testing',
      'dockerfile.ci',
      'dockerfile.web',
      'dockerfile.worker',

      'containerfile',
      'containerfile.prod',
      'containerfile.production',
      'containerfile.alpha',
      'containerfile.beta',
      'containerfile.stage',
      'containerfile.staging',
      'containerfile.dev',
      'containerfile.development',
      'containerfile.local',
      'containerfile.test',
      'containerfile.testing',
      'containerfile.ci',
      'containerfile.web',
      'containerfile.worker',
    ],
  },

  'doctex-installer': {
    fileExtensions: ['ins'],
  },

  'docusaurus': {
    fileNames: [
      'docusaurus.config.js',
      'docusaurus.config.mjs',
      'docusaurus.config.cjs',
      'docusaurus.config.ts',
    ],
  },

  'dotjs': {
    fileExtensions: [
      'def',
      'dot',
      'jst',
    ],
  },

  'drawio': {
    fileExtensions: [
      'drawio',
      'dio',
    ],
  },

  'drizzle-orm': {
    fileNames: [
      'drizzle.config.ts',
      'drizzle.config.js',
    ],
  },

  'drizzle': {
    fileNames: [
      'drizzle.config.dev.ts',
      'drizzle.config.prod.ts',
      'drizzle.config.dev.js',
      'drizzle.config.prod.js',
      'drizzle.config.json',
      'drizzle.config.dev.json',
      'drizzle.config.prod.json',
    ],
  },

  'drone': {
    fileNames: ['.drone.yml'],
    fileExtensions: ['drone.yml'],
  },

  'dub-selections': {
    fileNames: ['dub.selections.json'],
  },

  'dub': {
    fileNames: ['dub.json', 'dub.sdl'],
  },

  'duc': {
    fileNames: ['duc.fbs'],
    fileExtensions: ['duc'],
  },

  'dune': {
    fileNames: [
      'dune',
      'dune-project',
      'dune-workspace',
      'dune-workspace.dev',
    ],
  },

  'edge': {
    fileExtensions: ['edge'],
  },

  'editorconfig': {
    languageIds: ['editorconfig'],
    fileNames: ['.editorconfig'],
  },

  'ejs': {
    fileExtensions: ['ejs'],
  },

  'electron': {
    fileNames: [
      'electron-builder.yml',
      'dev-app-update.yml',
      'electron-builder.config.js',
      'electron-builder.config.ts',
      'electron-builder.json',
      'electron-builder.json5',
      'electron-builder.toml',
      'electron-builder.yaml',
      'electron-forge.json',
      'electron-forge.yaml',
      'electron-forge.yml',
      'electron.vite.config.cjs',
      'electron.vite.config.js',
      'electron.vite.config.mjs',
      'electron.vite.config.ts',
      'forge.config.cjs',
      'forge.config.js',
      'forge.config.mjs',
      'forge.config.ts',
    ],
  },

  'eleventy': {
    fileNames: [
      '.eleventy.js',
      'eleventy.config.js',
      'eleventy.config.mjs',
      'eleventy.config.cjs',
      '.eleventyignore',
    ],
  },

  'elixir': {
    languageIds: ['elixir'],
    fileExtensions: [
      'ex',
      'exs',
      'eex',
      'leex',
      'heex',
    ],
  },

  'elm': {
    languageIds: ['elm'],
    fileExtensions: ['elm'],
  },

  'email': {
    fileExtensions: [
      'edb',
      'eml',
      'emlx',
      'ics',
      'mbox',
      'msg',
      'oft',
      'olm',
      'ost',
      'p7s',
      'pst',
      'rpmsg',
      'tnef',
    ],
  },

  'ember': {
    fileNames: [
      '.ember-cli',
      '.ember-cli.js',
      'ember-cli-builds.js',
    ],
  },

  'env': {
    fileExtensions: ['env'],
    fileNames: [
      '.env.defaults',
      '.env.example',
      '.env.sample',
      '.env.template',
      '.env.schema',
      '.env.local',
      '.env.dev',
      '.env.development',
      '.env.alpha',
      '.env.e2e',
      '.env.qa',
      '.env.dist',
      '.env.prod',
      '.env.production',
      '.env.stage',
      '.env.staging',
      '.env.preview',
      '.env.test',
      '.env.testing',
      '.env.dev.local',
      '.env.development.local',
      '.env.qa.local',
      '.env.prod.local',
      '.env.production.local',
      '.env.staging.local',
      '.env.test.local',
      '.env.uat',
      '.env.cat',
    ],
  },

  'envrc': {
    fileNames: ['.envrc'],
  },

  'epub': {
    fileExtensions: [
      'epub',
      'epub3',
    ],
  },

  'erlang': {
    languageIds: ['erlang'],
    fileExtensions: ['erl'],
  },

  'esbuild': {
    fileNames: [
      'esbuild.js',
      'esbuild.ts',
      'esbuild.cjs',
      'esbuild.mjs',
      'esbuild.config.js',
      'esbuild.config.ts',
      'esbuild.config.cjs',
      'esbuild.config.mjs',
    ],
  },

  'eslint-ignore': {
    fileNames: [
      '.eslintignore',
      '.eslintcache,',
    ],
  },

  'eslint': {
    fileNames: [
      '.eslintrc.js',
      '.eslintrc.cjs',
      '.eslintrc.yaml',
      '.eslintrc.yml',
      '.eslintrc.json',
      '.eslintrc-md.js',
      '.eslintrc-jsdoc.js',
      '.eslintrc',

      'eslint.config.js',
      'eslint.config.cjs',
      'eslint.config.mjs',
      'eslint.config.ts',
      'eslint.config.cts',
      'eslint.config.mts',
    ],
  },

  'excalidraw': {
    fileNames: [
      'excalidraw',
      'excalidraw.json',
      'excalidraw.svg',
      'excalidraw.png',
    ],
    fileExtensions: [
      'excalidraw',
      'excalidraw.json',
      'excalidraw.svg',
      'excalidraw.png',
    ],
  },

  'exe': {
    fileExtensions: [
      'exe',
      'msi',
    ],
  },

  'fastlane': {
    fileNames: [
      'fastfile',
      'appfile',
      'snapfile',
      'matchfile',
      'deliverfile',
      'scanfile',
      'gymfile',
    ],
  },

  'favicon': {
    fileNames: ['favicon.ico'],
  },

  'figma': {
    fileExtensions: ['fig'],
  },

  'firebase': {
    fileNames: [
      'firebase.json',
      '.firebaserc',
      'firestore.rules',
      'storage.rules',
      'firestore.indexes.json',
    ],
  },

  'flash': {
    fileExtensions: ['swf'],
  },

  'flow': {
    fileNames: [
      '.flowconfig',
    ],
  },

  'flutter': {
    fileNames: [
      '.flutter-plugins',
      '.flutter-plugins-dependencies',
      '.metadata',
    ],
  },

  'font': {
    fileExtensions: [
      'woff',
      'woff2',
      'ttf',
      'eot',
      'suit',
      'otf',
      'bmap',
      'fnt',
      'odttf',
      'ttc',
      'font',
      'fonts',
      'sui',
      'ntf',
      'mrf',
    ],
  },

  'foreman': {
    fileNames: [
      'foreman.toml',
      'aftman.toml',
    ],
  },

  'forth': {
    languageIds: ['forth'],
    fileExtensions: [
      '4th',
      'fth',
      'frt',
    ],
  },

  'fortran': {
    fileExtensions: [
      'f',
      'f77',
      'f90',
      'f95',
      'f03',
      'f08',
      'for',
    ],
  },

  'foxpro': {
    fileExtensions: [
      'fxp',
      'prg',
    ],
  },

  'freemarker': {
    fileExtensions: ['ftl'],
  },

  'fsharp': {
    languageIds: ['fsharp'],
    fileExtensions: [
      'fs',
      'fsx',
      'fsi',
    ],
  },

  'fusebox': {
    fileNames: ['fuse.js'],
  },

  'fvm': {
    fileNames: [
      '.fvmrc',
      'fvm_config.json',
    ],
  },

  'gamemaker': {
    fileExtensions: ['gml', 'yy', 'yyp', 'yyz'],
  },

  'garden': {
    fileNames: [
      'garden.yml',
      'garden.yaml',
      'project.garden.yml',
      'project.garden.yaml',
      '.gardenignore',
    ],
    fileExtensions: [
      'garden.yml',
      'garden.yaml',
    ],
  },

  'gatsby': {
    fileNames: [
      'gatsby-config.js',
      'gatsby-config.mjs',
      'gatsby-config.ts',
      'gatsby-node.js',
      'gatsby-node.mjs',
      'gatsby-node.ts',
      'gatsby-browser.js',
      'gatsby-browser.tsx',
      'gatsby-ssr.js',
      'gatsby-ssr.tsx',
    ],
  },

  'gcp': {
    fileNames: [
      'release-please-config.json',
      '.release-please-manifest.json',
    ],
  },

  'gemini-ai': {
    fileNames: ['.aiexclude'],
  },

  'gemini': {
    fileNames: ['gemini.md'],
  },

  'git-cliff': {
    fileNames: ['cliff.toml'],
  },

  'git': {
    languageIds: [
      'git',
      'git-commit',
      'git-rebase',
      'ignore',
    ],
    fileExtensions: ['patch'],
    fileNames: [
      '.git',
      '.gitignore',
      '.gitmessage',
      '.gitignore-global',
      '.gitignore_global',
      '.gitattributes',
      '.gitattributes-global',
      '.gitattributes_global',
      '.gitconfig',
      '.gitmodules',
      '.gitkeep',
      '.keep',
      '.gitpreserve',
      '.gitinclude',
      '.git-blame-ignore',
      '.git-blame-ignore-revs',
      '.git-for-windows-updater',
      'git-history',
    ],
  },

  'gitbook': {
    fileNames: ['.gitbook.yaml'],
  },

  'gitlab': {
    fileExtensions: [
      'gitlab-ci.yml',
      'gitlab-ci.yaml',
    ],
  },

  'gitpod': {
    fileNames: ['.gitpod.yml'],
  },

  'gleam-config': {
    fileNames: ['gleam.toml'],
  },

  'gleam': {
    fileExtensions: ['gleam'],
    languageIds: ['gleam'],
  },

  'gnuplot': {
    fileExtensions: [
      'gnu',
      'gnuplot',
      'gp',
      'gpi',
      'plt',
      'plot',
    ],
  },

  'go-mod': {
    fileNames: [
      'go.mod',
      'go.sum',
      'go.work',
      'go.work.sum',
    ],
  },

  'go-template': {
    fileExtensions: [
      'tmpl',
      'templ',
      'gotmpl',
      'gohtml',
      'go.tmp',
      'go.html',
    ],
  },

  'go': {
    languageIds: ['go'],
    fileExtensions: ['go'],
  },

  'godot-assets': {
    fileExtensions: [
      'godot',
      'tres',
      'tscn',
      'gdns',
      'gdnlib',
      'gdshader',
      'gdshaderinc',
      'gdextension',
      'gd.uid',
    ],
    fileNames: [
      '.gdignore',
      '._sc_',
      '_sc_',
    ],
  },

  'godot': {
    languageIds: ['gdscript'],
    fileExtensions: ['gd'],
  },

  'google': {
    fileNames: [
      'google-services.json',
      'GoogleService-Info.plist',
    ],
  },

  'gradle': {
    fileExtensions: ['gradle'],
    fileNames: [
      'gradle.properties',
      'gradlew',
      'gradle-wrapper.properties',
    ],
  },

  'grafana-alloy': {
    fileExtensions: ['alloy'],
  },

  'grain': {
    fileExtensions: ['gr'],
  },

  'graphcool': {
    fileNames: ['project.graphcool'],
    fileExtensions: ['graphcool'],
  },

  'graphql': {
    languageIds: ['graphql'],
    fileExtensions: [
      'graphql',
      'gql',
    ],
    fileNames: [
      '.graphqlconfig',
      '.graphqlrc',
      '.graphqlrc.json',
      '.graphqlrc.js',
      '.graphqlrc.cjs',
      '.graphqlrc.ts',
      '.graphqlrc.toml',
      '.graphqlrc.yaml',
      '.graphqlrc.yml',
      'graphql.config.json',
      'graphql.config.js',
      'graphql.config.cjs',
      'graphql.config.ts',
      'graphql.config.toml',
      'graphql.config.yaml',
      'graphql.config.yml',
    ],
  },

  'gridsome': {
    fileNames: ['gridsome.config.js', 'gridsome.server.js'],
  },

  'groovy': {
    languageIds: ['groovy'],
    fileExtensions: ['groovy'],
  },

  'grunt': {
    fileNames: [
      'gruntfile.js',
      'gruntfile.ts',
      'gruntfile.cjs',
      'gruntfile.cts',
      'gruntfile.coffee',
      'gruntfile.babel.js',
      'gruntfile.babel.ts',
      'gruntfile.babel.coffee',
    ],
  },

  'gulp': {
    fileNames: [
      'gulpfile.js',
      'gulpfile.mjs',
      'gulpfile.ts',
      'gulpfile.cts',
      'gulpfile.mts',
      'gulpfile.babel.js',
    ],
  },

  'h': {
    fileExtensions: ['h'],
  },

  'hack': {
    fileNames: ['.hhconfig'],
  },

  'hacking': {
    fileNames: [
      'hacking.md',
      'hacking.txt',
      'hacking',
    ],
  },

  'haml': {
    languageIds: ['haml'],
    fileExtensions: ['haml'],
  },

  'handlebars': {
    languageIds: ['handlebars'],
    fileExtensions: [
      'hbs',
      'mustache',
    ],
  },

  'happo': {
    fileNames: [
      '.happo.js',
      '.happo.mjs',
      '.happo.cjs',
    ],
  },

  'hardhat': {
    fileNames: [
      'hardhat.config.js',
      'hardhat.config.ts',
    ],
  },

  'hare': {
    languageIds: ['hare'],
    fileExtensions: ['ha'],
  },

  'harmonix': {
    fileNames: [
      'harmonix.config.js',
      'harmonix.config.ts',
    ],
  },

  'haskell': {
    languageIds: ['haskell'],
    fileExtensions: ['hs'],
  },

  'haxe': {
    languageIds: [
      'haxe',
      'hxml',
    ],
    fileExtensions: ['hx'],
  },

  'hcl': {
    fileExtensions: ['hcl'],
  },

  'helm': {
    fileNames: [
      '.helmignore',
      'chart.lock',
    ],
  },

  'heroku': {
    fileNames: ['procfile'],
  },

  'hex': {
    fileExtensions: ['hex'],
  },

  'hip': {
    fileExtensions: ['hip'],
  },

  'histoire': {
    fileNames: [
      'histoire.config.ts',
      'histoire.config.js',
      '.histoire.js',
      '.histoire.ts',
    ],
  },

  'hjson': {
    languageIds: ['hjson'],
    fileExtensions: ['hjson'],
  },

  'horusec': {
    fileNames: ['horusec-config.json'],
    fileExtensions: ['horusec-config.json'],
  },

  'hosts': {
    fileNames: ['hosts'],
  },

  'hpp': {
    fileExtensions: ['hh', 'hpp', 'hxx', 'h++', 'hp', 'tcc', 'inl'],
  },

  'htaccess': {
    fileNames: ['.htaccess'],
  },

  'html': {
    languageIds: ['html'],
    fileExtensions: [
      'htm',
      'html',
      'xhtml',
      'html_vm',
      'asp',
    ],
  },

  'http': {
    fileExtensions: [
      'http',
      'rest',
    ],
    fileNames: ['CNAME'],
  },

  'huff': {
    fileExtensions: ['huff'],
  },

  'huggingface': {
    fileExtensions: ['safetensors'],
  },

  'hugo': {
    fileNames: [
      'hugo.toml',
      'hugo.yaml',
      'hugo.json',
    ],
  },

  'humans': {
    fileNames: ['humans.txt'],
  },

  'hurl': {
    fileExtensions: ['hurl'],
  },

  'husky': {
    fileNames: [
      '.huskyrc',
      'husky.config.js',
      '.huskyrc.json',
      '.huskyrc.js',
      '.huskyrc.yaml',
      '.huskyrc.yml',
    ],
  },

  'i18n': {
    fileExtensions: ['pot', 'po', 'mo', 'lang', 'strings'],
  },

  'icon': {
    fileExtensions: ['ico', 'icns'],
  },

  'idris': {
    fileExtensions: [
      'idr',
      'ibc',
    ],
  },

  'ifanr-cloud': {
    fileNames: [
      '.mincloudrc',
      '.qa-mincloudrc',
    ],
  },

  'image': {
    fileExtensions: [
      'png',
      'jpeg',
      'jpg',
      'gif',
      'tif',
      'tiff',
      'ami',
      'apx',
      'avif',
      'bmp',
      'bpg',
      'brk',
      'cur',
      'dds',
      'dng',
      'exr',
      'fpx',
      'gbr',
      'img',
      'jbig2',
      'jb2',
      'jng',
      'jxr',
      'pgf',
      'pic',
      'raw',
      'webp',
      'eps',
      'afphoto',
      'ase',
      'aseprite',
      'clip',
      'cpt',
      'heif',
      'heic',
      'kra',
      'mdp',
      'ora',
      'pdn',
      'reb',
      'sai',
      'tga',
      'xcf',
      'jfif',
      'ppm',
      'pbm',
      'pgm',
      'pnm',
    ],
  },

  'imba': {
    fileExtensions: ['imba'],
  },

  'installation': {
    fileNames: [
      'install',
      'installation',
    ],
  },

  'instructions': {
    fileExtensions: [
      'instructions.md',
      'instruction.md',
    ],
  },

  'ionic': {
    fileNames: [
      'ionic.config.json',
      '.io-config.json',
    ],
  },

  'istanbul': {
    fileNames: [
      '.nycrc',
      '.nycrc.json',
      '.nycrc.yaml',
      '.nycrc.yml',
      'nyc.config.js',
      'nyc.config.cjs',
      '.istanbul.yml',
    ],
  },

  'java-class': {
    fileExtensions: ['class'],
  },

  'java-jar': {
    fileExtensions: ['jar'],
  },

  'java': {
    languageIds: ['java'],
    fileExtensions: [
      'java',
      'jsp',
    ],
  },

  'javascript-config': {
    fileNames: ['jsconfig.json'],
    fileExtensions: ['jsconfig.json'],
  },

  'javascript-map': {
    fileExtensions: [
      'js.map',
      'mjs.map',
      'cjs.map',
    ],
  },

  'javascript-react': {
    languageIds: ['javascriptreact'],
    fileExtensions: ['jsx'],
  },

  'javascript-test': {
    fileExtensions: [
      'spec.js',
      'spec.cjs',
      'spec.mjs',
      'e2e-spec.js',
      'e2e-spec.cjs',
      'e2e-spec.mjs',
      'test.js',
      'test.cjs',
      'test.mjs',
      'js.snap',
      'cy.js',

      'spec.jsx',
      'test.jsx',
      'jsx.snap',
      'cy.jsx',
    ],
  },

  'javascript': {
    languageIds: ['javascript'],
    fileExtensions: [
      'esx',
      'js',
      'cjs',
      'mjs',
    ],
  },

  'jenkins': {
    fileExtensions: ['jenkinsfile', 'jenkins'],
    fileNames: ['jenkinsfile'],
  },

  'jest': {
    fileNames: [
      'jest.config.js',
      'jest.config.cjs',
      'jest.config.mjs',
      'jest.config.ts',
      'jest.config.cts',
      'jest.config.mts',
      'jest.config.json',
      'jest.e2e.config.js',
      'jest.e2e.config.cjs',
      'jest.e2e.config.mjs',
      'jest.e2e.config.ts',
      'jest.e2e.config.cts',
      'jest.e2e.config.mts',
      'jest.e2e.config.json',
      'jest.e2e.json',
      'jest-unit.config.js',
      'jest-e2e.config.js',
      'jest-e2e.config.cjs',
      'jest-e2e.config.mjs',
      'jest-e2e.config.ts',
      'jest-e2e.config.cts',
      'jest-e2e.config.mts',
      'jest-e2e.config.json',
      'jest-e2e.json',
      'jest-github-actions-reporter.js',
      'jest.setup.js',
      'jest.setup.ts',
      'jest.json',
      '.jestrc',
      '.jestrc.js',
      '.jestrc.json',
      'jest.teardown.js',
      'jest-preset.json',
      'jest-preset.js',
      'jest-preset.cjs',
      'jest-preset.mjs',
      'jest.preset.js',
      'jest.preset.mjs',
      'jest.preset.cjs',
      'jest.preset.json',
    ],
  },

  'jinja': {
    languageIds: ['jinja'],
    fileExtensions: [
      'jinja',
      'jinja2',
      'j2',
      'jinja-html',
    ],
  },

  'json-schema': {
    fileExtensions: ['schema.json'],
  },

  'json': {
    fileExtensions: [
      'json',
      'jsonc',
      'tsbuildinfo',
      'json5',
      'jsonl',
      'ndjson',
      'webmanifest',
    ],
    fileNames: [
      '.jscsrc',
      '.jshintrc',
      'composer.lock',
      '.jsbeautifyrc',
      '.esformatter',
      'cdp.pid',
      '.whitesource',
    ],
  },

  'jsr': {
    fileNames: [
      'jsr.json',
      'jsr.jsonc',
    ],
  },

  'juce': {
    fileExtensions: ['jucer'],
  },

  'jule': {
    languageIds: ['jule'],
    fileExtensions: ['jule'],
    fileNames: ['jule.mod'],
  },

  'julia': {
    languageIds: ['julia'],
    fileExtensions: ['jl'],
  },

  'jupyter': {
    languageIds: ['jupyter'],
    fileExtensions: ['ipynb'],
  },

  'just': {
    fileExtensions: ['just'],
    fileNames: ['justfile', '.justfile'],
  },

  'karma': {
    fileNames: [
      'karma.conf.js',
      'karma.conf.ts',
      'karma.conf.coffee',
      'karma.config.js',
      'karma.config.ts',
      'karma-main.js',
      'karma-main.ts',
    ],
  },

  'kcl': {
    fileNames: [
      'kcl.mod',
      'kcl.yaml',
      'kcl.yml',
    ],
    fileExtensions: ['k'],
  },

  'kdl': {
    languageIds: ['kdl'],
    fileExtensions: ['kdl'],
  },

  'key': {
    fileExtensions: [
      'pub',
      'key',
      'pem',
      'asc',
      'gpg',
      'passwd',
      'keystore',
    ],
    fileNames: ['.htpasswd'],
  },

  'keystatic': {
    fileNames: [
      'keystatic.config.tsx',
      'keystatic.config.ts',
      'keystatic.config.jsx',
      'keystatic.config.js',
    ],
  },

  'kivy': {
    fileExtensions: ['kv'],
  },

  'kl': {
    fileNames: ['.kl'],
    fileExtensions: ['kl'],
  },

  'knip': {
    fileNames: [
      'knip.json',
      'knip.jsonc',
      '.knip.jsonc',
      'knip.ts',
      'knip.js',
      'knip.config.ts',
      'knip.config.js',
    ],
  },

  'kotlin': {
    fileExtensions: [
      'kt',
      'kts',
    ],
  },

  'kubernetes': {
    fileNames: [
      'k8s.yml',
      'k8s.yaml',
      'kubernetes.yml',
      'kubernetes.yaml',
      '.k8s.yml',
      '.k8s.yaml',
    ],
  },

  'kusto': {
    fileExtensions: ['kql'],
  },

  'label': {
    fileNames: ['tags'],
  },

  'laravel': {
    fileExtensions: [
      'blade.php',
      'inky.php',
    ],
    fileNames: ['artisan'],
  },

  'latex': {
    languageIds: [
      'tex',
      'doctex',
      'latex',
      'latex-expl3',
    ],
    fileExtensions: [
      'tex',
      'sty',
      'dtx',
      'ltx',
    ],
  },

  'latte': {
    fileExtensions: ['latte'],
  },

  'lbx': {
    fileExtensions: ['lbx'],
  },

  'lean': {
    fileExtensions: ['lean'],
  },

  'lefthook': {
    fileNames: [
      '.lefthook-local.json',
      '.lefthook-local.toml',
      '.lefthook-local.yaml',
      '.lefthook-local.yml',
      '.lefthook.json',
      '.lefthook.toml',
      '.lefthook.yaml',
      '.lefthook.yml',
      '.lefthookrc',
      'lefthook-local.json',
      'lefthook-local.toml',
      'lefthook-local.yaml',
      'lefthook-local.yml',
      'lefthook.json',
      'lefthook.toml',
      'lefthook.yaml',
      'lefthook.yml',
      'lefthookrc',
    ],
  },

  'lerna': {
    fileNames: ['lerna.json'],
  },

  'less': {
    languageIds: ['less'],
    fileExtensions: ['less'],
  },

  'liara': {
    fileNames: [
      'liara.json',
      '.liaraignore',
    ],
  },

  'lib': {
    languageIds: [
      'bibtex',
      'bibtex-style',
    ],
    fileExtensions: [
      'lib',
      'bib',
    ],
  },

  'license': {
    fileNames: [
      'copying',
      'copying.md',
      'copying.rst',
      'copying.txt',
      'copyright',
      'copyright.md',
      'copyright.rst',
      'copyright.txt',
      'license',
      'license-agpl',
      'license-apache',
      'license-bsd',
      'license-mit',
      'license-gpl',
      'license-lgpl',
      'unlicense',
      'license.md',
      'license.rst',
      'license.txt',
      'licence',
      'licence-agpl',
      'licence-apache',
      'licence-bsd',
      'licence-mit',
      'licence-gpl',
      'licence-lgpl',
      'unlicence',
      'licence.md',
      'licence.rst',
      'licence.txt',
    ],
  },

  'lighthouse': {
    fileNames: [
      '.lighthouserc.js',
      'lighthouserc.js',
      '.lighthouserc.json',
      'lighthouserc.json',
      '.lighthouserc.yml',
      'lighthouserc.yml',
      '.lighthouserc.yaml',
      'lighthouserc.yaml',
    ],
  },

  'lilypond': {
    fileExtensions: ['ly'],
  },

  'lint-staged': {
    fileNames: [
      '.lintstagedrc',
      '.lintstagedrc.json',
      '.lintstagedrc.yaml',
      '.lintstagedrc.yml',
      '.lintstagedrc.mjs',
      '.lintstagedrc.mts',
      '.lintstagedrc.cjs',
      '.lintstagedrc.cts',
      '.lintstagedrc.js',
      '.lintstagedrc.ts',
      'lint-staged.config.js',
      'lint-staged.config.ts',
      'lint-staged.config.mjs',
      'lint-staged.config.mts',
      'lint-staged.config.cjs',
      'lint-staged.config.cts',
    ],
  },

  'liquid': {
    fileExtensions: ['liquid'],
    fileNames: ['.liquidrc.json', '.liquidrc'],
    languageIds: ['liquid'],
  },

  'lisp': {
    fileExtensions: [
      'lisp',
      'lsp',
      'cl',
      'fast',
    ],
  },

  'literate': {
    fileExtensions: ['lhs'],
  },

  'livescript': {
    languageIds: ['livescript'],
    fileExtensions: ['ls'],
  },

  'log': {
    languageIds: ['log'],
    fileExtensions: ['log'],
  },

  'lolcode': {
    fileExtensions: ['lol'],
  },

  'lottie': {
    fileExtensions: ['lottie'],
  },

  'lua-check': {
    fileNames: ['.luacheckrc'],
  },

  'lua-client': {
    fileExtensions: ['client.lua'],
  },

  'lua-rocks': {
    fileNames: ['.rock', '.rockspec'],
  },

  'lua-server': {
    fileExtensions: ['server.lua'],
  },

  'lua-test': {
    fileExtensions: ['spec.lua', 'test.lua'],
  },

  'lua': {
    languageIds: ['lua'],
    fileExtensions: ['lua'],
  },

  'luau-check': {
    fileNames: ['selene.toml', 'selene.yml', 'selene.yaml'],
  },

  'luau-client': {
    fileExtensions: ['client.luau'],
  },

  'luau-config': {
    fileNames: ['.luaurc'],
  },

  'luau-server': {
    fileExtensions: ['server.luau'],
  },

  'luau-test': {
    fileExtensions: ['spec.luau', 'test.luau'],
  },

  'luau': {
    fileExtensions: ['luau'],
  },

  'lyric': {
    fileExtensions: ['lrc'],
  },

  'macaulay2': {
    fileExtensions: ['m2'],
  },

  'macos': {
    fileNames: ['.ds_store'],
  },

  'mail': {
    fileNames: ['.mailmap'],
  },

  'makefile': {
    languageIds: ['makefile'],
    fileExtensions: ['mk'],
    fileNames: [
      'makefile',
      'gnumakefile',
      'kbuild',
    ],
  },

  'mantle': {
    fileNames: ['mantle.yml', '.mantle-state.yml'],
  },

  'markdoc': {
    fileExtensions: [
      'mdoc',
      'markdoc',
      'markdoc.md',
    ],
  },

  'markdown-mdx': {
    fileExtensions: ['mdx'],
  },

  'markdown': {
    languageIds: ['markdown'],
    fileExtensions: [
      'md',
      'markdown',
      'rst',
    ],
  },

  'markdownlint': {
    fileNames: [
      '.markdownlint.json',
      '.markdownlint.jsonc',
      '.markdownlint.yaml',
      '.markdownlint.yml',
      '.markdownlint-cli2.jsonc',
      '.markdownlint-cli2.yaml',
      '.markdownlint-cli2.cjs',
      '.markdownlint-cli2.mjs',
      '.markdownlintignore',
    ],
  },

  'marko': {
    fileExtensions: ['marko'],
  },

  'mathematica': {
    fileExtensions: ['nb'],
  },

  'matlab': {
    languageIds: ['matlab'],
    fileExtensions: ['m', 'mat'],
  },

  'maven': {
    fileExtensions: ['maven.config', 'jvm.config', 'pom.xml'],
  },

  'mcp': {
    fileNames: [
      '.mcp.json',
      'mcp.json',
      'mcp.jsonc',
    ],
  },

  'mdbook': {
    fileNames: ['book.toml'],
  },

  'mdsvex': {
    fileExtensions: ['svx'],
  },

  'mercurial': {
    fileNames: [
      '.hg',
      '.hgignore',
      '.hgflow',
      '.hgrc',
      'hgrc',
      'mercurial.ini',
    ],
  },

  'merlin': {
    fileExtensions: ['merlin'],
  },

  'mermaid': {
    fileExtensions: [
      'mmd',
      'mermaid',
    ],
  },

  'meson': {
    fileNames: [
      'meson.build',
      'meson_options.txt',
    ],
    fileExtensions: ['wrap'],
  },

  'metro': {
    fileNames: ['metro.config.js', 'metro.config.ts'],
  },

  'midi': {
    fileExtensions: ['mid', 'midi'],
  },

  'minecraft-fabric': {
    fileNames: ['fabric.mod.json'],
  },

  'minecraft': {
    fileNames: [
      '.mcattributes',
      '.mcdefinitions',
      '.mcignore',
    ],
    fileExtensions: [
      'mcfunction',
      'mcmeta',
      'mcr',
      'mca',
      'mcgame',
      'mclevel',
      'mcworld',
      'mine',
      'mus',
      'mcstructure',
      'mcpack',
      'mcaddon',
      'mctemplate',
      'mcproject',
    ],
  },

  'mint': {
    fileExtensions: ['mint'],
  },

  'mist': {
    fileExtensions: [
      'mist.js',
      'mist.ts',
      'mist.jsx',
      'mist.tsx',
    ],
  },

  'mjml': {
    fileExtensions: ['mjml'],
    fileNames: ['.mjmlconfig'],
  },

  'mocha': {
    fileNames: [
      'mocha.opts',
      '.mocharc.yml',
      '.mocharc.yaml',
      '.mocharc.js',
      '.mocharc.json',
      '.mocharc.jsonc',
    ],
  },

  'modernizr': {
    fileNames: [
      '.modernizrrc',
      '.modernizrrc.js',
      '.modernizrrc.json',
    ],
  },

  'mojo': {
    fileExtensions: ['mojo', '🔥'],
  },

  'moonrepo': {
    fileNames: ['moon.yml', 'moon.yaml'],
  },

  'moonscript': {
    fileExtensions: ['moon'],
  },

  'moonwave': {
    fileNames: ['moonwave.toml'],
  },

  'mrpack': {
    fileExtensions: ['mrpack'],
  },

  'ms-excel': {
    fileExtensions: [
      'xlsx',
      'xlsm',
      'xls',
      'xlsb',
      'xltx',
      'xltm',
      'xlt',
      'ods',
    ],
  },

  'ms-powerpoint': {
    fileExtensions: [
      'pptx',
      'ppt',
      'pptm',
      'potx',
      'potm',
      'ppsx',
      'ppsm',
      'pps',
      'ppam',
      'ppa',
    ],
  },

  'ms-word': {
    fileExtensions: [
      'doc',
      'docm',
      'docx',
      'dotm',
      'dotx',
      'rtf',
      'odt',
    ],
  },

  'msbuild': {
    fileNames: [
      'directory.build.props',
      'directory.build.rsp',
      'directory.build.targets',
      'directory.packages.props',
    ],
  },

  'mxml': {
    fileExtensions: ['mxml'],
  },

  'nano-staged': {
    fileNames: [
      '.nano-staged.js',
      'nano-staged.js',
      '.nano-staged.cjs',
      'nano-staged.cjs',
      '.nano-staged.mjs',
      'nano-staged.mjs',
      '.nano-staged.json',
      'nano-staged.json',
      '.nanostagedrc',
    ],
  },

  'nativescript': {
    fileNames: [
      'nativescript.config.ts',
      'nativescript.config.js',
    ],
  },

  'ndst': {
    fileExtensions: [
      'ndst.yml',
      'ndst.yaml',
      'ndst.json',
    ],
  },

  'nest-module': {
    fileExtensions: [
      'module.ts',
      'module.js',
    ],
  },

  'nest': {
    fileNames: [
      'nest-cli.json',
      '.nest-cli.json',
      'nestconfig.json',
      '.nestconfig.json',
    ],
  },

  'netlify': {
    fileNames: [
      'netlify.json',
      'netlify.yml',
      'netlify.yaml',
      'netlify.toml',
    ],
  },

  'next': {
    fileNames: [
      'next.config.js',
      'next.config.mjs',
      'next.config.ts',
      'next.config.mts',
    ],
  },

  'nextflow': {
    fileExtensions: ['nf'],
  },

  'nginx': {
    fileNames: ['nginx.conf'],
    fileExtensions: [
      'nginx',
      'nginxconf',
      'nginxconfig',
    ],
  },

  'ngrx-actions': {
    fileExtensions: ['actions.ts'],
  },

  'ngrx-effects': {
    fileExtensions: ['effects.ts'],
  },

  'ngrx-entity': {
    fileNames: ['.entity'],
  },

  'ngrx-reducer': {
    fileExtensions: [
      'reducer.ts',
      'rootReducer.ts',
    ],
  },

  'ngrx-selectors': {
    fileExtensions: ['selectors.ts'],
  },

  'ngrx-state': {
    fileExtensions: ['state.ts'],
  },

  'nim': {
    languageIds: [
      'nim',
      'nimble',
    ],
    fileExtensions: [
      'nim',
      'nimble',
    ],
  },

  'ninja': {
    fileExtensions: ['ninja'],
  },

  'nix-lock': {
    fileNames: ['flake.lock'],
  },

  'nix': {
    languageIds: ['nix'],
    fileExtensions: ['nix'],
  },

  'nodemon': {
    fileNames: [
      'nodemon.json',
      'nodemon-debug.json',
    ],
  },

  'npm-ignore': {
    fileNames: ['.npmignore'],
  },

  'npm-lock': {
    fileNames: ['package-lock.json'],
  },

  'npm': {
    fileNames: ['.npmrc'],
  },

  'nuget': {
    fileNames: [
      'nuget.config',
      '.nuspec',
      'nuget.exe',
    ],
    fileExtensions: ['nupkg'],
  },

  'nunjucks': {
    languageIds: ['nunjucks'],
    fileExtensions: [
      'njk',
      'nunjucks',
    ],
  },

  'nuxt-ignore': {
    fileNames: ['.nuxtignore'],
  },

  'nuxt': {
    fileNames: [
      '.nuxtrc',
      'nuxt.config.js',
      'nuxt.config.ts',
    ],
  },

  'nx-ignore': {
    fileNames: ['.nxignore'],
  },

  'nx': {
    fileNames: ['nx.json'],
  },

  'objective-cpp': {
    fileExtensions: ['mm'],
  },

  'ocaml': {
    fileExtensions: [
      'ml',
      'mli',
      'cmx',
    ],
  },

  'odin': {
    languageIds: ['odin'],
    fileExtensions: ['odin'],
  },

  'ollama': {
    fileNames: ['Modelfile'],
  },

  'onnx': {
    fileExtensions: ['onnx'],
  },

  'opa': {
    fileExtensions: ['rego'],
  },

  'opam': {
    fileExtensions: ['opam'],
  },

  'openai': {
    fileNames: [
      'agents.md',
      'codex.md',
    ],
  },

  'openapi': {
    fileNames: [
      'openapi.json',
      'openapi.yml',
      'openapi.yaml',
    ],
    fileExtensions: [
      'openapi.json',
      'openapi.yml',
      'openapi.yaml',
    ],
  },

  'opencode': {
    fileNames: [
      'opencode.json',
      'opencode.jsonc',
    ],
  },

  'opentofu': {
    languageIds: ['opentofu'],
    fileExtensions: ['tofu', 'tofu.json'],
  },

  'org': {
    languageIds: ['org'],
    fileExtensions: ['org'],
  },

  'otne': {
    fileExtensions: ['otne'],
  },

  'oxc': {
    fileNames: [
      '.oxlintrc.json',
      '.oxlintrc.jsonc',
      '.oxfmtrc.json',
      '.oxfmtrc.jsonc',
      'oxlint.config.ts',
      'oxfmt.config.ts',
    ],
  },

  'package-json': {
    fileNames: [
      'package.json',
      '.nvmrc',
      '.esmrc',
      '.node-version',
    ],
  },

  'packship': {
    fileNames: [
      '.packshiprc',
      '.packshiprc.json',
      '.packshiprc.js',
      '.packshiprc.ts',
      'packship.config.js',
      'packship.config.ts',
      'packship.config.mjs',
      'packship.config.mts',
      'packship.config.json',
    ],
  },

  'palette': {
    fileExtensions: [
      'pal',
      'gpl',
      'act',
    ],
  },

  'panda-css': {
    fileNames: [
      'panda.config.ts',
      'panda.config.js',
      'panda.config.mjs',
      'panda.config.mts',
      'panda.config.cjs',
    ],
  },

  'parcel': {
    fileNames: ['.parcelrc'],
  },

  'parse': {
    fileNames: ['.parse.local', '.parse.project'],
  },

  'pascal': {
    fileExtensions: ['pas'],
  },

  'pawn': {
    languageIds: ['pawn'],
    fileExtensions: ['pwn', 'amx'],
  },

  'payload': {
    fileNames: [
      'payload.config.js',
      'payload.config.mjs',
      'payload.config.ts',
      'payload.config.mts',
    ],
  },

  'pdf': {
    fileExtensions: ['pdf'],
  },

  'pdm-lock': {
    fileNames: ['pdm.lock'],
  },

  'pdm': {
    fileNames: ['pdm.toml', '.pdm-python'],
  },

  'peg': {
    fileExtensions: [
      'peg',
      'cleanpeg',
      'pegjs',
      'pest',
      'gram',
    ],
  },

  'percy': {
    fileNames: ['.percy.yml'],
  },

  'perl': {
    languageIds: [
      'perl',
      'perl6',
      'raku',
    ],
    fileExtensions: [
      'pl',
      'pm',
      'pod',
      't',
      'psgi',
      'raku',
      'rakumod',
      'rakutest',
      'rakudoc',
      'nqp',
      'p6',
      'pl6',
      'pm6',
    ],
  },

  'pesde-lock': {
    fileNames: ['pesde.lock'],
  },

  'pesde': {
    fileNames: ['pesde.toml'],
  },

  'php-cs-fixer': {
    fileNames: [
      '.php_cs',
      '.php_cs.dist',
      '.php_cs.php',
      '.php_cs.dist.php',
      '.php-cs-fixer.php',
      '.php-cs-fixer.dist.php',
    ],
  },

  'php': {
    languageIds: ['php'],
    fileExtensions: ['php'],
  },

  'phpstan': {
    fileNames: ['phpstan.neon', 'phpstan.neon.dist', 'phpstan.dist.neon'],
  },

  'phpunit': {
    fileNames: [
      '.phpunit.result.cache',
      '.phpunit-watcher.yml',
      'phpunit.xml',
      'phpunit.xml.dist',
      'phpunit-watcher.yml',
      'phpunit-watcher.yml.dist',
    ],
  },

  'phrase': {
    fileNames: [
      '.phrase.yml',
      '.phraseapp.yml',
      '.phrase.yaml',
      '.phraseapp.yaml',
    ],
  },

  'phtml': {
    fileExtensions: ['phtml'],
  },

  'pinejs': {
    fileExtensions: ['pine'],
  },

  'pipeline': {
    fileExtensions: ['pipeline'],
  },

  'pixi-lock': {
    fileNames: ['pixi.lock'],
  },

  'pixi': {
    fileNames: ['pixi.toml'],
  },

  'pkl': {
    fileNames: [
      'PklProject',
      'PklProject.deps.json',
    ],
    fileExtensions: ['pkl'],
  },

  'plantuml': {
    fileExtensions: ['pu', 'puml', 'plantuml'],
  },

  'plastic': {
    fileNames: [
      'plastic.branchexplorer',
      'plastic.selector',
      'plastic.wktree',
      'plastic.workspace',
      'plastic.workspaces',
    ],
  },

  'playwright': {
    fileNames: [
      'playwright.config.js',
      'playwright.config.mjs',
      'playwright.config.ts',
      'playwright.config.base.js',
      'playwright.config.base.mjs',
      'playwright.config.base.ts',
      'playwright-ct.config.js',
      'playwright-ct.config.mjs',
      'playwright-ct.config.ts',
    ],
  },

  'plop': {
    fileNames: [
      'plopfile.js',
      'plopfile.cjs',
      'plopfile.mjs',
      'plopfile.ts',
    ],
  },

  'pnpm-lock': {
    fileNames: ['pnpm-lock.yaml'],
  },

  'pnpm': {
    fileNames: [
      'pnpm-workspace.yaml',
      '.pnpmfile.cjs',
    ],
  },

  'poetry-lock': {
    fileNames: ['poetry.lock'],
  },

  'postcss': {
    languageIds: ['postcss'],
    fileExtensions: [
      'pcss',
      'sss',
    ],
    fileNames: [
      'postcss.config.js',
      'postcss.config.cjs',
      'postcss.config.mjs',
      'postcss.config.ts',
      'postcss.config.cts',
      'postcss.config.mts',
      '.postcssrc.js',
      '.postcssrc.cjs',
      '.postcssrc.ts',
      '.postcssrc.cts',
      '.postcssrc',
      '.postcssrc.json',
      '.postcssrc.yaml',
      '.postcssrc.yml',
    ],
  },

  'posthtml': {
    fileNames: [
      'posthtml.config.js',
      '.posthtmlrc.js',
      '.posthtmlrc',
      '.posthtmlrc.json',
      '.posthtmlrc.yml',
    ],
  },

  'powershell': {
    languageIds: ['powershell'],
    fileExtensions: [
      'ps1',
      'psm1',
      'psd1',
      'ps1xml',
      'psc1',
      'pssc',
    ],
  },

  'pre-commit': {
    fileNames: [
      '.pre-commit-config.yaml',
      '.pre-commit-hooks.yaml',
    ],
  },

  'premake': {
    fileNames: [
      'premake4.lua',
      'premake5.lua',
      'premake.lua',
    ],
  },

  'prettier-ignore': {
    fileNames: ['.prettierignore'],
  },

  'prettier': {
    fileNames: [
      '.prettierrc',
      '.prettierrc.json',
      '.prettierrc.yml',
      '.prettierrc.yaml',
      '.prettierrc.json5',
      '.prettierrc.js',
      'prettier.config.js',
      '.prettierrc.ts',
      'prettier.config.ts',
      '.prettierrc.mjs',
      'prettier.config.mjs',
      '.prettierrc.mts',
      'prettier.config.mts',
      '.prettierrc.cjs',
      'prettier.config.cjs',
      '.prettierrc.cts',
      'prettier.config.cts',
      '.prettierrc.toml',
    ],
  },

  'prisma': {
    fileNames: [
      'prisma.config.ts',
      'prisma.config.js',
      'prisma.config.cts',
      'prisma.config.cjs',
      'prisma.config.mts',
      'prisma.config.mjs',
      'prisma.yml',
    ],
    fileExtensions: ['prisma'],
  },

  'processing': {
    languageIds: ['processing'],
    fileExtensions: ['pde'],
  },

  'prolog': {
    languageIds: ['prolog'],
    fileExtensions: [
      'p',
      'pro',
    ],
  },

  'prompt': {
    fileExtensions: [
      'prompt.md',
      'prompts.md',
    ],
  },

  'properties': {
    languageIds: [
      'ini',
      'properties',
      'spring-boot-properties',
    ],
    fileExtensions: [
      'ini',
      'dlc',
      'config',
      'conf',
      'properties',
      'prop',
      'settings',
      'option',
      'props',
      'prefs',
      'sln.dotsettings',
      'sln.dotsettings.user',
      'cfg',
    ],
  },

  'proto': {
    languageIds: ['proto'],
    fileExtensions: ['proto'],
  },

  'prototools': {
    fileNames: ['.prototools'],
  },

  'protractor': {
    fileNames: [
      'protractor.conf.js',
      'protractor.conf.ts',
      'protractor.conf.coffee',
      'protractor.config.js',
      'protractor.config.ts',
    ],
  },

  'pug': {
    languageIds: ['jade'],
    fileExtensions: [
      'jade',
      'pug',
    ],
    fileNames: [
      '.pug-lintrc',
      '.pug-lintrc.js',
      '.pug-lintrc.json',
    ],
  },

  'puppet': {
    languageIds: ['puppet'],
    fileExtensions: ['pp', 'epp'],
  },

  'puppeteer': {
    fileNames: [
      '.puppeteerrc.cjs,',
      '.puppeteerrc.js,',
      '.puppeteerrc',
      '.puppeteerrc.json,',
      '.puppeteerrc.yaml,',
      'puppeteer.config.js',
      'puppeteer.config.cjs',
    ],
  },

  'purescript': {
    fileExtensions: [
      'pure',
      'purs',
    ],
  },

  'python-compiled': {
    fileExtensions: [
      'pyc',
      'pyo',
      'pyd',
    ],
  },

  'python-config': {
    fileNames: [
      'pyproject.toml',
      'requirements.txt',
      'requirements-dev.txt',
      'requirements-test.txt',
      '.python-version',
    ],
  },

  'python-misc': {
    fileExtensions: ['whl'],
    fileNames: [
      'pipfile',
      'manifest.in',
      'pylintrc',
      '.pylintrc',
    ],
  },

  'python': {
    languageIds: ['python'],
    fileExtensions: ['py'],
  },

  'pytorch': {
    fileExtensions: [
      'pt',
      'pth',
      'pwf',
    ],
  },

  'qsharp': {
    fileExtensions: ['qs'],
  },

  'quarto': {
    fileExtensions: ['qmd'],
  },

  'quasar': {
    fileNames: ['quasar.conf.js', 'quasar.config.js'],
  },

  'quokka': {
    fileExtensions: [
      'quokka.js',
      'quokka.ts',
      'quokka.jsx',
      'quokka.tsx',
    ],
  },

  'qwik': {
    fileNames: ['qwik.config.ts'],
  },

  'r': {
    languageIds: [
      'r',
      'rsweave',
    ],
    fileExtensions: [
      'r',
    ],
    fileNames: ['.rhistory'],
  },

  'racket': {
    fileExtensions: ['rkt'],
  },

  'raml': {
    fileExtensions: ['raml'],
  },

  'razor': {
    languageIds: [
      'razor',
      'aspnetcorerazor',
    ],
    fileExtensions: [
      'cshtml',
      'vbhtml',
    ],
  },

  'rbxmk': {
    fileExtensions: [
      'rbxmk.lua',
      'rbxmk.luau',
    ],
  },

  'rc': {
    fileExtensions: ['rc'],
  },

  'rdata': {
    fileExtensions: ['rdata'],
  },

  'readme': {
    fileNames: [
      'readme.md',
      'readme.rst',
      'readme.txt',
      'readme',
    ],
  },

  'reason': {
    languageIds: [
      'reason',
      'reason_lisp',
    ],
    fileExtensions: [
      're',
      'rei',
    ],
  },

  'red': {
    fileExtensions: ['red'],
  },

  'redux-action': {
    fileNames: [
      'action.js',
      'actions.js',
      'action.ts',
      'actions.ts',
    ],
    fileExtensions: [
      'action.js',
      'actions.js',
      'action.ts',
    ],
  },

  'redux-reducer': {
    fileNames: [
      'reducer.js',
      'reducers.js',
      'reducer.ts',
      'reducers.ts',
    ],
    fileExtensions: [
      'reducer.js',
      'reducers.js',
      'reducers.ts',
    ],
  },

  'redux-selector': {
    fileNames: [
      'selector.js',
      'selectors.js',
      'selector.ts',
      'selectors.ts',
    ],
    fileExtensions: [
      'selector.js',
      'selectors.js',
      'selector.ts',
    ],
  },

  'redux-store': {
    fileNames: [
      'store.js',
      'store.ts',
    ],
    fileExtensions: [
      'store.js',
      'store.ts',
    ],
  },

  'redwood': {
    fileNames: ['redwood.toml'],
  },

  'regedit': {
    fileExtensions: ['reg'],
  },

  'release': {
    fileNames: ['.goreleaser.yaml'],
  },

  'remark': {
    fileNames: [
      '.remarkrc',
      '.remarkrc.cjs',
      '.remarkrc.js',
      '.remarkrc.json',
      '.remarkrc.mjs',
      '.remarkrc.yaml',
      '.remarkrc.yml',
      '.remarkignore',
    ],
  },

  'remix': {
    fileNames: [
      'remix.config.js',
      'remix.config.ts',
    ],
  },

  'renovate': {
    fileNames: [
      '.renovaterc',
      '.renovaterc.json',
      'renovate-config.json',
      'renovate.json',
      'renovate.json5',
    ],
  },

  'replit': {
    fileNames: ['.replit'],
  },

  'rescript-interface': {
    fileExtensions: ['resi'],
  },

  'rescript': {
    languageIds: ['rescript'],
    fileExtensions: ['res'],
  },

  'restql': {
    fileExtensions: ['rql', 'restql'],
  },

  'riot': {
    languageIds: ['riot'],
    fileExtensions: ['riot'],
  },

  'rmd': {
    fileExtensions: ['rmd'],
  },

  'roadmap': {
    fileNames: [
      'roadmap.md',
      'roadmap.txt',
      'timeline.md',
      'timeline.txt',
      'milestones.md',
      'milestones.txt',
    ],
  },

  'roblox': {
    fileExtensions: ['rbxl', 'rbxlx', 'rbxm', 'rbxmx'],
  },

  'robot': {
    fileExtensions: ['robot'],
  },

  'robots': {
    fileNames: ['robots.txt'],
  },

  'rocket': {
    fileNames: ['rocket.toml'],
  },

  'rojo': {
    fileNames: ['rojo.json', 'default.project.json'],
  },

  'rokit': {
    fileNames: ['rokit.toml'],
  },

  'rollup': {
    fileNames: [
      'rollup.config.js',
      'rollup.config.mjs',
      'rollup.config.ts',
      'rollup-config.js',
      'rollup-config.mjs',
      'rollup-config.ts',
      'rollup.config.common.js',
      'rollup.config.common.mjs',
      'rollup.config.common.ts',
      'rollup.config.base.js',
      'rollup.config.base.mjs',
      'rollup.config.base.ts',
      'rollup.config.prod.js',
      'rollup.config.prod.mjs',
      'rollup.config.prod.ts',
      'rollup.config.dev.js',
      'rollup.config.dev.mjs',
      'rollup.config.dev.ts',
      'rollup.config.prod.vendor.js',
      'rollup.config.prod.vendor.mjs',
      'rollup.config.prod.vendor.ts',
    ],
  },

  'rome': {
    fileNames: ['rome.json'],
  },

  'routing': {
    fileNames: [
      'router.js',
      'router.jsx',
      'router.ts',
      'router.tsx',
      'route.js',
      'route.jsx',
      'route.ts',
      'route.tsx',
      'routes.js',
      'routes.jsx',
      'routes.ts',
      'routes.tsx',
    ],
    fileExtensions: [
      'routing.ts',
      'routing.tsx',
      'routing.js',
      'routing.jsx',
      'route.ts',
      'route.tsx',
      'route.js',
      'route.jsx',
      'routes.ts',
      'routes.tsx',
      'routes.js',
      'routes.jsx',
    ],
  },

  'rproj': {
    fileExtensions: ['rproj'],
  },

  'rsml': {
    fileExtensions: ['rsml'],
  },

  'rspec': {
    fileNames: ['.rspec'],
  },

  'rstack': {
    fileNames: [
      'rslint.json',
      'rslint.jsonc',
    ],
  },

  'rubocop': {
    fileNames: ['.rubocop.yml', '.rubocop-todo.yml', '.rubocop_todo.yml'],
  },

  'ruby-gem-lock': {
    fileNames: ['gemfile.lock'],
  },

  'ruby-gem': {
    fileNames: ['gemfile'],
  },

  'ruby': {
    languageIds: ['ruby'],
    fileExtensions: [
      'rb',
      'erb',
      'rbs',
    ],
    fileNames: ['.ruby-version'],
  },

  'ruff': {
    fileNames: ['ruff.toml', '.ruff.toml'],
  },

  'rust-config': {
    fileNames: [
      'rustfmt.toml',
      '.rustfmt.toml',
      'rust-toolchain.toml',
      'clippy.toml',
    ],
  },

  'rust': {
    languageIds: ['rust'],
    fileExtensions: [
      'rs',
      'ron',
    ],
  },

  'salesforce': {
    fileExtensions: ['cls'],
  },

  'salt': {
    fileExtensions: ['sls'],
  },

  'san': {
    fileExtensions: ['san'],
  },

  'sas': {
    fileExtensions: [
      'sas',
      'sas7bdat',
      'sashdat',
      'astore',
      'ast',
      'sast',
    ],
  },

  'sass': {
    languageIds: [
      'sass',
      'scss',
    ],
    fileExtensions: [
      'scss',
      'sass',
    ],
  },

  'sbt': {
    fileExtensions: ['sbt'],
  },

  'scala': {
    languageIds: ['scala'],
    fileExtensions: [
      'scala',
      'sc',
    ],
  },

  'scheme': {
    fileExtensions: ['scm'],
  },

  'scons': {
    fileNames: [
      'sconstruct',
      'sconscript',
      'scsub',
    ],
  },

  'screwdriver': {
    fileNames: [
      'screwdriver.yaml',
      'screwdriver.yml',
    ],
  },

  'search': {
    languageIds: ['search-result'],
    fileExtensions: ['code-search'],
  },

  'security': {
    fileNames: [
      'security.md',
      'security.txt',
      'security',
    ],
  },

  'semantic-release': {
    fileNames: [
      '.releaserc',
      '.releaserc.yaml',
      '.releaserc.yml',
      '.releaserc.json',
      '.releaserc.js',
      '.releaserc.cjs',
      'release.config.js',
      'release.config.cjs',
    ],
  },

  'semgrep-ignore': {
    fileNames: ['.semgrepignore'],
  },

  'semgrep': {
    fileNames: ['semgrep.yml'],
  },

  'sentry': {
    fileNames: ['.sentryclirc'],
  },

  'sequelize': {
    fileNames: ['.sequelizerc'],
  },

  'serverless': {
    fileNames: [
      'serverless.yml',
      'serverless.yaml',
      'serverless.json',
      'serverless.js',
      'serverless.ts',
    ],
  },

  'settings': {
    fileNames: [
      '.jshintignore',
      '.buildignore',
      '.mrconfig',
      '.yardopts',
      'manifest.mf',
      '.clang-format',
      '.clang-format-ignore',
      '.clang-tidy',
      '.conf',
      'compile_flags.txt',
    ],
    fileExtensions: [
      'cnf',
      'tool-versions',
      'directory',
      'mak',
      'npmrc',
      'repo',
    ],
  },

  'shader': {
    languageIds: [
      'hlsl',
      'glsl',
      'wgsl',
    ],
    fileExtensions: [
      'glsl',
      'vert',
      'tesc',
      'tese',
      'geom',
      'frag',
      'comp',
      'vert.glsl',
      'tesc.glsl',
      'tese.glsl',
      'geom.glsl',
      'frag.glsl',
      'comp.glsl',
      'vertex.glsl',
      'geometry.glsl',
      'fragment.glsl',
      'compute.glsl',
      'ts.glsl',
      'gs.glsl',
      'vs.glsl',
      'fs.glsl',
      'shader',
      'vertexshader',
      'fragmentshader',
      'geometryshader',
      'computeshader',
      'hlsl',
      'pixel.hlsl',
      'geometry.hlsl',
      'compute.hlsl',
      'tessellation.hlsl',
      'px.hlsl',
      'geom.hlsl',
      'comp.hlsl',
      'tess.hlsl',
      'wgsl',
    ],
  },

  'simulink': {
    fileExtensions: ['slx'],
  },

  'siyuan': {
    fileExtensions: ['sy'],
  },

  'sketch': {
    fileExtensions: ['sketch'],
  },

  'skill': {
    fileNames: ['skill.md'],
    fileExtensions: [
      'skill.md',
      'skills.md',
    ],
  },

  'slide': {
    fileExtensions: ['odp'],
  },

  'slidesk': {
    languageIds: ['sdf'],
    fileExtensions: ['sdf', 'sdt'],
  },

  'slim': {
    languageIds: ['slim'],
    fileExtensions: ['slim'],
  },

  'slint': {
    fileExtensions: [
      'slint',
      '60',
    ],
  },

  'slug': {
    fileNames: ['.slugignore'],
  },

  'smarty': {
    languageIds: ['smarty'],
    fileExtensions: ['tpl'],
  },

  'sml': {
    fileExtensions: [
      'sml',
      'mlton',
      'mlb',
      'sig',
      'fun',
      'cm',
      'lex',
      'use',
      'grm',
    ],
  },

  'snakemake': {
    fileNames: ['Snakefile'],
    fileExtensions: [
      'smk',
      'snakemake',
    ],
  },

  'snapcraft': {
    fileNames: [
      'snapcraft.yaml',
      'snapcraft.yml',
    ],
  },

  'snowpack': {
    fileNames: [
      'snowpack.config.js',
      'snowpack.config.cjs',
      'snowpack.config.mjs',
      'snowpack.config.ts',
      'snowpack.config.cts',
      'snowpack.config.mts',
      'snowpack.deps.json',
      'snowpack.config.json',
    ],
  },

  'snyk': {
    fileNames: ['.snyk'],
  },

  'solidity': {
    languageIds: ['solidity'],
    fileExtensions: ['sol'],
  },

  'sonar-cloud': {
    fileNames: [
      'sonar-project.properties',
      '.sonarcloud.properties',
      'sonarcloud.yaml',
    ],
  },

  'sonarcloud': {
    fileNames: ['SonarQube.Analysis.xml'],
  },

  'spwn': {
    fileExtensions: ['spwn'],
  },

  'squirrel': {
    languageIds: ['squirrel'],
    fileExtensions: ['nut'],
  },

  'stackblitz': {
    fileNames: ['.stackblitzrc'],
  },

  'stan': {
    languageIds: ['stan'],
    fileExtensions: ['stan'],
  },

  'stata': {
    fileExtensions: ['ado', 'do', 'dta'],
  },

  'steadybit': {
    fileNames: [
      '.steadybit.yml',
      'steadybit.yml',
      '.steadybit.yaml',
      'steadybit.yaml',
    ],
    fileExtensions: [
      'steadybit.yml',
      'steadybit.yaml',
    ],
  },

  'stencil': {
    fileNames: [
      'stencil.config.js',
      'stencil.config.ts',
    ],
  },

  'stitches': {
    fileNames: [
      'stitches.config.js',
      'stitches.config.ts',
    ],
  },

  'storybook-svelte': {
    fileExtensions: [
      'story.svelte',
      'stories.svelte',
    ],
  },

  'storybook-vue': {
    fileExtensions: [
      'story.vue',
      'stories.vue',
    ],
  },

  'storybook': {
    fileExtensions: [
      'stories.js',
      'stories.jsx',
      'stories.mdx',
      'story.js',
      'story.jsx',
      'stories.ts',
      'stories.tsx',
      'story.ts',
      'story.tsx',
      'story.mdx',
    ],
  },

  'stryker': {
    fileNames: [
      'stryker.conf.json',
      'stryker.conf.js',
      'stryker.conf.cjs',
      'stryker.conf.mjs',
      '.stryker.conf.json',
      '.stryker.conf.js',
      '.stryker.conf.cjs',
      '.stryker.conf.mjs',
      'stryker.config.json',
      'stryker.config.js',
      'stryker.config.mjs',
      'stryker.config.cjs',
      '.stryker.config.json',
      '.stryker.config.js',
      '.stryker.config.mjs',
      '.stryker.config.cjs',
    ],
  },

  'stylable': {
    fileExtensions: ['st.css'],
  },

  'stylelint-ignore': {
    fileNames: [
      '.stylelintignore',
      '.stylelintcache',
    ],
  },

  'stylelint': {
    fileNames: [
      '.stylelintrc',
      'stylelint.config.js',
      'stylelint.config.ts',
      'stylelint.config.cjs',
      'stylelint.config.cts',
      'stylelint.config.mjs',
      'stylelint.config.mts',
      '.stylelintrc.json',
      '.stylelintrc.yaml',
      '.stylelintrc.yml',
      '.stylelintrc.js',
      '.stylelintrc.ts',
      '.stylelintrc.cjs',
      '.stylelintrc.cts',
      '.stylelintrc.mjs',
      '.stylelintrc.mts',
    ],
  },

  'stylua-ignore': {
    fileNames: ['.styluaignore'],
  },

  'stylua': {
    fileNames: ['stylua.toml'],
  },

  'stylus': {
    fileExtensions: ['styl'],
  },

  'sublime': {
    fileExtensions: [
      'sublime-project',
      'sublime-workspace',
    ],
  },

  'subtitles': {
    fileExtensions: [
      'srt',
      'ssa',
      'ttml',
      'sbv',
      'dfxp',
      'vtt',
      'sub',
      'ass',
    ],
  },

  'super-collider': {
    fileExtensions: ['scd'],
  },

  'svelte_js': {
    fileExtensions: [
      'svelte.js',
    ],
  },

  'svelte_ts': {
    fileExtensions: [
      'svelte.ts',
    ],
  },

  'svelte-config': {
    fileNames: [
      'svelte.config.js',
      'svelte.config.ts',
      'svelte.config.cjs',
      'svelte.config.mjs',
    ],
  },

  'svelte': {
    languageIds: ['svelte'],
    fileExtensions: ['svelte'],
  },

  'svg': {
    languageIds: ['svg'],
    fileExtensions: ['svg'],
  },

  'svgo': {
    fileNames: [
      'svgo.config.js',
      'svgo.config.cjs',
      'svgo.config.mjs',
    ],
  },

  'swagger': {
    fileExtensions: ['swagger.json', 'swagger.yml', 'swagger.yaml'],
    fileNames: ['swagger.json', 'swagger.yml', 'swagger.yaml'],
  },

  'sway': {
    fileExtensions: ['sw'],
  },

  'swc': {
    fileExtensions: ['swcrc'],
  },

  'swift': {
    languageIds: ['swift'],
    fileExtensions: ['swift'],
  },

  'swiftformat': {
    fileNames: ['.swiftformat'],
  },

  'symlink': {
    fileNames: ['symlink'],
    fileExtensions: ['lnk'],
  },

  'syncpack': {
    fileNames: [
      '.syncpackrc',
      'syncpackrc.json',
      '.syncpackrc.yaml',
      '.syncpackrc.yml',
      '.syncpackrc.js',
      '.syncpackrc.cjs',
      'syncpack.config.js',
      'syncpack.config.cjs',
    ],
  },

  'tailwind': {
    fileNames: [
      'tailwind.js',
      'tailwind.ts',
      'tailwind.config.js',
      'tailwind.config.cjs',
      'tailwind.config.mjs',
      'tailwind.config.ts',
      'tailwind.config.cts',
      'tailwind.config.mts',
    ],
  },

  'taskfile': {
    fileNames: [
      'taskfile.yml',
      'taskfile.yaml',
      'taskfile.dist.yml',
      'taskfile.dist.yaml',
      '.taskrc.yml',
      '.taskrc.yaml',
    ],
  },

  'tauri-ignore': {
    fileNames: ['.taurignore'],
  },

  'tauri': {
    fileNames: [
      'tauri.conf.json',
      'tauri.conf.json5',
      'tauri.config.json',
      'tauri.linux.conf.json',
      'tauri.windows.conf.json',
      'tauri.macos.conf.json',
      'Tauri.toml',
    ],
    fileExtensions: ['tauri'],
  },

  'taze': {
    fileNames: [
      '.tazerc',
      '.tazerc.json',
    ],
  },

  'tcl': {
    fileExtensions: ['tcl'],
  },

  'teal': {
    fileExtensions: ['tl'],
  },

  'template': {
    fileExtensions: ['template'],
  },

  'terraform': {
    languageIds: ['terraform'],
    fileExtensions: [
      'tf',
      'tf.json',
      'tfvars',
      'tfstate',
      'tfbackend',
    ],
  },

  'test-js': {
    fileExtensions: [
      'cjs.snap',
      'mjs.snap',
    ],
  },

  'test-jsx': {
    fileExtensions: [
      'spec-d.tsx',
      'test-d.tsx',
    ],
  },

  'test-ts': {
    fileExtensions: [
      'cts.snap',
      'mts.snap',
    ],
  },

  'tex': {
    fileExtensions: [
      'clo',
      'latex',
      'aux',
      'tikz',
      'synctex',
      'synctex.gz',
    ],
  },

  'text': {
    languageIds: ['plaintext'],
    fileExtensions: ['txt'],
  },

  'textlint': {
    fileNames: [
      '.textlintrc',
      '.textlintrc.js',
      '.textlintrc.json',
      '.textlintrc.yml',
      '.textlintrc.yaml',
    ],
  },

  'tilt': {
    fileNames: ['tiltfile'],
  },

  'tldraw': {
    fileExtensions: ['tldr'],
  },

  'tobi': {
    fileExtensions: ['tobi'],
  },

  'tobimake': {
    fileNames: ['.tobimake'],
  },

  'toc': {
    fileExtensions: ['toc'],
  },

  'todo': {
    fileExtensions: ['todo'],
    fileNames: [
      'todo.md',
      'todos.md',
    ],
  },

  'toml': {
    languageIds: ['toml'],
    fileExtensions: ['toml'],
  },

  'toon': {
    fileExtensions: ['toon'],
  },

  'travis': {
    fileNames: ['.travis.yml'],
  },

  'tree': {
    fileExtensions: ['tree'],
  },

  'tsconfig': {
    fileNames: [
      'tsconfig.renderer.json',
      'tsconfig.server.json',
      'tsconfig.client.json',
      'tsconfig.declaration.json',
      'tsconfig.dev.json',
      'tsconfig.prod.json',
    ],
  },

  'tsdoc': {
    fileNames: ['tsdoc.json'],
  },

  'tsdown': {
    fileNames: [
      'tsdown.config.ts',
      'tsdown.config.mts',
      'tsdown.config.cts',
      'tsdown.config.js',
      'tsdown.config.mjs',
      'tsdown.config.cjs',
      'tsdown.config.json',
      'tsdown.config',
    ],
  },

  'tune': {
    fileNames: [
      '.env.preprod',
      '.env.prod.example',
      '.env.production.example',
      '.env.stg',
      '.env.stg.local',
      '.env.test.example',
      '.vars',
      '.dev.vars',
    ],
  },

  'turbo': {
    fileNames: [
      'turbo.json',
    ],
  },

  'turborepo': {
    fileNames: ['turbo.jsonc'],
  },

  'twig': {
    languageIds: ['twig'],
    fileExtensions: ['twig'],
  },

  'twine': {
    languageIds: [
      'twee3',
      'twee3-harlowe-3',
      'twee3-chapbook-1',
      'twee3-sugarcube-2',
    ],
    fileExtensions: [
      'tw',
      'twee',
    ],
  },

  'typedoc': {
    fileNames: [
      'typedoc.js',
      'typedoc.json',
    ],
  },

  'typescript-config': {
    fileNames: [
      'tsconfig.json',
      'tsconfig.app.json',
      'tsconfig.editor.json',
      'tsconfig.spec.json',
      'tsconfig.base.json',
      'tsconfig.build.json',
      'tsconfig.eslint.json',
      'tsconfig.lib.json',
      'tsconfig.lib.prod.json',
      'tsconfig.node.json',
      'tsconfig.test.json',
      'tsconfig.e2e.json',
      'tsconfig.web.json',
      'tsconfig.webworker.json',
      'tsconfig.worker.json',
      'tsconfig.config.json',
      'tsconfig.vitest.json',
      'tsconfig.cjs.json',
      'tsconfig.esm.json',
      'tsconfig.mjs.json',
      'tsconfig.doc.json',
      'tsconfig.paths.json',
      'tsconfig.main.json',
      'tsconfig.cypress-ct.json',
      'tsconfig.components.json',
    ],
    fileExtensions: ['tsconfig.json'],
  },

  'typescript-def': {
    fileExtensions: [
      'd.ts',
      'd.cts',
      'd.mts',
    ],
  },

  'typescript-react': {
    languageIds: ['typescriptreact'],
    fileExtensions: ['tsx'],
  },

  'typescript-test': {
    fileExtensions: [
      'spec.ts',
      'spec.cts',
      'spec.mts',
      'cy.ts',
      'e2e-spec.ts',
      'e2e-spec.cts',
      'e2e-spec.mts',
      'test.ts',
      'test.cts',
      'test.mts',
      'ts.snap',

      'spec-d.ts',
      'test-d.ts',

      'spec.tsx',
      'test.tsx',
      'tsx.snap',
      'cy.tsx',
    ],
  },

  'typescript': {
    languageIds: ['typescript'],
    fileExtensions: [
      'ts',
      'cts',
      'mts',
    ],
  },

  'typst': {
    languageIds: ['typst'],
    fileExtensions: ['typ'],
    fileNames: ['typst.toml'],
  },

  'uiua': {
    fileExtensions: ['ua'],
  },

  'uml': {
    fileExtensions: [
      'iuml',
      'wsd',
    ],
  },

  'unity': {
    languageIds: ['shaderlab'],
    fileExtensions: ['unity'],
  },

  'unlicense': {
    fileNames: ['unlicense.txt'],
  },

  'unocss': {
    fileNames: [
      'uno.config.js',
      'uno.config.mjs',
      'uno.config.ts',
      'uno.config.mts',
      'unocss.config.js',
      'unocss.config.mjs',
      'unocss.config.ts',
      'unocss.config.mts',
    ],
  },

  'url': {
    fileExtensions: ['url'],
  },

  'uv': {
    fileNames: ['uv.lock'],
  },

  'v': {
    languageIds: ['v'],
    fileExtensions: ['v'],
    fileNames: [
      'vpkg.json',
      'v.mod',
    ],
  },

  'vagrant': {
    fileExtensions: ['vagrantfile'],
  },

  'vala': {
    languageIds: ['vala'],
    fileExtensions: ['vala'],
  },

  'vanilla-extract': {
    fileExtensions: ['css.ts'],
  },

  'vapi': {
    fileExtensions: ['vapi'],
  },

  'varnish': {
    fileExtensions: ['vcl'],
  },

  'vedic': {
    fileExtensions: [
      'ved',
      'veda',
      'vedic',
    ],
  },

  'velocity': {
    fileExtensions: [
      'vm',
      'fhtml',
      'vtl',
    ],
  },

  'vento': {
    fileExtensions: ['vto'],
  },

  'vercel-ignore': {
    fileNames: [
      '.vercelignore',
      '.nowignore',
    ],
  },

  'vercel': {
    fileNames: [
      'vercel.json',
      'now.json',
    ],
  },

  'verdaccio': {
    fileNames: ['verdaccio.yml'],
  },

  'verified': {
    fileExtensions: ['sigstore.json'],
  },

  'verilog': {
    fileExtensions: [
      'vhd',
      'sv',
      'svh',
    ],
  },

  'verse': {
    fileExtensions: ['verse'],
  },

  'vfl': {
    fileNames: ['.vfl'],
    fileExtensions: ['vfl'],
  },

  'vhs': {
    fileExtensions: ['tape'],
  },

  'video': {
    fileExtensions: [
      'webm',
      'mkv',
      'flv',
      'vob',
      'ogv',
      'ogg',
      'gifv',
      'avi',
      'mov',
      'qt',
      'wmv',
      'yuv',
      'rm',
      'rmvb',
      'mp4',
      'm4v',
      'mpg',
      'mp2',
      'mpeg',
      'mpe',
      'mpv',
      'm2v',
    ],
  },

  'vim': {
    languageIds: ['viml'],
    fileExtensions: [
      'vimrc',
      'gvimrc',
      'exrc',
      'vim',
      'viminfo',
    ],
  },

  'virtual': {
    fileExtensions: [
      'vdi',
      'vbox',
      'vbox-prev',
    ],
  },

  'visual-studio': {
    languageIds: [
      'testOutput',
      'vb',
    ],
    fileExtensions: [
      'csproj',
      'csproj.user',
      'vbproj',
      'vbproj.user',
      'fsproj',
      'fsproj.user',
      'ruleset',
      'sln',
      'slnf',
      'slnx',
      'suo',
      'vb',
      'vbs',
      'vcxitems',
      'vcxitems.filters',
      'vcxproj',
      'vcxproj.filters',
    ],
  },

  'visualstudio': {
    fileNames: ['.vsconfig'],
    fileExtensions: [
      'wixproj',
      'bas',
      'vba',
    ],
  },

  'vital': {
    fileExtensions: [
      'vital',
      'vitalbank',
      'vitallfo',
      'vitalskin',
      'vitaltable',
      'vitaltheme',
    ],
  },

  'vite': {
    fileNames: [
      'vite.config.js',
      'vite.config.mjs',
      'vite.config.cjs',
      'vite.config.ts',
      'vite.config.cts',
      'vite.config.mts',
    ],
  },

  'vitest': {
    fileNames: [
      'vitest.config.ts',
      'vitest.config.mts',
      'vitest.config.cts',
      'vitest.config.js',
      'vitest.config.mjs',
      'vitest.config.cjs',
      'vitest.workspace.js',
      'vitest.workspace.ts',
      'vitest.workspace.json',
    ],
  },

  'vs-codium': {
    fileNames: [
      '.vscodium.json',
    ],
  },

  'vscode-ignore': {
    fileNames: ['.vscodeignore'],
  },

  'vscode': {
    fileExtensions: [
      'vsixmanifest',
      'vsix',
      'code-workplace',
      'code-workspace',
      'code-profile',
      'code-snippets',
    ],
  },

  'vue-config': {
    fileNames: [
      'vue.config.js',
      'vue.config.cjs',
      'vue.config.mjs',
      'vue.config.ts',
      'vue.config.cts',
      'vue.config.mts',
      '.vuerc',
    ],
  },

  'vue': {
    languageIds: ['vue'],
    fileExtensions: ['vue'],
  },

  'wakatime': {
    fileNames: ['.wakatime-project'],
    fileExtensions: ['wakatime-project'],
  },

  'wallaby': {
    fileNames: [
      'wallaby.js',
      'wallaby.conf.js',
    ],
  },

  'wally': {
    fileNames: ['wally.toml', 'wally.lock'],
  },

  'warp': {
    fileNames: ['warp.md'],
  },

  'watchman': {
    fileNames: [
      '.watchmanconfig',
    ],
  },

  'web-assembly': {
    fileExtensions: [
      'wat',
      'wasm',
    ],
  },

  'webhint': {
    fileNames: ['.hintrc'],
  },

  'webpack': {
    fileNames: [
      'webpack.js',
      'webpack.cjs',
      'webpack.mjs',
      'webpack.ts',
      'webpack.cts',
      'webpack.mts',
      'webpack.base.js',
      'webpack.base.cjs',
      'webpack.base.mjs',
      'webpack.base.ts',
      'webpack.base.cts',
      'webpack.base.mts',
      'webpack.config.js',
      'webpack.config.cjs',
      'webpack.config.mjs',
      'webpack.config.ts',
      'webpack.config.cts',
      'webpack.config.mts',
      'webpack.common.js',
      'webpack.common.cjs',
      'webpack.common.mjs',
      'webpack.common.ts',
      'webpack.common.cts',
      'webpack.common.mts',
      'webpack.config.common.js',
      'webpack.config.common.cjs',
      'webpack.config.common.mjs',
      'webpack.config.common.ts',
      'webpack.config.common.cts',
      'webpack.config.common.mts',
      'webpack.config.common.babel.js',
      'webpack.config.common.babel.ts',
      'webpack.dev.js',
      'webpack.dev.cjs',
      'webpack.dev.mjs',
      'webpack.dev.ts',
      'webpack.dev.cts',
      'webpack.dev.mts',
      'webpack.development.js',
      'webpack.development.cjs',
      'webpack.development.mjs',
      'webpack.development.ts',
      'webpack.development.cts',
      'webpack.development.mts',
      'webpack.config.dev.js',
      'webpack.config.dev.cjs',
      'webpack.config.dev.mjs',
      'webpack.config.dev.ts',
      'webpack.config.dev.cts',
      'webpack.config.dev.mts',
      'webpack.config.dev.babel.js',
      'webpack.config.dev.babel.ts',
      'webpack.config.main.js',
      'webpack.config.renderer.ts',
      'webpack.mix.js',
      'webpack.mix.cjs',
      'webpack.mix.mjs',
      'webpack.mix.ts',
      'webpack.mix.cts',
      'webpack.mix.mts',
      'webpack.prod.js',
      'webpack.prod.cjs',
      'webpack.prod.mjs',
      'webpack.prod.ts',
      'webpack.prod.cts',
      'webpack.prod.mts',
      'webpack.prod.config.js',
      'webpack.prod.config.cjs',
      'webpack.prod.config.mjs',
      'webpack.prod.config.ts',
      'webpack.prod.config.cts',
      'webpack.prod.config.mts',
      'webpack.production.js',
      'webpack.production.cjs',
      'webpack.production.mjs',
      'webpack.production.ts',
      'webpack.production.cts',
      'webpack.production.mts',
      'webpack.server.js',
      'webpack.server.cjs',
      'webpack.server.mjs',
      'webpack.server.ts',
      'webpack.server.cts',
      'webpack.server.mts',
      'webpack.client.js',
      'webpack.client.cjs',
      'webpack.client.mjs',
      'webpack.client.ts',
      'webpack.client.cts',
      'webpack.client.mts',
      'webpack.config.server.js',
      'webpack.config.server.cjs',
      'webpack.config.server.mjs',
      'webpack.config.server.ts',
      'webpack.config.server.cts',
      'webpack.config.server.mts',
      'webpack.config.client.js',
      'webpack.config.client.cjs',
      'webpack.config.client.mjs',
      'webpack.config.client.ts',
      'webpack.config.client.cts',
      'webpack.config.client.mts',
      'webpack.config.production.babel.js',
      'webpack.config.production.babel.ts',
      'webpack.config.prod.babel.js',
      'webpack.config.prod.babel.cjs',
      'webpack.config.prod.babel.mjs',
      'webpack.config.prod.babel.ts',
      'webpack.config.prod.babel.cts',
      'webpack.config.prod.babel.mts',
      'webpack.config.prod.js',
      'webpack.config.prod.cjs',
      'webpack.config.prod.mjs',
      'webpack.config.prod.ts',
      'webpack.config.prod.cts',
      'webpack.config.prod.mts',
      'webpack.config.production.js',
      'webpack.config.production.cjs',
      'webpack.config.production.mjs',
      'webpack.config.production.ts',
      'webpack.config.production.cts',
      'webpack.config.production.mts',
      'webpack.config.staging.js',
      'webpack.config.staging.cjs',
      'webpack.config.staging.mjs',
      'webpack.config.staging.ts',
      'webpack.config.staging.cts',
      'webpack.config.staging.mts',
      'webpack.config.babel.js',
      'webpack.config.babel.ts',
      'webpack.config.base.babel.js',
      'webpack.config.base.babel.ts',
      'webpack.config.base.js',
      'webpack.config.base.cjs',
      'webpack.config.base.mjs',
      'webpack.config.base.ts',
      'webpack.config.base.cts',
      'webpack.config.base.mts',
      'webpack.config.staging.babel.js',
      'webpack.config.staging.babel.ts',
      'webpack.config.coffee',
      'webpack.config.test.js',
      'webpack.config.test.cjs',
      'webpack.config.test.mjs',
      'webpack.config.test.ts',
      'webpack.config.test.cts',
      'webpack.config.test.mts',
      'webpack.config.vendor.js',
      'webpack.config.vendor.cjs',
      'webpack.config.vendor.mjs',
      'webpack.config.vendor.ts',
      'webpack.config.vendor.cts',
      'webpack.config.vendor.mts',
      'webpack.config.vendor.production.js',
      'webpack.config.vendor.production.cjs',
      'webpack.config.vendor.production.mjs',
      'webpack.config.vendor.production.ts',
      'webpack.config.vendor.production.cts',
      'webpack.config.vendor.production.mts',
      'webpack.test.js',
      'webpack.test.cjs',
      'webpack.test.mjs',
      'webpack.test.ts',
      'webpack.test.cts',
      'webpack.test.mts',
      'webpack.dist.js',
      'webpack.dist.cjs',
      'webpack.dist.mjs',
      'webpack.dist.ts',
      'webpack.dist.cts',
      'webpack.dist.mts',
      'webpackfile.js',
      'webpackfile.cjs',
      'webpackfile.mjs',
      'webpackfile.ts',
      'webpackfile.cts',
      'webpackfile.mts',
    ],
  },

  'wepy': {
    fileExtensions: ['wpy'],
  },

  'werf': {
    fileNames: [
      'werf.yaml',
      'werf.yml',
      'werf-giterminism.yaml',
      'werf-giterminism.yml',
      'werf-includes.lock',
      'werf-includes.yaml',
      'werf-includes.yml',
    ],
  },

  'windi': {
    fileNames: [
      'windi.config.js',
      'windi.config.cjs',
      'windi.config.ts',
      'windi.config.cts',
      'windi.config.json',
    ],
    fileExtensions: ['windi'],
  },

  'windsurf': {
    fileNames: ['.windsurfrules'],
  },

  'wolfram': {
    fileExtensions: [
      'wl',
    ],
  },

  'wolframlanguage': {
    fileExtensions: ['wls'],
  },

  'workflow': {
    languageIds: ['github-actions-workflow'],
  },

  'wrangler': {
    fileNames: [
      'wrangler.toml',
      'wrangler.json',
      'wrangler.jsonc',
    ],
  },

  'wxt': {
    fileNames: [
      'wxt.config.js',
      'wxt.config.ts',
    ],
  },

  'xaml': {
    fileExtensions: [
      'xaml',
      'axaml',
    ],
  },

  'xcode': {
    fileExtensions: [
      'xcsettings',
      'xcworkspacedata',
    ],
  },

  'xib': {
    fileExtensions: [
      'xib',
      'nib',
      'storyboard',
    ],
  },

  'xmake': {
    fileNames: ['xmake.lua'],
  },

  'xml': {
    fileExtensions: [
      'xml',
      'plist',
      'xsd',
      'dtd',
      'xsl',
      'xslt',
      'resx',
      'iml',
      'xquery',
      'tmLanguage',
      'manifest',
      'project',
      'xml.dist',
      'xml.dist.sample',
      'dmn',
      'jrxml',
    ],
  },

  'yaml': {
    languageIds: [
      'yaml',
      'spring-boot-properties-yaml',
    ],
    fileExtensions: [
      'yml',
      'yaml',
    ],
  },

  'yang': {
    fileExtensions: ['yang'],
  },

  'yarn-lock': {
    fileNames: ['yarn.lock'],
  },

  'yarn': {
    fileNames: [
      '.yarnrc',
      '.yarnclean',
      '.yarn-integrity',
      'yarn-error.log',
      '.yarnrc.yml',
      '.yarnrc.yaml',
      'yarn.config.cjs',
    ],
  },

  'zap': {
    fileExtensions: ['zap'],
  },

  'zeabur': {
    fileExtensions: ['zeabur'],
  },

  'zig': {
    fileExtensions: ['zig'],
  },

  'zip': {
    fileExtensions: [
      '7z',
      'arj',
      'aseprite-extension',
      'bz',
      'bz2',
      'gz',
      'paq8n',
      'paq8o',
      'pkg',
      'rar',
      'tar',
      'tbz',
      'tbz2',
      'tgz',
      'xz',
      'z',
      'zip',
      'zpaq',
      'zst',
    ],
  },

  'zizmor': {
    fileNames: [
      'zizmor.yml',
      'zizmor.yaml',
    ],
  },

}

const { languageIds, fileExtensions, fileNames } = Object.entries(fileIcons).reduce(
  ({ languageIds, fileExtensions, fileNames }, [name, icon]) => ({
    languageIds: {
      ...languageIds,
      ...icon.languageIds?.reduce((a, c) => ({ ...a, [c]: name }), {}),
    },
    fileExtensions: {
      ...fileExtensions,
      ...icon.fileExtensions?.reduce((a, c) => ({ ...a, [c]: name }), {}),
    },
    fileNames: {
      ...fileNames,
      ...icon.fileNames?.reduce((a, c) => ({ ...a, [c]: name }), {}),
    },
  }),
  {
    languageIds: {},
    fileExtensions: {},
    fileNames: {},
  },
)

export { fileExtensions, fileIcons, fileNames, languageIds }
