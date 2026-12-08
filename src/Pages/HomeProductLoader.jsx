import { Link } from "react-router-dom";

const HomeProductLoader = () => {
  return (
    <div>
      <div>HomeProductLoader</div>
      <Link to={"/products"}>Products</Link>
    </div>
  );
};

export default HomeProductLoader;
