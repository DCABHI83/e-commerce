import React from 'react';
import styled from 'styled-components';
import FormatPrice from '../Helpers/FormatPrice';
import { NavLink } from 'react-router-dom';

const ProductList = ({ finalProduct, className ,sortedProducts }) => {
    return (
        <ListContainer className={className}>
            {finalProduct.map((curElem) => (
                <Container key={curElem.id}>
             <NavLink to={`/singleproducts/${curElem.id}`}>  <ProductImage src={curElem.image} alt={curElem.company} /></NavLink>     
                    <ProductInfo>
                        <ProductHead>{curElem.name}</ProductHead>
                        <FormatPrice price={curElem.price} />
                        <ProductDescription>{curElem.description}</ProductDescription>
                        <ButtonWrapper>
                    <NavLink to={`/singleproducts/${curElem.id}`}><Button>READ MORE</Button></NavLink>
                        </ButtonWrapper>
                    </ProductInfo>
                </Container>
            ))}
        </ListContainer>
    );
};

export default ProductList;

// --- Styled Components ---

const ListContainer = styled.ul`
    width: 100%;
    padding: 20px;
    list-style: none;

    &.show-list {
        display: block;
    }

    &.hide-list {
        display: none;
    }
`;

const Container = styled.li`
    display: flex;
    align-items: center;
    gap: 20px;
    padding: 15px;
    border-bottom: 1px solid #ddd;
`;

const ProductImage = styled.img`
    width: 150px;
    height: 150px;
    object-fit: cover;
    border-radius: 10px;
`;

const ProductInfo = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    flex-grow: 1;
`;

const ProductHead = styled.h1`
    font-size: 20px;
    font-weight: bold;
    margin: 0 0 5px 0;
`;

const ProductDescription = styled.p`
    font-size: 14px;
    color: #555;
    margin: 5px 0;
`;

const ButtonWrapper = styled.div`
    display: flex;
    align-self: flex-start;
    gap: 5px;
`;

const Button = styled.button`
    padding: 8px 16px;
    background-color: white;
    color:#a0a0e8;
    border-radius: 3px;
    cursor: pointer;

`;
