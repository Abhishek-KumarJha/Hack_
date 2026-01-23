function runCode() {
  const code = document.getElementById("code").value;
  const outputElement = document.getElementById("output");
  const language = document.getElementById("language").value;

  outputElement.innerHTML = ""; // Clear previous output

  if (language === "javascript") {
    try {
      // Use eval to execute JavaScript code
      const result = eval(code);
      if (result !== undefined) {
        outputElement.innerHTML = `<pre>${JSON.stringify(result, null, 2)}</pre>`;
      } else {
        outputElement.innerHTML = "<pre>Code executed successfully (no return value)</pre>";
      }
    } catch (error) {
      outputElement.innerHTML = `<pre style="color: red;">Error: ${error.message}</pre>`;
    }
  } else {
    outputElement.innerHTML = `<pre>Compilation for ${language} is not supported yet. Please use an online compiler like JDoodle or Replit.</pre>`;
  }
}
