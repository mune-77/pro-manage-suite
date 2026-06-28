import { Link } from 'react-router-dom';
import { FaFolder, FaCopy } from 'react-icons/fa';
import { Navbar, Nav, Container } from 'react-bootstrap';
const NavBar = () => {
   return(
    <Navbar bg="primary" variant="dark" expand="lg" className="shadow">
            <Container>
                <Navbar.Brand as={Link} to="/">تطبيقاتي</Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="ms-auto">
                        <Nav.Link as={Link} to="/">
                            <FaFolder /> إدارة المشاريع
                        </Nav.Link>
                              <Nav.Link as={Link} to="/">
                            <FaCopy /> المكتبة الرقمية
                        </Nav.Link>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
   )
}
export default NavBar;