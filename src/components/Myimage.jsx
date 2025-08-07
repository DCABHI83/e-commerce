import React, { useState } from 'react';
import styled from 'styled-components';

const Myimage = ({ images }) => {
  const [src, setSrc] = useState(null);
 
  const handleClick = (src) => {
    setSrc(src);
  };

  return (
    <>
      <MainContainer>
        <ImageContainer>
          {images && images.length > 0 ? (
            images.map((curElem) => (
              <img
                className="choose-image"
                key={curElem.id}
                src={curElem.url}
                alt={curElem.filename}
                onClick={() => handleClick(curElem.url)}
              />
            ))
          ) : (
            <h1>Loading images...</h1>
          )}
        </ImageContainer>
        <div className="display-container">
          {src ? <img src={src} alt="Selected" className="displayed-image animate" /> : images ? setSrc(images[0].url) : <h1>Loading image</h1> }
        </div>
      </MainContainer>
    </>
  );
};

export default Myimage;

const MainContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 15px;

  .display-container {
    width: 300px;
    height: 300px;
    display: flex;
    justify-content: center;
    align-items: center;
    overflow: hidden;
    background: #222;
  }

  .displayed-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: opacity 0.5s ease, transform 0.5s ease;
    opacity: 0;
    transform: scale(0.8);
  }

  .animate {
    opacity: 1;
    transform: scale(1);
  }

  @media (max-width: 600px) {
    flex-direction: column;
    
    .display-container {
      width: 250px;
      height: 250px;
    }
  }
`;

const ImageContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;

  .choose-image {
    width: 120px;
    height: 80px;
    cursor: pointer;
    border-radius: 5px;
    transition: transform 0.3s ease, border 0.3s ease, box-shadow 0.3s ease;
    border: 2px solid transparent;
  }

  .choose-image:hover {
    transform: scale(1.1);
    border: 2px solid white;
    box-shadow: 0px 4px 10px rgba(255, 255, 255, 0.5);
  }

  .choose-image:active {
    transform: scale(0.95);
  }
`;
