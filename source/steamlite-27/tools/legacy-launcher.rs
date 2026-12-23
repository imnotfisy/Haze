#![windows_subsystem = "windows"]
use std::{env, process::{Command, exit}, path::PathBuf};
fn main() {
    let exe: PathBuf = match env::current_exe() {
        Ok(p) => p.with_file_name("Haze.exe"),
        Err(_) => exit(1),
    };
    if Command::new(exe).args(env::args_os().skip(1)).spawn().is_err() { exit(1); }
}
