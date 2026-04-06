export default function OutputBox({ output }) {
    const copy = () => {
      navigator.clipboard.writeText(output);
      alert("Copied ✅");
    };
  
    const download = () => {
      const blob = new Blob([output], { type: "text/plain" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "output.txt";
      a.click();
    };
  
    return (
      <div className="bg-black/60 border border-white/10 rounded-xl overflow-hidden">
  
        {/* TOP BAR */}
        <div className="flex justify-between items-center px-4 py-2 bg-white/5 border-b border-white/10">
          <span className="text-xs text-gray-400">Result</span>
  
          <div className="flex gap-2">
            <button onClick={copy} className="btn-sm hover:bg-gray-600">
              Copy
            </button>
            <button onClick={download} className="btn-sm hover:bg-gray-600">
              Download
            </button>
          </div>
        </div>
  
        {/* CONTENT */}
        <pre className="p-4 text-sm text-green-400 overflow-x-auto font-mono">
          {output || "// Output will appear here"}
        </pre>
      </div>
    );
  }