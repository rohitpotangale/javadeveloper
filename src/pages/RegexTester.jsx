import { useState } from "react";
import Layout from "../components/Layout";
import OutputBox from "../components/OutputBox";
import { Helmet } from "react-helmet";

export default function RegexTester() {
  const [text, setText] = useState("");
  const [regex, setRegex] = useState("");
  const [output, setOutput] = useState("");

  const test = () => {
    try {
      const match = text.match(new RegExp(regex, "g"));
      setOutput(match ? match.join(", ") : "No match");
    } catch {
      setOutput("Invalid regex");
    }
  };

  return (
    <Layout>
      <Helmet>
        <title>Regex Tester Online</title>
      </Helmet>

      <h1 className="text-2xl font-bold mb-2">Regex Tester</h1>

      <textarea
        className="input"
        placeholder="Enter text"
        onChange={(e) => setText(e.target.value)}
      />

      <input
        className="input"
        placeholder="Enter regex (example: \\d+)"
        onChange={(e) => setRegex(e.target.value)}
      />

      <button onClick={test} className="btn mb-4">
        Test Regex
      </button>

      <OutputBox output={output} />
    </Layout>
  );
}