# Installation Guide

## Prerequisites

Before building this extension, you need:

1. **Rust and Cargo**: Install via [rustup](https://rustup.rs/)
   ```bash
   curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
   source ~/.cargo/env
   ```

2. **WebAssembly target**: Add the WASM target for Zed extensions
   ```bash
   rustup target add wasm32-unknown-unknown
   ```

## Building the Extension

1. **Clone/Download** this repository
2. **Navigate** to the project directory:
   ```bash
   cd turbo-console-log-zed
   ```

3. **Build** the extension:
   ```bash
   cargo build --target wasm32-unknown-unknown --release
   ```

The compiled WASM file will be located at:
`target/wasm32-unknown-unknown/release/turbo_console_log_zed.wasm`

## Installing in Zed

### Method 1: Development Extension

1. **Open Zed** and go to **Extensions** (Cmd/Ctrl + Shift + X)
2. Click **"Install Dev Extension"**
3. Select the `turbo-console-log-zed` directory
4. The extension will be loaded and available immediately

### Method 2: Manual Installation

1. **Copy** the extension directory to Zed's extensions folder:
   - **macOS**: `~/Library/Application Support/Zed/extensions/`
   - **Linux**: `~/.config/zed/extensions/`
   - **Windows**: `%APPDATA%\Zed\extensions\`

2. **Restart Zed** to load the extension

### Method 3: Submit to Registry (Future)

Once stable, this extension can be submitted to the official Zed extensions registry by:
1. Creating a PR to [zed-industries/extensions](https://github.com/zed-industries/extensions)
2. Following their contribution guidelines

## Verifying Installation

1. **Open** a JavaScript or TypeScript file in Zed
2. **Place cursor** on a variable or select some text
3. **Press** `Ctrl+L` (or `Cmd+L` on macOS)
4. A console.log statement should be inserted

## Troubleshooting

- **Build Errors**: Ensure Rust and WASM target are properly installed
- **Extension Not Loading**: Check Zed's developer console for error messages
- **Commands Not Working**: Verify keybindings in the extension configuration

## Dependencies

This extension uses:
- `zed_extension_api` - Zed's extension API
- `tree-sitter` - For parsing JavaScript/TypeScript
- `serde` - For configuration serialization
- `regex` - For pattern matching