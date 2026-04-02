import React, { useEffect, useState } from "react";

function Home() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [results, setResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  
  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => {
        console.log(data); 
        setProducts(data.products); 
      })
      .catch((err) => console.log(err));
  }, []);

  const normalizeSearch = (text) => {
    const value = text.toLowerCase();

    if (value.includes("mobile") || value.includes("phone")) {
      return "phone";
    }
    if (value.includes("laptop")) {
      return "laptop";
    }
    if (value.includes("shirt")) {
      return "shirt";
    }

    return value;
  };

  const handleSearch = async () => {
    if (search.trim() === "") {
      setIsSearching(false);
      setResults([]);
      return;
    }

    const query = normalizeSearch(search);

    const res = await fetch(
      `https://dummyjson.com/products/search?q=${query}`
    );
    const data = await res.json();

    setResults(data.products || []);
    setIsSearching(true);
  };

 
  const groupedProducts = products.reduce((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {});

  return (
    <div>
      {/* 🔍 SEARCH */}
      <div className="con">
        <input
          type="text"
          placeholder="Search (mobile, laptop, shirt...)"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button onClick={handleSearch}>Search</button>
      </div>

      {/* 🔥 LOADING */}
      {!isSearching && products.length === 0 ? (
        <h2 style={{ color: "white", textAlign: "center" }}>
          Loading...
        </h2>
      ) : isSearching ? (
        /* 🔍 SEARCH RESULTS */
        results.length > 0 ? (
          <div>
            <h2 style={{ color: "white", margin: "20px" }}>
              SEARCH RESULTS
            </h2>

            <div className="product-container">
              {results.map((item) => (
                <div className="product" key={item.id}>
                  <img src={item.thumbnail} alt={item.title} />
                  <h4>{item.title}</h4>
                  <p>₹ {item.price}</p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <h2 style={{ color: "white", textAlign: "center" }}>
            No products found ❌
          </h2>
        )
      ) : (
        
        <div>
          {Object.keys(groupedProducts).map((category) => (
            <div key={category}>
              <h2 style={{ color: "white", margin: "20px" }}>
                {category.toUpperCase()}
              </h2>

              <div className="product-container">
                {groupedProducts[category]
                  .slice(0, 4)
                  .map((item) => (
                    <div className="product" key={item.id}>
                      <img src={item.thumbnail} alt={item.title} />
                      <h4>{item.title}</h4>
                      <p>₹ {item.price}</p>
                      <button>Add to cart</button>
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;