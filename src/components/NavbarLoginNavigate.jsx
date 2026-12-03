import { Link } from "react-router-dom";

const NavbarLoginNavigate = () => {
  return (
    <div>
      <div>
        <ul style={{ display: "flex", justifyContent: "space-evenly" }}>
          <li>
            <Link to={"/"}>Home</Link>
          </li>
          <li>
            <Link to={"/dashboard"}>Dashboard</Link>
          </li>
          <li>
            <Link to={"/login"}>Login</Link>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default NavbarLoginNavigate;
