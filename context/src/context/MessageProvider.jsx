import { createContext } from "react";

export let messageContext = createContext();

const MessageProvider = ({ children }) => {
  let message = "Hello I am a context";
  return <messageContext.Provider value={{ message }}>{children}</messageContext.Provider>;
};

export default MessageProvider;
