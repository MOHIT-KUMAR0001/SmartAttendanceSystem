import React, { useEffect } from "react";
import { Html5QrcodeScanner } from "html5-qrcode";

export const QrScanner = () => {
  useEffect(() => {
    const scanner = new Html5QrcodeScanner(
      "reader",
      {
        fps: 10, // frames per second
        qrbox: { width: 250, height: 250 }, // scan area
      },
      false
    );

    scanner.render(
      (decodedText) => {
        console.log("Scanned result:", decodedText);

        // Auto-redirect if scanned text is a URL
        if (decodedText.startsWith("http://") || decodedText.startsWith("https://")) {
          window.location.href = decodedText;
        } else {
          alert(`Scanned text: ${decodedText}`);
        }
      },
      (err) => {
        console.warn("QR Scan error:", err);
      }
    );

    return () => {
      scanner.clear().catch((err) => console.error("Failed to clear scanner:", err));
    };
  }, []);

  return (
    <div className="flex flex-col items-center">
      <h2 className="text-xl font-bold mb-4">QR Code Scanner</h2>
      <div id="reader" style={{ width: "300px" }}></div>
    </div>
  );
};

