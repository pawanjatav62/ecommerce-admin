import React, { useState } from 'react'
import './AddProduct.css'
import upload_area from '../../assets/upload_area.svg'

const AddProduct = () => {

  // ================== STATES ==================
  const [image, setImage] = useState(null)

  const [productDetails, setProductDetails] = useState({
    name: "",
    image: "",
    category: "women",
    new_price: "",
    old_price: ""
  })

  // ================== IMAGE HANDLER ==================
  const imageHandler = (e) => {
    setImage(e.target.files[0])
  }

  // ================== INPUT CHANGE HANDLER ==================
  const ChangeHandler = (e) => {
    setProductDetails({
      ...productDetails,
      [e.target.name]: e.target.value
    })
  }

  // ================== ADD PRODUCT FUNCTION ==================
  const Add_product = async () => {

    // ❌ validation
    if (!image) {
      alert("Please select an image first ❌")
      return
    }

    if (!productDetails.name || !productDetails.old_price || !productDetails.new_price) {
      alert("Please fill all fields ❌")
      return
    }

    try {
      let product = { ...productDetails }

      // ===== STEP 1: Upload Image =====
      let formData = new FormData()
      formData.append('image', image)

      // const uploadResponse = await fetch('http://localhost:4000/upload'
      const uploadResponse = await fetch('https://vercel-backend-q3tv.onrender.com/upload'
        , {
        method: 'POST',
        body: formData,
      })

      const responseData = await uploadResponse.json()

      if (!responseData.success) {
        alert("Image upload failed ❌")
        return
      }

      // ✅ set image URL
      product.image = responseData.image_url

      // ===== STEP 2: Add Product (ONLY ONCE) =====
      // const productResponse = await fetch('http://localhost:4000/addproduct'
      const productResponse = await fetch ("https://vercel-backend-q3tv.onrender.com/addproduct"
        , {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(product)
      })

      const result = await productResponse.json()

      if (result.success) {
        alert("Product Added Successfully ✅")

        // reset form
        setProductDetails({
          name: "",
          image: "",
          category: "women",
          new_price: "",
          old_price: ""
        })
        setImage(null)

      } else {
        alert("Product Not Added ❌")
      }

    } catch (error) {
      console.error("Error:", error)
      alert("Something went wrong ❌")
    }
  }

  // ================== JSX ==================
  return (
    <div className='add-product'>

      <div className='addproduct-itemfield'>
        <p>Product title</p>
        <input
          value={productDetails.name}
          onChange={ChangeHandler}
          type="text"
          name='name'
          placeholder='Type here'
        />
      </div>

      <div className="addproduct-price">

        <div className="addproduct_itemfield">
          <p>Price</p>
          <input
            value={productDetails.old_price}
            onChange={ChangeHandler}
            type="text"
            name='old_price'
            placeholder='Type here'
          />
        </div>

        <div className="addproduct_itemfield">
          <p>Offer Price</p>
          <input
            value={productDetails.new_price}
            onChange={ChangeHandler}
            type="text"
            name='new_price'
            placeholder='Type here'
          />
        </div>

      </div>

      <div className="addproduct_itemfield">
        <p>Product Category</p>
        <select
          name="category"
          value={productDetails.category}
          onChange={ChangeHandler}
          className='add-product-selector'
        >
          <option value="women">Women</option>
          <option value="men">Men</option>
          <option value="kids">Kid</option>
        </select>
      </div>

      <div className="addproduct_itemfield">
        <label htmlFor="file-input">
          <img
            src={image ? URL.createObjectURL(image) : upload_area}
            className='addproduct-thumnail-img'
            alt="preview"
          />
        </label>

        <input
          onChange={imageHandler}
          type="file"
          name='image'
          id='file-input'
          hidden
        />
      </div>

      <button onClick={Add_product} className='addproduct-btn'>
        ADD
      </button>

    </div>
  )
}

export default AddProduct