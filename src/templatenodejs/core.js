"use strict";
/**
 * @file core.js
 * @brief Skeleton-schema core bridge of the renamed skeleton copy.
 * @details Keeps the skeleton schema imports (`require("./core")`)
 *          resolvable (CTN-004, CTN-005) while delegating the CLI
 *          dispatch to the distributed application core under
 *          `src/githubtemplatenodejs/`, the default internal long-name
 *          program identity (CTN-015); the launcher
 *          `scripts/githubtemplatenodejs.sh` delegates directly to the
 *          long-name entry (CTN-013). Complexity: O(1) re-export.
 * @satisfies CTN-004 CTN-005 CTN-015
 */
module.exports = require("../githubtemplatenodejs/core");
