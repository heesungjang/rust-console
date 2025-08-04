# Turbo Console Log for Zed

Automated logging for JavaScript and TypeScript - quickly insert, comment, and delete console.log statements.

Inspired by the popular VSCode extension, this Zed extension brings smart console logging to your Zed editor workflow.

## Features

- **Smart Log Insertion**: Automatically detect variables and generate contextual console.log statements
- **AST-Powered**: Uses Tree-sitter parsing to understand your code structure
- **Multi-cursor Support**: Work with multiple selections simultaneously  
- **Log Management**: Comment, uncomment, or delete all console.log statements
- **Proper Indentation**: Maintains your code's formatting

## Keyboard Shortcuts

- `Ctrl+L` - Insert console.log for selected variable or variable at cursor
- `Ctrl+Shift+L C` - Comment all console.log statements
- `Ctrl+Shift+L U` - Uncomment all console.log statements  
- `Ctrl+Shift+L D` - Delete all console.log statements

## Usage

1. **Insert Logs**: 
   - Select a variable or place cursor on a variable
   - Press `Ctrl+L` to insert a console.log statement
   - The extension will automatically detect the variable name and add appropriate context

2. **Manage Logs**:
   - Use `Ctrl+Shift+L C` to comment out all console.log statements
   - Use `Ctrl+Shift+L U` to uncomment them
   - Use `Ctrl+Shift+L D` to delete them entirely

## Supported Languages

- JavaScript (.js, .jsx)
- TypeScript (.ts, .tsx)

## Installation

This extension can be installed through the Zed extensions marketplace or by cloning this repository as a dev extension.

## Development

This extension is written in Rust and compiled to WebAssembly for Zed's extension system.

To build:
```bash
cargo build --target wasm32-unknown-unknown --release
```

## License

MIT# rust-console
