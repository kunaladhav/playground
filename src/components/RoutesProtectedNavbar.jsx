import { Link } from "react-router-dom";

const RoutesProtectedNavbar = () => {
  return (
    <div>
      <div>
        <ul style={{ display: "flex", justifyContent: "space-evenly" }}>
          <li>
            <Link to={"/"}>Home</Link>
          </li>
          <li>
            <Link to={"/products"}>Products</Link>
          </li>
          <li>
            <Link to={"/login"}>Login</Link>
          </li>
          <li>
            <Link to={"/dashboard"}>Dashboard</Link>
          </li>
          <li>
            <Link to={"/profile"}>Profile</Link>
          </li>
          <li>
            <Link to={"/settings"}>Settings</Link>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default RoutesProtectedNavbar;
