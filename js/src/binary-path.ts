import os from 'node:os';
import path from 'node:path';

/**
 * Gets the platform-specific binary name for the multiplexer executable.
 *
 * @returns The binary name with platform and architecture suffix
 * @throws {Error} If the platform/architecture combination is unsupported
 *
 * @example
 * // On macOS ARM64
 * getBinaryName() // returns "multiplexer-darwin-arm64"
 *
 * @example
 * // On Windows AMD64
 * getBinaryName() // returns "multiplexer-windows-amd64.exe"
 */
function getBinaryName() {
    const platform = os.platform();
    const arch = os.arch();

    let suffix;

    if (platform === 'darwin') {
        suffix = arch === 'arm64' ? '-darwin-arm64' : '-darwin-amd64';
    } else if (platform === 'linux') {
        suffix = arch === 'arm64' ? '-linux-arm64' : '-linux-amd64';
    } else if (platform === 'win32') {
        suffix = '-windows-amd64.exe';
    } else {
        throw new Error(`Unsupported platform: ${platform}/${arch}`);
    }

    return `multiplexer${suffix}`;
}

/**
 * Gets the absolute path to the platform-specific multiplexer binary.
 *
 * The binary is expected to be located in the `bin/` directory of the package.
 *
 * @returns The absolute path to the multiplexer binary
 * @throws {Error} If the platform/architecture combination is unsupported
 *
 * @example
 * const binaryPath = getBinaryPath();
 * // Returns: "/path/to/package/bin/multiplexer-darwin-arm64"
 */
export function getBinaryPath() {
    const binaryName = getBinaryName();

    // Resolve the package directory by going up from the current module
    // The built file is in dist/, so we need to go up one level to reach the package root
    const pkgPath = path.join(__dirname, '..');

    return path.join(pkgPath, 'bin', binaryName);
}
