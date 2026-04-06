import { useState } from "react";
import Layout from "../components/Layout";
import OutputBox from "../components/OutputBox";
import { Helmet } from "react-helmet";

export default function YamlGenerator() {
  const [name, setName] = useState("");
  const [port, setPort] = useState("");
  const [output, setOutput] = useState("");

  const generate = () => {
    setOutput(
`server:
  port: ${port}

spring:
  application:
    name: ${name}`
    );
  };

  return (
    <Layout>
      <Helmet>
        <title>application.yml Generator</title>
      </Helmet>

      <h1 className="text-2xl font-bold mb-4">
        application.yml Generator
      </h1>

      <input
        className="input"
        placeholder="Application Name"
        onChange={(e) => setName(e.target.value)}
      />

      <input
        className="input"
        placeholder="Port (e.g. 8080)"
        onChange={(e) => setPort(e.target.value)}
      />

      <button onClick={generate} className="btn mb-4">
        Generate YAML
      </button>

      <OutputBox output={output} />
    </Layout>
  );
}