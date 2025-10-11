#!/usr/bin/env node

/**
 * @typedef {Object} Platform
 * @property {string} goos - Go OS name (darwin, linux, windows)
 * @property {string} goarch - Go architecture (amd64, arm64, 386)
 * @property {string} suffix - Binary suffix for the platform
 * @property {string} extension - File extension (empty string or .exe)
 */

/**
 * @typedef {Object} PackageJson
 * @property {string} version - Package version
 */

/**
 * @typedef {Object} BinaryPackageJson
 * @property {string} name - Package name
 * @property {string} version - Package version
 * @property {string[]} os - Supported OS platforms
 * @property {string[]} cpu - Supported CPU architectures
 * @property {string} main - Main entry point
 * @property {string} license - License type
 */

const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

/** @type {PackageJson} */
const pkg = require('../package.json');

/** @type {{ platforms: Platform[] }} */
const { platforms } = require('./platforms.cjs');

console.log('publishing', pkg.version);

/** @type {string} */
const artifactsDir = path.join(__dirname, '../artifacts');

/** @type {Map<string, string>} */
const cpus = new Map([
    ['arm64', 'arm64'],
    ['amd64', 'x64'],
    ['386', 'x86'],
]);

/** @type {string} */
const tmp = 'tmp';

/** @type {string[]} */
const binaryPackages = [];

for (const artifact of platforms) {
    /** @type {string} */
    const os = artifact.goos === 'windows' ? 'win32' : artifact.goos;

    /** @type {string | undefined} */
    const cpu = cpus.get(artifact.goarch);
    if (!cpu) {
        throw new Error(`Unknown cpu architecture: ${artifact.goarch}`);
    }

    /** @type {string} */
    const name = `sideplex${artifact.suffix}`;

    /** @type {string} */
    const dir = path.join(tmp, name);

    /** @type {string} */
    const binary = `${name}${artifact.extension}`;

    fs.mkdirSync(path.join(dir, 'bin'), { recursive: true });
    fs.cpSync(path.join(artifactsDir, binary), path.join(dir, 'bin', binary));

    /** @type {BinaryPackageJson} */
    const packageJson = {
        name,
        version: pkg.version,
        os: [os],
        cpu: [cpu],
        main: `bin/${binary}`,
        license: 'MIT',
    };

    fs.writeFileSync(path.join(dir, 'package.json'), JSON.stringify(packageJson, null, 2));
    binaryPackages.push(dir);
}

try {
    for (const dir of binaryPackages) {
        execSync(`cd ${dir} && npm publish --access public --tag latest`, {
            stdio: 'inherit',
        });
    }
} finally {
    fs.rm(tmp, { recursive: true });
}
