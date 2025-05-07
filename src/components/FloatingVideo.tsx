import React, { useRef, useState } from "react";

const FloatingVideo: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null); // Specify the type for videoRef
  const [isOpen, setIsOpen] = useState(true);

  const toggleVideo = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play();
      } else {
        videoRef.current.pause();
      }
    }
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  return (
    isOpen && (
      <div className="fixed bottom-4 right-4 w-36 h-36 md:w-64 md:h-64 bg-black rounded-full overflow-hidden shadow-lg z-50 flex items-center justify-center">
        <video
          ref={videoRef}
          className="w-full h-full object-cover"
          controls
          onClick={toggleVideo}
        >
          <source src="/assets/videos/video.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <button
          onClick={handleClose}
          className="absolute top-2 right-2 bg-black text-white rounded-full p-2"
          title="Close Video"
        >
          -
        </button>
      </div>
    )
  );
};

export default FloatingVideo;
