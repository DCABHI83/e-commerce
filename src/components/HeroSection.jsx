import React from "react";
import styled from 'styled-components'
import { NavLink } from "react-router-dom";
const HeroSection = ({name}) => {
    
  return (
    <>
      <HeroContainer>
        <div className="hero-section">
          <div className="left">
            <h2>welcome to</h2>
            <h1>Shopbag {name}</h1>
            <p>
              Your one-stop shop for everything you love! Shop smarter, live
              better with unbeatable deals, fast delivery, and secure shopping –
              bringing the world to your doorstep
            </p>
            <NavLink to="/products">
              <button className="btn">SHOP NOW</button>
            </NavLink>
          </div>
          <div className="right">
            <img src="./images/hero.jpg" alt="hero image" />
          </div>
        </div>
      </HeroContainer>
    </>
  );
};

export default HeroSection;
const HeroContainer =styled.div`
      .hero-section {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 2rem;
    width: 100%;
  }

  .left {
    width: 50%;
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
    text-align: left;

    h3 {
      font-size: clamp(1rem, 3vw, 1.2rem);
      color: #bbb;
    }

    h1 {
      font-size: clamp(2rem, 4vw, 3rem);
      color: #f39c12;
      font-weight: bold;
      transition: color 0.3s ease-in-out;
      white-space: nowrap;
    }

    h1:hover {
      color: #ffcc00;
    }

    .btn {
      background-color: #6255f5;
      padding: 0.8rem 1.5rem;
      max-width: 150px;
      border-radius: 8px;
      color: white;
      font-size: 1rem;
      font-weight: bold;
      border: none;
      cursor: pointer;
      transition: all 0.3s ease-in-out;
    }

    .btn:hover {
      background: #4834d4;
      transform: scale(1.05);
    }
  }

  .right {
    width: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
    
    img {
      width: 100%;
      max-width: 450px;
      border-radius: 12px;
      box-shadow: 0px 10px 20px rgba(0, 0, 0, 0.5);
      transition: transform 0.3s ease-in-out;
    }

    img:hover {
      transform: scale(1.05);
    }
  }

  @media (max-width: 1024px) {
    .hero-section {
      flex-direction: column;
      text-align: center;
    }

    .left, .right {
      width: 100%;
    }
    .left{
      justify-content: center;
      align-items: center;
    }
  }
`;

