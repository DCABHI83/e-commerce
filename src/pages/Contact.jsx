import React from 'react'
import styled from 'styled-components'

const About = () => {
 
  return (
   <>
 <ContactContainer>
  <form action="https://formspree.io/f/mjkyebov" method='POST'>
  <input type="text" name="username" id="username" placeholder='USERNAME' required autoComplete='off'/>
  <input type="email" name='email' id='email' placeholder='EMAIL' required autoComplete='off'/>
  <textarea name="meassage" id="message"></textarea>
  <button type='submit' className='btn'>SEND</button>
  </form>
 </ContactContainer>
   </>
  )
}

export default About
const ContactContainer = styled.div`
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 3rem;
  background: #171f29;
  
  form {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    width: 50%;
    gap: 15px;
    padding: 2rem;
    background: #222b36;
    border-radius: 8px;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.5);
  }

  input, textarea {
    width: 100%;
    padding: 10px;
    border: none;
    outline: none;
    font-size: 1rem;
    background: #2e3a48;
    color: white;
    border-radius: 5px;
    transition: all 0.3s ease-in-out;
  }

  input:focus, textarea:focus {
    border: 1px solid #f39c12;
  }

  textarea {
    min-height: 120px;
    resize: vertical;
  }

  .btn {
    background-color: #f39c12;
    padding: 0.75rem 1.5rem;
    border: none;
    font-size: 1rem;
    color: white;
    border-radius: 5px;
    cursor: pointer;
    transition: all 0.3s ease-in-out;
  }

  .btn:hover {
    background-color: #d9820f;
    transform: scale(1.05);
  }

  @media (max-width: 768px) {
    form {
      width: 90%;
    }
  }
`;
