const express = require("express");
const cors = require("cors");
const { exec } = require("child_process");
const fs = require("fs");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/run", (req, res) => {
 const { code, language, input } = req.body;
  let fileName;
  let command;

  if (language === "python") {
    fileName = "temp.py";
    fs.writeFileSync(fileName, code);
    command = `python ${fileName}`;
  } 
  else if (language === "cpp") {
    fileName = "temp.cpp";
    fs.writeFileSync(fileName, code);
    command = `g++ temp.cpp -o temp && ./temp`;
  } 
  else if (language === "java") {
    fileName = "Main.java";
    fs.writeFileSync(fileName, code);
    command = `javac Main.java && java Main`;
  } 
  else {
    return res.json({ output: "Unsupported language" });
  }

  const process = exec(command ,{ timeout: 5000 }, (error, stdout, stderr) => {
  if (error) return res.json({ output: stderr });
  res.json({ output: stdout });
});

// 🔥 send input to program
if (input) {
  process.stdin.write(input + "\n");
  process.stdin.end();
}
});

app.listen(5000, () => {
  console.log("Backend running on port 5000");
});
