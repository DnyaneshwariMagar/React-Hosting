import React from 'react'
import Navbar  from './Navbar.jsx';
import Button from "./button.jsx";
import Card from './Card.jsx';
function Home() {
  return (
    <>
       <h1>Home</h1>
       <Navbar activeMenu="/"/>
       <Button title="Save" variant="primary" size="sm" onClick={()=>{
        alert("Saved!");
       }}/>    
       <Button title="Delete" variant="secondary"size="md" onClick={()=>{
        alert("Deleted Successfully")
       }}/>  
       <Button title="Cancel" variant="tertiary" size="lg"/>

       <Card type={"video"} data="Lecture-1"/>
       <Card type={"notes"} data="Introduction to Component"/>

       


       
    </>
  )
   
    
}

export default Home