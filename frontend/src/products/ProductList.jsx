import React, { useEffect, useState } from "react";
import axios from "axios";

function ProductList() {

  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3564/products")
      .then(response => {
        setProducts(response.data);
      })
      .catch(error => {
        console.error("Error fetching products:", error);
      });
  }, []);

  return (
    <div>
      <h2>Product List</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Product Name</th>
            <th>Items</th>
            <th>Price</th>
          </tr>
        </thead>

        <tbody>
          {products.map(product => (
            <tr key={product.id}>
              <td>{product.id}</td>
              <td>{product.productname}</td>
              <td>{product.items}</td>
              <td>{product.price}</td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}

export default ProductList;