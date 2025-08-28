import React, {useEffect, useState} from 'react'
import MessageInput from './components/MessageInput'
import MessageDisplay from './components/MessageDisplay'
import Navbar from './components/Navbar'
import socket from './socket/socket'


const App = () => {

  const [messages, setMessages] = useState([
    
    ])

    useEffect(() => {
      const handleAiResponse = (message) => {
        setMessages((prevMessages) => [
          ...prevMessages,
          { role: "assistant", content: message }
        ]);
      };

      socket.on("ai-response", handleAiResponse);

      return () => {
        socket.off("ai-response", handleAiResponse);
      };

    }, []);


  return (
    <div className="flex w-full max-w-[700px] mx-auto flex-col items-center justify-center min-h-screen px-10 py-5 bg-gray-100">
      <Navbar />
      <MessageDisplay messages={messages} />
      <MessageInput setMessages={setMessages} />
    </div>
  )
}

export default App