// import { useParams } from "react-router-dom";
import { products } from "./ProductsData";

const ProductDetailsLoader = ({ params }) => {
  const displayProduct = products.find((item) => item.id === Number(params.id));

  if (!displayProduct) {
    throw new Response("Product Not Found", {
      status: 404,
      statusText: "Not Found",
    });
  }

  return displayProduct;

  // return ("Failed to Load Data", { status: error });
};

export { ProductDetailsLoader };
