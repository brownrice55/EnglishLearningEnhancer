import { useState, useRef, useEffect } from "react";
import Button from "react-bootstrap/Button";
import Stack from "react-bootstrap/Stack";
import type { Inputs } from "../types/inputs.type";

type DataProps = {
  data: Map<number, Inputs>;
  randomIndexArray: number[];
};

export default function Reading({ data, randomIndexArray }: DataProps) {
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  const currentKey: number = randomIndexArray[currentIndex] + 1;
  const displaySentence: Inputs | undefined = data.get(currentKey);
  const sentenceNum: number = displaySentence
    ? displaySentence.slashTextEn.split(" / ").length
    : 0;

  const [displayTime, setDisplayTime] = useState<string>("00:00:00");
  const [isTimerStarted, setIsTimerStarted] = useState<boolean>(false);
  const [wpm, setWpm] = useState<number>(0);

  const startTimeRef = useRef(Date.now());
  const stopTimeRef = useRef(0);
  const timeTakenRef = useRef(0);

  useEffect(() => {
    if (isTimerStarted) {
      setDisplayTime("00:00:00");
      startTimeRef.current = Date.now();
      stopTimeRef.current = 0;
      const intervalId = setInterval(() => {
        timeTakenRef.current = Date.now() - startTimeRef.current;
        const currentTime = new Date(
          timeTakenRef.current + stopTimeRef.current
        );
        const currentTimeString: string = currentTime
          .toISOString()
          .substr(14, 8);

        setDisplayTime(currentTimeString);
      }, 50);
      return () => clearInterval(intervalId);
    } else {
      const currentWpm = Math.round(
        (sentenceNum / (timeTakenRef.current / 1000)) * 60
      );
      setWpm(currentWpm);
      startTimeRef.current = 0;
      stopTimeRef.current = Date.now() - startTimeRef.current;
    }
  }, [isTimerStarted]);

  const handleDisplaySentence = () => {
    setIsTimerStarted(true);
    setCurrentIndex((prev) =>
      prev === randomIndexArray.length - 1 ? randomIndexArray[0] + 1 : prev + 1
    );
  };

  const handleComplete = () => {
    setIsTimerStarted(false);
  };

  return (
    <>
      {!isTimerStarted ? (
        !currentIndex ? (
          <div>
            <Button className="py-3 px-5" onClick={handleDisplaySentence}>
              開始
            </Button>
          </div>
        ) : (
          <div>
            <Stack gap={3} className="text-start px-5 py-3">
              <p>
                {displayTime} - wpm:{wpm}
              </p>
              <p>{displaySentence?.slashTextEn}</p>
              <p>{displaySentence?.slashTextJa}</p>
              {displaySentence?.notes ? (
                <p>ヒント：{displaySentence?.notes}</p>
              ) : (
                ""
              )}
              <p>日本語訳：{displaySentence?.textJa}</p>
            </Stack>
            <Button className="py-3 px-5" onClick={handleDisplaySentence}>
              次の文章
            </Button>
          </div>
        )
      ) : (
        <div>
          <Stack gap={3} className="text-start px-5 py-3">
            <p>{displayTime}</p>
            <p>{displaySentence?.slashTextEn}</p>
          </Stack>
          <Button className="py-3 px-5" onClick={handleComplete}>
            読了
          </Button>
        </div>
      )}
    </>
  );
}
