const fs = require('fs');
const path = require('path');
const { platforms } = require('./platforms.cjs');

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

// Initialize optionalDependencies if it doesn't exist
pkg.optionalDependencies ??= {};

// Update all optional dependencies based on platforms to match the main package version
platforms.forEach(platform => {
    const depName = `sideplex${platform.suffix}`;
    pkg.optionalDependencies[depName] = pkg.version;
});

fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 4) + '\n');
console.log('✓ Updated optional dependencies to version', pkg.version);
