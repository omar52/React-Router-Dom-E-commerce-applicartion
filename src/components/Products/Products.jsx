import { useEffect, useState } from "react";
import "./Products.css";
import Product from "../Product/Product";

const Products = () => {
    
  const [products, setProducts] = useState([]);
  // console.log(products);
  const fetchProducts = async () => {
    let response = await fetch("https://dummyjson.com/products");
    let data = await response.json();
    setProducts(data.products);
  };

  useEffect(() => {
    fetchProducts();
  }, []);
  return (
    <div className="products container p-2">
      <div className="row p-5">
        {products.map((product) => (
          <Product key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Products;
