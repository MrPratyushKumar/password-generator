import { useState, useCallback, useEffect, useRef } from 'react'
import './index.css'

function App() {
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState("");

  const passwordRef = useRef(null);

  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if (numberAllowed) str += "0123456789";
    if (charAllowed) str += "~!@#$%^&*()_+{}[]?";

    for (let i = 0; i < length; i++) {
      let charIndex = Math.floor(Math.random() * str.length);
      pass += str.charAt(charIndex);
    }

    setPassword(pass);
  }, [length, numberAllowed, charAllowed]);

  // FIXED COPY FUNCTION (OUTSIDE)
  const copyPasswordToClipboard = useCallback(() => {
    if (passwordRef.current) {
      passwordRef.current.select();
      navigator.clipboard.writeText(password);
    }
  }, [password]);

  useEffect(() => {
    passwordGenerator();
  }, [length, numberAllowed, charAllowed, passwordGenerator]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-800 flex items-center justify-center p-4">
      <div className="
        w-full max-w-md backdrop-blur-2xl bg-white/10 border border-white/20 rounded-2xl p-6 
        shadow-[0_0_40px_rgba(0,0,0,0.5)] text-gray-200
        animate-[fadeIn_1.2s_ease, float_6s_ease-in-out_infinite]
      ">

        <h1 className="text-3xl font-semibold text-center mb-6 tracking-wide text-white drop-shadow-lg">
          ✨ Password Generator
        </h1>

        {/* Password box */}
        <div className="flex shadow-lg rounded-lg overflow-hidden mb-6 bg-white/10 border border-white/20">
          <input
            type="text"
            value={password}
            className="outline-none w-full py-3 px-4 bg-transparent text-white placeholder-gray-400"
            placeholder="Generated password"
            readOnly
            ref={passwordRef}
          />
          <button
            onClick={copyPasswordToClipboard}
            className="
              bg-blue-600 hover:bg-blue-700 active:scale-95 transition px-4 
              text-white font-medium relative overflow-hidden
              before:absolute before:inset-0 before:bg-white/20 before:opacity-0
              before:transition before:duration-300 before:hover:opacity-20
            "
          >
            Copy
          </button>
        </div>

        {/* Controls */}
        <div className="space-y-5">
          
          {/* Slider */}
          <div>
            <label className="text-sm font-medium">Password Length: {length}</label>
            <input
              type="range"
              min={6}
              max={100}
              value={length}
              className="w-full mt-2 accent-blue-500 cursor-pointer"
              onChange={(e) => setLength(Number(e.target.value))}
            />
          </div>

          {/* Numbers */}
          <div className="flex items-center gap-x-3">
            <input
              type="checkbox"
              checked={numberAllowed}
              id="numberInput"
              onChange={() => setNumberAllowed(prev => !prev)}
              className="w-4 h-4 accent-blue-500"
            />
            <label htmlFor="numberInput">Include Numbers</label>
          </div>

          {/* Special Characters */}
          <div className="flex items-center gap-x-3">
            <input
              type="checkbox"
              checked={charAllowed}
              id="characterInput"
              onChange={() => setCharAllowed(prev => !prev)}
              className="w-4 h-4 accent-blue-500"
            />
            <label htmlFor="characterInput">Include Special Characters</label>
          </div>

        </div>
      </div>
    </div>
  );
}

export default App;
 