"use strict";
/**
 * @file main.js
 * @brief Execute the renamed skeleton CLI entry when invoked with
 *        `node src/templatenodejs/main.js`.
 * @details Skeleton-schema entry of the renamed skeleton copy (CTN-004):
 *          forwards to the skeleton `core` module, which delegates to
 *          the distributed application dispatcher under
 *          `src/githubtemplatenodejs/`, and propagates the dispatcher
 *          exit status to the process boundary. The launcher
 *          `scripts/githubtemplatenodejs.sh` no longer delegates through
 *          this file: it execs the long-name entry
 *          `src/githubtemplatenodejs/main.js` directly (CTN-013,
 *          CTN-015). An unexpected dispatcher rejection terminates with
 *          status 1 and the diagnostic on stderr.
 * @satisfies CTN-004
 */
const { main } = require("./core");

main(process.argv.slice(2)).then(
    (exitCode) => process.exit(exitCode),
    (error) => {
        console.error(String(error));
        process.exit(1);
    },
);
