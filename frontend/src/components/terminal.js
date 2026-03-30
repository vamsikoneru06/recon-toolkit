import React, { useState } from "react";

const Terminal = ({ result }) => {
  const [logs, setLogs] = useState(["System Ready..."]);

  const runCommand = (cmd) => {
    let output = "";

    if (cmd === "show ip") output = result?.ip || "No data";
    else if (cmd === "show ports") output = result?.ports?.join(", ") || "No data";
    else if (cmd === "help") output = "Commands: show ip, show ports";
    else output = "Command not found";

    setLogs([...logs, "> " + cmd, output]);
  };

  return (
    <div style={styles.terminal}>
      {logs.map((log, i) => (
        <div key={i}>{log}</div>
      ))}

      <input
        style={styles.input}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            runCommand(e.target.value);
            e.target.value = "";
          }
        }}
        placeholder="Type command..."
      />
    </div>
  );
};

const styles = {
  terminal: {
    background: "#000",
    color: "#00ffcc",
    padding: "15px",
    border: "1px solid #00ffcc",
    height: "200px",
    overflowY: "auto",
    fontFamily: "monospace"
  },
  input: {
    width: "100%",
    background: "black",
    border: "none",
    color: "#00ffcc",
    outline: "none",
    marginTop: "10px"
  }
};

export default Terminal;