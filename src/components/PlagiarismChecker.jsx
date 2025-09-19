import { useState } from "react";
import axios from "axios";
import { Search, ShieldCheck, AlertCircle, BarChart2, Info } from "lucide-react";

const API_URL = "http://127.0.0.1:8000/api/books/check-plagiarism/";

const PlagiarismChecker = () => {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleCheck = async () => {
    setError(null);
    setResult(null);
    if (!code.trim()) {
      setError("Please paste some code to check.");
      return;
    }
    setLoading(true);
    try {
      const res = await axios.post(API_URL, { code });
      setResult(res.data);
    } catch (err) {
      setError(
        err.response?.data?.error ||
        "Failed to check plagiarism. Try again later."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-900 min-h-screen flex items-center justify-center py-12 px-4">
      <div className="bg-gray-800 border border-gray-700 rounded-xl shadow-lg max-w-xl w-full p-8 space-y-6">
        <div className="flex items-center space-x-2 mb-2">
          <ShieldCheck className="w-6 h-6 text-blue-400" />
          <h2 className="text-2xl font-bold text-white">AI Code Plagiarism Checker</h2>
        </div>
        <textarea
          className="w-full h-40 p-4 rounded-lg bg-gray-900 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
          placeholder="Paste your code here..."
          value={code}
          onChange={e => setCode(e.target.value)}
        />
        <button
          className={`w-full py-3 rounded-lg font-semibold flex items-center justify-center transition-colors duration-200 ${loading ? "bg-gray-700 text-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700 text-white"}`}
          onClick={handleCheck}
          disabled={loading}
        >
          {loading ? (
            <span className="flex items-center">
              <Search className="animate-spin mr-2 h-5 w-5" />
              Checking...
            </span>
          ) : (
            <span className="flex items-center">
              <Search className="mr-2 h-5 w-5" />
              Check Plagiarism
            </span>
          )}
        </button>
        {error && (
          <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-3 flex items-center space-x-2 mt-2">
            <AlertCircle className="w-5 h-5 text-red-400" />
            <span className="text-red-300 text-sm">{error}</span>
          </div>
        )}
        {result && (
          <div className="bg-gray-900 border border-gray-700 rounded-lg p-4 mt-4 space-y-3">
            <h3 className="text-lg font-semibold text-white mb-2 flex items-center">
              <BarChart2 className="w-5 h-5 text-blue-400 mr-2" />
              Result
            </h3>
            <div className="grid grid-cols-2 gap-4 mb-2">
              <div>
                <p className="text-blue-400 font-bold">AI Probability</p>
                <p className="text-xl text-blue-300">{result.ai_probability}%</p>
              </div>
              <div>
                <p className="text-green-400 font-bold">Human Probability</p>
                <p className="text-xl text-green-300">{result.human_probability}%</p>
              </div>
              <div>
                <p className="text-yellow-400 font-bold">Confidence</p>
                <p className="text-xl text-yellow-300">{result.confidence}%</p>
              </div>
            </div>
            <div>
              <p className="text-gray-300 font-medium mb-1">Reasoning:</p>
              <p className="text-gray-400 text-sm">{result.reasoning}</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-blue-400 font-bold mb-1">AI Indicators</p>
                <ul className="list-disc pl-5 text-gray-300 text-sm">
                  {result.indicators?.ai_indicators?.map((ind, idx) => (
                    <li key={idx}>{ind}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-green-400 font-bold mb-1">Human Indicators</p>
                <ul className="list-disc pl-5 text-gray-300 text-sm">
                  {result.indicators?.human_indicators?.map((ind, idx) => (
                    <li key={idx}>{ind}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div>
              <p className="text-gray-300 font-medium mb-1 flex items-center">
                <Info className="w-4 h-4 text-gray-400 mr-1" />
                Code Stats
              </p>
              <ul className="text-gray-400 text-sm grid grid-cols-2 gap-2">
                <li>Total lines: {result.code_stats?.total_lines}</li>
                <li>Non-empty lines: {result.code_stats?.non_empty_lines}</li>
                <li>Comment lines: {result.code_stats?.comment_lines}</li>
                <li>Total characters: {result.code_stats?.total_characters}</li>
                <li>Has functions: {result.code_stats?.has_functions ? "Yes" : "No"}</li>
                <li>Has classes: {result.code_stats?.has_classes ? "Yes" : "No"}</li>
                <li>Has imports: {result.code_stats?.has_imports ? "Yes" : "No"}</li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PlagiarismChecker;