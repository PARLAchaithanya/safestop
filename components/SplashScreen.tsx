import React from 'react';

const SplashScreen: React.FC = () => {
  return (
    <div className="absolute inset-0 w-full h-full flex items-center justify-center bg-black">
      <video
        src="https://res.cloudinary.com/dsiwumpo7/video/upload/v1759854869/WhatsApp_Video_2025-10-07_at_22.00.35_49dcc6bb_lul172.mp4"
        autoPlay
        muted
        playsInline
        className="w-full h-full object-contain"
        aria-label="SafeStop logo animation"
      />
    </div>
  );
};

export default SplashScreen;