const JAVA_KEY = "62";
const CPP_KEY = "53";
const PYTHON_KEY = "70";

const BASE_URL = "http://34.72.83.62/submissions";

function codeEditor(lang_id) {

  // Create editor
 var editor = {
  getValue: () => document.getElementById("editor").value,
  setValue: (val) => document.getElementById("editor").value = val
};

  editor.setTheme("ace/theme/twilight");

  // 🔥 Fix typing issue (IMPORTANT)
  editor.textInput.getElement().disabled = false;

  // 🔥 Language mode + default code
  if (lang_id == CPP_KEY) {
    editor.session.setMode("ace/mode/c_cpp");
    editor.setValue(`#include <iostream>
using namespace std;

int main() {
    cout << "Hello World";
    return 0;
}`, -1);
  }

  else if (lang_id == JAVA_KEY) {
    editor.session.setMode("ace/mode/java");
    editor.setValue(`public class Main {
  public static void main(String[] args) {
    System.out.println("Hello");
  }
}`, -1);
  }

  else if (lang_id == PYTHON_KEY) {
    editor.session.setMode("ace/mode/python");
    editor.setValue(`print("Hello World")`, -1);
  }

  // 🔥 Editor settings
  editor.setOptions({
    fontSize: "14px",
    showPrintMargin: false,
    readOnly: false
  });

  editor.focus();

  // 🔥 Button click (NO duplicate binding)
  $("button").off("click").on("click", async function () {

    let code = editor.getValue();
    $("#ans").html("Loading...");

    let data = {
      source_code: code,
      language_id: lang_id,
      stdin: "",
    };

    try {
      // STEP 1: Send code
      let res = await $.ajax({
        url: BASE_URL,
        type: "POST",
        data: data,
      });

      let token = res.token;

      // wait 2 sec
      await new Promise(r => setTimeout(r, 2000));

      // STEP 2: Get output
      let result = await $.ajax({
        url: BASE_URL + "/" + token,
        type: "GET",
      });

      $("#ans").html(result.stdout || result.stderr || "No Output");

    } catch (err) {
      $("#ans").html("Error executing code");
      console.log(err);
    }

  });

}
