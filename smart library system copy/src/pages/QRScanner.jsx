import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, CheckCircle2, History, X, Camera, ScanLine, AlertCircle } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Html5Qrcode } from 'html5-qrcode';

export default function QRScanner() {
  const navigate = useNavigate();
  const [isScanning, setIsScanning] = useState(true);
  const [showSuccess, setShowSuccess] = useState(false);
  const [scannedData, setScannedData] = useState("");
  const [cameraError, setCameraError] = useState(false);
  const html5QrCodeRef = useRef(null);

  const [scanHistory, setScanHistory] = useState([
    { id: 1, title: 'Database Management Systems', time: '2 mins ago', status: 'returned' },
    { id: 2, title: 'Artificial Intelligence Basics', time: '1 hour ago', status: 'borrowed' }
  ]);

  useEffect(() => {
    // Initialize the scanner when component mounts
    html5QrCodeRef.current = new Html5Qrcode("reader");

    const startScanner = async () => {
      try {
        await html5QrCodeRef.current.start(
          { facingMode: "environment" }, // Prefer back camera
          {
            fps: 10,
            qrbox: { width: 250, height: 250 },
            aspectRatio: 1.0
          },
          (decodedText) => {
            // Success Callback
            setScannedData(decodedText);
            setIsScanning(false);
            setShowSuccess(true);
            html5QrCodeRef.current.stop();
          },
          (errorMessage) => {
            // Error Callback - continuously fires when no QR is in view, ignore safely
          }
        );
      } catch (err) {
        console.error("Error starting camera:", err);
        setCameraError(true);
      }
    };

    startScanner();

    // Cleanup on unmount
    return () => {
      if (html5QrCodeRef.current && html5QrCodeRef.current.isScanning) {
        html5QrCodeRef.current.stop().catch(console.error);
      }
    };
  }, []);

  // Manual fallback simulation
  const simulateScan = () => {
    if (html5QrCodeRef.current && html5QrCodeRef.current.isScanning) {
      html5QrCodeRef.current.stop().catch(console.error);
    }
    setScannedData("VAR-LIB-SIMULATED-001");
    setIsScanning(false);
    setShowSuccess(true);
  };

  const closeSuccess = () => {
    setShowSuccess(false);
    setScanHistory(prev => [
      { id: Date.now(), title: scannedData === "VAR-LIB-001" ? 'VAR Library Item' : 'Modern Operating Systems', time: 'Just now', status: 'borrowed' },
      ...prev
    ]);
    setIsScanning(true);
    
    // Restart camera
    if (html5QrCodeRef.current) {
      html5QrCodeRef.current.start(
        { facingMode: "environment" },
        { fps: 10, qrbox: { width: 250, height: 250 }, aspectRatio: 1.0 },
        (decodedText) => {
          setScannedData(decodedText);
          setIsScanning(false);
          setShowSuccess(true);
          html5QrCodeRef.current.stop();
        },
        () => {}
      ).catch(console.error);
    }
  };

  return (
    <div className="min-h-screen bg-brand-darker font-sans text-white relative overflow-hidden flex flex-col md:flex-row">
      
      {/* Background grid */}
      <div className="absolute inset-0 animated-grid opacity-20 pointer-events-none z-0"></div>
      
      {/* Back button */}
      <Link to="/student-dashboard" className="absolute top-6 left-6 z-50 p-3 rounded-full bg-black/40 border border-white/10 hover:bg-white/10 transition-colors backdrop-blur-md">
        <ArrowLeft className="w-6 h-6 text-white" />
      </Link>

      {/* Main Scanner Area */}
      <div className="flex-1 relative flex flex-col items-center justify-center p-6 min-h-[60vh] md:min-h-screen">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-brand-darker via-transparent to-brand-darker z-10 pointer-events-none"></div>
        
        <div className="relative z-20 text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">Scan Book QR</h1>
          <p className="text-gray-400">Align the code within the frame to borrow or return.</p>
        </div>

        {/* Scanner Viewport */}
        <div className="relative z-20 w-full max-w-sm aspect-square md:max-w-md mx-auto">
          {/* Cyberpunk Frame */}
          <div className="absolute inset-0 border-2 border-brand-cyan/20 rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(0,240,255,0.1)]">
            {/* Corner Accents */}
            <div className="absolute top-0 left-0 w-16 h-16 border-t-4 border-l-4 border-brand-cyan rounded-tl-3xl shadow-[0_0_15px_rgba(0,240,255,0.5)] z-30"></div>
            <div className="absolute top-0 right-0 w-16 h-16 border-t-4 border-r-4 border-brand-cyan rounded-tr-3xl shadow-[0_0_15px_rgba(0,240,255,0.5)] z-30"></div>
            <div className="absolute bottom-0 left-0 w-16 h-16 border-b-4 border-l-4 border-brand-cyan rounded-bl-3xl shadow-[0_0_15px_rgba(0,240,255,0.5)] z-30"></div>
            <div className="absolute bottom-0 right-0 w-16 h-16 border-b-4 border-r-4 border-brand-cyan rounded-br-3xl shadow-[0_0_15px_rgba(0,240,255,0.5)] z-30"></div>

            {/* Actual Camera View */}
            <div className="absolute inset-2 bg-black rounded-2xl overflow-hidden">
              {cameraError && (
                <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center z-20">
                  <AlertCircle className="text-red-500 w-8 h-8 mb-2" />
                  <p className="text-sm text-gray-300">Camera access denied or unavailable.</p>
                  <p className="text-xs text-gray-500 mt-1">Please allow camera permissions or use the simulate button below.</p>
                </div>
              )}
              
              <div id="reader" className="w-full h-full object-cover"></div>
              
              {/* Scan Beam overlay */}
              {isScanning && !cameraError && (
                <motion.div 
                  className="absolute left-0 right-0 h-1 bg-brand-cyan shadow-[0_0_20px_4px_rgba(0,240,255,0.8)] z-30"
                  animate={{ top: ['0%', '100%', '0%'] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                />
              )}
            </div>
          </div>
        </div>

        {/* Demo trigger button */}
        <button 
          onClick={simulateScan} 
          disabled={!isScanning}
          className="relative z-20 mt-12 btn-secondary px-8 py-3 rounded-full flex items-center gap-2"
        >
          <Camera className="w-5 h-5" /> {isScanning ? 'Simulate QR Detection (Fallback)' : 'Processing...'}
        </button>
      </div>

      {/* Side Panel (History) */}
      <div className="w-full md:w-96 glass-panel border-y-0 border-r-0 rounded-none z-20 flex flex-col">
        <div className="p-6 border-b border-white/10 bg-black/20">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <History className="text-brand-cyan w-5 h-5" /> Activity Log
          </h2>
        </div>
        
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          <AnimatePresence>
            {scanHistory.map((item, index) => (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="glass-card p-4 flex flex-col gap-2 relative overflow-hidden"
              >
                <div className={`absolute top-0 left-0 w-1 h-full ${item.status === 'borrowed' ? 'bg-brand-cyan' : 'bg-brand-purple'}`}></div>
                <div className="flex justify-between items-start">
                  <div className={`text-[10px] uppercase tracking-wider font-bold ${item.status === 'borrowed' ? 'text-brand-cyan' : 'text-brand-purple'}`}>
                    {item.status}
                  </div>
                  <div className="text-xs text-gray-500">{item.time}</div>
                </div>
                <h4 className="font-medium text-sm leading-tight text-white">{item.title}</h4>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Success Modal */}
      <AnimatePresence>
        {showSuccess && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.8, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 50 }}
              className="glass-panel max-w-md w-full relative z-10 p-8 flex flex-col items-center text-center border-brand-cyan/50 shadow-[0_0_50px_rgba(0,240,255,0.2)]"
            >
              <button 
                onClick={closeSuccess}
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", bounce: 0.5, delay: 0.2 }}
                className="w-20 h-20 rounded-full bg-brand-cyan/20 flex items-center justify-center mb-6 relative"
              >
                <div className="absolute inset-0 rounded-full border-2 border-brand-cyan animate-ping opacity-20"></div>
                <CheckCircle2 className="w-10 h-10 text-brand-cyan" />
              </motion.div>

              <h2 className="text-2xl font-bold mb-2">Book Checked Out!</h2>
              <p className="text-gray-400 mb-6 text-sm">
                You have successfully borrowed <strong className="text-white">{scannedData === "VAR-LIB-001" ? "VAR Library Item" : "Modern Operating Systems"}</strong>.
              </p>

              <div className="w-full bg-black/30 rounded-xl p-4 mb-8 text-left border border-white/5">
                <div className="flex justify-between items-center mb-2 pb-2 border-b border-white/5">
                  <span className="text-xs text-gray-500">Return Date</span>
                  <span className="text-sm font-medium text-brand-cyan">May 23, 2026</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-gray-500">Scanned ID</span>
                  <span className="text-sm font-mono text-gray-300">{scannedData}</span>
                </div>
              </div>

              <div className="flex gap-4 w-full">
                <button 
                  onClick={closeSuccess}
                  className="flex-1 btn-secondary py-3 text-sm"
                >
                  Scan Another
                </button>
                <button 
                  onClick={() => navigate('/student-dashboard')}
                  className="flex-1 btn-primary py-3 text-sm"
                >
                  Go to Dashboard
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
