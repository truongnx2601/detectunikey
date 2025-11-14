
import { useState } from "react";
import { detectInputMethod } from "./detectMethod";
import "./style.css";

export default function App() {
  const [text, setText] = useState("");
  const [encoding, setEncoding] = useState("");

  const handleCheck = () => {
    setEncoding(detectInputMethod(text));
  };

  return (
    <div className="container">
      <h1>Detect bảng mã Unikey</h1>

      <textarea
        placeholder="Dán đoạn text vào đây..."
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          setEncoding(detectInputMethod(e.target.value));
        }}
      />

      <div className="result">
        {text && (
          <>
            <strong>Bảng mã phát hiện:</strong> {encoding}
          </>
        )}
      </div>
    </div>
  );
}
