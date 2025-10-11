import os from 'node:os';
import path from 'node:path';

/**
 * Gets the platform-specific binary package name for the multiplexer executable.
 *
 * @returns The binary package name with platform and architecture suffix
 * @throws {Error} If the platform/architecture combination is unsupported
 *
 * @example
 * // On macOS ARM64
 * getBinaryName() // returns "multiplexer-darwin-arm64"
 */
function getBinaryPackageName() {
    const platform = os.platform();
    const arch = os.arch();

    let suffix;

    if (platform === 'darwin') {
        suffix = arch === 'arm64' ? '-darwin-arm64' : '-darwin-amd64';
    } else if (platform === 'linux') {
        suffix = arch === 'arm64' ? '-linux-arm64' : '-linux-amd64';
    } else if (platform === 'win32') {
        suffix = '-windows-amd64';
    } else {
        throw new Error(`Unsupported platform: ${platform}/${arch}`);
    }

    return `sideplex${suffix}`;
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
    const pkgName = getBinaryPackageName();

    if (process.env.NODE_ENV !== 'production') {
        const artifactsDir = path.join(__dirname, '../artifacts');
        const platform = os.platform();
        const binary = platform === 'win32' ? `${pkgName}.exe` : pkgName;
        return path.join(artifactsDir, binary);
    }

    try {
        return require.resolve(pkgName);
    } catch {
        console.error(
            `It seems that your package manager failed to install the right version of the sideplex binary for your platform. You can try manually installing the "${pkgName}" package.`
        );
        process.exit(1);
    }
}
