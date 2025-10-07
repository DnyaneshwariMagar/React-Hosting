import React  from 'react'
import Navbar from './Navbar'
import Button from "./button.jsx";
function Contact() {
      return (
    <>
       <h1>Contact</h1>
       <Navbar activeMenu="/contact"/>
       <Button title='Call Us' variant="primary"/>
      
    </>
  )
   

}
export default Contact