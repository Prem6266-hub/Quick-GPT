// import React, {useEffect, useState} from "react";
// import {useAppContext} from "../context/AppContext";
// import { assets } from "../assets/assets";
// import Message from "./Message";
// import { useRef } from "react";
// import {v1 as uuidv1} from "uuid"

// const ChatBox = () => {

//   const containerRef = useRef(null);

//   const {selectedChat, theme} = useAppContext();
//   const [messages, setMessages] = useState([]);
//   const [loading, setLoding] = useState(false);

//   const [prompt, setPrompt] = useState('');
//     const [mode, setMode] = useState('text');
//       const [isPublished, setIsPublished] = useState(false);
//       const [currThreadId, setCurrThreadId] = useState(uuidv1());

//       const onSubmmit = async(e) => {
//         e.preventDefault();
//       }

//       /////////////////////////////////
//       const getReply = async () => {
//         console.log("message",prompt, "threadId", currThreadId)
//         const options = {
//             method: "POST",
//             headers: {
//               "Content-Type" : "application/json"
//             },
//             body: JSON.stringify({
//               message: prompt,
//               threadId: currThreadId
//             })
//         };

//         try {
//           const response = await fetch("http://localhost:3000/api/chat",options);
//           const res = await response.json();
//           console.log(res);
//         } catch (err) {
//           console.log(err)
//         }
//       }


//   useEffect(() => {
//     if(selectedChat){
//       setMessages(selectedChat.messages)
//     }
//   },[selectedChat])

//   useEffect(() => {
//     if(containerRef.current){
//       containerRef.current.scrollTo({
//       top: containerRef.current.scrollHeight,
//       behavior: "smooth",
//     })
//   }
//   },[messages])



//   return (
//   <div className="flex-1 flex flex-col justify-between m-5 md:m-10 xl:mx-30 max-md:mt-14 2xl:pr-40">
    
//     {/* chat Messages */}
//     <div ref={containerRef} className="flex-1 mb-5 overflow-y-scroll">
//       {messages.length === 0 && (
//         <div className="h-full flex flex-col items-center justify-center gap-2 text-primary">
//           <img src={theme === 'dark' ? assets.logo_full : assets.logo_full_dark} className="w-full max-w-56 sm:max-w-68" alt="" />
//           <p className="mt-5 text-4xl sm:text-6xl text-center text-gray-400 dark:text-white">Ask me anything.</p>
//         </div>
//       )}

//       {messages.map((message, index)=><Message key={index} message={message}/>)}

//       {/* Three dots loading animation */}
//       {
//         loading && <div className="loader flex items-center gap-1.5">
//           <div className="w-1.5 h-1.5 rounded-full bg-gray-500 dark:bg-white animate-bounce"></div>
//           <div className="w-1.5 h-1.5 rounded-full bg-gray-500 dark:bg-white animate-bounce"></div>
//           <div className="w-1.5 h-1.5 rounded-full bg-gray-500 dark:bg-white animate-bounce"></div>
//         </div>
//       }

//     </div>

//     {mode === 'image' && (
//       <label className="inline-flex items-center gap-2 mb-3 text-sm mx-auto">
//         <p className="text-xs">Publish Generated Image to Community</p>
//         <input type="checkbox" className="cursor-pointer" checked={isPublished} onChange={(e)=>setIsPublished(e.target.checked)}/>
//       </label>
//     )}

//     {/* Prompt Input Box */}
//     <form onSubmit={onSubmmit} className="bg-primary/20 dark:bg-[#583C79]/30 border border-primary dark:border-[#80609F]/30 rounded-full w-full max-w-2xl p-3 pl-4 mx-auto flex gap-4 items-center">
//       <select onChange={(e)=> setMode(e.target.value)} value={mode} className="text-sm pl-3 pr-2 outline-none">
//         <option className='dark:bg-purple-900' value="text">Text</option>
//         <option className='dark:bg-purple-900' value="image">Image</option>
//       </select>
//       <input onKeyDown={(e) => e.key === 'Enter' ? getReply(): ''}  onChange={(e)=>setPrompt(e.target.value)} value={prompt} type="text" placeholder="Type your prompt here..." className="flex-1 w-full text-sm outline-none" required />
//       <button onClick={getReply} disabled={loading}>
//         <img src={loading ? assets.stop_icon : assets.send_icon} className="w-8 cursor-pointer" alt="" />
//       </button>
//     </form>

//   </div>
// );
// }

// export default ChatBox




























import React, { useEffect, useState, useRef } from "react";
import { useAppContext } from "../context/AppContext";
import { assets } from "../assets/assets";
import Message from "./Message";
import { v1 as uuidv1 } from "uuid";

