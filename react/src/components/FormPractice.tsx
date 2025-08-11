import { useState, useEffect } from "react";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";

import Reading from "./Reading";
import Typing from "./Typing";
import Writing from "./Writing";
import Dictation from "./Dictation";

import { getData, getRandomIndexArray, handleToAddPage } from "../utils/common";
import type { Inputs } from "../types/inputs.type";

type FormProps = {
  title: string;
};

export default function FormPractice({ title }: FormProps) {
  const originalData = getData();
  const [data, setData] = useState<Map<number, Inputs>>(originalData);
  const [randomIndexArray, setRandomIndexArray] = useState(() =>
    getRandomIndexArray(data)
  );

  const isChecked = [...data.values()].some((val) => val.isChecked);

  const [dataSelected, setDataSelected] = useState<string>("1");
  const [voiceSelected, setVoiceSelected] = useState<string>("en-US");
  const [rateSelected, setRateSelected] = useState<number>(0.5);
  const [isSlashSelected, setIsSlashSelected] = useState<boolean>(true);

  useEffect(() => {
    if (dataSelected === "2") {
      const selectedData = new Map(
        [...data].filter(([, val]) => val.isChecked)
      );
      setData(selectedData);
      setRandomIndexArray(getRandomIndexArray(selectedData));
    } else if (dataSelected === "3") {
      window.location.href = "/other";
    }
  }, [dataSelected]);

  return (
    <>
      {data.size ? (
        <Form>
          <Form.Group>
            <Form.Select
              aria-label="dataSelect"
              id="dataSelect"
              value={dataSelected}
              onChange={(e) => setDataSelected(e.target.value)}
            >
              <option value="1">全ての問題</option>
              {isChecked && <option value="2">チェックをつけた問題のみ</option>}
              <option value="3">練習する問題を選ぶ</option>
            </Form.Select>
          </Form.Group>
          {title === "typing" ? (
            <>
              <div className="d-flex justify-content-center">
                <Form.Group className="pt-4">
                  <Form.Check
                    type="switch"
                    id="custom-switch"
                    label="スラッシュ付き"
                    checked={isSlashSelected}
                    onChange={(e) => setIsSlashSelected(e.target.checked)}
                  />
                </Form.Group>
              </div>
            </>
          ) : title === "dictation" ? (
            <>
              <Form.Group>
                <p className="my-3">自動音声の種類</p>
                <Form.Select
                  aria-label="voiceSelect"
                  id="voiceSelect"
                  value={voiceSelected}
                  onChange={(e) => setVoiceSelected(e.target.value)}
                >
                  <option value="en-US">アメリカ英語</option>
                  <option value="en-CA">カナダ英語</option>
                  <option value="en-GB">
                    イギリス英語（今のところ非推奨）
                  </option>
                  <option value="en-AU">
                    オーストラリア英語（今のところ非推奨）
                  </option>
                </Form.Select>
              </Form.Group>
              <Form.Group>
                <p className="my-3">自動音声の速度</p>
                <Form.Select
                  aria-label="rateSelect"
                  id="rateSelect"
                  value={rateSelected}
                  onChange={(e) => setRateSelected(Number(e.target.value))}
                >
                  <option value="0.3">遅い</option>
                  <option value="0.5">普通</option>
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
              <Typing
                data={data}
                randomIndexArray={randomIndexArray}
                isSlashSelected={isSlashSelected}
              />
            ) : title === "writing" ? (
              <Writing data={data} randomIndexArray={randomIndexArray} />
            ) : title === "dictation" ? (
              <Dictation
                data={data}
                randomIndexArray={randomIndexArray}
                voiceSelected={voiceSelected}
                rateSelected={rateSelected}
              />
            ) : (
              ""
            )}
          </div>
        </Form>
      ) : (
        <>
          <p>練習したい文章（英語、日本語等）を追加してください。</p>
          <Button className="py-3 px-5" onClick={handleToAddPage}>
            新規追加
          </Button>
        </>
      )}
    </>
  );
}
