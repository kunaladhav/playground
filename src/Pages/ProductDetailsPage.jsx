import { useLoaderData } from "react-router-dom";

const ProductDetailsPage = () => {
  const displayProduct = useLoaderData();
  console.log(displayProduct);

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

export default ProductDetailsPage;
