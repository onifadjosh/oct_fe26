// import { useState } from "react";
// import Button from "./components/Button";
// import Navbar from "./components/Navbar";
// import Card from "./components/Card";
// import AddUser from "./components/AddUser";
// import DisplayUser from "./components/DisplayUser";

// const App = () => {
//   const [num, setnum] = useState(10);
//   const [name, setname] = useState("Josh");

//   const [allUsers, setallUsers] = useState([]);

//   // const handlechange=(event)=>{
//   //   console.log("sade");

//   //   console.log(event.target.value);
//   //   setfirstname(event.target.value)

//   // }

//   const submitUser = (user) => {
//     // let user ={
//     //   firstname, lastname, email, password
//     // }

//     setallUsers([...allUsers, user]);

//     console.log(user);

//     let fruits = ["mango", "orange", "banana"];
//     let copiedFruits = [...fruits, "grape", "apple"];
//     console.log(copiedFruits);
//   };

//   const deleteUser = (index) => {
//     let copiedUsers = [...allUsers];

//     copiedUsers.splice(index, 1);

//     setallUsers(copiedUsers);
//   };

//   const editUser = (index, user) => {
//     const copyAllUsers = [...allUsers];

//     copyAllUsers.splice(index, 1, user);

//     setallUsers(copyAllUsers);
//   };
//   const testt = () => {
//     alert("I am working");
//   };

//   return (
//     <>
//       {/* <Navbar/>
//       <div className="box"></div> <br />
//       <h1 className='text-danger fs-1'>We are in class learning react</h1>

//       <div style={designForBox}></div>

//       <Button/>
//       <Button/>
//       <Button/>
//       <Button/> */}
//       {/* <h1>{num}</h1>{" "}
//       <button onClick={inc} className="btn btn-dark">
//         increase
//       </button>
//       <button onClick={() => setnum(num - 1)} className="btn btn-dark">
//         decrease
//       </button>

//       <h1 onClick={()=>setname("Pampam")}>{name}</h1> */}

//       {/* <Button title="Pilot" color="btn-success" func={testt}/>

//       <Button title="Click" color="btn-danger"/>

//       <Button title="Point" color="btn-dark"/> */}

//       {/* <Card image={false} imagesrc="" title="Card title" />
//       <Card image={true} imagesrc="https://media.istockphoto.com/id/2172317014/photo/happy-hispanic-man-working-on-laptop-at-home.jpg?s=2048x2048&w=is&k=20&c=jJPw6z79N7HyqjrQcXravLUlk7JT-uOCoehbXc43Rco=" title="Card title" /> */}

//       <AddUser submitUser={submitUser} />
//       <DisplayUser
//         allUsers={allUsers}
//         deleteUser={deleteUser}
//         editUser={editUser}
//       />
//     </>
//   );
// };

// export default App;

import React from "react";
import { Navigate, Route, Routes, useNavigate } from "react-router-dom";
import Home from "./pages/Home";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import Navbar from "./components/Navbar";
import Profile from "./pages/Profile";
import Effectt from "./pages/Effectt";
import MakeRequest from "./pages/MakeRequest";
import Formikk from "./pages/Formikk";
import Users from "./pages/Users";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Authguard from "./auth/Authguard";
import Cookies from "universal-cookie";

const App = () => {
  // let navigate = useNavigate()

  // if(something){
  //   console.log("sade");

  // }else{
  //   navigate("/")
  // }
  const cookies = new Cookies();
  const token = cookies.get("token");

  return (
    <>
      <Navbar />
      <Routes>
        <Route index element={<Home></Home>} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />

        <Route element={<Authguard token={token} />}>
          <Route path="/sp-contact" element={<Contact />} />
          <Route path="/effectt" element={<Effectt />} />
          <Route path="/makerequest" element={<MakeRequest />} />
          <Route path="/formikk" element={<Formikk />} />

          {/* user management + auth */}
          <Route path="/users" element={<Users />} />

          {/* programmatic redirection */}
          <Route path="/contact" element={<Navigate to={"/sp-contact"} />} />

          <Route path="/profile/:username" element={<Profile />} />
        </Route>

        {/* nested routes or children routes */}

        {/* wild card routing */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
};

export default App;
