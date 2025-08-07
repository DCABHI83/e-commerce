import React from 'react';
import styled from 'styled-components';
import FormatPrice from '../Helpers/FormatPrice';
import { NavLink } from 'react-router-dom';

const FilterSection = ({ finalProduct, className }) => {
  return (
    <ProductListContainer className={className}>
      {finalProduct.length > 0 ? (
        finalProduct.map((curElem) => (
          <ProductItem key={curElem.id}>
            <NavLink to={`/singleproducts/${curElem.id}`}>
              <ProductImage src={curElem.image} alt={curElem.company} />
            </NavLink>
            <ProductName>{curElem.name}</ProductName>
            <FormatPrice price={curElem.price} />
          </ProductItem>
        ))
      ) : (
        <h2>No Products Found</h2>
      )}
    </ProductListContainer>
  );
};

export default FilterSection;


const ProductListContainer = styled.ul`
    width: 100%;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 20px;
    padding: 20px;
    list-style: none;

    &.show-grid {
        display: grid;
    }

    &.hide-grid {
        display: none;
    }
`;

const ProductItem = styled.li`
    background: #fff;
    padding: 15px;
    border-radius: 10px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    text-align: center;
    transition: transform 0.2s ease-in-out;

    &:hover {
        transform: scale(1.05);
    }
`;

const ProductImage = styled.img`
    width: 100%;
    height: 200px;
    object-fit: cover;
    border-radius: 10px;
    cursor: pointer;
`;

const ProductName = styled.p`
    font-size: 18px;
    font-weight: bold;
    margin: 10px 0;
`;