import React, { useState } from 'react'

const LowerCase = () => {
    const[search, setSearch] = useState("")

    const data = ["flowers", 'Vegetables', "Spices"]
    //incloude()
    // const filteredData = data.filter((datum)=>datum.toLowerCase().includes(search.toLowerCase()))

    //Endswith()
    const filteredData = data.filter((datum)=>datum.toLowerCase().endsWith(search.toLowerCase()))



  return (
    <div>LowerCase
        <input type='text' placeholder='search...' value={search} onChange={(e) => setSearch(e.target.value)} required/>
        <ul>
            {filteredData.map((data,index) => (
                <li key={index}>{data}</li>
            ))}
        </ul>

    </div>
  )
}

export default LowerCase