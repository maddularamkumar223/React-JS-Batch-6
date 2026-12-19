import   {useContext } from "react";
import { messageContext } from "../context/MessageProvider";

const Child2 = () => {
  let { message } = useContext(messageContext);
  return <div>{message}</div>;
};

export default Child2;
