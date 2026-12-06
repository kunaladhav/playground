import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useLocation, useNavigate } from "react-router-dom";

const RoutesProtectedLogin = () => {
  const { isAuthenticated, setIsAuthenticated } = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  const from = location?.state?.from?.pathname || "/dashboard";
  console.log(location);

  const handleLogin = () => {
    setIsAuthenticated(true);
    navigate(from, { replace: true });
  };

  return (
    <div>
      <div>
        {isAuthenticated ? (
          <>
            <h1>User is Logged in</h1>
            <button onClick={() => setIsAuthenticated(false)}>
              {isAuthenticated ? "Logout" : "Login"}
            </button>
          </>
        ) : (
          <>
            <h1>User is Logged off</h1>
            <button onClick={() => handleLogin()}>
              {isAuthenticated ? "Logout" : "Login"}
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default RoutesProtectedLogin;
