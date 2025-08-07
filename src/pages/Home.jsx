import React from 'react'
import styled from 'styled-components'
import {NavLink} from 'react-router-dom'
import HeroSection from '../components/HeroSection'
import Services from '../components/Services'
import Trusted from '../components/Trusted'
import FeaturedProducts from './featuredProducts'
const Home = () => {
  const name = "Store"
  return (
 <>
<HomeContainer>
<HeroSection name={name}/>
</HomeContainer>
<FeaturedContainer>
<FeaturedProducts/>

</FeaturedContainer>
<ServiceContainer>

<Services/>
</ServiceContainer>

<TrustedContainer>
  <Trusted/>
</TrustedContainer>
 </>
  )
}

export default Home
const HomeContainer = styled.div`
  width: 100%;
  min-height: 100vh;
background-color: #2c0b2c;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 5rem 10%;

`
const ServiceContainer =styled.div`
width: 100%;
`

const TrustedContainer = styled.div`
  width: 100%;
`
const FeaturedContainer  =styled.div`
  width: 100%;
`