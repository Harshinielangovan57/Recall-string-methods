import React, { useState } from 'react'

const Radio = () => {
const[gender, setGender] = useState("")

  return (
    <div>Radio
        {/* defaultChecked - Uncontrolled condition */}
        <input type='radio' value='male' name='gender' defaultChecked />male
        <input type='radio' value='Female' name='gender' defaultChecked />Female 
        <br/>
        {/* checked - controlled Condition  */}
        <input type='radio' name='gender' value='male' checked={gender === "male"} onChange={(e)=>setGender(e.target.value)}/>male
        <input type='radio' name='gender' value='female'checked={gender === "female"} onChange={(e)=>setGender(e.target.value)}/>female
    </div>
  )
}

export default Radio