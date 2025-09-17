import React, { Component } from "react";
import $ from "jquery";
import ReactGA from "react-ga4";

export class Terminal extends Component {
  constructor() {
    super();
    this.cursor = "";
    this.terminal_rows = 1;
    this.current_directory = "~";
    this.curr_dir_name = "root";
    this.prev_commands = [];
    this.commands_index = -1;
    this.child_directories = {
      root: [
        "projects",
        "skills",
        "languages",
        "education",
        "interests",
        "resume",
        "settings",
        "trash",
      ],
      projects: [
        "Birwa Care",
        "Hamro Dokan",
        "Personal Blog",
        "LCS Bikes",
        "Tufan",
      ],
      skills: [
        "Fullstack Development",
        "Django",
        "React",
        "ASP.NET Core",
        "Flask",
        "SQL",
        "Docker",
        "Neovim",
      ],
      languages: ["Python", "C#", "JavaScript"],
      education: ["Bachelor's in Computer Application"],
      interests: [
        "Software Engineering",
        "Deep Learning",
        "Computer Vision",
        "System Design",
      ],
      resume: ["Nitesh_Raya_Resume.pdf"],
      settings: ["macOS", "Neovim", "Tmux", "pyenv", "Docker"],
      trash: [
        "windows-registry.backup",
        "abandoned-todo",
        "half-done-flutter-app",
      ],
    };
    this.state = {
      terminal: [],
    };
    this.availableCommands =
      "ls, cd, pwd, echo, clear, exit, mkdir, code, about-nitesh, resume, chrome, spotify, sendmsg, settings, trash, neofetch";
  }

  componentDidMount() {
    this.reStartTerminal();
  }

  componentDidUpdate() {
    clearInterval(this.cursor);
    this.startCursor(this.terminal_rows - 2);
  }

  componentWillUnmount() {
    clearInterval(this.cursor);
  }

  reStartTerminal = () => {
    clearInterval(this.cursor);
    $("#terminal-body").empty();
    this.appendTerminalRow();
  };

  appendTerminalRow = () => {
    let terminal = this.state.terminal;
    terminal.push(this.terminalRow(this.terminal_rows));
    this.setState({ terminal });
    this.terminal_rows += 2;
  };

  neofetch = () => {
    const asciiArt = `
<div class="flex flex-col lg:flex-row gap-6 font-mono text-xs leading-tight">
  <div class="text-white whitespace-pre font-mono">
<span class="text-green-400">                 ,xNMM.          </span><span class="text-cyan-400 font-bold">nitesh</span><span class="text-white">@</span><span class="text-cyan-400 font-bold">Niteshs-MacBook-Air</span>
<span class="text-yellow-400">               .OMMMMo           </span><span class="text-gray-400">------------------------------------</span>
<span class="text-yellow-400">               OMMM0,            </span><span class="text-cyan-400">OS:</span><span class="text-white"> macOS 15.6.1 24G90 arm64</span>
<span class="text-red-400">     .;loddo:' loolloddol;.      </span><span class="text-cyan-400">Host:</span><span class="text-white"> MacBookAir10,1</span>
<span class="text-red-400">   cKMMMMMMMMMMNWMMMMMMMMMM0:    </span><span class="text-cyan-400">Kernel:</span><span class="text-white"> 24.6.0</span>
<span class="text-red-400"> .KMMMMMMMMMMMMMMMMMMMMMMMWd.    </span><span class="text-cyan-400">Uptime:</span><span class="text-white"> 3 days, 20 hours, 57 mins</span>
<span class="text-red-400"> XMMMMMMMMMMMMMMMMMMMMMMMX.      </span><span class="text-cyan-400">Packages:</span><span class="text-white"> 197 (brew)</span>
<span class="text-red-400">;MMMMMMMMMMMMMMMMMMMMMMMM:       </span><span class="text-cyan-400">Shell:</span><span class="text-white"> zsh 5.9</span>
<span class="text-red-400">:MMMMMMMMMMMMMMMMMMMMMMMM:       </span><span class="text-cyan-400">Resolution:</span><span class="text-white"> 1920x1080, 1680x1050</span>
<span class="text-red-400">.MMMMMMMMMMMMMMMMMMMMMMMMX.      </span><span class="text-cyan-400">DE:</span><span class="text-white"> Aqua</span>
<span class="text-red-400"> kMMMMMMMMMMMMMMMMMMMMMMMMWd.    </span><span class="text-cyan-400">WM:</span><span class="text-white"> Quartz Compositor</span>
<span class="text-red-400"> .XMMMMMMMMMMMMMMMMMMMMMMMMMMk   </span><span class="text-cyan-400">WM Theme:</span><span class="text-white"> Blue (Dark)</span>
<span class="text-yellow-400">  .XMMMMMMMMMMMMMMMMMMMMMMMMK.   </span><span class="text-cyan-400">Terminal:</span><span class="text-white"> iTerm2</span>
<span class="text-yellow-400">    kMMMMMMMMMMMMMMMMMMMMMMd     </span><span class="text-cyan-400">Terminal Font:</span><span class="text-white"> IosevkaTermNF 20</span>
<span class="text-green-400">     ;KMMMMMMMWXXWMMMMMMMk.      </span><span class="text-cyan-400">CPU:</span><span class="text-white"> Apple M1</span>
<span class="text-green-400">       .cooc,.    .,coo:.        </span><span class="text-cyan-400">GPU:</span><span class="text-white"> Apple M1</span>
<span class="text-white">                                 </span><span class="text-cyan-400">Memory:</span><span class="text-white"> 1557MiB / 8192MiB</span>
<span class="text-white">                                 </span><span class="text-cyan-400">Local IP:</span><span class="text-white">127.0.0.1</span>
    <div class="mt-2 flex space-x-1">
      <div class="w-6 h-4 bg-black"></div>
      <div class="w-6 h-4 bg-red-600"></div>
      <div class="w-6 h-4 bg-green-600"></div>
      <div class="w-6 h-4 bg-yellow-500"></div>
      <div class="w-6 h-4 bg-blue-600"></div>
      <div class="w-6 h-4 bg-purple-600"></div>
      <div class="w-6 h-4 bg-cyan-400"></div>
      <div class="w-6 h-4 bg-white"></div>
    </div>
  </div>
</div>`;

    return asciiArt;
  };

