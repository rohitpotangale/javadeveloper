import Layout from "../components/Layout";
import { Link } from "react-router-dom";

export default function Home() {
  const tools = [
    { name: "JSON to Java", path: "/json-to-java" },
    { name: "POJO + Lombok", path: "/pojo-generator" },
    { name: "Regex Tester", path: "/regex-tester" },
    { name: "YAML Generator", path: "/yaml-generator" },
  ];

  return (
    <Layout>
      <h1 className="text-3xl font-bold mb-2">
        Java Developer Tools ⚡
      </h1>

      <p className="text-gray-400 mb-6">
        Fast, free tools for Java developers. No login required.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {tools.map((tool) => (
          <Link
            key={tool.path}
            to={tool.path}
            className="card hover:bg-gray-800 transition"
          >
            {tool.name}
          </Link>
        ))}
      </div>
    </Layout>
  );
}