import React, { useState, useEffect } from "react";
import axios from "axios";

function Products() {

  const [productname, setProductname] = useState("");
  const [productimage, setProductimage] = useState("");
  const [items, setItems] = useState("");
  const [price, setPrice] = useState("");
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);

  const fetchProducts = async () => {
    const res = await axios.get("http://localhost:3564/products");
    setProducts(res.data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const product = {
      productname,
      productimage,
      items: parseInt(items),
      price: parseFloat(price)
    };

    await axios.post("http://localhost:3564/products", product);

    setProductname("");
    setProductimage("");
    setItems("");
    setPrice("");
    fetchProducts();
  };

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const totalPrice = cart.reduce((total, item) => total + item.price, 0);

  return (
    <div className="container mt-4">

      <h1 className="text-center mb-4 text-primary">
        🛍 Product Store
      </h1>

      {/* Add Product Form */}
      <div className="card shadow mb-5">
        <div className="card-body">
          <h4 className="card-title mb-3">Add Product</h4>

          <form onSubmit={handleSubmit}>
            <div className="row g-3">

              <div className="col-md-3">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Product Name"
                  value={productname}
                  onChange={(e) => setProductname(e.target.value)}
                  required
                />
              </div>

              <div className="col-md-3">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Image URL"
                  value={productimage}
                  onChange={(e) => setProductimage(e.target.value)}
                  required
                />
              </div>

              <div className="col-md-2">
                <input
                  type="number"
                  className="form-control"
                  placeholder="Items"
                  value={items}
                  onChange={(e) => setItems(e.target.value)}
                  required
                />
              </div>

              <div className="col-md-2">
                <input
                  type="number"
                  step="0.01"
                  className="form-control"
                  placeholder="Price"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  required
                />
              </div>

              <div className="col-md-2">
                <button className="btn btn-success w-100">
                  Add
                </button>
              </div>

            </div>
          </form>
        </div>
      </div>

      {/* Product Cards */}
      <h3 className="mb-3">Available Products</h3>

      <div className="row">
        {products.map((p) => (
          <div key={p.id} className="col-md-4 mb-4">
            <div className="card shadow-sm h-100">
              <img
                src={p.productimage}
                className="card-img-top"
                alt={p.productname}
                style={{ height: "200px", objectFit: "cover" }}
              />
              <div className="card-body text-center">
                <h5 className="card-title">{p.productname}</h5>
                <p>Items: {p.items}</p>
                <h6 className="text-primary">₹ {p.price}</h6>
                <button
                  className="btn btn-warning mt-2"
                  onClick={() => addToCart(p)}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Cart Section */}
      <div className="card shadow mt-5">
        <div className="card-body">
          <h3 className="mb-3">🛒 Cart</h3>

          {cart.length === 0 ? (
            <p className="text-muted">No items in cart</p>
          ) : (
            <>
              <ul className="list-group mb-3">
                {cart.map((item, index) => (
                  <li
                    key={index}
                    className="list-group-item d-flex justify-content-between align-items-center"
                  >
                    <div className="d-flex align-items-center">
                      <img
                        src={item.productimage}
                        alt={item.productname}
                        width="50"
                        height="50"
                        style={{ objectFit: "cover", marginRight: "10px" }}
                      />
                      {item.productname}
                    </div>
                    <span>₹ {item.price}</span>
                  </li>
                ))}
              </ul>

              <h5 className="text-end">
                Total: ₹ {totalPrice}
              </h5>
            </>
          )}
        </div>
      </div>

    </div>
  );
}

export default Products;