// import "dotenv/config";

// const getGeminiAPIResponse = async(message) => {
//     const options = {
//         method: "POST",
//         headers: {
//             "Content-Type": "application/json",
//             "Authorization": `Bearer ${process.env.GEMINI_API_KEY}`
//         },
//         body: JSON.stringify({
//             message: [{
//                 role: "user",
//                 content: message
//             }],
//         })
//     };

//     try{
//         const response = await fetch("http://localhost:3000/api/chat", options)
//         const data = await response.json();
//         return (data.choices[0].message.content);
//     }catch(err){
//         console.log(err);
//     }

// }

// export default getGeminiAPIResponse;