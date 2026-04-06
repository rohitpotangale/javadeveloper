import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import JsonToJava from "./pages/JsonToJava";
import RegexTester from "./pages/RegexTester";
import YamlGenerator from "./pages/YamlGenerator";
import PojoGenerator from "./pages/PojoGenerator";
import JavaInterviewAdvanced from "./pages/JavaInterviewAdvanced";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/json-to-java" element={<JsonToJava />} />
        <Route path="/regex-tester" element={<RegexTester />} />
        <Route path="/yaml-generator" element={<YamlGenerator />} />
        <Route path="/pojo-generator" element={<PojoGenerator />} />
        <Route path="/interview" element={<JavaInterviewAdvanced />} />
      </Routes>
    </BrowserRouter>
  );
}