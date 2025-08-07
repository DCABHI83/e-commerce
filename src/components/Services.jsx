import React from "react";
import styled from "styled-components";
import { TbTruckDelivery } from "react-icons/tb";
import { PiShieldCheckeredFill } from "react-icons/pi";
import { FaHandHoldingUsd } from "react-icons/fa";
import { MdOutlineSecurityUpdateGood } from "react-icons/md";

const Services = () => {
  return (
    <>
      <ServiceContainer>
        <div className="first-box">
          <div className="icon">
            <TbTruckDelivery />
          </div>
          <p>Super Fast and Free Delivery</p>
        </div>
        <div className="second-box">
          <div className="non-contact">
            <PiShieldCheckeredFill />
            <p>Non-contact Shipping</p>
          </div>
          <div className="money-back">
            <div className="icon">
              <FaHandHoldingUsd />
            </div>
            <p>Money-back Guranteed</p>
          </div>
        </div>
        <div className="third-box">
          <div className="icon">
            <MdOutlineSecurityUpdateGood />
          </div>
          <p>Super Secure Payment System</p>
        </div>
      </ServiceContainer>
    </>
  );
};

export default Services;
const ServiceContainer = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-around;
  align-items: center;
  background: #1a1a1a;
  color: white;
  padding: 4rem 10%;
  gap: 1.5rem;

  .first-box, .third-box {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 2rem;
    border-radius: 12px;
    background: #252525;
    box-shadow: 0px 5px 15px rgba(0, 0, 0, 0.3);
    transition: transform 0.3s ease-in-out;

    &:hover {
      transform: translateY(-5px);
    }

    .icon {
      font-size: 2.5rem;
      color: #f39c12;
      margin-bottom: 0.5rem;
    }

    p {
      font-size: clamp(1rem, 2vw, 1.2rem);
      font-weight: bold;
    }
  }

  .second-box {
    flex: 1.5;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 1rem;
    padding: 2rem;
    background: #252525;
    border-radius: 12px;
    box-shadow: 0px 5px 15px rgba(0, 0, 0, 0.3);
    transition: transform 0.3s ease-in-out;

    &:hover {
      transform: translateY(-5px);
    }

    .non-contact, .money-back {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 1rem;
      background: #333;
      border-radius: 8px;
      width: 100%;
      justify-content: center;
      text-align: center;
      transition: all 0.3s ease-in-out;

      &:hover {
        background: #444;
      }

      .icon {
        font-size: 2rem;
        color: #4caf50;
      }

      p {
        font-size: clamp(1rem, 2vw, 1.2rem);
      }
    }
  }

  @media (max-width: 1024px) {
    flex-direction: column;
    text-align: center;
    padding: 3rem 5%;

    .first-box, .second-box, .third-box {
      width: 100%;
    }
  }
`;
