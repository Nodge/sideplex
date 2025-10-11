/**
 * @typedef {Object} Platform
 * @property {string} goos - Go OS name (darwin, linux, windows)
 * @property {string} goarch - Go architecture (amd64, arm64, 386)
 * @property {string} suffix - Binary suffix for the platform
 * @property {string} extension - File extension (empty string or .exe)
 */

/**
 * List of platforms to build binaries for
 * @type {Platform[]}
 */
const platforms = [
    { goos: 'darwin', goarch: 'amd64', suffix: '-darwin-amd64', extension: '' },
    { goos: 'darwin', goarch: 'arm64', suffix: '-darwin-arm64', extension: '' },
    { goos: 'linux', goarch: 'amd64', suffix: '-linux-amd64', extension: '' },
    { goos: 'linux', goarch: 'arm64', suffix: '-linux-arm64', extension: '' },
    { goos: 'windows', goarch: 'amd64', suffix: '-windows-amd64', extension: '.exe' },
];

module.exports = { platforms };
