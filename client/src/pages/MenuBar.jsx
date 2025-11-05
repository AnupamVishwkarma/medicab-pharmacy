import React from "react";
import { Navbar, Nav, Container, NavDropdown } from "react-bootstrap";
import { Link } from "react-router-dom";
import menuData from "../data/menuData"; // 👈 dynamic data import
import "bootstrap/dist/css/bootstrap.min.css";

export default function MenuBar() {
  return (
    <Navbar bg="light" expand="lg" >
      <Container fluid>
        <Navbar.Toggle aria-controls="main-navbar" />
        <Navbar.Collapse id="main-navbar">
          <Nav className="w-100 justify-content-between px-4 fw-semibold">
            {menuData.map((menu, index) => (
              <NavDropdown
                key={index}
                title={menu.title}
                id={`dropdown-${index}`}
                menuVariant="light"
              >
                {menu.links.map((item, idx) => (
                  <NavDropdown.Item as={Link} to={item.path} key={idx}>
                    {item.name}
                  </NavDropdown.Item>
                ))}
              </NavDropdown>
            ))}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
