import React, { useEffect, useState } from "react";
import Flag from "./Flag";
import "./Game.css";

function Game() {
  const [flags, setFlags] = useState({});
  const [options, setOptions] = useState([]);
  const [correctFlag, setCorrectFlag] = useState("");
  const [flagUrl, setFlagUrl] = useState("");
  const [message, setMessage] = useState("");
  const [correctCount, setCorrectCount] = useState(0);
  const [incorrectCount, setIncorrectCount] = useState(0);
  const [answered, setAnswered] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("https://flagcdn.com/pt/codes.json");
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const result = await response.json();
        setFlags(result);
      } catch (error) {
        console.log(error);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    if (Object.keys(flags).length > 0) {
      startNewRound();
    }
  }, [flags]);

  const startNewRound = () => {
    const flagCodes = Object.keys(flags);
    const selectedCodes = [];
    while (selectedCodes.length < 3) {
      const randomIndex = Math.floor(Math.random() * flagCodes.length);
      const randomCode = flagCodes[randomIndex];
      if (!selectedCodes.includes(randomCode)) {
        selectedCodes.push(randomCode);
      }
    }

    console.log(selectedCodes);

    const correctIndex = Math.floor(Math.random() * selectedCodes.length);
    const correctCode = selectedCodes[correctIndex];
    setCorrectFlag(flags[correctCode]);
    setFlagUrl("https://flagcdn.com/256x192/" + correctCode + ".png");
    setOptions(selectedCodes.map((code) => flags[code]));
    setMessage("");
    setAnswered(false);
  };

  const handleOptionClick = (selectedFlag) => {
    setAnswered(true);
    if (selectedFlag === correctFlag) {
      setMessage("Acertou!");
      setCorrectCount(correctCount + 1);
    } else {
      setMessage("Errou!");
      setIncorrectCount(incorrectCount + 1);
    }
    setTimeout(() => {
      startNewRound();
      setAnswered(false);
    }, 2000);
  };

  return (
    <div className="game-container">
      <h1 className="game-title">De onde é esta bandeira? 🤔</h1>

      {flagUrl ? <Flag flagUrl={flagUrl} /> : "Carregando..."}
      <div className="options-container">
        {options.map((flag, index) => (
          <button
            key={index}
            className={
              answered && flag === correctFlag
                ? "option-button correct-option"
                : "option-button"
            }
            onClick={() => handleOptionClick(flag)}
          >
            {index + 1} - {flag}
          </button>
        ))}
      </div>
      <div className="score-container">
        <p className="score correct">Acertos: {correctCount}</p>
        <p className="score incorrect">Erros: {incorrectCount}</p>
      </div>
      <p
        className={
          message == "Acertou!"
            ? "score correct"
            : message == "Errou!"
            ? "score incorrect"
            : ""
        }
      >
        {message}
      </p>
    </div>
  );
}

export default Game;
