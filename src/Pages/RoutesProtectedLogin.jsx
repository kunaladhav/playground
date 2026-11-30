import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const RoutesProtectedLogin = () => {
  const { isAuthenticated, setIsAuthenticated } = useContext(AuthContext);

  return (
    <div>
      <div>
        {isAuthenticated ? (
          <h1>User is Logged In</h1>
        ) : (
          <h1>User is Logged off</h1>
        )}
        <button onClick={() => setIsAuthenticated((prev) => !prev)}>
          {isAuthenticated ? "Logout" : "Login"}
        </button>
      </div>
    </div>
  );
};

export default RoutesProtectedLogin;
