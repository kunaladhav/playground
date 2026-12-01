import { Link } from "react-router-dom";

const RouterNotFound = () => {
  return (
    <div>
      <div>
        <h1>Error 404 : Page Not Found.</h1>
        <p>The Page you are looking for does not exists</p>
        <Link to={"/"}>Go Back to Home</Link>
      </div>
    </div>
  );
};

export default RouterNotFound;
