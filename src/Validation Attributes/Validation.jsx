import React, { useState } from 'react'

const Validation = () => {
    const[name, setName] = useState('')

    const handleSubmit = (e) =>{
      e.preventDefault()
      alert("Form Submitted");

    }

  return (
    <div>
        <form onSubmit={handleSubmit}>
        <input type='text' value={name} onChange={(e) => setName(e.target.value)}required/><br/>
        <input type='text' minLength={6} maxLength={10}  /><br/>
        <input type='number' min={3} max={5} /><br/>
        <input type='password' pattern='.{6}' title='minimum 6 character'/><br/>
        <button type='submit'>Submit</button>
        </form>
    </div>
  )
}

export default Validation