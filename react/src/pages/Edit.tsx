import { useState } from "react";
import ListGroup from "react-bootstrap/ListGroup";
import Button from "react-bootstrap/Button";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { getData, handleToAddPage } from "../utils/common";
import type { Inputs } from "../types/inputs.type";

import Header from "../components/Header";
import FormSettings from "../components/FormSettings";

export default function Edit() {
  const originalData = getData();
  const [data, setData] = useState<Map<number, Inputs>>(originalData);
  const [classnameForDisplay, setClassnameForDisplay] = useState<string[]>([
    "",
    "d-none",
  ]);
  const [selectedKey, setSelectedKey] = useState<number>(0);

  const handleEdit = (aKey: number) => {
    setSelectedKey(aKey);
    setClassnameForDisplay(["d-none", ""]);
  };

  const handleDelete = (aKey: number) => {
    const newMap = new Map(data);
    newMap.delete(aKey);
    localStorage.setItem(
      "EnglishLearningEnhancerData",
      JSON.stringify([...newMap])
    );
    setData(newMap);
  };

  const handleUpdate = (isCompleted: boolean) => {
    if (isCompleted) {
      setClassnameForDisplay(["", "d-none"]);
      const originalData = getData();
      setData(originalData);
    }
  };

  return (
    <>
      <Header
        title="編集・削除"
        description="編集と削除のページです"
        keywords="英語,英語 勉強"
      />
      {data.size ? (
        <>
          <ListGroup className={classnameForDisplay[0]}>
            {[...data].map(([key, val]) => (
              <ListGroup.Item className="row" key={key}>
                <Row>
                  <Col xs={8}>{val.slashTextEn}</Col>
                  <Col className="text-end">
                    <Button
                      className="px-3 me-3"
                      onClick={() => handleEdit(key)}
                    >
                      編集
                    </Button>
                    <Button className="px-3" onClick={() => handleDelete(key)}>
                      削除
                    </Button>
                  </Col>
                </Row>
              </ListGroup.Item>
            ))}
          </ListGroup>
          <div className={classnameForDisplay[1]}>
            <FormSettings
              selectedKey={selectedKey}
              isCompleted={false}
              onUpdate={handleUpdate}
            />
          </div>
        </>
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
