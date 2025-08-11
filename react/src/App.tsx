import { Outlet } from "react-router-dom";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";

function App() {
  const handleStopVoice = () => {
    if (speechSynthesis.speaking) {
      speechSynthesis.cancel();
    }
  };
  return (
    <>
      <Navbar expand="lg" className="bg-body-tertiary">
        <Container>
          <Navbar.Brand href="/" onClick={handleStopVoice}>
            English Learning Enhancer
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link href="/" onClick={handleStopVoice}>
                ホーム
              </Nav.Link>
              <Nav.Link href="/reading" onClick={handleStopVoice}>
                速読
              </Nav.Link>
              <Nav.Link href="/typing" onClick={handleStopVoice}>
                写経
              </Nav.Link>
              <Nav.Link href="/writing" onClick={handleStopVoice}>
                ライティング
              </Nav.Link>
              <Nav.Link href="/dictation" onClick={handleStopVoice}>
                ディクテーション
              </Nav.Link>
              <NavDropdown title="設定" id="basic-nav-dropdown">
                <NavDropdown.Item href="/add" onClick={handleStopVoice}>
                  新規追加
                </NavDropdown.Item>
                <NavDropdown.Item href="/edit" onClick={handleStopVoice}>
                  編集・削除
                </NavDropdown.Item>
                <NavDropdown.Item href="/other" onClick={handleStopVoice}>
                  その他
                </NavDropdown.Item>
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
