import { useEffect, useState } from "react";
import { db } from "../../config/firebase";
import { collection, getDocs } from "firebase/firestore";
import { RefreshCw, Play } from "lucide-react";

const VideoLibrary = ({ onVideoSelect }) => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAllVideos();
  }, []);

  const fetchAllVideos = async () => {
    setLoading(true);
    try {
      const videosRef = collection(db, "videos");
      const snapshot = await getDocs(videosRef);

      const allVideos = [];

      for (const videoDoc of snapshot.docs) {
        const docId = videoDoc.id;
        const videoData = videoDoc.data();

        const segmentsSnap = await getDocs(
          collection(db, `videos/${docId}/video_segments`)
        );

        const orderedSegments = segmentsSnap.docs
          .sort((a, b) => a.data().segment_index - b.data().segment_index)
          .map((doc) => doc.data().content);

        const fullBase64 = orderedSegments.join("");
        const blob = base64ToBlob(fullBase64, "video/mp4");
        const url = URL.createObjectURL(blob);

        allVideos.push({
          id: docId,
          topic: videoData.topic,
          duration: videoData.duration,
          url,
          createdAt: videoData.createdAt || new Date().toISOString(),
        });
      }

      // Sort by creation date, newest first
      allVideos.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      setVideos(allVideos);
    } catch (error) {
      console.error("Error fetching videos:", error);
    } finally {
      setLoading(false);
    }
  };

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

  return (
    <div className="mt-10">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white">📚 Video Library ({videos.length})</h2>
        <button
          onClick={fetchAllVideos}
          className="text-primary-400 hover:text-primary-300 p-2"
          disabled={loading}
        >
          <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      {loading ? (
        <div className="text-center py-8">
          <RefreshCw className="animate-spin mx-auto h-8 w-8 text-gray-500 mb-4" />
          <p className="text-gray-400">Loading videos...</p>
        </div>
      ) : videos.length === 0 ? (
        <div className="text-center py-8">
          <Play className="mx-auto h-12 w-12 text-gray-500 mb-4" />
          <p className="text-gray-400">No videos yet. Generate your first one!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((video) => (
            <div
              key={video.id}
              className="bg-gray-800 p-4 rounded-lg shadow-sm border border-gray-700 hover:bg-gray-700 transition-colors max-w-sm"
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-semibold text-white truncate flex-1">
                  {video.topic}
                </h3>
                {onVideoSelect && (
                  <button
                    onClick={() => onVideoSelect(video.id)}
                    className="ml-2 bg-primary-500 hover:bg-primary-600 text-white px-3 py-1 rounded text-sm"
                  >
                    Load
                  </button>
                )}
              </div>
              <p className="text-sm text-gray-400 mb-3">
                Duration: {video.duration}s • Created: {new Date(video.createdAt).toLocaleDateString()}
              </p>
              <div className="w-full" style={{ maxWidth: '300px', maxHeight: '200px', overflow: 'hidden' }}>
                <video
                  controls
                  src={video.url}
                  className="rounded w-full h-auto"
                  style={{ 
                    maxWidth: '300px',
                    maxHeight: '200px',
                    width: '100%',
                    height: 'auto',
                    objectFit: 'contain'
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default VideoLibrary;
