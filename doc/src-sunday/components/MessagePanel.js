// Toast.jsx
import React, { useEffect } from "react";
import "../styles/MessagePanel.scss";

const MessagePanel = ({ message, closeMessagePanel }) => {
  useEffect(() => {
    if (!message) return; // don’t start timer if no message

    const timer = setTimeout(() => {
      closeMessagePanel();
    }, 1000); // auto-hide after 2s

    return () => clearTimeout(timer);
  }, [message, closeMessagePanel]);

  if (!message) return null; // ✅ nothing rendered

  return <div className="messagePanel">{message}</div>;
};

export default MessagePanel;

