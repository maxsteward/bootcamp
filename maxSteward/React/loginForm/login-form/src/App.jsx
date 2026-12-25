import { useState } from "react";
import "./App.css";

const LoginForm = () => {
  const [showPassword, setShowPassword] = useState(false);

  const handleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="forms-container">
      <form className="form">
        <input type="email" id="email" placeholder="Enter your email" />

        <div className="password-container">
          <input
            type={showPassword ? "text" : "password"}
            id="password"
            placeholder="Enter your password"
          />
          <div className="show-password">
            <input
              type="checkbox"
              className="checkbox"
              name="showpassword"
              onChange={handleShowPassword}
            />
            <label htmlFor="showpassword">Show Password?</label>
          </div>
        </div>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
};
export default LoginForm;
