import React from 'react'
import './ListProduct.css'
import { useState } from 'react'
import { useEffect } from 'react';
import cross_icon from '../../assets/cross_icon.png'

const ListProduct = () => {

  const [allproducts, setAllProducts] = useState([]);

  const fetchInfo = async () => {
    // await fetch("http://localhost:4000/allproducts")
    await fetch("https://vercel-backend-q3tv.onrender.com/allproducts")
      .then((res) => res.json())
      .then((data) => { setAllProducts(data) })
  }

  useEffect(() => {
    fetchInfo();
  }, [])

  const remove_product = async (id) => {
    // const res = await fetch('http://localhost:4000/removeproduct',
    const res = await fetch("https://vercel-backend-q3tv.onrender.com/removeproduct",   {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ id })
    });

    const data = await res.json();

    if (data.success) {
      fetchInfo();
    }
  };

  return (
    <div className='list-product'>
      <h1> All Products List</h1>
      <div className="listproduct-format-main">
        <p>Products</p>
        <p>Title</p>
        <p>old Price</p>
        <p>New Price</p>
        <p>Category</p>
        <p>Remove</p>
      </div>
      <div className="listproduct-allproducts">
        <hr />


        {allproducts.map((product) => {
           console.log("IMAGE URL:", product.image);
  return (
    <div key={product.id}>
      <div className="listproduct-format">
        <img src={product.image} className='listproduct-product-icon' />
        <p>{product.name}</p>
        <p>${product.old_price}</p>
        <p>${product.new_price}</p>
        <p>{product.category}</p>
        <img
          onClick={() => remove_product(product.id)}
          className='listproduct-remove-icon'
          src={cross_icon}
        />
      </div>
      <hr />
    </div>
  )
})}
      </div>
    </div>
  )
}

export default ListProduct
