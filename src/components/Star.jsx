import React from 'react'
import { FaStar } from "react-icons/fa";
import { FaStarHalfAlt } from "react-icons/fa";
import { CiStar } from "react-icons/ci";

import styled from 'styled-components';
const Star = ({stars,reviews}) => {
    const ratingStar = Array.from({length:5},(elem,index)=>{
        let number = index+0.5
        return(
            <span key={index}>
            {stars >= index +1 ? ( <FaStar /> 
        ): stars >= number ? ( <FaStarHalfAlt /> 
        ):(<CiStar />
        )}
          </span>
        )
    })
  return (
  <>
 
  <StarContainer>
    <div className="stars">
    <p>Stars : {ratingStar}</p>
    <p>{reviews} customer reviews</p>
    </div>
   
  </StarContainer>
  </>
  )
}

export default Star
const StarContainer = styled.div`
  display: flex;
  gap: 10px;
  font-size: 1.2rem;
  color: #f39c12; 
  flex-direction: column;
  

  .FaStar,.FaStarHalfAlt {
    color: gold;
  }

  .CiStar {
    color: gray;
  }

  @media (max-width: 600px) {
    justify-content: center;
    align-items: center;
    font-size: 1rem;
    
    svg {
      font-size: 1.2rem;
    }
  }
`;
