/**
 * Configuration object for initializing the multiplexer.
 */
export interface Config {
    /** Array of pane configurations to create initially */
    panes: PaneConfig[];
}

/**
 * Configuration object for creating a new pane.
 * Defines the command to run and various execution options.
 */
export interface PaneConfig {
    /** Unique identifier for the pane (must be unique within the multiplexer) */
    name: string;

    /** Command and arguments to execute as an array (e.g., ['npm', 'run', 'dev']) */
    command: string[];

    /** Optional display title for the pane in the UI (defaults to name if not provided) */
    title?: string;

    /** Optional working directory for the command (relative or absolute path) */
    cwd?: string;

    /** Optional environment variables to set for the command */
    env?: Record<string, string>;

    /** Whether to start the command automatically when the pane is created (default: true) */
    autostart?: boolean;

    /** Whether the command can be manually killed by the user (default: true) */
    killable?: boolean;
}
