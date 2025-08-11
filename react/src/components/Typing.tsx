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
  const currentKey: number = randomIndexArray[currentIndex];
  const currentText: Inputs | undefined = data.get(currentKey);
  const sentences: string[] = currentText
    ? currentText.slashTextEn
        .replace(/\s+/g, " ")
        .replace(/\s+\//g, "/")
        .replace(/\/\s+/g, "/")
        .split("/")
        .filter((val) => val)
    : [];
  const sentencesJa: string[] = currentText
    ? currentText.slashTextJa
        .replace(/\s+/g, " ")
        .replace(/\s+\//g, "/")
        .replace(/\/\s+/g, "/")
        .split("/")
        .filter((val) => val)
    : [];

  const sentenceIndexRef = useRef(sentenceIndex);
  const charIndexRef = useRef(charIndex);
  const [isStarted, setIsStarted] = useState<boolean>(false);

  const [charIndex2, setCharIndex2] = useState<number>(0);
  const currentTextForDisplay: string = currentText ? currentText.textEn : "";
  const currentTextJaForDisplay: string = currentText
    ? currentText.textJa.replace(/\s+/g, " ")
    : "";
  const charIndexRef2 = useRef(charIndex2);

  const handleStart = () => {
    setIsStarted(true);
  };

  useEffect(() => {
    if (!isSlashSelected) {
      return;
    }
    sentenceIndexRef.current = sentenceIndex;
    charIndexRef.current = charIndex;
  }, [sentenceIndex, charIndex, isSlashSelected]);

  useEffect(() => {
    if (!isSlashSelected) {
      return;
    }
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
  }, [sentences, randomIndexArray.length, isSlashSelected]);

  useEffect(() => {
    if (isSlashSelected) {
      return;
    }
    charIndexRef2.current = charIndex2;
  }, [charIndex2, isSlashSelected]);

  useEffect(() => {
    if (isSlashSelected) {
      return;
    }
    const handleTyping2 = (event: KeyboardEvent) => {
      const expectedChar = currentTextForDisplay.charAt(charIndexRef2.current);
      if (event.key === expectedChar) {
        if (charIndexRef2.current + 1 < currentTextForDisplay.length) {
          setCharIndex2((prev) => prev + 1);
        } else {
          setCurrentIndex((prev) =>
            prev === randomIndexArray.length - 1 ? 0 : prev + 1
          );
          setCharIndex2(0);
        }
      }
    };

    window.addEventListener("keydown", handleTyping2);
    return () => window.removeEventListener("keydown", handleTyping2);
  }, [currentText, randomIndexArray.length, isSlashSelected]);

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
          <Stack gap={2} className="text-start p-3 py-2">
            <p>
              {currentTextForDisplay.substring(
                charIndex2,
                currentTextForDisplay.length
              )}
            </p>
            <p>{currentTextJaForDisplay}</p>
          </Stack>
        )
      ) : (
        <Button className="py-3 px-5" onClick={handleStart}>
          開始
        </Button>
      )}
    </>
  );
}
