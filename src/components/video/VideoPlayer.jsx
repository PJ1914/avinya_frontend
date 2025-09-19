import { useEffect, useState } from "react";
import { db } from "../../config/firebase";
import { collection, getDocs, doc, getDoc } from "firebase/firestore";
import { Play, Download, Clock, Video as VideoIcon, Loader2 } from "lucide-react";

const VideoPlayer = ({ docId }) => {
  const [videoSrc, setVideoSrc] = useState(null);
  const [loading, setLoading] = useState(true);
  const [topic, setTopic] = useState("");
  const [duration, setDuration] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!docId) return;

    const fetchVideo = async () => {
      try {
        setError(null);
        const mainDoc = await getDoc(doc(db, "videos", docId));
        if (mainDoc.exists()) {
          const data = mainDoc.data();
          setTopic(data.topic || "Untitled");
          setDuration(data.duration);
        }

        const segmentsSnap = await getDocs(
          collection(db, `videos/${docId}/video_segments`)
        );

        const orderedSegments = segmentsSnap.docs
          .sort((a, b) => a.data().segment_index - b.data().segment_index)
          .map((doc) => doc.data().content);

        const fullBase64 = orderedSegments.join("");
        const blob = base64ToBlob(fullBase64, "video/mp4");
        const url = URL.createObjectURL(blob);
        setVideoSrc(url);
      } catch (error) {
        console.error("Failed to load video:", error);
        setError("Failed to load video. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchVideo();
  }, [docId]);

  const base64ToBlob = (base64, mimeType) => {
    const byteChars = atob(base64);
    const byteArrays = [];

    for (let i = 0; i < byteChars.length; i += 1024) {
      const slice = byteChars.slice(i, i + 1024);
      const byteNumbers = new Array(slice.length);
      for (let j = 0; j < slice.length; j++) {
        byteNumbers[j] = slice.charCodeAt(j);
      }
      byteArrays.push(new Uint8Array(byteNumbers));
    }

    return new Blob(byteArrays, { type: mimeType });
  };

  const downloadVideo = () => {
    if (videoSrc) {
      const a = document.createElement('a');
      a.href = videoSrc;
      a.download = `${topic.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.mp4`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }
  };

  if (loading) {
    return (
      <div className="w-full max-w-md mx-auto">
        <div className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden shadow-lg">
          <div className="aspect-video bg-gray-900 flex items-center justify-center">
            <div className="text-center">
              <Loader2 className="w-8 h-8 text-blue-400 animate-spin mx-auto mb-3" />
              <p className="text-gray-300 text-sm">Loading video...</p>
            </div>
          </div>
          <div className="p-4">
            <div className="h-4 bg-gray-700 rounded animate-pulse mb-2"></div>
            <div className="h-3 bg-gray-700 rounded animate-pulse w-2/3"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full max-w-md mx-auto">
        <div className="bg-gray-800 rounded-xl border border-red-500/20 overflow-hidden shadow-lg">
          <div className="aspect-video bg-gray-900 flex items-center justify-center">
            <div className="text-center">
              <VideoIcon className="w-8 h-8 text-red-400 mx-auto mb-3" />
              <p className="text-red-400 text-sm">{error}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!videoSrc) return null;

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
        {/* Video Container */}
        <div className="aspect-video bg-black relative group">
          <video
            controls
            src={videoSrc}
            className="w-full h-full object-contain"
            poster="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%23111827'/%3E%3C/svg%3E"
          />
          {/* Play Overlay */}
          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center pointer-events-none">
            <div className="bg-white/10 backdrop-blur-sm rounded-full p-3">
              <Play className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>

        {/* Video Info */}
        <div className="p-4">
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1 min-w-0">
              <h3 className="text-white font-medium text-sm leading-5 line-clamp-2 mb-1">
                {topic}
              </h3>
              {duration && (
                <div className="flex items-center text-gray-400 text-xs">
                  <Clock className="w-3 h-3 mr-1" />
                  <span>{duration}s</span>
                </div>
              )}
            </div>
            <button
              onClick={downloadVideo}
              className="ml-3 p-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors duration-200 flex-shrink-0"
              title="Download video"
            >
              <Download className="w-4 h-4 text-gray-300" />
            </button>
          </div>

          {/* Video Status */}
          <div className="flex items-center justify-between text-xs text-gray-400">
            <div className="flex items-center">
              <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
              <span>Ready</span>
            </div>
            <span>AI Generated</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;
