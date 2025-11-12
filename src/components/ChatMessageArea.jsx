import React from "react";
import { Form, Button } from "react-bootstrap";
import ChatMessage from "./ChatMessage";

const messages = [
  { sender: "Sarah Johnson", text: "Hey! How are you?", time: "10:30 AM", mine: false },
  { sender: "Sarah Johnson", text: "That's awesome! Can't wait to see them.", time: "10:33 AM", mine: false },
  { sender: "Me", text: "I'm doing great! Just finished the new design mockups.", time: "10:32 AM", mine: true },
  { sender: "Me", text: "I'll share them with you in a few minutes. Just need to export them.", time: "10:35 AM", mine: true },
  { sender: "Sarah Johnson", text: "Perfect, take your time!", time: "10:36 AM", mine: false },
  { sender: "Sarah Johnson", text: "See you tomorrow!", time: "10:38 AM", mine: false },
];

const ChatMessageArea = () => {
  return (
    <div className="d-flex flex-column h-100">
      <div className="p-3 border-bottom d-flex align-items-center justify-content-between">
        <div>
          <h6 className="mb-0 fw-bold">Sarah Johnson</h6>
          <small className="text-success">online</small>
        </div>
        <div className="text-muted">
          <i className="bi bi-telephone me-3"></i>
          <i className="bi bi-camera-video me-3"></i>
          <i className="bi bi-three-dots-vertical"></i>
        </div>
      </div>

      <div className="flex-grow-1 overflow-auto p-4 chat-body">
        {messages.map((msg, idx) => (
          <ChatMessage key={idx} {...msg} />
        ))}
      </div>

      <div className="p-3 border-top">
        <Form className="d-flex align-items-center">
          <Button variant="link" className="text-muted fs-5 me-2">
            <i className="bi bi-paperclip"></i>
          </Button>
          <Form.Control type="text" placeholder="Type a message..." className="rounded-pill" />
          <Button variant="link" className="text-muted fs-5 ms-2">
            <i className="bi bi-send"></i>
          </Button>
        </Form>
      </div>
    </div>
  );
};

export default ChatMessageArea;
