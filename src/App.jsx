import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import Confetti from "react-confetti";
import { languages } from "./languages";
import { getFarewellText, getWord } from "./utils";

const alphabet = "abcdefghijklmnopqrstuvwxyz";

function App() {
  const [currentWord, setCurrentWord] = useState(getWord);
  const [guessedLetters, setGuessedLetters] = useState([]);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  const audioRef = useRef(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.2;
    }
  }, []);

  const wrongGuessCount = guessedLetters.filter(
    (letter) => !currentWord.includes(letter),
  ).length;

  const isGameWon = currentWord
    .split("")
    .every((letter) => guessedLetters.includes(letter));
  const isGameLost = wrongGuessCount >= languages.length - 1;
  const isGameOver = isGameWon || isGameLost;

  const lastGuessedLetter = guessedLetters[guessedLetters.length - 1];
  const isLastGuessIncorrect = Boolean(
    lastGuessedLetter && !currentWord.includes(lastGuessedLetter),
  );

  const gameStatusClassName = clsx("game-status-section", {
    won: isGameWon,
    lost: isGameLost,
    farewell: !isGameOver && isLastGuessIncorrect,
  });

  const languageChips = languages.map((language, index) => (
    <span
      key={language.name}
      className={clsx("chip", { lost: index < wrongGuessCount })}
      style={{
        backgroundColor: language.backgroundColor,
        color: language.color,
      }}
    >
      {language.name}
    </span>
  ));

  const wordElements = currentWord.split("").map((letter, index) => (
    <span
      key={`${letter}-${index}`}
      className={clsx("word-letter", {
        lost: isGameLost && !guessedLetters.includes(letter),
      })}
    >
      {guessedLetters.includes(letter) || isGameOver ? letter.toUpperCase() : ""}
    </span>
  ));

  const alphabetButtons = alphabet.split("").map((letter) => {
    const isGuessed = guessedLetters.includes(letter);
    const isCorrect = isGuessed && currentWord.includes(letter);
    const isWrong = isGuessed && !currentWord.includes(letter);

    return (
      <button
        key={letter}
        type="button"
        className={clsx("alphabet-button", {
          correct: isCorrect,
          wrong: isWrong,
        })}
        onClick={() => addLetter(letter)}
        disabled={isGameOver || isGuessed}
        aria-label={`Guess letter ${letter.toUpperCase()}`}
      >
        {letter}
      </button>
    );
  });

  let gameStatusContent = null;

  if (isGameWon) {
    gameStatusContent = (
      <>
        <h2>You win!</h2>
        <span>Well done! &#127881;</span>
      </>
    );
  } else if (isGameLost) {
    gameStatusContent = (
      <>
        <h2>Game over!</h2>
        <span>You lose! Better start learning Assembly &#128557;</span>
      </>
    );
  } else if (isLastGuessIncorrect) {
    gameStatusContent = (
      <span>{getFarewellText(languages[wrongGuessCount - 1].name)}</span>
    );
  }

  function addLetter(letter) {
    setGuessedLetters((prev) =>
      prev.includes(letter) ? prev : [...prev, letter],
    );
  }

  function resetGame() {
    setCurrentWord(getWord());
    setGuessedLetters([]);
  }

  async function toggleSoundtrack() {
    const audio = audioRef.current;

    if (!audio) {
      return;
    }

    if (audio.paused) {
      try {
        await audio.play();
      } catch {
        setIsMusicPlaying(false);
      }
      return;
    }

    audio.pause();
  }

  return (
    <main>
      <audio
        ref={audioRef}
        src="/The%20Avengers.mp3"
        loop
        preload="auto"
        onPlay={() => setIsMusicPlaying(true)}
        onPause={() => setIsMusicPlaying(false)}
      />

      {isGameWon && <Confetti recycle={false} numberOfPieces={700} />}

      <section className="toolbar-section" aria-label="Theme controls">
        <button
          type="button"
          className={clsx("soundtrack-button", {
            active: isMusicPlaying,
          })}
          onClick={toggleSoundtrack}
          aria-pressed={isMusicPlaying}
        >
          {isMusicPlaying ? "Pause music" : "Play music"}
        </button>
      </section>

      <header>
        <h1>Assembly: Endgame</h1>
        <p>
          Guess the word in under 8 attempts to keep the programming world safe
          from Assembly!
        </p>
      </header>

      <section
        className={gameStatusClassName}
        aria-live="polite"
        aria-atomic="true"
        role="status"
      >
        {gameStatusContent}
      </section>

      <section className="languages-section">{languageChips}</section>

      <section className="word-section" aria-label="Current word">
        {wordElements}
      </section>

      <section className="sr-only" aria-live="polite" role="status">
        <p>
          Current word:{" "}
          {currentWord
            .split("")
            .map((letter) =>
              guessedLetters.includes(letter) ? `${letter}.` : "blank.",
            )
            .join(" ")}
        </p>
      </section>

      <section className="alphabets-section">{alphabetButtons}</section>

      {isGameOver && (
        <button type="button" className="newGame-btn" onClick={resetGame}>
          New Game
        </button>
      )}
    </main>
  );
}

export default App;
