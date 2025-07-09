import Card from "react-bootstrap/Card";
import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";
import { Link } from "react-router-dom";

import Header from "../components/Header";

export default function Home() {
  type DataType = {
    title: string;
    description: string;
    link: string;
  };
  const titleArray: DataType[] = [
    {
      title: "速読",
      description: "速読の練習ができます。WPMを測定できます。",
      link: "reading",
    },
    {
      title: "写経",
      description:
        "英文をタイピングします。流し読みをせずにしっかりと読む練習をします。",
      link: "typing",
    },
    {
      title: "ライティング",
      description:
        "ライティングの練習ができます。設定した時間内に書く練習をします。",
      link: "writing",
    },
    {
      title: "ディクテーション",
      description:
        "ディクテーションの練習ができます。しっかりと聞く練習をします。",
      link: "dictation",
    },
  ];
  return (
    <>
      <Header
        title="ホーム"
        description="英語力強化のためのアプリです"
        keywords="英語,英語 勉強"
      />
      <Row xs={1} md={2} className="g-4">
        {titleArray.map((val, index) => (
          <Col key={index}>
            <Link to={`/${val.link}`} className="text-decoration-none">
              <Card>
                <Card.Body>
                  <Card.Title>{val.title}</Card.Title>
                  <Card.Text>{val.description}</Card.Text>
                </Card.Body>
              </Card>
            </Link>
          </Col>
        ))}
      </Row>
    </>
  );
}
