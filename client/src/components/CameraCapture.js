import React, { useRef, useEffect, useState } from 'react';

function CameraCapture({ onCapture }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [stream, setStream] = useState(null);
  const [error, setError] = useState(null);
  const [facingMode, setFacingMode] = useState('environment'); // 'user' for front, 'environment' for back

  useEffect(() => {
    startCamera();
    return () => {
      stopCamera();
    };
  }, [facingMode]);

  const startCamera = async () => {
    try {
      stopCamera(); // Stop existing stream if any
      
      const constraints = {
        video: {
          facingMode: facingMode,
          width: { ideal: 1280 },
          height: { ideal: 720 }
        }
      };

      const mediaStream = await navigator.mediaDevices.getUserMedia(constraints);
      setStream(mediaStream);
      
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
      setError(null);
    } catch (err) {
      console.error('Error accessing camera:', err);
      setError('Unable to access camera. Please check permissions.');
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
  };

  const captureImage = () => {
    if (!videoRef.current || !canvasRef.current) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');

    // Set canvas dimensions to match video
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    // Draw video frame to canvas
    context.drawImage(video, 0, 0, canvas.width, canvas.height);

    // Convert to data URL
    const imageData = canvas.toDataURL('image/jpeg', 0.9);
    
    // Stop camera
    stopCamera();
    
    // Pass image to parent
    onCapture(imageData);
  };

  const switchCamera = () => {
    setFacingMode(prev => prev === 'environment' ? 'user' : 'environment');
  };

  return (
    <div className="camera-preview">
      {error ? (
        <div className="not-found">
          <p style={{ color: '#f44336', marginBottom: '20px' }}>{error}</p>
          <button className="btn btn-primary" onClick={startCamera}>
            Try Again
          </button>
        </div>
      ) : (
        <>
          <div className="video-container">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              style={{ width: '100%', height: '100%' }}
            />
          </div>
          <canvas ref={canvasRef} style={{ display: 'none' }} />
          <div className="camera-controls">
            <button 
              className="btn btn-primary" 
              onClick={captureImage}
              disabled={!stream}
            >
              Capture Photo
            </button>
            <button 
              className="btn btn-secondary" 
              onClick={switchCamera}
              disabled={!stream}
            >
              Switch Camera
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default CameraCapture;
