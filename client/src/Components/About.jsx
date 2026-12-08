import React from "react"; 
import userImage from "../Images/user.png"; 

const About = () => {
  return (
    <div>
      <h1 align="center">About this project</h1>
      <p>This project is developed by: MAHMOOD.</p>
      <p>Email: jasmin.estudillo@utas.edu.om</p>
      <img src={userImage} alt="devimage" className="userImage"/>
      <button>Contact developer</button>
    </div>
  );
};

export default About;
