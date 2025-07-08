import { Outlet } from "react-router-dom";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";

function App() {
  return (
    <>
      <Navbar expand="lg" className="bg-body-tertiary">
        <Container>
          <Navbar.Brand href="/">English Learning Enhancer</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link href="/">ホーム</Nav.Link>
              <Nav.Link href="/reading">速読</Nav.Link>
              <Nav.Link href="/typing">写経</Nav.Link>
              <Nav.Link href="/writing">ライティング</Nav.Link>
              <Nav.Link href="/dictation">ディクテーション</Nav.Link>
              <NavDropdown title="設定" id="basic-nav-dropdown">
                <NavDropdown.Item href="/add">新規追加</NavDropdown.Item>
                <NavDropdown.Item href="/edit">編集・削除</NavDropdown.Item>
                <NavDropdown.Item href="/other">その他</NavDropdown.Item>
              </NavDropdown>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
      <Container className="pt-3">
        <Outlet />
      </Container>
    </>
  );
}

export default App;
