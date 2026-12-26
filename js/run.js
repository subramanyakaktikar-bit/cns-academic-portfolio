importScripts("https://cdn.jsdelivr.net/pyodide/v0.27.2/full/pyodide.js");

let ready = loadPyodide({
  indexURL: "https://cdn.jsdelivr.net/pyodide/v0.27.2/full/"
});

onmessage = async ({ data: [source, values] }) => {
  try {
    const py = await ready;
    py.globals.set("source", source);
    py.globals.set("entries", JSON.stringify(values));
    const result = py.runPython(`
import json, io, contextlib
lines = iter(json.loads(entries))
def read(prompt=""):
    value = next(lines)
    print(prompt + value)
    return value
stream = io.StringIO()
with contextlib.redirect_stdout(stream):
    exec(source, {"__name__": "__main__", "input": read})
stream.getvalue()
`);
    postMessage(result);
  } catch (e) {
    postMessage("Check your inputs. " + (e && e.message ? e.message : String(e)));
  }
};
