export default function ToolUI({
    title,
    description,
    input,
    setInput,
    output,
    onRun,
    placeholder = "Paste input..."
  }) {
    return (
      <div className="space-y-6">
  
        {/* TITLE */}
        <div>
          <h1 className="text-2xl font-bold">{title}</h1>
          {description && (
            <p className="text-gray-400 mt-1">{description}</p>
          )}
        </div>
  
        {/* INPUT SECTION */}
        <div>
          <label className="block text-sm mb-2 text-gray-300">
            Input
          </label>
  
          <textarea
           className="input min-h-[120px] md:min-h-[180px]"
            placeholder={placeholder}
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
  
          <button onClick={onRun} className="btn mt-2">
            Convert
          </button>
        </div>
  
        {/* OUTPUT SECTION */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="text-sm text-gray-300">Output</label>
  
            {output && (
              <button
                onClick={() => navigator.clipboard.writeText(output)}
                className="btn-sm"
              >
                Copy
              </button>
            )}
          </div>
  
          <div className="bg-black border border-gray-700 rounded p-3 min-h-[120px]">
            <pre className="text-green-400 text-sm whitespace-pre-wrap">
              {output || "Your result will appear here..."}
            </pre>
          </div>
        </div>
  
      </div>
    );

            }