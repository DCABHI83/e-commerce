import React, { useState } from "react";
import styled from "styled-components";
import { NavLink } from "react-router-dom";
import { GiHamburgerMenu } from "react-icons/gi";
import { GrCart } from "react-icons/gr";


const Header = () => {
  const [show, setShow] = useState(false);

  const handleClick = () => {
    setShow((prev) => !prev);
  };

  return (
    <>
      <HeaderContainer>
        <Content>
          <div className="logo">
            <NavLink to="/"> <img src="./images/logo.png" alt="logo" /></NavLink>
         
          </div>
          <nav className={`menu ${show ? "menu-mobile" : "menu-web"}`}>
            <NavLink to="/" className="nav-link" onClick={() => setShow(false)}>
              HOME
            </NavLink>
            <NavLink to="/about" className="nav-link" onClick={() => setShow(false)}>
              ABOUT
            </NavLink>
            <NavLink to="/products" className="nav-link" onClick={() => setShow(false)}>
              PRODUCTS
            </NavLink>
            <NavLink to="/contact" className="nav-link" onClick={() => setShow(false)}>
              CONTACT
            </NavLink>
             <NavLink ><button className="btn">LOG IN</button></NavLink>
             <NavLink  to="/cart" className="cart"><GrCart />
             </NavLink>

          </nav>
          <GiHamburgerMenu className="bar-icon" onClick={handleClick} />
        </Content>
      </HeaderContainer>
    </>
  );
};

export default Header;

const HeaderContainer = styled.header`
  width: 100%;
  background: #171f29;
  padding: 1rem 0;
  position: sticky;
  top: 0;
  z-index: 1000;
  box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.3);
`;

const Content = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
  position: relative;

  .logo img {
    width: clamp(80px, 10vw, 120px);
    height: auto;
    cursor: pointer;
    border-radius: 25%;
  }

  .menu {
    display: flex;
    gap: clamp(15px, 2vw, 25px);
    align-items: center;
  }

  .bar-icon {
    color: white;
    display: none;
    font-size: clamp(28px, 3vw, 34px);
    cursor: pointer;
    transition: transform 0.3s ease-in-out;
  }

  .bar-icon:hover {
    transform: scale(1.1);
  }

  .nav-link {
    text-decoration: none;
    color: white;
    font-size: clamp(14px, 1.2vw, 18px);
    font-weight: 600;
    transition: color 0.3s ease-in-out, transform 0.2s ease-in-out;
    padding: 5px 10px;
  }

  .nav-link:hover {
    color: #f39c12;
    transform: scale(1.1);
  }

  .nav-link.active {
    color: #f39c12;
    font-weight: bold;
    border-bottom: 2px solid #f39c12;
  }


  .btn {
  padding: 0.5rem 1.5rem;
  font-size: clamp(0.8rem, 1vw, 1rem);
  font-weight: bold;
  color: white;
  background-color: #6253EF;
  border: none;
  border-radius: 2px;
  cursor: pointer;
  transition: all 0.3s ease-in-out;
  box-shadow: 0 4px 10px rgba(255, 126, 95, 0.3);
}

.btn:hover {
  transform: scale(1.05);
  box-shadow: 0 6px 15px rgba(55, 27, 19, 0.5);
}

.btn:active {
  transform: scale(0.98);
  box-shadow: 0 3px 8px rgba(255, 126, 95, 0.3);
}



  .cart {
    font-size: clamp(22px, 2.5vw, 28px);
    color: #ffffff;
    transition: color 0.3s ease-in-out, transform 0.3s ease-in-out;
  }

  .cart:hover {
    color: #f39c12;
    transform: scale(1.2);
  }

  @media (max-width: 768px) {
    .menu {
      display: none;
    }

    .bar-icon {
      display: block;
    }

    .menu-mobile {
      display: flex;
      flex-direction: column;
      position: absolute;
      top: 4rem;
      right: 0;
      background: rgba(23, 31, 41, 0.95);
      padding: 1rem 2rem;
      border-radius: 8px;
      box-shadow: 0 4px 10px rgba(0, 0, 0, 0.4);
      transition: all 0.3s ease-in-out;
      animation: slideIn 0.3s ease-in-out;
      z-index: 999;
    }

    .menu-mobile .nav-link {
      padding: 10px 0;
      text-align: center;
    }

    @keyframes slideIn {
      from {
        transform: translateX(50px);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }
  }
`;
