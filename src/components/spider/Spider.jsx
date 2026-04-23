import { useEffect, useState } from "react";
import "./Spider.css";

const Spider = ({ isOpen, onClose }) => {
  const [size, setSize] = useState(3);
  const [reward, setReward] = useState(2);
  const [grid, setGrid] = useState([]);
  const [result, setResult] = useState("");
  const [selectedDifficulty, setSelectedDifficulty] = useState("easy");
  

  useEffect(() => {
    createGrid(size);
  }, [size]);

  const setDifficulty = (s, r, level) => {
    setSize(s);
    setReward(r);
    setResult("");
    setSelectedDifficulty(level);
  };

  const createGrid = (gridSize) => {
    const newGrid = Array.from({ length: gridSize * gridSize }, (_, i) => ({
      index: i,
      hasSpider: false,
    }));
    setGrid(newGrid);
  };

  const play = (userChoice) => {
    const spiderIndex = Math.floor(Math.random() * grid.length);

    const updatedGrid = grid.map((item, i) => ({
      ...item,
      hasSpider: i === spiderIndex,
    }));

    setGrid(updatedGrid);

    if (userChoice === spiderIndex) {
      setResult(`🎉 You won ${reward} coins!`);
    } else {
      setResult(`❌ You lost. Try again!`);
    }
  };

  const spiderSVG = () => (
    <svg width="40" height="40" viewBox="0 0 40 40">
      <circle cx="20" cy="22" r="6" fill="#e53935" />
      <circle cx="20" cy="14" r="4" fill="#e53935" />

      <path d="M 16 18 Q 8 12 4 14" stroke="#e53935" strokeWidth="2" strokeLinecap="round"/>
      <path d="M 16 20 Q 6 18 2 22" stroke="#e53935" strokeWidth="2" strokeLinecap="round"/>
      <path d="M 16 22 Q 6 26 2 30" stroke="#e53935" strokeWidth="2" strokeLinecap="round"/>
      <path d="M 16 24 Q 8 30 4 34" stroke="#e53935" strokeWidth="2" strokeLinecap="round"/>

      <path d="M 24 18 Q 32 12 36 14" stroke="#e53935" strokeWidth="2" strokeLinecap="round"/>
      <path d="M 24 20 Q 34 18 38 22" stroke="#e53935" strokeWidth="2" strokeLinecap="round"/>
      <path d="M 24 22 Q 34 26 38 30" stroke="#e53935" strokeWidth="2" strokeLinecap="round"/>
      <path d="M 24 24 Q 32 30 36 34" stroke="#e53935" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  );

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay-sp" onClick={onClose}>
      <div className="modal-content-sp" onClick={(e) => e.stopPropagation()}>
        
        <button className="close-btn-sp" onClick={onClose}>✖</button>
<div className="sp-container">
  <h2 className="title-sp">🕷 Spider Network</h2>

  {/* Controls */}
  <div className="sp-controls">
    <button
      className={`sp-btn ${selectedDifficulty === "easy" ? "is-active" : ""}`}
      onClick={() => setDifficulty(3, 2, "easy")}
    >
      Easy
    </button>

    <button
      className={`sp-btn ${selectedDifficulty === "medium" ? "is-active" : ""}`}
      onClick={() => setDifficulty(4, 4, "medium")}
    >
      Medium
    </button>

    <button
      className={`sp-btn ${selectedDifficulty === "hard" ? "is-active" : ""}`}
      onClick={() => setDifficulty(5, 6, "hard")}
    >
      Hard
    </button>
  </div>

  {/* Grid */}
  <div
    className="sp-grid"
    style={{ "--cols": size }}
  >
    {grid.map((item, i) => (
      <div key={i} className="hole-sp" onClick={() => play(i)}>
        {item.hasSpider && spiderSVG()}
      </div>
    ))}
  </div>

  {/* Result */}
  <div className="result-sp">{result}</div>
</div>

      </div>
    </div>
  );
};

export default Spider;