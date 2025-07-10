import { useState } from "react";
import Button from "react-bootstrap/Button";
import Stack from "react-bootstrap/Stack";
import Form from "react-bootstrap/Form";
import type { Inputs } from "../types/inputs.type";
import type { DataProps } from "../types/dataprops.type";

export default function Writing({ data, randomIndexArray }: DataProps) {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const currentKey: number = randomIndexArray[currentIndex] + 1;
  const displaySentence: Inputs | undefined = data.get(currentKey);

  const [isAnswerPage, setIsAnswerPage] = useState<boolean>(true);

  const handleConfirm = () => {
    setIsAnswerPage(false);
  };

  const handleNext = () => {
    setIsAnswerPage(true);
    setCurrentIndex((prev) =>
      prev === randomIndexArray.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <>
      <div>
        <Stack gap={2} className="text-start p-3 py-2">
          <p>{displaySentence?.textJa}</p>
          {displaySentence?.notes ? (
            <p>ヒント：{displaySentence?.notes}</p>
          ) : (
            ""
          )}
          <Form.Group className="mb-3">
            <Form.Control id="textarea" as="textarea" rows={5} />
          </Form.Group>
          {!isAnswerPage ? (
            <p>{displaySentence?.slashTextEn.replace(" / ", " ")}</p>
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
