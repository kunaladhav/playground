import { Link, useLoaderData } from "react-router-dom";

const ProductPageProductLoader = () => {
  const products = useLoaderData();

  return (
    <div>
      <div>
        {products.map((item) => (
          <div>
            {item.name} <br />
            {item.price} <br />
            {item.category} <br />
            {/* <button>View Product</button> */}
            <Link to={`/products/${item.id}`}>View Products</Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductPageProductLoader;
