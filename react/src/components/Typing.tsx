import { useState, useEffect } from "react";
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
  let currentKey: number = randomIndexArray[currentIndex] + 1;
  let displaySentence: Inputs | undefined = data.get(currentKey);

  const [isStarted, setIsStarted] = useState<boolean>(false);
  const [displaySlashSentence, setDisplaySlashSentence] = useState<string>("");
  const [displaySlashSentenceJa, setDisplaySlashSentenceJa] =
    useState<string>("");

  const handleStart = () => {
    setIsStarted(true);
    window.addEventListener("keydown", typing);
  };

  let slashSentenceCnt = 0;
  let cnt = 0;
  let currentSlashEnArray = displaySentence
    ? displaySentence.slashTextEn.split(" / ")
    : [];
  let currentSlashJaArray = displaySentence
    ? displaySentence.slashTextJa.split(" / ")
    : [];
  let slashSentenceLen = currentSlashEnArray[0].length;
  let slashResult = currentSlashEnArray[0];

  useEffect(() => {
    cnt = 0;
    slashSentenceCnt = 0;
    currentSlashEnArray = displaySentence
      ? displaySentence.slashTextEn.split(" / ")
      : [];
    currentSlashJaArray = displaySentence
      ? displaySentence.slashTextJa.split(" / ")
      : [];
    slashSentenceLen = currentSlashEnArray[0].length;
    slashResult = currentSlashEnArray[0];

    window.addEventListener("keydown", typing);
  }, [currentIndex, currentKey, displaySentence]);

  const typing = (event: KeyboardEvent) => {
    let eventKey: string = event ? event.key : "";
    const slashSentence = () => {
      if (
        !slashSentenceCnt ||
        currentSlashEnArray[cnt].charAt(slashSentenceCnt) === eventKey
      ) {
        if (
          currentSlashEnArray[cnt].charAt(slashSentenceCnt) == eventKey &&
          eventKey !== "duplication"
        ) {
          ++slashSentenceCnt;
          eventKey = "duplication";
        }
        slashResult = currentSlashEnArray[cnt].substring(
          slashSentenceCnt,
          slashSentenceLen
        );
        setDisplaySlashSentence(slashResult);
        setDisplaySlashSentenceJa(currentSlashJaArray[cnt]);
      }
    };

    if (isSlashSelected) {
      slashSentence();
      if (!(slashSentenceLen - slashSentenceCnt)) {
        ++cnt;
        slashSentenceCnt = 0;
        if (currentSlashEnArray[cnt]) {
          slashSentenceLen = currentSlashEnArray[cnt].length;
          slashSentence();
        } else {
          setCurrentIndex((prev) =>
            prev === randomIndexArray.length - 1 ? 0 : prev + 1
          );
        }
      }
    }
  };

  return (
    <>
      <div>
        {!isStarted ? (
          <Button className="py-3 px-5" onClick={handleStart}>
            開始
          </Button>
        ) : (
          <Stack gap={2} className="text-start p-3 py-2">
            <p>
              英文を訳しながらタイピングしましょう。
              <br />
              キーボードのキーを押すとスタートします。
            </p>
            <p>{displaySlashSentence}</p>
            <p>{displaySlashSentenceJa}</p>
          </Stack>
        )}
      </div>
    </>
  );
}
