// import {createContext, useContext, useEffect, useState} from "react";
// import { useNavigate } from "react-router-dom";
// import {dummyChats, dummyUserData} from "../assets/assets";

// //create context -> global container
// const AppContext = createContext();

// //provider -> wraps whole  app & provide data to all components
// export const AppContextProvider = ({children}) =>{

//     const navigate = useNavigate();
//     //global (variables) -> any component can use them
//     const [user,setUser] = useState(null);
//     const [chats, setChats] = useState([]);
//     const [selectedChat, setSelectedChat] = useState(null);
//     const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');

//     //functions -> simulates login/fetching user
//     const fetchUser = async() =>{
//         setUser(dummyUserData)
//     }

//     //loads chat & selects chat
//     const fetchUserChat = async () => {
//         setChats(dummyChats)
//         setSelectedChat(dummyChats[0])
//     }

//     //useEffect (Auto Running Logic when something changes) -> whenever something changes this adds / removes those as class to the element
//     useEffect(() => {
//         if(theme == 'dark'){
//             document.documentElement.classList.add('dark')
//         }else{
//             document.documentElement.classList.remove('dark')
//         }
//         localStorage.setItem('theme',theme)
//     },[theme]) //dependency array -> runs only when theme changes

//     useEffect(() => {
//         if(user){
//             fetchUserChat()
//         }else{
//             setChats([])
//             setSelectedChat(null)
//         }
//     },[user])  //dependency array -> runs only when user changes

//     useEffect(() =>{
//         fetchUser()
//     },[])

//     //provider values -> packing everything into a single object
//     const value = {
//         navigate, user, setUser, fetchUser, chats, setChats, selectedChat, setSelectedChat, theme, setTheme
//     }
//     return (  // making it global -> all children can access this data
//         <AppContext.Provider value={value}>
//             {children}
//         </AppContext.Provider>
//     )
// }

// export const useAppContext = () => useContext(AppContext)























// import { createContext, useContext, useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { dummyUserData } from "../assets/assets";

// const AppContext = createContext();

// export const AppContextProvider = ({ children }) => {
//   const navigate = useNavigate();

//   const [user, setUser] = useState(null);
//   const [chats, setChats] = useState([]);
//   const [selectedChat, setSelectedChat] = useState(null);
//   const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

//   // 🧠 Fetch user
//   const fetchUser = async () => {
//     setUser(dummyUserData);
//   };

//   // 🔥 Fetch chats from backend
//   const fetchUserChat = async () => {
//     try {
//       const res = await fetch("http://localhost:3000/api/thread");
//       const data = await res.json();

//       setChats(data);

//     //   if (data.length > 0) {
//     //     setSelectedChat(data[0]);
//     //   }
//     // Only set selectedChat if no chat is currently selected
// if (!selectedChat && data.length > 0) {
//   setSelectedChat(data[0]);
// }

//     } catch (err) {
//       console.log("Error fetching chats:", err);
//     }
//   };

//   // 🌙 Theme logic
//   useEffect(() => {
//     if (theme === "dark") {
//       document.documentElement.classList.add("dark");
//     } else {
//       document.documentElement.classList.remove("dark");
//     }
//     localStorage.setItem("theme", theme);
//   }, [theme]);

//   // 🔄 Load chats when user exists
//   useEffect(() => {
//     if (user) {
//       fetchUserChat();
//     } else {
//       setChats([]);
//       setSelectedChat(null);
//     }
//   }, [user]);

//   // 👤 Load user once
//   useEffect(() => {
//     fetchUser();
//   }, []);

//   const value = {
//     navigate,
//     user,
//     setUser,
//     chats,
//     setChats,
//     selectedChat,
//     setSelectedChat,
//     theme,
//     setTheme,
//     fetchUserChat // 🔥 expose this (important)
//   };

//   return (
//     <AppContext.Provider value={value}>
//       {children}
//     </AppContext.Provider>
//   );
// };

// export const useAppContext = () => useContext(AppContext);



















import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const AppContext = createContext();

export const AppContextProvider = ({ children }) => {

  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [chats, setChats] = useState([]);
  const [selectedChat, setSelectedChat] = useState(null);

  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  const token = localStorage.getItem("token");

  // 🔥 fetch user from backend
  const fetchUser = async () => {
    try {

      const res = await fetch("http://localhost:3000/api/auth/user", {
        headers: {
          Authorization: token,
        },
      });

      const data = await res.json();

      setUser(data);

    } catch (err) {
      console.log(err);
    }
  };

  // 🔥 logout
  const logout = () => {

    localStorage.removeItem("token");

    setUser(null);
    setChats([]);
    setSelectedChat(null);

    navigate("/login");
  };

  const fetchUserChat = async () => {
    try {

      const res = await fetch("http://localhost:3000/api/thread");

      const data = await res.json();

      setChats(data);

      if (!selectedChat && data.length > 0) {
        setSelectedChat(data[0]);
      }

    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {

    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }

    localStorage.setItem("theme", theme);

  }, [theme]);


  useEffect(() => {

    if (token) {
      fetchUser();
    }

  }, []);


  useEffect(() => {

    if (user) {
      fetchUserChat();
    }

  }, [user]);



  const value = {
    navigate,
    user,
    setUser,
    chats,
    setChats,
    selectedChat,
    setSelectedChat,
    theme,
    setTheme,
    fetchUserChat,
    logout
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);