const fs = require('fs');
const path = require('path');

/** @type {string} */
const pkgPath = path.join(__dirname, '../package.json');

/**
 * @typedef {Object} PackageJson
 * @property {string} version - The package version
 * @property {Record<string, string>} [optionalDependencies] - Optional dependencies map
 */

/** @type {PackageJson} */
// eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));

// Update all optional dependencies to match the main package version
if (pkg.optionalDependencies) {
    Object.keys(pkg.optionalDependencies).forEach(
        /** @param {string} dep */
        dep => {
            if (dep.startsWith('sideplex-')) {
                pkg.optionalDependencies[dep] = pkg.version;
            }
        }
    );
}

fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 4) + '\n');
console.log('✓ Updated optional dependencies to version', pkg.version);
