import { useState } from "react";
import { RefreshCw, CheckCircle, Clock } from "lucide-react";
import axios from "axios";

const VideoForm = ({ onVideoReady }) => {
  const [topic, setTopic] = useState("");
  const [duration, setDuration] = useState(30);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!topic.trim()) {
      alert("Please enter a topic.");
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post("https://02cz8hx7-8000.inc1.devtunnels.ms/api/generate/", {
        topic,
        duration,
      });

      const docId = res.data.firestore_doc_id;
      if (docId) {
        onVideoReady(docId);
      } else {
        alert("Video generation failed.");
      }
    } catch (err) {
      console.error("Error generating video:", err);
      alert("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4 bg-gray-800 p-6 rounded-lg shadow-lg border border-gray-700 max-w-md w-full">
      <div className="flex items-center space-x-2">
        <h2 className="text-2xl font-semibold text-white">🎬 Generate Video</h2>
        {loading && <Clock className="w-5 h-5 text-blue-400 animate-pulse" />}
      </div>
      <div className="space-y-3">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">
            Video Topic
          </label>
          <input
            type="text"
            className="w-full p-3 rounded bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
            placeholder="e.g., Introduction to Python Programming"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">
            Duration (seconds)
          </label>
          <input
            type="number"
            className="w-full p-3 rounded bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
            placeholder="30"
            value={duration}
            onChange={(e) => setDuration(Number(e.target.value))}
            min={5}
            max={300}
          />
          <p className="text-xs text-gray-400 mt-1">Recommended: 30-60 seconds</p>
        </div>
      </div>
      <button
        className={`w-full font-semibold py-3 rounded transition-all duration-200 ${
          loading
            ? "bg-gray-600 cursor-not-allowed text-gray-400"
            : "bg-primary-500 hover:bg-primary-600 text-white hover:shadow-lg"
        }`}
        onClick={handleGenerate}
        disabled={loading}
      >
        {loading ? (
          <span className="flex items-center justify-center">
            <RefreshCw className="animate-spin -ml-1 mr-3 h-5 w-5" />
            Generating Video...
          </span>
        ) : (
          <span className="flex items-center justify-center">
            <CheckCircle className="mr-2 h-5 w-5" />
            Generate Video
          </span>
        )}
      </button>
      <div className="text-xs text-gray-400 text-center">
        <p>🔄 Waiting for backend response...</p>
        <p>⏱️ Generation time depends on video complexity</p>
      </div>
    </div>
  );
};

export default VideoForm;
