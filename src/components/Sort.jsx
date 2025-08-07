import React, { useState } from 'react'

const Sort = ({productData,setSortedProducts,sortedProducts}) => {
    const [selectedValue,setSelectedValue] = useState("")
    const handleChange = (e)=>{
      setSelectedValue(e.target.value)
      const copiedData = [...productData]
      if(e.target.value === "lowest"){
        copiedData.sort((a,b)=>{
          return (a.price - b.price)
        })
      }

      else if(e.target.value === "highest"){
        copiedData.sort((a,b)=>{
          return(b.price - a.price)
        })
      }

      else if(e.target.value === "az"){
        copiedData.sort((a,b)=> a.name.localeCompare(b.name))
      }
      else if(e.target.value === "za"){
        copiedData.sort((a,b)=> b.name.localeCompare(a.name))
      }

      setSortedProducts(copiedData)

    }

    
  
  return (
  <>
  <form action="#">
  <label htmlFor="sort">Sort by: </label>
  <select name="sort" id="sort" onChange={handleChange} defaultValue="">
    <option value="" disabled hidden>Sort by</option>
    <option value="lowest">Price (Lowest)</option>
    <option value="highest">Price (Highest)</option>
    <option value="az">Name (A-Z)</option>
    <option value="za">Name (Z-A)</option>
  </select>
</form>

  </>
  )
}

export default Sort
