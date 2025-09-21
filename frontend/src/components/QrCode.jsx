const QrScanner = () => {
    const html5QrCodeRef = useRef(null);
  
    useEffect(() => {
      const elementId = "reader";
  
      // Clean previous scanner if it exists
      if (html5QrCodeRef.current) {
        if (html5QrCodeRef.current.getState() === 2) {
          html5QrCodeRef.current.stop().catch(console.error);
        }
      }
  
      html5QrCodeRef.current = new Html5Qrcode(elementId);
  
      const config = { fps: 10, qrbox: { width: 250, height: 250 } };
  
      html5QrCodeRef.current
        .start(
          { facingMode: "environment" },
          config,
          (decodedText) => {
            setScanResult(decodedText);
            setScanStatus("success");
  
            // Auto redirect if URL
            try {
              const url = new URL(decodedText);
              window.location.href = url.href;
            } catch {
              console.log("Scanned text (not a URL):", decodedText);
            }
          },
          (errorMessage) => {
            // ignore scan errors
          }
        )
        .catch(console.error);
  
      return () => {
        if (html5QrCodeRef.current && html5QrCodeRef.current.getState() === 2) {
          html5QrCodeRef.current.stop().catch(console.error);
        }
      };
    }, []);
  
    return (
      <div className="flex flex-col items-center">
        <h2 className="text-xl font-semibold text-[#E0F2FE] mb-4">
          Scan QR Code for Attendance
        </h2>
        <div id="reader" className="w-full max-w-md bg-black rounded-lg" />
        {scanResult && (
          <div
            className={`mt-4 p-4 rounded-lg w-full max-w-md ${
              scanStatus === "success" ? "bg-[#4CAF50] text-white" : "bg-[#F44336] text-white"
            }`}
          >
            {scanResult}
          </div>
        )}
      </div>
    );
  };
  