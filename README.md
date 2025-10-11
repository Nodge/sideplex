# Terminal UI for Managing Multiple Processes with Sidebar UI

A terminal multiplexer with a sidebar-based TUI interface. It manages multiple terminal processes in separate panes, allowing users to switch between them and interact with each process independently.

<img src="screenshot.png" alt="Screenshot" style="max-width: 600px;">

## Features

- Run multiple commands in a single terminal window
- Switch between commands using keyboard or mouse
- View command output in a split view
- Copy text from command output
- Scroll through command history
- Keyboard shortcuts for navigation

## Installation

### Using go install

```bash
# Install directly from GitHub
go install github.com/nodge/sideplex/cmd/sideplex@latest

# The binary will be installed to $GOPATH/bin (usually ~/go/bin)
# Make sure $GOPATH/bin is in your PATH
```

### Building from Source

```bash
# Clone the repository
git clone https://github.com/nodge/sideplex.git
cd sideplex

# Build the sideplex
go build ./cmd/sideplex
```

## Usage

### Command Line Arguments

```bash
# Run the sideplex with multiple commands
./sideplex --cmd "ls -la" --cmd "echo Hello, World"

# Run more complex commands
./sideplex --cmd "top" --cmd "tail -f /var/log/system.log" --cmd "htop"
```

### Configuration Files

The multiplexer supports configuration files in JSON and YAML formats for more advanced setups:

```bash
# Load configuration from a file (format auto-detected by extension)
./sideplex --config config.json
./sideplex --config config.yaml

# Load configuration from stdin
cat config.json | ./sideplex --stdin
echo '{"commands":[...]}' | ./sideplex --stdin --format json
```
#### Configuration File Options

Each command in the configuration supports the following options:

- **`name`** (required): Unique identifier for the command
- **`command`** (required): Array of command and arguments to execute
- **`title`** (optional): Display name in the UI (defaults to `name`)
- **`cwd`** (optional): Working directory for the command (relative or absolute)
- **`env`** (optional): Environment variables to set for the command
- **`autostart`** (optional): Whether to start the command automatically (default: `true`)
- **`killable`** (optional): Whether the command can be killed manually (default: `true`)

#### JSON Configuration Example

```json
{
  "commands": [
    {
      "name": "backend",
      "title": "🚀 API Server",
      "command": ["go", "run", "./cmd/server"],
      "cwd": "./backend",
      "autostart": true,
      "killable": false,
      "env": {
        "PORT": "8080",
        "NODE_ENV": "development"
      }
    },
    {
      "name": "frontend",
      "title": "⚡ Web UI",
      "command": ["npm", "run", "dev"],
      "autostart": false
    }
  ]
}
```

#### YAML Configuration Example

```yaml
commands:
  - name: "backend"
    title: "🚀 API Server"
    command: ["go", "run", "./cmd/server"]
    cwd: "./backend"
    autostart: true
    killable: false
    env:
      PORT: "8080"
      NODE_ENV: "development"
  
  - name: "frontend"
    title: "⚡ Web UI"
    command: ["npm", "run", "dev"]
    autostart: false
```

## Keyboard Shortcuts

- `j/k` or `↓/↑`: Navigate between commands
- `Enter`: Focus on the selected command
- `Ctrl+Z`: Return to the sidebar from a focused command
- `Ctrl+U/D`: Scroll up/down
- `x`: Kill the selected command
- `Ctrl+C`: Exit the multiplexer

## How It Works

The multiplexer uses:
- `tcell` for terminal UI
- `pty` for pseudo-terminal handling
- Virtual terminal emulation for command output

Each command runs in its own pseudo-terminal, and the output is captured and displayed in the UI. The multiplexer handles keyboard and mouse input, and routes it to the appropriate command.

## Contributing

Contributions are welcome! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for details.

## Acknowledgments

This project builds upon excellent open-source libraries:

- **[tcell](https://github.com/gdamore/tcell)** - Terminal UI library
- **[tcell-term](https://git.sr.ht/~rockorager/tcell-term)** - Virtual terminal emulator for tcell
- **[pty](https://github.com/creack/pty)** - PTY interface for Go
- **[sst](https://github.com/sst/sst)** - Full-stack application framework whose multiplexer UI design was adapted for this project

Special thanks to the authors and contributors of these projects for their invaluable work.

## License

MIT
