import React, { useState } from 'react'

function Search() {
    const [search, setSearch] = useState("")
  return (
    <div>
        <input className='p-2 border-[1px]' type="text" placeholder='Search your area here' onChange={(e)=>setSearch(e.target.value)} />
      
    </div>
  )
}

export default Search
