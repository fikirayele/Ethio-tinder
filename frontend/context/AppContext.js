import React, { createContext, useState } from 'react';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);
  const [chats, setChats] = useState({}); // { username: [{ id, text, sender }] }

  const addNotification = (title) => {
    const newNotification = { id: Date.now().toString(), title };
    setNotifications([newNotification, ...notifications]);
  };

  const sendMessage = (user, text, sender = 'You') => {
    const message = { id: Date.now().toString(), text, sender };
    setChats((prev) => ({
      ...prev,
      [user]: prev[user] ? [...prev[user], message] : [message],
    }));
  };

  return (
    <AppContext.Provider value={{ notifications, addNotification, chats, sendMessage }}>
      {children}
    </AppContext.Provider>
  );
};
