import React, { useContext, useState, useEffect, useRef } from "react";
import styled from "styled-components";
import FilterSection from "../components/FilterSection";
import Sort from "../components/Sort";
import ProductList from "../components/ProductList";
import { ProductContext } from "../Context/ProductListContext";
import { IoGrid } from "react-icons/io5";
import { CiViewList } from "react-icons/ci";
import LocomotiveScroll from "locomotive-scroll";
import "locomotive-scroll/dist/locomotive-scroll.css";
import SearchFilter from "../components/SearchFilter";

const Products = () => {
  const productData = useContext(ProductContext);
  const [toggle, setToggle] = useState(false);
  const scrollRef = useRef(null);
  const [inputVal, setInputVal] = useState("");
  const [sortedProducts, setSortedProducts] = useState([]);
  const [finalProduct, setFinalProduct] = useState([]);

  const handleGridClick = () => setToggle(true);
  const handleListClick = () => setToggle(false);

   useEffect(() => {
    if (productData && productData.length > 0) {
      setSortedProducts(productData);
    }
  }, [productData]);

  useEffect(() => {
    let result = [...sortedProducts];
    if (inputVal.trim() !== "") {
      result = result.filter((item) =>
        item.name.toLowerCase().includes(inputVal.trim().toLowerCase())
      );
    }
    setFinalProduct(result);
  }, [inputVal, sortedProducts]);

  useEffect(() => {
    const scroll = new LocomotiveScroll({
      el: scrollRef.current,
      smooth: true,
    });

    return () => scroll.destroy();
  }, []);

  return (
    <ProductContainer ref={scrollRef} data-scroll-container>
      <div className="text" data-scroll>
        <div className="view-toggle">
          <h3
            className={`icon grid-icon ${toggle ? "active" : ""}`}
            onClick={handleGridClick}
          >
            <IoGrid />
          </h3>
          <h3
            className={`icon list-icon ${!toggle ? "active" : ""}`}
            onClick={handleListClick}
          >
            <CiViewList />
          </h3>
        </div>

        <div className="number">
          <SearchFilter inputVal={inputVal} setInputVal={setInputVal} />
          <p>{`${productData.length} Product Available`}</p>
          <Sort
            productData={productData}
            setSortedProducts={setSortedProducts}
            sortedProducts={sortedProducts}
          />
        </div>
      </div>

      <div className="container-grid" data-scroll>
        <FilterSection
          className={`grid-layout ${toggle ? "" : "hidden"}`}
          finalProduct={finalProduct}
          sortedProducts={sortedProducts}
        />
      </div>

      <div className="product-view" data-scroll></div>

      <div className="main-product" data-scroll>
        <ProductList
          finalProduct={finalProduct}
          className={toggle ? "hide-list" : "show-list"}
          sortedProducts={sortedProducts}
        />
      </div>
    </ProductContainer>
  );
};

export default Products;

const ProductContainer = styled.div`
  .text {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 20px;
    padding: 20px 40px;
    background-color: #f9f9f9;
    border-bottom: 1px solid #ddd;

    .view-toggle {
      display: flex;
      gap: 12px;
      align-items: center;

      .icon {
        cursor: pointer;
        font-size: 28px;
        color: #555;
        transition: all 0.3s ease;
        padding: 8px;
        border-radius: 8px;

        &:hover {
          transform: scale(1.1);
          color: #007bff;
        }

        &.active {
          color: #fff;
          background: #007bff;
          transform: scale(1.15);
        }
      }
    }

    .number {
      display: flex;
      gap: 20px;
      align-items: center;
      font-size: 16px;

      p {
        margin: 0;
        color: #333;
      }

      form {
        select {
          padding: 8px 12px;
          border-radius: 6px;
          border: 1px solid #ccc;
          background-color: #fff;
          font-size: 14px;
          color: #333;
          cursor: pointer;

          &:focus {
            border-color: #007bff;
            outline: none;
          }
        }
      }
    }
  }

  .container-grid {
    .grid-layout {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 20px;
      padding: 20px;
    }

    .hidden {
      display: none;
    }
  }

  .main-product {
    .show-list {
      display: block;
    }
    .hide-list {
      display: none;
    }
  }
`;
