import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import styled from "styled-components";
import Productnavigation from "../components/Productnavigation";
import Myimage from "../components/Myimage";
import FormatPrice from "../Helpers/FormatPrice";
import { TbTruckDelivery, TbReplace } from "react-icons/tb";
import { MdSecurity } from "react-icons/md";
import Star from "../components/Star";
import AddCart from "../components/AddCart";

const API = "https://api.pujakaitem.com/api/products";
const SingleProduct = () => {
const [value,setValue] = useState(0)
  const [singleData, setSingleData] = useState({});
  const { id } = useParams();

  const getSingleProduct = async (url) => {
    try {
      const res = await axios.get(url);
      const singleProduct = await res.data;
      setSingleData(singleProduct);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getSingleProduct(`${API}?id=${id}`);
  }, [id]);

  const {
    image,
    name,
    price,
    reviews,
    stars,
    description,
    stock,
    company,
    colors = [],
  } = singleData;

  return (
    <MainContainer>
      <Productnavigation title={name} />
      <Container>
        <div className="product-images">
          <Myimage images={image} />
        </div>
        <div className="product-data">
          <h2 className="product-title">{name}</h2>
          <Star stars={stars} reviews={reviews} />
          <p className="product-data-price">
            MRP:{" "}
            <del>
              <FormatPrice price={price + 250000} />
            </del>
          </p>
          <p className="product-data-real-price">
            Deal of the Day:{" "}
            <span>
              <FormatPrice price={price*10} />
            </span>
          </p>
          <p className="product-description">{description}</p>
          <div className="logos">
            <div className="icon-box">
              <TbTruckDelivery className="icon" />
              <p>Free Delivery</p>
            </div>
            <div className="icon-box">
              <TbReplace className="icon" />
              <p>30 Days Replacement</p>
            </div>
            <div className="icon-box">
              <TbTruckDelivery className="icon" />
              <p>Fast Delivery</p>
            </div>
            <div className="icon-box">
              <MdSecurity className="icon" />
              <p>1 Year Warranty</p>
            </div>
          </div>
          <p>Available: {stock > 0 ? "In Stock" : "Not Available"}</p>
          <p>Brand: {company}</p>
          <hr />
          <div className="color-options">
            <h3>Available Colors:</h3>
            <div className="color-swatches">
              {colors.map((color, index) => (
                <span
                  key={index}
                  className="color-circle"
                  style={{ backgroundColor: color }}
                ></span>
              ))}
            </div>
          </div>
          <AddCart value={value} setValue = {setValue} stock={stock} id={id} price={price} singleData={singleData}/>
        </div>
      </Container>
    </MainContainer>
  );
};

export default SingleProduct;

const MainContainer = styled.div`
  width: 100%;
  background-color: #1a1a1a;
  color: white;
  padding: 2rem 0;
`;

const Container = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;

  .product-images {
    width: 45%;
    height: fit-content;
    padding: 3rem;
    margin-top: 7rem;
  }

  .product-data {
    width: 50%;
    display: flex;
    flex-direction: column;
    gap: 1rem;
    justify-content: center;
    align-items: center;
  }

  .product-title {
    font-size: 2rem;
    font-weight: bold;
    color: #f1c40f;
  }

  .product-rating {
    font-size: 1.2rem;
    color: #f39c12;
  }

  .product-data-price del {
    color: #e74c3c;
  }

  .product-data-real-price span {
    color: #2ecc71;
    font-size: 1.5rem;
    font-weight: bold;
  }

  .product-description {
    font-size: 1rem;
    color: #ccc;
    line-height: 1.5;
    padding: 1rem;
  }

  .logos {
    display: flex;
    gap: 1.5rem;
    margin-top: 1rem;
  }

  .icon-box {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    background: #222;
    padding: 1rem;
    border-radius: 8px;
    font-size: 1.2rem;
    color: #ddd;
    transition: all 0.3s;
  }

  .icon {
    font-size: 2rem;
  }

  .icon-box:hover {
    background: #444;
    transform: scale(1.05);
  }

  .color-options {
    display: flex;
    align-items: center;
    gap: 1rem;
  }

  .color-swatches {
    display: flex;
    gap: 0.5rem;
  }

  .color-circle {
    width: 25px;
    height: 25px;
    border-radius: 50%;
    display: inline-block;
    cursor: pointer;
    border: 2px solid transparent;
    transition: transform 0.2s;
  }

  .color-circle:hover {
    transform: scale(1.1);
    border: 2px solid white;
  }

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: center;
    text-align: center;

    .product-images,
    .product-data {
      width: 100%;
    }
    .logos {
      flex-direction: column;
    }
    .product-description{
      width: 60%;
    }
  }
`;
