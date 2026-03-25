// import express from "express";
// import cors from "cors";
// // import dotenv from "dotenv";
// import chatRoute from "./routes/chatRoute.js";
// import mongoose from "mongoose";

// import "dotenv/config";
// // dotenv.config();
// const app = express();

// app.use(cors());
// app.use(express.json());

// // app.use("/api/chat", chatRoute);
// app.use("/api", chatRoute);

// app.listen(process.env.PORT, ()=>{
//     console.log("Server running on Port: " + process.env.PORT);
//     connectDB();
// });

// const connectDB = async() => {
//     try {
//         await mongoose.connect(process.env.MONGODB_URI);
//         console.log("connected with db");
//     } catch (err) {
//         console.log("failed to connect db: ", err);
//     }
// }







import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import chatRoute from "./routes/chatRoute.js";
import "dotenv/config";
import authRoute from "./routes/authRoute.js";



const app = express();

// middlewares
app.use(cors());
app.use(express.json());

// routes
app.use("/api", chatRoute); // ✅ clean base
app.use("/api/auth", authRoute);

// DB connection + server start
const startServer = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("✅ Connected to DB");

    app.listen(process.env.PORT, () => {
      console.log("🚀 Server running on Port: " + process.env.PORT);
    });

  } catch (err) {
    console.log("❌ Failed to connect DB:", err);
  }
};

startServer();

























//waste
// app.post("/test", async(req,res)=>{
//     const options = {
//         method: "POST",
//         headers: {
//             "Content-Type": "application/json",
//             "Authorization": `Bearer ${process.env.GEMINI_API_KEY}`
//         },
//         body: JSON.stringify({
//             model: "gemini-3-flash-preview",
//             message: [{
//                 role: "user",
//                 content: req.body.message
//             }],
//         })
//     };

//     try{
//         const response = await fetch("http://localhost:3000/api/chat", options)
//         const data = await response.json();
//         console.log(data);
//         res.send(data);
//     }catch(err){
//         console.log(err);
//     }

//     // const data = await res.json();
//     // console.log(data.reply);
// });