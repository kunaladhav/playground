import { isRouteErrorResponse, Link, useRouteError } from "react-router-dom";

const ProductErrorElement = () => {
  const error = useRouteError();
  console.log(error);

  if (isRouteErrorResponse(error)) {
    return (
      <div>
        <h1>
          {error.status} {error.statusText}
        </h1>
        <p>{error.data || "Something Went Wrong"}</p>
        <Link to={"/products"}>Click To Go Back To Products Page</Link>
      </div>
    );
  }
};

export default ProductErrorElement;
