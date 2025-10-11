import fs from 'node:fs';
import { spawn } from 'node:child_process';
import { getBinaryPath } from './binary-path';
import type { Config, PaneConfig } from './types';

/**
 * Result of executing the multiplexer process.
 */
export interface ExecutionResult {
    /** Exit code of the process, or null if the process was terminated by a signal */
    code: number | null;
    /** Signal that terminated the process, or null if the process exited normally */
    signal: NodeJS.Signals | null;
}

/**
 * Starts a new multiplexer instance with the given configuration.
 * The multiplexer manages multiple terminal panes and their associated processes.
 *
 * @param config - Configuration object specifying panes and options
 * @param binaryPath - Optional path to the multiplexer binary
 * @returns Promise that resolves when multiplexer finishes
 */
export async function startMultiplexer(config?: Config, binaryPath?: string): Promise<ExecutionResult> {
    const executablePath = binaryPath ?? getBinaryPath();

    if (!fs.existsSync(executablePath)) {
        throw new Error(`Binary not found at specified path: ${executablePath}`);
    }

    return new Promise((resolve, reject) => {
        const args = config ? ['--stdin', '--format', 'json'] : process.argv.slice(2);

        const multiplexer = spawn(executablePath, args, {
            stdio: ['pipe', 'inherit', 'inherit'],
        });

        if (config) {
            const jsonConfig = JSON.stringify(convertConfig(config));
            multiplexer.stdin.write(jsonConfig);
            multiplexer.stdin.end();
        } else {
            multiplexer.stdin.end();
        }

        multiplexer.on('exit', (code, signal) => {
            resolve({ code, signal });
        });

        multiplexer.on('error', error => {
            reject(error);
        });
    });
}

/**
 * Converts the Config object to the JSON format expected by the multiplexer binary.
 *
 * @param config - The configuration object with panes
 * @returns JSON object with commands array in the format expected by the multiplexer
 */
function convertConfig(config: Config): { commands: PaneConfig[] } {
    return {
        commands: config.panes,
    };
}
