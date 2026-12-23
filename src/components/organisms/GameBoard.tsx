import { GuessRow } from "../molecules/GuessRow"
import { WordInput } from "../molecules/WordInput"
import { LetterBox } from "../atoms/LetterBox"
import { useGame } from "../../hooks/useGame"
import { Keyboard } from "./Keyboard";
import { useCallback, useState, useRef } from "react";
import { ResultModal } from "../molecules/ResultModal";
import type { ColorState } from "../../core/types";
import { MAX_ATTEMPTS, WORD_LENGTH } from "../../core/constants";

export function GameBoard() {
  const gameHook = useGame()
  const [resultOpen, setResultOpen] = useState(true)
  const wordInputRef = useRef<{ handleKey: (key: string) => void }>(null)
  const [keyboardColors, setKeyboardColors] = useState<Record<string, ColorState>>({})

  const updateKeyboardColors = useCallback((key: string, color: ColorState) => {
    setKeyboardColors(prev => ({ ...prev, [key]: color }))
  }, [])

  return (
    <div className="flex flex-col w-[60vw] mx-auto md:max-w-lg gap-2 pb-46 lg:pb-50">
      {gameHook.guesses.map((g, i) => (
        <GuessRow key={i} guess={g} updateKeyboardColors={updateKeyboardColors} />
      ))}
      
      {!gameHook.isFinished && <WordInput ref={wordInputRef} wordLength={WORD_LENGTH} onSubmit={gameHook.submitGuess} error={gameHook.error} />}

      {Array.from({ length: gameHook.remainingAttempts - (gameHook.status === "playing" ? 1 : 0) }).map((_, i) => (
        <div key={i} data-testid="empty-guess" className="flex w-full items-center justify-center opacity-60">
          <div className="flex gap-1 w-full">
            {Array.from({ length: WORD_LENGTH }).map((_, j) => (
              <LetterBox key={j} letter="" />
            ))}
          </div>
        </div>
      ))}

      {(gameHook.isFinished && resultOpen) && (
        <ResultModal
          maxAttempts={MAX_ATTEMPTS}
          nAttempts={gameHook.guesses.length}
          isWinner={gameHook.status === "won"}
          answer={gameHook.secret || "?????"}
          onClose={() => setResultOpen(false)}
        />
      )}

      <Keyboard onKeyPress={(key) => wordInputRef.current?.handleKey(key)} keyColors={keyboardColors}/>

    </div>
  )
}
