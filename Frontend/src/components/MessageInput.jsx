import React, {useState} from 'react'
import socket from '../socket/socket'

const MessageInput = ({ setMessages }) => {
const [inputValue, setInputValue] = useState("")

const submitHandler = () => {
    setMessages((prevMessages) => [
        ...prevMessages,
        { role: "user", content: inputValue }
    ])
    socket.emit("user-message", inputValue,)
    setInputValue("")
}

  return (
    <div className='w-full p-5 flex bg-gray-200 rounded-2xl'> 
        <input type="text" value={inputValue} onChange={(e) => setInputValue(e.target.value)} className="border border-gray-300 p-2 rounded w-full outline-none" placeholder="Type your message..." />
        <input onClick={submitHandler} type="button" value="Send" className="ml-2 bg-blue-500 text-white  px-6 rounded" />
    </div>
  )
}

export default MessageInput