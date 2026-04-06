import { useState } from "react";
import Layout from "../components/Layout";
import ToolUI from "../components/ToolUI";
import { Helmet } from "react-helmet";

export default function PojoGenerator() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const generate = () => {
    try {
      const obj = JSON.parse(input);

      const fields = Object.keys(obj)
        .map((k) => `private String ${k};`)
        .join("\n");

      setOutput(
`import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class Model {
${fields}
}`
      );
    } catch {
      setOutput("Invalid JSON");
    }
  };

  return (
    <Layout>
      <Helmet>
        <title>POJO Generator with Lombok</title>
      </Helmet>

      <ToolUI
        title="POJO + Lombok Generator"
        description="Convert JSON to Java POJO with Lombok annotations."
        input={input}
        setInput={setInput}
        output={output}
        onRun={generate}
      />
    </Layout>
  );
}