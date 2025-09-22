import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const ProductDetails = () => {
  const [productDetails, setProductDetails] = useState({});
  const params = useParams();
  //   console.log(params);
  const fetchProductDetails = async () => {
    let res = await fetch(`https://dummyjson.com/products/${params.id}`);
    let ProductDetails = await res.json();
    setProductDetails(ProductDetails);
  };

  useEffect(() => {
    fetchProductDetails();
  }, []);

  return (
    <div className="row justify-content-center p-5 text-center">
      <div className="col-7 col-sm-7 col-md7 col-lg-7 col-xl-7 col-xxl-7 mb-3">
        <div className="card">
          <img
            src={productDetails.images ? productDetails.images[0] : null}
            className="card-img-top w-50 m-auto"
            alt="..."
          />
          <div className="card-body">
            <h5 className="card-title">{productDetails.title}</h5>
            <p className=" line-clamp-3 text-muted">
              {productDetails.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
