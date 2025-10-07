import React from 'react'
import videoImg from "./video-camera.png";
import notesImg from "./notes.png";
import { data } from 'react-router';
import { AlignCenter } from 'lucide-react';


const cardStyles = {
   width:"400px",
   border:"1px solid black",
   objectFit:"cover",
   borderRadius:"8px 8px 0 0",
   padding:"16px",
   marginBottom:"20px",
   display:"flex",
   alignItems:"center",
};

const cardImageStyles ={
    width:"40px",
   height:"40px",
   objectFit:"contain",
   borderRadius:"8px 8px 0 0",
   marginRight:"16px",


}
function Card({type,data}) {
  return (

    <div style={cardStyles}>
        <img  style={cardImageStyles} src={type=="video" ? videoImg: notesImg}/>
        {data}
    </div>
  )
}

export default Card