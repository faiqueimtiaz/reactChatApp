import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';


import { Container, Row, Col } from "react-bootstrap";
import ChatList from "./components/ChatList";
import ChatMessageArea from "./components/ChatMessageArea";
import "./App.css";


const ChatApp = () => {
  return (
    <Container fluid className="chat-app bg-white min-vh-100">
      <Row>
        <Col md={3} className="border-end chat-sidebar">
          <ChatList />
        </Col>
        <Col md={9} className="chat-main">
          <ChatMessageArea />
        </Col>
      </Row>
    </Container>
  );
};

export default ChatApp;
