import React from 'react'
import styled from 'styled-components'
const Trusted = () => {
  return (
<>
<TrustedContainer>
<h3>Trusted By 1000+ Companies</h3>
<div className="icon-container">
  <img src="./images/first.jpg" alt="icon" />
  <img src="./images/second.jpg" alt="icon" />
  <img src="./images/third.jpg" alt="icon" />
  <img src="./images/fourth.jpg" alt="icon" />
  <img src="./images/fifth.jpg" alt="icon" />
</div>

</TrustedContainer>


</>
  )
}

export default Trusted
const TrustedContainer = styled.div`
  width: 100%;
  text-align: center;
  background: #171f29; /* Dark background */
  padding: 3rem 0;

  h3 {
    font-size: clamp(1.5rem, 3vw, 2rem);
    color: #f39c12;
    margin-bottom: 2rem;
    font-weight: bold;
    text-transform: uppercase;
  }

  .icon-container {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 2rem;
    flex-wrap: wrap;
  }

  img {
    width: 100px;
    height: 100px;
    filter: grayscale(100%);
    transition: filter 0.3s ease-in-out, transform 0.3s ease-in-out;
  }

  img:hover {
    filter: grayscale(0%);
    transform: scale(1.1);
  }

  @media (max-width: 768px) {
    .icon-container {
      gap: 1rem;
    }

    img {
      width: 100px;
    }
  }
`;
