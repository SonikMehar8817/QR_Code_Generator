import React, { useState } from "react";
import QRCode from "react-qr-code";
import './App.css'

const App = () => {
  const [qrCode, setQrCode] = useState("");
  const [input, setInput] = useState("");

  const handleClick = () => {
    setQrCode(input);
  };

  return (
    <div className="container">
      <div className="box">
        <h1>QR Code Generator</h1>
        <div className="input">
           <input
          onChange={(e) => setInput(e.target.value)}
          type="text"
          placeholder="Enter the Value"
        />
        <button onClick={handleClick}>Generate</button>
        </div>
       
        <div>
          <QRCode value={qrCode} />
        </div>
      </div>
    </div>
  );
};

export default App;
