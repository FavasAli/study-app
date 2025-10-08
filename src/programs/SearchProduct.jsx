import React, { useState } from "react";

const SearchProduct = () => {
  const [product] = useState([
    "aaaa",
    "bbabbb",
    "ccfcc",
    "dddd",
    "eecaee",
    "jjjbj",
  ]);
  const [search, setSearch] = useState("");

  const filteredProduct = product.filter((item) =>
    item.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <>
      <div>SearchProduct</div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          width: "200px",
          margin: "auto",
        }}
      >
        <input
          type="text"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
          }}
        />
        {filteredProduct.length > 0 ? (
          <p>
            {filteredProduct.map((item) => (
              <p>{item}</p>
            ))}
          </p>
        ) : (
          "No Product Found"
        )}
      </div>
    </>
  );
};

export default SearchProduct;
