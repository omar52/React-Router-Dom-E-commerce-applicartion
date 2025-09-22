import { NavLink } from "react-router-dom";
import "./Product.css";
const Product = ({ product }) => {
  return (
    <div
      className="col-12 col-sm-12 col-md-6 col-lg-4 col-xl-3 col-xxl-3 mb-3 "
      key={product.id}
    >
      <div className="card">
        <img src={product.images[0]} className="card-img-top " alt="..." />
        <div className="card-body">
          <h5 className="card-title">{product.title.slice(0, 20)}</h5>
          <p className=" line-clamp-3 text-muted">
            {product.description.slice(0, 50)}
          </p>
          <NavLink
            to={`/ProductDetails/${product.id}`}
            className="btn btn-primary"
          >
            Explore
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default Product;