const ChatBox = () => {
  const containerRef = useRef(null);

  const { selectedChat, theme, fetchUserChat } = useAppContext();

  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const [prompt, setPrompt] = useState("");
  const [mode, setMode] = useState("text");
  const [isPublished, setIsPublished] = useState(false);
  const [currThreadId, setCurrThreadId] = useState(uuidv1());

  // 🧠 When user selects chat from sidebar
  // useEffect(() => {
  //   if (selectedChat) {
  //     setMessages(selectedChat.messages || []);
  //     setCurrThreadId(selectedChat.threadId); // 🔥 important
  //   }
  // }, [selectedChat]);
  useEffect(() => {
  if (selectedChat) {
    setMessages(selectedChat.messages || []);
    setCurrThreadId(selectedChat.threadId);
  } else {
    setMessages([]); // clear messages for new chat
    setCurrThreadId(uuidv1()); // generate new thread id
  }
}, [selectedChat]);


  // 🔽 Auto scroll
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTo({
        top: containerRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages]);

  // 🚀 Send message
  const getReply = async () => {
    if (!prompt.trim() || loading) return;

    setLoading(true);

    const userMessage = {
      role: "user",
      content: prompt,
    };

    // 👤 Show user message instantly
    setMessages((prev) => [...prev, userMessage]);

    try {
      const response = await fetch("http://localhost:3000/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: localStorage.getItem("token"),
        },
        body: JSON.stringify({
          message: prompt,
          threadId: currThreadId,
          mode: mode
        }),
      });

      const res = await response.json();

      await fetchUserChat(); // 🔥 refresh sidebar

      const botMessage = {
        role: "assistant",
        content: res.reply,
      };

      // 🤖 Show bot response
      setMessages((prev) => [...prev, botMessage]);

      // 🔥 Update threadId if backend created new one
      if (res.threadId) {
        setCurrThreadId(res.threadId);
      }

    } catch (err) {
      console.log(err);
    }

    setPrompt("");
    setLoading(false);
  };

  // ✅ Form submit handler
  const onSubmit = async (e) => {
    e.preventDefault();
    getReply();
  };

  return (
    <div className="flex-1 flex flex-col justify-between m-5 md:m-10 xl:mx-30 max-md:mt-14 2xl:pr-40">

      {/* 💬 Chat Messages */}
      <div ref={containerRef} className="flex-1 mb-5 overflow-y-scroll">

        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center gap-2 text-primary">
            <img
              src={theme === "dark" ? assets.logo_full : assets.logo_full_dark}
              className="w-full max-w-56 sm:max-w-68"
              alt=""
            />
            <p className="mt-5 text-4xl sm:text-6xl text-center text-gray-400 dark:text-white">
              Ask me anything.
            </p>
          </div>
        )}

        {messages.map((message, index) => (
          <Message key={index} message={message} />
        ))}

        {/* ⏳ Loading */}
        {loading && (
          <div className="loader flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-gray-500 dark:bg-white animate-bounce"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-gray-500 dark:bg-white animate-bounce"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-gray-500 dark:bg-white animate-bounce"></div>
          </div>
        )}
      </div>

      {/* 🖼 Image mode toggle */}
      {mode === "image" && (
        <label className="inline-flex items-center gap-2 mb-3 text-sm mx-auto">
          <p className="text-xs">Publish Generated Image to Community</p>
          <input
            type="checkbox"
            className="cursor-pointer"
            checked={isPublished}
            onChange={(e) => setIsPublished(e.target.checked)}
          />
        </label>
      )}

      {/* ✍️ Input Box */}
      <form
        onSubmit={onSubmit}
        className="bg-primary/20 dark:bg-[#583C79]/30 border border-primary dark:border-[#80609F]/30 rounded-full w-full max-w-2xl p-3 pl-4 mx-auto flex gap-4 items-center"
      >
        <select
          onChange={(e) => setMode(e.target.value)}
          value={mode}
          className="text-sm pl-3 pr-2 outline-none"
        >
          <option className="dark:bg-purple-900" value="text">
            Text
          </option>
          <option className="dark:bg-purple-900" value="image">
            Image
          </option>
        </select>

        <input
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          type="text"
          placeholder="Type your prompt here..."
          className="flex-1 w-full text-sm outline-none"
          required
        />

        <button type="submit" disabled={loading}>
          <img
            src={loading ? assets.stop_icon : assets.send_icon}
            className="w-8 cursor-pointer"
            alt=""
          />
        </button>
      </form>
    </div>
  );
};

export default ChatBox;