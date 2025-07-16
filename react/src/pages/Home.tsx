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

  const titleSettingsArray: DataType[] = [
    {
      title: "新規追加",
      description: "練習したい文章（英語、日本語等）を追加してください。",
      link: "add",
    },
    {
      title: "編集・削除",
      description: "一覧から編集・削除するデータを選んでください。",
      link: "edit",
    },
    {
      title: "その他の設定",
      description: "一覧からたくさん練習したい文章を選んでください。",
      link: "other",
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
      <p className="lead mt-5">設定</p>
      <Row xs={1} md={2} className="g-4">
        {titleSettingsArray.map((val, index) => (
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