  terminalRow = (id) => {
    return (
      <React.Fragment key={id}>
        <div className="flex w-full h-5">
          <div className="flex">
            <div className=" text-ubt-green">nitesh@Mac</div>
            <div className="text-white mx-px font-medium">:</div>
            <div className=" text-ubt-blue">{this.current_directory}</div>
            <div className="text-white mx-px font-medium mr-1">$</div>
          </div>
          <div
            id="cmd"
            onClick={this.focusCursor}
            className=" bg-transparent relative flex-1 overflow-hidden"
          >
            <span
              id={`show-${id}`}
              className=" float-left whitespace-pre pb-1 opacity-100 font-normal tracking-wider"
            ></span>
            <div
              id={`cursor-${id}`}
              className=" float-left mt-1 w-1.5 h-3.5 bg-white"
            ></div>
            <input
              id={`terminal-input-${id}`}
              data-row-id={id}
              onKeyDown={this.checkKey}
              onBlur={this.unFocusCursor}
              className=" absolute top-0 left-0 w-full opacity-0 outline-none bg-transparent"
              spellCheck={false}
              autoFocus={true}
              autoComplete="off"
              type="text"
            />
          </div>
        </div>
        <div id={`row-result-${id}`} className={"my-2 font-normal"}></div>
      </React.Fragment>
    );
  };

  focusCursor = (e) => {
    clearInterval(this.cursor);
    this.startCursor($(e.target).data("row-id"));
  };

  unFocusCursor = (e) => {
    this.stopCursor($(e.target).data("row-id"));
  };

  startCursor = (id) => {
    clearInterval(this.cursor);
    $(`input#terminal-input-${id}`).trigger("focus");
    $(`input#terminal-input-${id}`).on("input", function () {
      $(`#cmd span#show-${id}`).text($(this).val());
    });
    this.cursor = window.setInterval(function () {
      if ($(`#cursor-${id}`).css("visibility") === "visible") {
        $(`#cursor-${id}`).css({ visibility: "hidden" });
      } else {
        $(`#cursor-${id}`).css({ visibility: "visible" });
      }
    }, 500);
  };

  stopCursor = (id) => {
    clearInterval(this.cursor);
    $(`#cursor-${id}`).css({ visibility: "visible" });
  };

  removeCursor = (id) => {
    this.stopCursor(id);
    $(`#cursor-${id}`).css({ display: "none" });
  };

  clearInput = (id) => {
    $(`input#terminal-input-${id}`).trigger("blur");
  };

