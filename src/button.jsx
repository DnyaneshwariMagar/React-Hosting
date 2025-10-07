import React from 'react'
import "./button.css";
function button({title,variant,size,onClick}) {
  return (
    <button className={`btn btn-${variant} btn-${size}`}onClick={onClick}>{title}</button>
  )
}

export default button