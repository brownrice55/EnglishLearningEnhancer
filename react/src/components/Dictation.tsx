import { useState, useEffect } from "react";
import Button from "react-bootstrap/Button";
import Stack from "react-bootstrap/Stack";
import Form from "react-bootstrap/Form";
import type { Inputs } from "../types/inputs.type";

export type DataPropsForDictation = {
  data: Map<number, Inputs>;
  randomIndexArray: number[];
  voiceSelected: string;
  rateSelected: number;
};

export default function Dictation({
  data,
  randomIndexArray,
  voiceSelected,
  rateSelected,
}: DataPropsForDictation) {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const currentKey: number = randomIndexArray[currentIndex];
  const displaySentence: Inputs | undefined = data.get(currentKey);

  const [isAnswerPage, setIsAnswerPage] = useState<boolean>(true);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [voiceBtnText, setVoiceBtnText] = useState<string>("音声スタート");
  const [isFirstTime, setIsFirstTime] = useState<boolean>(true);
  const [textareaValue, setTextareaValue] = useState<string>("");

  const [valuesForVoice, setValuesForVoice] = useState<[string, number]>([
    voiceSelected,
    rateSelected,
  ]);

  const displayEnglishText: string = displaySentence
    ? displaySentence.textEn
    : "";

  let voice = new SpeechSynthesisUtterance(displayEnglishText);

  useEffect(() => {
    setValuesForVoice([voiceSelected, Number(rateSelected)]);
    if (speechSynthesis.speaking) {
      speechSynthesis.cancel();
      setVoiceBtnText("再生");
      setIsFirstTime(true);
      setIsPlaying(false);
    }
  }, [voiceSelected, rateSelected]);

  const handleConfirm = () => {
    setIsAnswerPage(false);
  };

  const handleNext = () => {
    setIsAnswerPage(true);
    setCurrentIndex((prev) =>
      prev === randomIndexArray.length - 1 ? 0 : prev + 1
    );
    setIsFirstTime(true);
    speechSynthesis.cancel();
    setVoiceBtnText("音声スタート");
    setIsPlaying(false);
    setTextareaValue("");
  };

  const handleVoice = () => {
    if (!isPlaying) {
      voice = new SpeechSynthesisUtterance(displayEnglishText);
      voice.lang = valuesForVoice[0];
      voice.rate = valuesForVoice[1];
      if (isFirstTime) {
        speechSynthesis.cancel();
        speechSynthesis.speak(voice);
        setIsFirstTime(false);
      } else {
        speechSynthesis.resume();
      }
      setVoiceBtnText("一時停止");
      voice.onend = () => {
        speechSynthesis.cancel();
        setVoiceBtnText("再生");
        setIsFirstTime(true);
        setIsPlaying((prev) => !prev);
      };
    } else {
      speechSynthesis.pause();
      setVoiceBtnText("再生");
    }
    setIsPlaying((prev) => !prev);
  };

  return (
    <>
      <div>
        <Button className="py-3 px-5 me-3" onClick={handleVoice}>
          {voiceBtnText}
        </Button>
        <Stack gap={2} className="text-start p-3 py-2">
          <Form.Group className="mb-3">
            <Form.Control
              id="textarea"
              as="textarea"
              rows={5}
              value={textareaValue}
              onChange={(e) => setTextareaValue(e.target.value)}
            />
          </Form.Group>
          {!isAnswerPage ? (
            <>
              <p>{displayEnglishText}</p>
              <p>{displaySentence?.textJa}</p>
            </>
          ) : (
            ""
          )}
        </Stack>
        {isAnswerPage ? (
          <Button className="py-3 px-5" onClick={handleConfirm}>
            確認
          </Button>
        ) : (
          <Button className="py-3 px-5" onClick={handleNext}>
            次へ
          </Button>
        )}
      </div>
    </>
  );
}
