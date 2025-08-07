import React, { useContext } from 'react'
import HeroSection from '../components/HeroSection'
import styled from 'styled-components'
import { AppContext } from '../Context/ProductContext'

const About = () => {
  const name = "Ecommerce"
 
  return (
   <>
   <AboutContainer>

  <HeroSection name={name}/>
   </AboutContainer>
   </>
  )
}

export default About
const AboutContainer = styled.div`
    width: 100%;
  min-height: 100vh;
background-color: #2c0b2c;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 5rem 10%;
`