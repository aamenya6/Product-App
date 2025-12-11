// src/App.js
import React from "react";
import { Card, Button, Container, Row, Col } from "react-bootstrap";
import Name from "./components/Name";
import Price from "./components/Price";
import Description from "./components/Description";
import Image from "./components/Image";
import "./App.css";

function App() {
  const firstName = "Abel"; 
  const greeting = firstName ? `Hello, ${firstName}!` : "Hello, there!";

  const products = [1, 2, 3]; // Shows 3 cards

  return (
    <Container className="mt-5">

      {/* ⭐ HERO SECTION */}
      <div className="hero-section text-center mb-5">
        <h1 className="hero-title">Discover Premium Tech</h1>
        <p className="hero-subtitle">
          Explore high-quality gadgets designed to upgrade your lifestyle.
        </p>
        <Button variant="light" size="lg" className="hero-button">
          Shop Now
        </Button>
      </div>

      {/* ⭐ PRODUCT GRID */}
      <Row xs={1} md={3} className="g-4">
        {products.map((_, index) => (
          <Col key={index}>
            <Card className="product-card text-center h-100">
              <Image />
              <Card.Body>
                <Name />
                <Price />
                <Description />
                <Button variant="primary" className="mt-3">
                  Buy Now
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {/* ⭐ GREETING SECTION */}
      <div className="mt-5 text-center">
        <h4>{greeting}</h4>
        {firstName && (
          <img
            src="https://via.placeholder.com/100"
            alt="profile"
            className="greeting-img"
          />
        )}
      </div>
    </Container>
  );
}

export default App;
