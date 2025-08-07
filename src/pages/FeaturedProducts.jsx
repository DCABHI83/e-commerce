import React, { useContext } from 'react';
import { AppContext } from '../Context/ProductContext';
import styled from 'styled-components';
import { NavLink } from 'react-router-dom';
import FormatPrice from '../Helpers/FormatPrice';
const FeaturedProducts = () => {
  const data = useContext(AppContext);
  const filteredData = data.filter((curElem) => curElem.featured === true);

  return (
    <FeaturedContainer>
      

      {filteredData.map((curElem, index) => (
        <ProductCard key={index}>
          <NavLink to={`/singleproducts/${curElem.id}`}>

          <div className="image">
            <img src={curElem.image} alt={curElem.name} />
          </div>
          <div className="text-container">
            <p className="name">{curElem.name}</p>
            <p className="price"><FormatPrice price ={curElem.price}/></p>
          </div>
          </NavLink>
        </ProductCard>
      ))}
    
    </FeaturedContainer>
  );
};

export default FeaturedProducts;

const FeaturedContainer = styled.div`
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  justify-content: space-evenly;
  padding: 20px;
  background-color: #171F29;
`;

const ProductCard = styled.div`
  background: white;
  border-radius: 10px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  width: 250px;
  text-align: center;
  padding: 15px;
  box-shadow: 4px 4px 10px grey;
  cursor: pointer;
a{
  text-decoration: none;
}
  .image img {
    width: 100%;
    height: 200px;
    object-fit: cover;
    border-radius: 8px;
  }

  .text-container {
    padding: 10px 0;
    display: flex;
    justify-content: space-between;
  }

  .name {
    font-size: 18px;
    font-weight: bold;
    color: #333;
  }

  .price {
    font-size: 16px;
    color: #007bff;
    font-weight: 600;
  }
`
