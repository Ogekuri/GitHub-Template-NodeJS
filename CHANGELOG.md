# Changelog

## [0.1.4](https://github.com/Ogekuri/GitHub-Template-NodeJS/compare/v0.1.0..v0.1.4) - 2026-12-09
### 🐛  Bug Fixes
- resolve ShellCheck findings blocking pre-release-check [useReq] *(scripts)*
  Remove unused SCRIPT_NAME from the local-run launcher (SC2034).; Disable SC2329 on pre-release-check functions dispatched via trap or run_check argv words, with documenting @warning Doxygen tags.; Drop unused final_status local declaration (SC2034).; Guard the rm -rf target with :? expansions so it can never resolve to the filesystem root (SC2115).; Restores TST-017/TST-018 behavior: npm test 81/81 pass and a full scripts/pre-release-check.sh run exits 0 leaving the tree clean.; Update WORKFLOW.md launcher external boundaries (basename no longer invoked).

### 🚜  Changes
- keep rename script and print removal change request [useReq] *(rename-me)*
  The one-shot template instantiation script no longer removes itself
  (DES-069, DES-088): after a residual-free verification it prints one
  VERIFIED evidence line per active source string (DES-087) and the final
  instruction to remove scripts/rename-me.sh via the /req-change slash
  command or the req-change skill, embedding the exact change-request text
  covering the script, its requirements, and its correlated tests
  (DES-089, DES-090). Requirements: DES-069 and TST-034 updated to exclude
  the retained script from the residual-free contract; DES-087..DES-090
  and TST-038 added. Tests: rename_me.test.js asserts retention, evidence
  lines, and the exact change-request text (TST-038); WORKFLOW.md and
  REFERENCES.md regenerated accordingly.
- add cli-usereq static-check pre-flight phase [useReq] *(pre-release-check)*
  Add a source-static-check phase running 'cli-usereq static-check --prj-base <PROJECT ROOT> >/dev/null' after the unit-test-suite phase and before the build verifications; the phase fails non-zero when cli-usereq is unavailable on PATH.
  SRS: add DES-085 and DES-086, extend TST-017 coverage. Tests: ship eslint.config.js into pre-release sandboxes so the sandboxed static check passes; npm test 81/81. Docs: WORKFLOW.md runtime model and REFERENCES.md refreshed.
- BREAKING CHANGE: rename local-run launcher to the long program name [useReq] *(launcher)*
  Rename scripts/templatenodejs.sh to scripts/githubtemplatenodejs.sh (PRJ-002, CTN-003, CTN-012).; Delegate local execution through node src/githubtemplatenodejs/main.js (CTN-013) and add the CTN-015 long-name/short-name naming policy.; Revise skeleton bridge documentation under src/templatenodejs and the README launcher references.; Update TST-029 and TST-033 test contracts to the long-name launcher; rename-me.sh re-verified (CTN-014).; Update REQUIREMENTS.md, WORKFLOW.md runtime model, and regenerate REFERENCES.md.

## [0.1.0](https://github.com/Ogekuri/GitHub-Template-NodeJS/releases/tag/v0.1.0) - 2026-11-30
### ⛰️  Features
- add TODO-chapter and no-line-wrap mandates, unwrap README [useReq] *(README)*
  Add DES-073..DES-083 and TST-036 to usereq/docs/REQUIREMENTS.md: every README.md level-1 chapter must open with its TODO completion block (placement and content as currently written), paragraph/list-item/blockquote text must not be hard-wrapped, and line breaks must stay confined to structural boundaries.
  Unwrap README.md: join 35 hard-wrapped text blocks into single physical lines (76 wrapped lines removed), preserving headings, blank separators, list items, tables, fenced code blocks, blockquote markers, and discrete HTML elements.
  No src/ changes. Verification: req-static-check clean; npm test 79/79 pass; TST-036 README parse: 8/8 chapters TODO-OK, no residual wraps.
- Add .galias.conf file.

### 🏗️  Implementations
- port Python Astra-UV CLI to NodeJS npm application [useReq] *(core)*
  Implement the full SRS as a NodeJS/CommonJS npm package:
  package.json/bin githubtemplatenodejs -> src/githubtemplatenodejs/main.js,
  engines >= 24, npm pack files contract, generated package-lock.json.
  CLI modules: core dispatch, management npm argv variants, idle-time
  cached version check over npm registry + GitHub releases, embedded
  color JSON, canonical schema config CLI with atomic persistence and
  box-drawing renderers (REQ-001..047, DES-001..069).
  Skeleton copy src/templatenodejs and launcher scripts/templatenodejs.sh
  delegating via node (PRJ-002, CTN-012, CTN-013).
  Release tooling: build.sh (npm pack), clean.sh, pre-release-check.sh,
  rename-me.sh template instantiation (PRJ-007..010).
  release-npm.yml: GitHub release per tag + OIDC trusted npm publishing
  on master tags, ubuntu-24.04 pins, Node24 action manifest.
  HDT tests under tests/ covering TST-001..TST-034 (70 passing) and
  runtime docs WORKFLOW.md/REFERENCES.md.

