"use strict";

/**
 * @file ESLint flat configuration enabling the repository static check
 *       over `src/` and `tests/`.
 * @details ESLint >= 9 refuses to execute without a flat configuration
 *          file (`eslint.config.js`); this module provides the minimal
 *          configuration that makes the mandated static check
 *          executable. Policy: syntax-level gate only — every linted
 *          file MUST parse (`ecmaVersion` latest, CommonJS source
 *          type); no stylistic or semantic rules are enabled, matching
 *          the repository verification strategy whose syntax gate is
 *          `node --check` (DES-030) and whose behavioral gate is the
 *          Node.js test suite (DES-031). Lint infrastructure only; no
 *          runtime artifact imports this module and it is excluded
 *          from the npm package `files`.
 */
module.exports = [
    {
        languageOptions: {
            ecmaVersion: "latest",
            sourceType: "commonjs",
        },
        rules: {},
    },
];
