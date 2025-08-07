import React, { useContext, useEffect } from 'react';
import { CartContext } from '../Context/CartContext';
import styled from 'styled-components';
import FormatPrice from '../Helpers/FormatPrice';
import { NavLink } from 'react-router-dom';

const Cart = () => {
  const { cart, setCart } = useContext(CartContext);

  useEffect(() => {
    localStorage.setItem("cartData", JSON.stringify(cart));
  }, [cart]);

  const handleClick = (id) => {
    const getData = cart.filter((item) => item.id !== id);
    setCart(getData);
  };

  return (
    <CartContainer>
      {cart.length > 0 ? (
        <>
          <div className="top-section">
            <p>ITEM</p>
            <p>PRICE</p>
            <p>QUANTITY</p>
            <p>SUBTOTAL</p>
            <p>REMOVE</p>
          </div>
          <hr />
          {cart.map((curElem) => (
            <div className="cart-row" key={curElem.id}>
              <div className="cart-data item">
                <img
                  src={curElem.image[0].url}
                  alt={curElem.image[0].filename}
                />
              </div>
              <div className="cart-data price">
                <FormatPrice price={curElem.price * 10} />
              </div>
              <div className="cart-data quantity">{curElem.quantity}</div>
              <div className="cart-data subtotal">
                <FormatPrice
                  price={curElem.price * curElem.quantity * 10}
                />
              </div>
              <div className="cart-data-remove">
                <button onClick={() => handleClick(curElem.id)}>❌</button>
              </div>
            </div>
          ))}
        </>
      ) : (
        <div className="empty-wrapper">
          <h1 className="empty-msg">No product is in the cart</h1>
        </div>
      )}

      <hr />
      <div className="bottom-action">
        <NavLink to="/products">
          <button className="btn">CONTINUE SHOPPING</button>
        </NavLink>
      </div>
    </CartContainer>
  );
};

export default Cart;
const CartContainer = styled.div`
  width: 90%;
  margin: 2rem auto;

  .top-section {
    display: grid;
    grid-template-columns: 1.5fr 1fr 1fr 1fr 0.5fr;
    padding: 1rem;
    font-weight: bold;
    text-align: center;
    background: #eee;
    border-radius: 8px;
  }

  hr {
    margin: 1rem 0;
    border: 0.5px solid #ccc;
  }

  .cart-row {
    display: grid;
    grid-template-columns: 1.5fr 1fr 1fr 1fr 0.5fr;
    align-items: center;
    text-align: center;
    margin-bottom: 1rem;
    padding: 0.75rem 0;
    background: #f9f9f9;
    border-radius: 8px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  }

  .cart-data img {
    width: 150px;
    height: 100px;
    object-fit: cover;
    border-radius: 8px;
  }

  .cart-data-remove button {
    background: none;
    border: none;
    font-size: 1.25rem;
    color: red;
    cursor: pointer;
  }

  .empty-wrapper {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 40vh;
  }

  .empty-msg {
    font-size: 2rem;
    font-weight: 600;
    color: #444;
    text-align: center;
  }

  .bottom-action {
    display: flex;
    justify-content: center;
    margin-top: 2rem;

    .btn {
      padding: 0.75rem 1.5rem;
      font-size: 1rem;
      border: none;
      border-radius: 6px;
      background-color: #5e50e8;
      color: white;
      cursor: pointer;
      transition: background 0.3s ease;

      &:hover {
        background-color: #4a3edc;
      }
    }
  }

  @media (max-width: 768px) {
    .top-section,
    .cart-row {
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
      text-align: left;
    }

    .cart-data img {
      width: 100%;
      height: auto;
    }
  }
`;
