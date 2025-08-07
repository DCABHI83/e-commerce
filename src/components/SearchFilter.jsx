import React from "react";
import styled from "styled-components";

const SearchFilter = ({ inputVal, setInputVal }) => {
  return (
    <FilterContainer>
      <input
        type="text"
        placeholder="Search Here"
        value={inputVal}
        onChange={(e) => setInputVal(e.target.value)}
      />
    </FilterContainer>
  );
};

export default SearchFilter;

const FilterContainer = styled.section`
  input {
    padding: 0.5rem;
    font-size: 16px;
    width: 200px;
    border: 1px solid #ccc;
    border-radius: 6px;
  }
`;
