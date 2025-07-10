import { useState } from "react";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";

import Reading from "./Reading";

import { getData, getRandomIndexArray } from "../utils/common";
import type { Inputs } from "../types/inputs.type";

type FormProps = {
  title: string;
};

export default function FormPractice({ title }: FormProps) {
  const originalData = getData();
  const [data, setData] = useState<Map<number, Inputs>>(originalData);

  const randomIndexArray = getRandomIndexArray(data.size);

  const handleSelectQuestions = () => {
    setData(originalData); //仮
  };

  return (
    <>
      <Form>
        <Form.Group>
          <Form.Select
            aria-label="Default select example"
            onChange={handleSelectQuestions}
          >
            <option>全ての問題</option>
            <option value="1">チェックをつけた問題のみ</option>
            <option value="2">練習する問題を選ぶ</option>
          </Form.Select>
        </Form.Group>
        {title === "dictation" ? (
          <>
            <Form.Group>
              <p className="my-3">自動音声の種類</p>
              <Form.Select aria-label="Default select example">
                <option value="en-US">アメリカ英語</option>
                <option value="en-CA">カナダ英語</option>
                <option value="en-GB">イギリス英語（今のところ非推奨）</option>
                <option value="en-AU">
                  オーストラリア英語（今のところ非推奨）
                </option>
              </Form.Select>
            </Form.Group>
            <Form.Group>
              <p className="my-3">自動音声の速度</p>
              <Form.Select aria-label="Default select example">
                <option value="0.3">遅い</option>
                <option value="0.5" selected>
                  普通
                </option>
                <option value="1">速い</option>
              </Form.Select>
            </Form.Group>
          </>
        ) : (
          ""
        )}
        <div className="text-center my-4">
          {title === "reading" ? (
            <Reading data={data} randomIndexArray={randomIndexArray} />
          ) : title === "typing" ? (
            <Button className="py-3 px-5">開始typing</Button>
          ) : title === "writing" ? (
            <Button className="py-3 px-5">確認</Button>
          ) : title === "dictation" ? (
            <Button className="py-3 px-5">音声スタート</Button>
          ) : (
            ""
          )}
        </div>
      </Form>
    </>
  );
}
