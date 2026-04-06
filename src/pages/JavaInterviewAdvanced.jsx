import { useState } from "react";
import data from "../data/javaQuestions.json";
import Layout from "../components/Layout";
import { Helmet } from "react-helmet";

export default function JavaInterviewAdvanced() {
const [search, setSearch] = useState("");
const [category, setCategory] = useState("All");
const [difficulty, setDifficulty] = useState("All");
const [openIndex, setOpenIndex] = useState(null);

const categories = ["All", ...new Set(data.map((q) => q.category))];
const difficulties = ["All", "Easy", "Medium", "Hard"];

const filtered = data.filter((item) => {
const q = item.q?.toLowerCase() || "";
const a = item.a?.toLowerCase() || "";


const matchesSearch =
  q.includes(search.toLowerCase()) ||
  a.includes(search.toLowerCase());

const matchesCategory =
  category === "All" || item.category === category;

const matchesDifficulty =
  difficulty === "All" || item.difficulty === difficulty;

return matchesSearch && matchesCategory && matchesDifficulty;

});

return ( <Layout overlay="usein-interview"> <Helmet> <title>Java Interview Questions</title> </Helmet>

  <div className="mt-12">

    <h2 className="text-2xl font-bold mb-4 text-white">
      Java Interview Questions
    </h2>

    {/* SEARCH */}
    <input
      className="input"
      placeholder="Search questions..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />

    {/* FILTERS */}
    <div className="flex gap-2 flex-wrap my-3">
      {categories.map((cat, i) => (
        <button key={i} onClick={() => setCategory(cat)}  className={`btn-sm ${
          category === cat
            ? "bg-blue-600 text-white border border-blue-400"
            : "bg-gray-700 text-gray-300"
        }`}>
          {cat}
        </button>
      ))}
    </div>

    <div className="flex gap-2 flex-wrap mb-4">
      {difficulties.map((d, i) => (
        <button key={i} onClick={() => setDifficulty(d)} className={`btn-sm ${
          difficulty === d
            ? "bg-green-600 text-white border border-green-400"
            : "bg-gray-700 text-gray-300"
        }`}>
          {d}
        </button>
      ))}
    </div>

    {/* LIST */}
    <div className="space-y-3">
      {filtered.length === 0 ? (
        <p>No results found</p>
      ) : (
        filtered.map((item, i) => (
          <div key={i} className="border border-gray-700 rounded-lg">

            <div
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="p-3 cursor-pointer flex justify-between bg-gray-800"
            >
              <span>{item.q}</span>
              <span>{openIndex === i ? "-" : "+"}</span>
            </div>

            {openIndex === i && (
              <div className="p-3 bg-gray-900">

                <p className="mb-2 text-gray-300">{item.a}</p>

                {/* COMPANY TAGS */}
                <div className="flex gap-2 mb-2">
                  {item.company?.map((c, idx) => (
                    <span key={idx} className="text-xs bg-blue-600 px-2 py-1 rounded">
                      {c}
                    </span>
                  ))}
                </div>

                {/* CODE */}
                {item.code && (
                  <pre className="bg-black p-2 rounded text-green-400 text-sm overflow-x-auto">
                    {item.code}
                  </pre>
                )}

              </div>
            )}
          </div>
        ))
      )}
    </div>
  </div>
</Layout>

);
}
