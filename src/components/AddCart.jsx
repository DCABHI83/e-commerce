import React, { useContext, useState } from 'react'
import { FaMinus } from "react-icons/fa";
import { FaPlus } from "react-icons/fa";
import styled from 'styled-components';
import { NavLink } from 'react-router-dom';
import { CartContext } from '../Context/CartContext';
import { MdDelete } from "react-icons/md";

const AddCart = ({stock,value,setValue,id,price,singleData}) => {
 const handleIncrement = ()=>{
    value < stock  ? setValue(value+1) : setValue(value) 
 }
 const handelDecrement = ()=>{
    value <= 0 ? setValue(val) : setValue(value - 1)
 }

 const {addToCart} = useContext(CartContext)
  return (
   <>
   <CartContainer>
    <div className="container">
    <FaMinus className='minus' onClick={handelDecrement}  />
 <p>{value}</p>
 <FaPlus className='plus' onClick={handleIncrement} />

    </div>
<div className="btn-container">
   <NavLink to='/cart'><button className='btn'onClick={()=> addToCart(id,value,<MdDelete />,singleData
) } >ADD TO CART</button></NavLink> 
</div>

   </CartContainer>
   
   </>
  )
}

export default AddCart
const CartContainer = styled.div`
    .container{
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 10px;
    }

    .plus,.minus{
        cursor: pointer;
    }

    .btn{
        margin-top: 1rem;
        background-color: #6255f5;
      padding: 0.8rem 1rem;
      max-width: 150px;
      border-radius: 3px;
      color: white;
      font-size: 1rem;
      font-weight: bold;
      border: none;
      cursor: pointer;
      transition: all 0.3s ease-in-out;
    }

`
