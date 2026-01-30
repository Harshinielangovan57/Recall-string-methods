import React, { useState } from 'react'

const BasicInput = () => {

    const[name, setName] = useState("")
  return (
    <div>
        <label htmlFor='name'>Name :</label>
        <input type='text' placeholder='Enter the Name' name='name' id='name' value={name} onChange={(e)=>setName(e.target.value) }/>
    </div>
  )
}

export default BasicInput