import React, { useState } from 'react'

const data = ["string",101]

const Length = () => {

    const[userName, setUserName] = useState("")
    const[error, setError] = useState(null)
    const[password, setPassword] = useState("")

 
    // form validation
    const handleClick = () => {
        if(userName.length===0){
            setError("Name is required")
        }
        //Password validation
        else if(password.length < 6){
            setError("password must be at least 6")
        }
    }

    //count the character
    const name = "React"
    console.log(name.length)

    //Search result check
    if(data.length === 0){
        return<p>NO data</p>
    }else{
      console.log(data)
    }

  return (
    <div>
        <label>UserName:</label>
        <input type='text' placeholder='Enter the password' value={password} onChange={(e) => setPassword(e.target.value)} required/>
        <input type='text' placeholder='Enter the Name' value={userName} onChange={(e) => setUserName(e.target.value)} />
        <button onClick={handleClick}>Submit</button>
        <input type='radio' name='gender' value="male" defaultChecked/>male
        <input type='radio' name='gender' value="female" defaultChecked/>female
        {error && <p>{error}</p>}

        {/* show character count */}
        <p>{data.length}/10</p>

        {/* conditional Redenering */}
        {userName.length > 0 && <p>Welcome {userName}</p>}
    </div>
  )
}

export default Length