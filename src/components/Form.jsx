import React from 'react'
import { useState } from 'react';

const Form = () => {

  const [name, setName] = useState();

  
  return (
    <div>
      <h1>Enter Your Name</h1>

      <input type="text" placeholder="Enter name" onChange={(e) => {setName(e.target.value)}}/>
      <h2>Your Name: {name}</h2>
    </div>
  )
}

export default Form
