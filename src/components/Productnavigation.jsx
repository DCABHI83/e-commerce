import React from 'react'
import { NavLink } from 'react-router-dom'
import styled from 'styled-components'
const Productnavigation = ({title}) => {
  return (
   <>
   <Container>

   <span><NavLink to="/">Home</NavLink>/{title}</span>
   </Container>
   </>
  )
}

export default Productnavigation
const Container = styled.div`
    width: 100%;
  a{
    text-decoration: none;
  }
  span{
    padding: 1rem;
    font-size: 1.5rem;
  }
`

