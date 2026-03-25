// import express from "express";
// import { generateResponse } from "../controllers/chatController.js";
// import Thread from "../models/Thread.js";
// import getGeminiAPIResponse from "../utils/gemini.js";

// const router = express.Router();

// // router.post("/", generateResponse); //////////////////////////////////////////
// //test
// router.post("/test",async(req,res)=>{
//     try {
//         const thread = new Thread({
//             threadId: "xyz",
//             title:"Testing New Thread"
//         })
//         const response = await thread.save();
//         res.send(response);
//     } catch (err) {
//         console.log(err);
//         res.send(500).json({error: "failed to save"})
//     }
// });

// //get all threads
// router.get("/thread",async(req,res)=>{
//     try {
//         const threads = await Thread.find({}).sort({updatedAt: -1})
//         //descending order of updated order// most recent data to top
//         res.json(threads)
//     } catch (err) {
//         console.log(err);
//         res.send(500).json({error: "failed to fetch"})
//     }
// });

// router.get("/thread/:threadId",async(req,res)=>{
//     const {threadId} = req.params;

//     try {
//         const thread = await Thread.findOne({threadId});

//         if(!thread){
//             res.status(404).json({error: "Thread not found"});
//         }
//     } catch (err) {
//         console.log(err);
//         res.status(500).json({error: "Failed to fetch chat"});
//     }
// });

// router.delete("/thread/:threadId", async(req,res)=>{
//     const {threadId} = req.params;

//     try {
//         const deletedThread = await Thread.findOneAndDelete({threadId});

//         if(!deletedThread){
//             res.status(404).json({error: "Thread not found"})
//         }

//         res.status(200).json({success: "Thread deleted"})
//     } catch (err) {
//         console.log(err);
//         res.status(500).json({error: "Failed to Delete"})
//     }
// });

// router.post("/chat",async(req,res)=>{
//     const {threadId, message} = req.body;

//     if(!threadId || !message){
//         res.status(400).json({error: "missing required fields"});
//     }

//     try {
//         const thread = await Thread.findOne({threadId});

//         if(!threadId){
//             //create new thread in db
//             thread = new Thread({
//                 threadId,
//                 title: message,
//                 messages: [{role: "user", content: message}]
//             });
//         }else{
//             thread.messages.push({role: "user", content: message});
//         }

//         const assistantReply = await getGeminiAPIResponse(message);

//         thread.messages.push({role:"assistant", content: assistantReply})
//         thread.updatedAt = new Date();

//         await thread.save();
//         res.json({reply: assistantReply});
//     } catch (err) {
//         console.log(err);
//         res.status(500).json({error: "something went wrong"})
//     }
// })

// export default router;

























import express from "express";
import Thread from "../models/Thread.js";
import { generateAIResponse, generateAIImage } from "../controllers/chatController.js";

const router = express.Router();



// 📥 GET ALL THREADS
router.get("/thread", async (req, res) => {
  try {
    const threads = await Thread.find({}).sort({ updatedAt: -1 });
    res.json(threads);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Failed to fetch threads" });
  }
});


// 📥 GET SINGLE THREAD
router.get("/thread/:threadId", async (req, res) => {
  const { threadId } = req.params;

  try {
    let thread = await Thread.findOne({ threadId });

    if (!thread) {
      return res.status(404).json({ error: "Thread not found" });
    }

    res.json(thread);

  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Failed to fetch thread" });
  }
});


// ❌ DELETE THREAD
router.delete("/thread/:threadId", async (req, res) => {
  const { threadId } = req.params;

  try {
    const deletedThread = await Thread.findOneAndDelete({ threadId });

    if (!deletedThread) {
      return res.status(404).json({ error: "Thread not found" });
    }

    res.json({ success: "Thread deleted" });

  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Failed to delete thread" });
  }
});


// 💬 MAIN CHAT ROUTE (🔥 MOST IMPORTANT)
router.post("/chat", async (req, res) => {
  const { threadId, message, mode } = req.body;

  if (!message) {
    return res.status(400).json({ error: "Message is required" });
  }

  try {
    let thread = null;

    // 🔍 Find existing thread
    if (threadId) {
      thread = await Thread.findOne({ threadId });
    }

    // 🆕 Create new thread if not exists
    if (!thread) {
      thread = new Thread({
        threadId: threadId || Date.now().toString(), // auto id
        title: message.slice(0, 30),
        messages: [],
      });
    }

    // 👤 Add user message
    thread.messages.push({
      role: "user",
      content: message,
      mode: mode
    });

    // 🤖 Generate AI response (WITH CHAT HISTORY 🔥)
    let reply;
    if(mode === "image"){
      // reply = await generateAIImage(thread.messages);
      reply = await generateAIImage(message);
    }else{
      reply = await generateAIResponse(thread.messages);
    }
    // const reply = await generateAIResponse(thread.messages);

    // 🤖 Save assistant message
    thread.messages.push({
      role: "assistant",
      content: reply,
      mode: mode
    });

    thread.updatedAt = new Date();

    await thread.save();

    res.json({
      reply,
      threadId: thread.threadId,
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

export default router;