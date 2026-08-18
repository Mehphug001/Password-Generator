import { useState, useCallback, useEffect, useRef } from "react";
import "./App.css";

function App() {
  const [length, setLength] = useState(12);
  const [numbers, setNumbers] = useState(true);
  const [characters, setCharacters] = useState(false);
  const [password, setPassword] = useState("");

  const passwordRef = useRef(null);

  const generatePassword = useCallback(() => {
    let chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if (numbers) {
      chars += "0123456789";
    }

    if (characters) {
      chars += "!@#$%^&*()_+-=[]{}|;:,.<>?";
    }

    let result = "";

    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * chars.length);
      result += chars[randomIndex];
    }

    setPassword(result);
  }, [length, numbers, characters]);

  useEffect(() => {
    generatePassword();
  }, [generatePassword]);

  const copyPassword = () => {
    passwordRef.current?.select();
    navigator.clipboard.writeText(password);
  };

  return (
    <div className="container">
      <div className="box">
        <div className="password-row">
          <input
            type="text"
            value={password}
            readOnly
            ref={passwordRef}
          />

          <button onClick={copyPassword}>copy</button>
        </div>

        <div className="controls">
          <input
            type="range"
            min="4"
            max="30"
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
          />

          <span>Length ({length})</span>

          <label>
            <input
              type="checkbox"
              checked={numbers}
              onChange={(e) => setNumbers(e.target.checked)}
            />
            Numbers
          </label>

          <label>
            <input
              type="checkbox"
              checked={characters}
              onChange={(e) => setCharacters(e.target.checked)}
            />
            Characters
          </label>
        </div>
      </div>
    </div>
  );
}

export default App;