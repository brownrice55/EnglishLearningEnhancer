import { useState } from "react";
import type { Inputs } from "../types/inputs.type";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import ListGroup from "react-bootstrap/ListGroup";
import { getData, handleToAddPage } from "../utils/common";

export default function FormOther() {
  const originalData = getData();
  const [data, setData] = useState<Map<number, Inputs>>(originalData);

  const handleCheckbox = (aKey: number) => {
    const newData = new Map(data);
    const selectedValue = newData.get(aKey);
    if (selectedValue) {
      selectedValue.isChecked = !selectedValue.isChecked;
      newData.set(aKey, selectedValue);
      setData(newData);
      localStorage.setItem(
        "EnglishLearningEnhancerData",
        JSON.stringify([...newData])
      );
    }
  };

  return (
    <>
      {data.size ? (
        <Form>
          <ListGroup>
            {[...data].map(([key, val]) => (
              <ListGroup.Item key={key}>
                <Form.Check
                  inline
                  label={val.slashTextEn}
                  name={`text${key}`}
                  id={`text${key}`}
                  checked={val.isChecked}
                  onChange={() => handleCheckbox(key)}
                />
              </ListGroup.Item>
            ))}
          </ListGroup>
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
