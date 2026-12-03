import { useState } from "react";
import { useNavigate } from "react-router-dom";

const user = {
  username: "kunaladhav",
  password: "kunal123",
};

const LoginNavigate = () => {
  const [userInfo, setUserInfo] = useState({ username: "", password: "" });
  const navigate = useNavigate();

  const handleSubmit = () => {
    if (
      userInfo.username === user.username &&
      userInfo.password === user.password
    ) {
      return navigate("/dashboard");
    } else {
      return alert("Login Credentials Incorrect");
    }
  };

  console.log(user);
  console.log(user.username);

  return (
    <div>
      <div>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            value={userInfo.username}
            onChange={(e) =>
              setUserInfo({ ...userInfo, username: e.target.value })
            }
            placeholder="username"
          />
          <input
            type="text"
            value={userInfo.password}
            onChange={(e) =>
              setUserInfo({ ...userInfo, password: e.target.value })
            }
            placeholder="password"
          />
          <button type="submit">Submit</button>
        </form>
      </div>
    </div>
  );
};

export default LoginNavigate;
