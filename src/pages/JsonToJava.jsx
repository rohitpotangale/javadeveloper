import { useState } from "react";
import Layout from "../components/Layout";
import OutputBox from "../components/OutputBox";


export default function JsonToJava() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const convert = () => {
    try {
      const obj = JSON.parse(input);
      const fields = Object.keys(obj)
        .map((k) => `private String ${k};`)
        .join("\n");

      setOutput(`public class Model {\n${fields}\n}`);
    } catch {
      setOutput("Invalid JSON");
    }
  };

  return (
    <Layout>
  <h2 className="text-xl font-semibold text-white mb-4">
  JSON → Java Class
</h2>

  <textarea
    className="input"
    placeholder="Paste your JSON here..."
    value={input}
    onChange={(e) => setInput(e.target.value)}
  />

  <button onClick={convert} className="btn">
    Convert to Java
  </button>

  <OutputBox output={output} />
</Layout>
  );
}