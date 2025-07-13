import { useEffect, useState, useRef } from "react";
import Button from "react-bootstrap/Button";
import Stack from "react-bootstrap/Stack";
import type { Inputs } from "../types/inputs.type";

type DataPropsForTyping = {
  data: Map<number, Inputs>;
  randomIndexArray: number[];
  isSlashSelected: boolean;
};

export default function Typing({
  data,
  randomIndexArray,
  isSlashSelected,
}: DataPropsForTyping) {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [sentenceIndex, setSentenceIndex] = useState<number>(0);
  const [charIndex, setCharIndex] = useState<number>(0);

  const currentKey: number = randomIndexArray[currentIndex] + 1;
  const currentText: Inputs | undefined = data.get(currentKey);
  const sentences: string[] = currentText
    ? currentText.slashTextEn.replace(/\s+/g, " ").split(" / ")
    : [];
  const sentencesJa: string[] = currentText
    ? currentText.slashTextJa.replace(/\s+/g, " ").split(" / ")
    : [];

  const sentenceIndexRef = useRef(sentenceIndex);
  const charIndexRef = useRef(charIndex);
  const [isStarted, setIsStarted] = useState<boolean>(false);

  const handleStart = () => {
    setIsStarted(true);
  };

  useEffect(() => {
    sentenceIndexRef.current = sentenceIndex;
    charIndexRef.current = charIndex;
  }, [sentenceIndex, charIndex]);

  useEffect(() => {
    const handleTyping = (event: KeyboardEvent) => {
      const currentSentence = sentences[sentenceIndexRef.current] || "";
      const expectedChar = currentSentence.charAt(charIndexRef.current);

      if (event.key === expectedChar) {
        if (charIndexRef.current + 1 < currentSentence.length) {
          setCharIndex((prev) => prev + 1);
        } else {
          if (sentenceIndexRef.current + 1 < sentences.length) {
            setSentenceIndex((prev) => prev + 1);
            setCharIndex(0);
          } else {
            setCurrentIndex((prev) =>
              prev === randomIndexArray.length - 1 ? 0 : prev + 1
            );
            setSentenceIndex(0);
            setCharIndex(0);
          }
        }
      }
    };

    window.addEventListener("keydown", handleTyping);
    return () => window.removeEventListener("keydown", handleTyping);
  }, [sentences, randomIndexArray.length]);

  useEffect(() => {
    setSentenceIndex(0);
    setCharIndex(0);
  }, [currentIndex]);

  return (
    <>
      <p>英文を訳しながらタイピングしましょう。</p>

      {isStarted ? (
        isSlashSelected ? (
          sentences.map((sentence, index) => (
            <Stack
              gap={2}
              className={`"text-start p-3 py-2" ${
                index === sentenceIndex ? "" : "d-none"
              }`}
              key={index}
            >
              <p>{sentence.substring(charIndex, sentence.length)}</p>
              <p>{sentencesJa[index]}</p>
            </Stack>
          ))
        ) : (
          ""
        )
      ) : (
        <Button className="py-3 px-5" onClick={handleStart}>
          開始
        </Button>
      )}
    </>
  );
}
