import { useLoaderData, useParams } from "react-router-dom";

const ProductDetailsLoader = () => {
  const productId = useParams();
  const products = useLoaderData();

  const displayProduct = products.filter(
    (item) => item.id === Number(productId.id),
  );

  return (
    <div>
      <div>
        {displayProduct.map((item) => (
          <div>
            {item.name}
            <br />
            {item.price}
            <br />
            {item.category}
            <br />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductDetailsLoader;
