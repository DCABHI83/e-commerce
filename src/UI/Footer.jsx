import React from "react";
import styled from "styled-components";
import { AiOutlineDiscord } from "react-icons/ai";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import {NavLink} from 'react-router-dom'

const Footer = () => {
  return (
    <>
      <FooterContainer>
        <div className="get-started">
          <div className="question">
            <p>Ready to get started?</p>
            <p>Talk to us today</p>
          </div>
          <div className="btn-container">
            <button className="btn">GET STARTED</button>
          </div>
        </div>
        <Section>
          <div className="text">
            <h3>Yagami Light</h3>
            <p>
              "Shop smart, pay secure, and get it fast – all in one place!" 🚀
            </p>
          </div>
          <div className="subscribe">
            <p>Subscribe to get important updates</p>
            <div className="input-container">
              <input type="text" placeholder="YOUR E-MAIL" />
              <button>SUBSCRIBE</button>
            </div>
          </div>
          <div className="follow">
            <p>Follow Us</p>
            <div className="icons">
             <NavLink to="https://discord.com/channels/@me/1236914800731357194" target="_blank"> <AiOutlineDiscord /></NavLink> 
            <NavLink to="https://www.instagram.com/abhishekh_kumar/" target="_blank"> <FaInstagram /></NavLink> 
            <NavLink to="https://www.linkedin.com/in/abhishek-kumar-72313820b/" target="_blank"> <FaLinkedin /></NavLink>  
            </div>
          </div>
          <div className="call">
            <h3>Call Us</h3>
      <a href="tel:12345678">+91 123456789</a>
          </div>
        </Section>
      </FooterContainer>
    </>
  );
};

export default Footer;

const FooterContainer = styled.div`
  width: 100%;
  background-color: #071431;
  color: white;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 2rem 0;

  .get-started {
    display: flex;
    justify-content: space-between;
    background-color: #222b36;
    align-items: center;
    padding: 1rem 2rem;
    width: 60%;
    border-radius: 10px;
    box-shadow: 0px 4px 10px rgba(255, 255, 255, 0.1);
    flex-wrap: wrap;
    gap: 10px;
  }
  .question{
    padding: 1rem;
  }
  .btn {
    background-color: #6253F2;
    color:black;
    padding: 0.75rem 1.5rem;
    border: none;
    border-radius: 2px;
    cursor: pointer;
    font-weight: bold;
    transition: all 0.3s;
  }
  .btn:hover {
    background-color: lightblue;
  }
`;

const Section = styled.section`
  width: 100%;
  max-width: 1650px;
  display: flex;
  justify-content: space-evenly;
  align-items: center;
  padding: 2rem;
  flex-wrap: wrap;
  text-align: center;
  gap: 30px;
  margin-top: 1rem;

  .text h3 {
    font-size: 1.2rem;
    margin-bottom: 0.5rem;
  }

  .subscribe p {
    font-size: 1rem;
    margin-bottom: 0.5rem;
  }
  .input-container {
    display: flex;
    gap: 10px;
  }
  .subscribe input {
    padding: 0.5rem;
    border-radius: 5px;
    border: none;
    outline: none;
  }
  .subscribe button {
    padding: 0.5rem 1rem;
    background-color: #6253F2;
    border: none;
    border-radius: 2px;
    cursor: pointer;
    font-weight: bold;
    transition: all 0.3s;
  }
  .subscribe button:hover {
    background-color:lightblue;
    

  }
  .follow p {
    margin-bottom: 0.5rem;
    font-weight: bold;
  }
  .icons {
    display: flex;
    gap: 10px;
    font-size: 1.5rem;
  }
  .icons svg {
    cursor: pointer;
    transition: transform 0.3s;
  }
  .icons svg:hover {
    transform: scale(1.2);
  }
  .call h3 {
    font-size: 1.2rem;
  }
  .call a {
    font-size: 1rem;
    color: #f39c12;
    text-decoration: none;
  }
`;
