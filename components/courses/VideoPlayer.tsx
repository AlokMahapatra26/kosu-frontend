'use client';

interface VideoPlayerProps {
  videoUrl: string;
  onComplete?: () => void;
}

export default function VideoPlayer({ videoUrl, onComplete }: VideoPlayerProps) {
  const handleEnded = () => {
    if (onComplete) {
      onComplete();
    }
  };

  return (
    <div className="relative w-full bg-black rounded-lg overflow-hidden" style={{ paddingBottom: '56.25%' }}>
      <video
        src={videoUrl}
        controls
        className="absolute top-0 left-0 w-full h-full"
        onEnded={handleEnded}
      >
        Your browser does not support the video tag.
      </video>
    </div>
  );
}
