import React, { useState } from 'react'

function Product() {

    const [value, setValue] = useState("");
    const [result, setResult] = useState([]);

    async function handleSearch(){
        const req = await fetch(`https://dummyjson.com/products/search?q=${value}`);
        const res = await req.json();
        setResult(res.products);
        
    }




  return (
    <>
    <div className='con'>
        <input 
            type='text'
            value={value}
            onChange={(e) => {setValue(e.target.value)}}
            placeholder='search for product..?' />
        <button onClick={handleSearch}>Search</button>
    </div>
    <div className='product-container'>
        {Array.isArray(result) && result.map(product => (
            <div key={product.id} className='product'>
                <img src = {product.images[0]} />
                <h3>{product.title}</h3>
                <p>${product.price}</p>
                <button>Add to cart</button>
                
             </div>   
        ))}
    </div>
    </>
  )
}

export default Product