use zed_extension_api as zed;

struct TurboConsoleLogExtension;

impl zed::Extension for TurboConsoleLogExtension {
    fn new() -> Self {
        Self
    }

    fn run_slash_command(
        &self,
        command: zed::SlashCommand,
        args: Vec<String>,
        _worktree: Option<&zed::Worktree>,
    ) -> zed::Result<zed::SlashCommandOutput> {
        match command.name.as_str() {
            "insert-log" | "log" => {
                let variable_name = if args.is_empty() {
                    "variable".to_string()
                } else {
                    args.join(" ")
                };
                
                let log_statement = format!(
                    "console.log('🚀 ~ {}:', {});",
                    variable_name,
                    variable_name
                );
                
                Ok(zed::SlashCommandOutput {
                    text: log_statement.clone(),
                    sections: vec![zed::SlashCommandOutputSection {
                        range: (0..log_statement.len()).into(),
                        label: "Console Log Statement".to_string(),
                    }],
                })
            }
            _ => Err(format!("Unknown command: {}", command.name).into()),
        }
    }

    fn complete_slash_command_argument(
        &self,
        command: zed::SlashCommand,
        _args: Vec<String>,
    ) -> zed::Result<Vec<zed::SlashCommandArgumentCompletion>> {
        match command.name.as_str() {
            "insert-log" | "log" => {
                Ok(vec![
                    zed::SlashCommandArgumentCompletion {
                        label: "variable".to_string(),
                        new_text: "variable".to_string(),
                        run_command: false,
                    },
                    zed::SlashCommandArgumentCompletion {
                        label: "data".to_string(),
                        new_text: "data".to_string(),
                        run_command: false,
                    },
                    zed::SlashCommandArgumentCompletion {
                        label: "result".to_string(),
                        new_text: "result".to_string(),
                        run_command: false,
                    },
                ])
            }
            _ => Ok(vec![]),
        }
    }
}

zed::register_extension!(TurboConsoleLogExtension);