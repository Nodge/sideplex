#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const platforms = [
    { goos: 'darwin', goarch: 'amd64', suffix: '-darwin-amd64' },
    { goos: 'darwin', goarch: 'arm64', suffix: '-darwin-arm64' },
    { goos: 'linux', goarch: 'amd64', suffix: '-linux-amd64' },
    { goos: 'linux', goarch: 'arm64', suffix: '-linux-arm64' },
    { goos: 'windows', goarch: 'amd64', suffix: '-windows-amd64.exe' },
];

const projectRoot = path.resolve(__dirname, '../..');
const jsRoot = path.resolve(__dirname, '..');
const binDir = path.join(jsRoot, 'bin');
const cmdDir = path.join(projectRoot, 'cmd', 'multiplexer');

console.log('Building Go binaries for multiple platforms...');

// Ensure bin directory exists
if (!fs.existsSync(binDir)) {
    fs.mkdirSync(binDir, { recursive: true });
}

// Build for each platform
for (const platform of platforms) {
    const outputName = `multiplexer${platform.suffix}`;
    const outputPath = path.join(binDir, outputName);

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
