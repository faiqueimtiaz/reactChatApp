import React from "react";

const ChatMessage = ({ text, time, mine }) => {
  return (
    <div className={`d-flex mb-3 ${mine ? "justify-content-end" : "justify-content-start"}`}>
      <div
        className={`p-3 rounded-4 ${mine ? "bg-dark text-white" : "bg-light text-dark"}`}
        style={{ maxWidth: "70%" }}
      >
        <div>{text}</div>
        <small className="text-muted d-block mt-1" style={{ fontSize: "0.75rem" }}>
          {time}
        </small>
      </div>
    </div>
  );
};

export default ChatMessage;