  checkKey = (e) => {
    if (e.key === "Enter") {
      let terminal_row_id = $(e.target).data("row-id");
      let command = $(`input#terminal-input-${terminal_row_id}`).val().trim();
      if (command.length !== 0) {
        this.removeCursor(terminal_row_id);
        this.handleCommands(command, terminal_row_id);
      } else return;
      this.prev_commands.push(command);
      this.commands_index = this.prev_commands.length - 1;
      this.clearInput(terminal_row_id);
    }
  };

  childDirectories = (parent) => {
    let files = [];
    files.push(`<div class="flex justify-start flex-wrap">`);
    this.child_directories[parent].forEach((file) => {
      files.push(`<span class="font-bold mr-2 text-ubt-blue">'${file}'</span>`);
    });
    files.push(`</div>`);
    return files;
  };

  closeTerminal = () => {
    $("#close-terminal").trigger("click");
  };

  handleCommands = (command, rowId) => {
    let words = command.split(" ").filter(Boolean);
    let main = words[0];
    words.shift();
    let result = "";
    let rest = words.join(" ").trim();

    switch (main) {
      case "cd":
        if (words.length === 0 || rest === "" || command == "cd ..") {
          this.current_directory = "~";
          this.curr_dir_name = "root";
          break;
        }
        if (this.child_directories[this.curr_dir_name]?.includes(rest)) {
          this.current_directory += "/" + rest;
          this.curr_dir_name = rest;
        } else {
          result = `bash: cd: ${rest}: No such file or directory`;
        }
        break;
      case "ls":
        let target = words[0] || this.curr_dir_name;
        if (target in this.child_directories) {
          result = this.childDirectories(target).join("");
        } else {
          result = `ls: cannot access '${target}': No such file or directory`;
        }
        break;
      case "pwd":
        result = this.current_directory.replace("~", "/home/nitesh");
        break;
      case "echo":
        result = this.xss(words.join(" "));
        break;
      case "resume":
        result = `<a href="/resume.pdf" target="_blank" class="text-ubt-blue underline">Open Resume</a>`;
        break;
      case "about-nitesh":
        result = `👋 Hi, I'm <b>Nitesh Raya</b>, a fullstack developer who loves Django, React, and building clean systems.`;
        break;
      case "projects":
      case "skills":
      case "languages":
      case "education":
      case "interests":
      case "settings":
      case "trash":
        if (this.child_directories[main]) {
          result = this.childDirectories(main).join("");
        } else {
          result = `Command not found, or not yet implemented.<br>Available Commands: [${this.availableCommands}]`;
        }
        break;
      case "clear":
        this.reStartTerminal();
        return;
      case "exit":
        this.closeTerminal();
        return;
      case "spotify":
        if (words[0] === "." || words.length === 0) {
          this.props.openApp("spotify");
        } else {
          result = `Command not found, or not yet implemented.<br>Available Commands: [${this.availableCommands}]`;
        }
        break;
      case "chrome":
        if (words[0] === "." || words.length === 0) {
          this.props.openApp("chrome");
        } else {
          result = `Command not found, or not yet implemented.<br>Available Commands: [${this.availableCommands}]`;
        }
        break;
      case "todoist":
      case "code":
        if (words[0] === "." || words.length === 0) {
          this.props.openApp("vscode");
        } else {
          result = `Command not found, or not yet implemented.<br>Available Commands: [${this.availableCommands}]`;
        }
        break;
      case "sendmsg":
        this.props.openApp(main);
        break;
      case "sudo":
        ReactGA.event({
          category: "Sudo Access",
          action: "lol",
        });
        result =
          "<img class=' w-2/5' src='./images/memes/used-sudo-command.webp' />";
        break;
      case "neofetch":
        result = this.neofetch();
        break;
      default:
        result = `Command not found, or not yet implemented.<br>Available Commands: [${this.availableCommands}]`;
    }
    document.getElementById(`row-result-${rowId}`).innerHTML = result;
    this.appendTerminalRow();
  };

  xss(str) {
    if (!str) return;
    return str
      .split("")
      .map((char) => {
        switch (char) {
          case "&":
            return "&amp";
          case "<":
            return "&lt";
          case ">":
            return "&gt";
          case '"':
            return "&quot";
          case "'":
            return "&#x27";
          case "/":
            return "&#x2F";
          default:
            return char;
        }
      })
      .join("");
  }

  render() {
    return (
      <div
        className="h-full w-full bg-ub-drk-abrgn text-white text-sm font-bold"
        id="terminal-body"
      >
        {this.state.terminal}
      </div>
    );
  }
}

export default Terminal;

export const displayTerminal = (addFolder, openApp) => {
  return (
    <Terminal addFolder={addFolder} openApp={openApp}>
      {" "}
    </Terminal>
  );
};
