import React, { useRef, useEffect, useState, useCallback } from 'react';
import { UploadIcon, CaptureIcon, CloseIcon, HelpIcon } from './Icons';

interface CameraViewProps {
  onCapture: (imageSrc: string) => void;
  onClose: () => void;
}

const CameraView: React.FC<CameraViewProps> = ({ onCapture, onClose }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [hasCamera, setHasCamera] = useState(true);

  useEffect(() => {
    let stream: MediaStream | null = null;
    const enableCamera = async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'environment' },
        });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (err) {
        console.error("Error accessing camera: ", err);
        setHasCamera(false);
      }
    };

    enableCamera();

    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const handleCaptureClick = useCallback(() => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const context = canvas.getContext('2d');
      if (context) {
        context.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
        const dataUrl = canvas.toDataURL('image/jpeg');
        onCapture(dataUrl);
      }
    }
  }, [onCapture]);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        if (typeof e.target?.result === 'string') {
          onCapture(e.target.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="relative w-full h-full bg-black">
      <video
        ref={videoRef}
        autoPlay
        playsInline
        className="w-full h-full object-cover"
      ></video>
      {!hasCamera && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black bg-opacity-75 text-white p-4">
            <h2 className="text-xl font-bold mb-2">Camera Not Found</h2>
            <p className="text-center">Could not access the camera. Please check permissions and try again, or upload an image instead.</p>
        </div>
      )}
      <canvas ref={canvasRef} className="hidden"></canvas>
      
      {/* Top Controls */}
      <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-center bg-gradient-to-b from-black/50 to-transparent">
        <button onClick={onClose} className="p-2 bg-black/30 rounded-full backdrop-blur-sm">
          <CloseIcon className="w-6 h-6 text-white" />
        </button>
        <button className="p-2 bg-black/30 rounded-full backdrop-blur-sm">
          <HelpIcon className="w-6 h-6 text-white" />
        </button>
      </div>

      {/* Bottom Controls */}
      <div className="absolute bottom-0 left-0 right-0 p-8 flex justify-center items-center bg-gradient-to-t from-black/50 to-transparent">
        <div className="flex items-center w-full max-w-xs justify-between">
            <button onClick={handleUploadClick} className="p-3 bg-white/20 rounded-full backdrop-blur-sm">
              <UploadIcon className="w-7 h-7 text-white" />
            </button>
            <input type="file" accept="image/*" ref={fileInputRef} onChange={handleFileChange} className="hidden" />
            
            <button onClick={handleCaptureClick} disabled={!hasCamera} className="w-20 h-20 bg-white rounded-full flex items-center justify-center border-4 border-black/30 disabled:bg-gray-400">
                <CaptureIcon className="w-16 h-16 text-white" />
            </button>

            <div className="w-12 h-12"></div>
        </div>
      </div>
    </div>
  );
};

export default CameraView;