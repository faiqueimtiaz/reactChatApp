import React from "react";
import { Form, ListGroup, Badge } from "react-bootstrap";

const chats = [
  { name: "Sarah Johnson", message: "See you tomorrow!", time: "2m", unread: 2 },
  { name: "Design Team", message: "New mockups are ready", time: "15m" },
  { name: "Mike Chen", message: "Thanks for the update", time: "1h" },
  { name: "Product Updates", message: "Version 2.0 is live!", time: "2h", unread: 5 },
  { name: "Emma Wilson", message: "Can we schedule a call?", time: "3h" },
  { name: "Dev Team", message: "Code review needed", time: "5h" },
];

const ChatList = () => {
  return (
    <div className="p-3">
      <h5 className="fw-bold mb-3">Messages</h5>
      <Form.Control type="text" placeholder="Search chats..." className="mb-3" />
      <ListGroup variant="flush">
        {chats.map((chat, idx) => (
          <ListGroup.Item
            key={idx}
            action
            className="d-flex align-items-center justify-content-between border-0 chat-item"
          >
            <div className="d-flex align-items-center">
              <div className="chat-avatar rounded-circle bg-dark text-white fw-bold me-3">
                {chat.name[0]}
              </div>
              <div>
                <div className="fw-semibold">{chat.name}</div>
                <div className="text-muted small">{chat.message}</div>
              </div>
            </div>
            <div className="text-end">
              <small className="text-muted">{chat.time}</small>
              {chat.unread && (
                <Badge pill bg="primary" className="ms-2">
                  {chat.unread}
                </Badge>
              )}
            </div>
          </ListGroup.Item>
        ))}
      </ListGroup>
    </div>
  );
};

export default ChatList;