### 🐛  Bug Fixes
- read npm top-level version and send GitHub User-Agent [useReq] *(version-check)*
  The npm /latest endpoint returns the version manifest with the latest
  version at the top-level 'version' field; the extractor read the
  nonexistent 'info.version' path and every check failed with
  'npm payload misses info.version'.
  The GitHub API rejects requests without a User-Agent header with
  HTTP 403 Forbidden; fetchLatestGithubVersion now sends the mandatory
  'User-Agent: githubtemplatenodejs' header next to Accept.
  Add the failing L0 reproducer test 'npm latest manifest shape and
  github user agent contract' and align the ten mocked npm payload
  fixtures with the real /latest manifest shape.
  Update WORKFLOW.md communication-edge payloads and regenerate
  REFERENCES.md; requirements unchanged (REQ-009/REQ-028/REQ-029).
- publish ./dist/*.tgz file-spec operand for npm OIDC [useReq] *(release-npm)*
  npm resolved the bare glob-expanded operand dist/githubtemplatenodejs-<v>.tgz
  as the GitHub shortcut github:dist/... and ran git ls-remote over
  ssh://git@github.com/dist/....git, failing with exit 128 publickey.
  Prefixing the operand with ./ makes npm-package-arg classify it as a
  file spec, so npm publish uploads the committed dist/ tarball via OIDC
  trusted publishing (DES-017). Add a workflow-contract reproducer test
  and update the strictly-related argv assertion; requirements unchanged.
- Update .gitignore file.

### 🚜  Changes
- mandate rounded double-line ASCII tables program-wide [useReq] *(requirements)*
  DES-053 now mandates rounded borders and the double-line header separator for every ASCII table generated by the program, whitelisting the structural glyph set extended with the separator characters for double junctions; new DES-084 forbids restricting table content cell text, colors, or fonts. Add eslint.config.js (ESLint >= 9 flat configuration, syntax-level gate over src/ and tests/) and re-include it in .gitignore so the mandated static check executes. No runtime behavior change: formatTable already emitted the mandated glyphs; unit tests 81/81 pass.
- persist only non-default configuration values [useReq] *(config)*
  REQUIREMENTS: add REQ-049..REQ-055 (sparse persistence, default-value
  removal at save, empty-file deletion, absent-file-as-defaults reads,
  directory-only bootstrap, print-raw absence failure, sparse strict
  validation) and TST-037; refine REQ-017/REQ-018 and the scope section.
  src/config.js: add sparseConfig/persistConfig save gate and
  removeConfigFile, sparse validateConfig, absent-file-tolerant
  readPayload/loadStrict/loadDisplay, directory-only ensureBootstrapped,
  print-raw absence diagnostic; drop dead sortedDifference.
  tests: add TST-037 sparse lifecycle and projection suites; reseed
  print-raw and invalid-enum tests with sparse configuration files.
- deploy CLI under long and short bin names [useReq] *(packaging)*
  REQUIREMENTS: DES-003 mandates exactly two bin entry points (githubtemplatenodejs, templatenodejs) both invoking src/githubtemplatenodejs/main.js; TST-031 and A-11 updated accordingly. package.json: bin adds the templatenodejs short-name entry mapping to the same CLI dispatcher. tests: TST-031 packaging assertion extended to both entries; full npm test suite passes 79/79. WORKFLOW: PROC:main entrypoints record the dual-name npm bin deployment.
- pin develop upgrade to develop branch and add --dev alias [useReq] *(management)*
  REQ-032/REQ-036: develop upgrade now installs the GitHub develop branch via git+https://...GitHub-Template-NodeJS.git#develop (forced variant keeps --force per REQ-037).
  REQ-034/REQ-048: --dev added as exact alias of --develop in dispatch and non-Linux manual fallback.
  REQ-001/REQ-039: help Options section documents --dev and the develop-branch source.
  README rows and help excerpt aligned with the mandated argv (DES-059, DES-019).
  Tests: byte-exact help and argv oracles updated, four --dev alias dispatch and fallback cases added, TST-032 README contract updated; npm test 77/77 pass.
- adapt galias ver_rules to NodeJS targets and add version consistency tests [useReq] *(galias-config)*
  Replace the Python/AstralUV ver_rules (src/**/*.py, pyproject.toml,
  uv.lock) with the NodeJS packaging rules for package.json and
  package-lock.json, keeping README.md and scripts/**/*.sh targets
  (DES-070, DES-071). Add DES-072 mandating version consistency with
  the package.json canonical version, TST-035, and the HDT suite
  tests/galias_conf.test.js verifying rule resolution and version
  agreement. g ver now exits 0; npm test passes 73/73.

### 📚  Documentation
- Update README.md file.
- Update README.md file.

### ◀️  Revert
- Roll back branch to 7ca258f7 (7ca258f7069b57ad71581ec811e02ccdea0cb41c).


# History

- \[0.1.0\]: https://github.com/Ogekuri/GitHub-Template-NodeJS/releases/tag/v0.1.0
- \[0.1.4\]: https://github.com/Ogekuri/GitHub-Template-NodeJS/releases/tag/v0.1.4

[0.1.0]: https://github.com/Ogekuri/GitHub-Template-NodeJS/releases/tag/v0.1.0
[0.1.4]: https://github.com/Ogekuri/GitHub-Template-NodeJS/compare/v0.1.0..v0.1.4
