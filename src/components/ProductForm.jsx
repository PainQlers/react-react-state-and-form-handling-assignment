import { useState } from "react";
import "./ProductForm.css"

function ProductForm() {
  const [name,setName] = useState("")
  const [image,setImage] = useState("")
  const [price,setPrice] = useState("")
  const [description,setDescription] = useState("")
  const [email,setEmail] = useState("")
  const [errors,setErrors] = useState({});

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function handleSubmit (event) {
    // event.preventDefault ();
    
    // alert (`
    //   Name: ${name}
    //   Price: ${price}
    //   Image: ${image}
    //   Description: ${description}
    //   Email: ${email}
    //   `);

    event.preventDefault();

    let newFormData = {
      name: name,
      image: image,
      price: price,
      description: description,
      email: email,
    };

    setName("");
      setImage("");
      setPrice("");
      setDescription("");
      setEmail("");
      setErrors({});;

    if (validate() !== 0) {
      return alert(JSON.stringify(newFormData,null,1));
    }
    

  
  }

  function validate () {
    let newErrors = {};
    if(!name) {
      newErrors.name = "Name is required"
    }
    if(!price) {
      newErrors.price = "Price is required"
    }else if (price && price < 0){
      newErrors.price = "Price cannot be less than 0"
    }
    if(!image) {
      newErrors.image = "Image URL is required"
    }
    if(!description) {
      newErrors.description = "Description is required"
    }
    if(!email) {
      newErrors.email = "Email is required"
    }else if (!isValidEmail(email)) {
      newErrors.email = "Invalid email format"
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length
  }



  return (
    <form className="post-form">
      <h1>Create Product Form</h1>
      <div className="input-container">
        <label>
          Name
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Enter name here"
            value={name}
            required
            onChange={(event) => {
              setName(event.target.value)
            }}
          />
        </label>
        {errors.name && <p className="error-button">{errors.name}</p>}
      </div>
      <div className="input-container">
        <label>
          Image Url
          <input
            id="image"
            name="image"
            type="text"
            placeholder="Enter image url here"
            value={image}
            required
            onChange={(event) => {
              setImage(event.target.value)
            }}
          />
        </label>
        {errors.image && <p className="error-button">{errors.image}</p>}
      </div>
      <div className="input-container">
        <label>
          Price
          <input
            id="price"
            name="price"
            type="number"
            placeholder="Enter price here"
            value={price}
            required
            onChange={(event) => {
              setPrice(event.target.value)
            }}
          />
        </label>
        {errors.price && <p className="error-button">{errors.price}</p>}
      </div>
      <div className="input-container">
        <label>
          Description
          <textarea
            id="description"
            name="description"
            type="text"
            placeholder="Enter description here"
            value={description}
            required
            onChange={(event) => {
              setDescription(event.target.value)
            }}
            rows={4}
            cols={30}
          />
        </label>
        {errors.description && <p className="error-button">{errors.description}</p>}
      </div>
      <div className="input-container">
        <label>
          User's email
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Enter your email here"
            value={email}
            required
            onChange={(event) => {
              setEmail(event.target.value)
            }}
          />
        </label>
        {errors.email && <p className="error-button">{errors.email}</p>}
      </div>
      <div className="form-actions">
        <button type="submit" onClick={handleSubmit}>Create</button>
      </div>
    </form>
  );
}

export default ProductForm;
