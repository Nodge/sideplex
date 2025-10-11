#!/usr/bin/env node

/**
 * @typedef {Object} Platform
 * @property {string} goos - Go OS name (darwin, linux, windows)
 * @property {string} goarch - Go architecture (amd64, arm64, 386)
 * @property {string} suffix - Binary suffix for the platform
 * @property {string} extension - File extension (empty string or .exe)
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

/** @type {{ platforms: Platform[] }} */
const { platforms } = require('./platforms.cjs');

/** @type {string} */
const projectRoot = path.resolve(__dirname, '../..');

/** @type {string} */
const jsRoot = path.resolve(__dirname, '..');

/** @type {string} */
const artifactsDir = path.join(jsRoot, 'artifacts');

/** @type {string} */
const cmdDir = path.join(projectRoot, 'cmd', 'sideplex');

console.log('Building Go binaries for multiple platforms...');

// Ensure bin directory exists
if (!fs.existsSync(artifactsDir)) {
    fs.mkdirSync(artifactsDir, { recursive: true });
}

// Build for each platform
for (const platform of platforms) {
    /** @type {string} */
    const outputName = `sideplex${platform.suffix}${platform.extension}`;

    /** @type {string} */
    const outputPath = path.join(artifactsDir, outputName);

    console.log(`Building for ${platform.goos}/${platform.goarch}...`);

    try {
        execSync(`go build -o "${outputPath}"`, {
            cwd: cmdDir,
            env: {
                ...process.env,
                GOOS: platform.goos,
                GOARCH: platform.goarch,
                CGO_ENABLED: '0', // Disable CGO for better compatibility
            },
            stdio: 'inherit',
        });

        console.log(`✓ Built ${outputName}`);
    } catch (error) {
        console.error(`✗ Failed to build for ${platform.goos}/${platform.goarch}:`, error.message);
        process.exit(1);
    }
}

console.log('✓ All binaries built successfully!');
console.log('✓ Platform detection script created');
