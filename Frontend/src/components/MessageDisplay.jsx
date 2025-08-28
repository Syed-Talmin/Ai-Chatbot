import React from 'react'
import MarkdownRenderer from '../Markdown/MarkdownRender'

const MessageDisplay = ({ messages }) => {


  if (messages.length === 0) {
    return <div className='p-2 min-h-[75vh] flex flex-col items-center justify-center w-full '>
      <h1 className='text-[5vw] uppercase font-black bg-gradient-to-br from-zinc-900  to-zinc-400 inline-block text-transparent bg-clip-text'>ChatBot</h1>
      <p className='text-sm opacity-40 font-bold'>Ask me anything!</p>
    </div>;
  }


  return (
    <div className='w-full min-h-[75vh] flex flex-col overflow-y-auto '>
      {messages.map((msg, index) => (
        <div key={index} className={`p-2 w-fit flex gap-2 max-x-[70%] my-1 rounded ${msg.role === "user" ? "bg-blue-500 text-white self-end" : "bg-gray-300 "}`}>
          <strong>{msg.role === "user" ? "You" : "Assistant"}:</strong>
            <MarkdownRenderer  content={msg.content} />
        </div>
      ))}
    </div>
  )
}


export default MessageDisplay