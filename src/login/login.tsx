import React, { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import styles from "./login.module.scss";
import { useAuth } from "../context/authContext";
import { validatePassword } from "../api/validations";
import Validations from "./validations";
const Login: React.FC = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [passwordFocused, setPasswordFocused] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const passwordValidation = validatePassword(password);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!username.trim()) {
      setError("Username is required");
      return;
    }

    if (!passwordValidation.isValid) {
      setError("Password does not meet requirements");
      return;
    }

    setIsLoading(true);

    try {
      await login(username, password);
      navigate("/dashboard");
    } catch (err) {
      setError("Invalid username or password");
    } finally {
      setIsLoading(false);
    }
  };

  const storedUser = localStorage.getItem("user");

  return storedUser ? (
    <Navigate to="/dashboard" replace />
  ) : (
    <div className={styles["login-container"]}>
      <div className={styles["login-card"]}>
        <div className={styles["login-header"]}>
          <h1>Welcome Back</h1>
          <p>Please login to your account</p>
        </div>

        <form className={styles["login-form"]} onSubmit={handleSubmit}>
          <div className={styles["form-group"]}>
            <label htmlFor="username">Username</label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your username"
              autoComplete="username"
            />
          </div>

          <div className={styles["form-group"]}>
            <label htmlFor="password">Password</label>
            <div className={styles["input-wrapper"]}>
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onFocus={() => setPasswordFocused(true)}
                onBlur={() => setTimeout(() => setPasswordFocused(false), 150)}
                placeholder="Enter your password"
                autoComplete="current-password"
                className={
                  password
                    ? passwordValidation.isValid
                      ? styles.success
                      : styles.error
                    : ""
                }
              />
              <button
                type="button"
                className={styles["password-toggle"]}
                onClick={() => setShowPassword(!showPassword)}
                tabIndex={-1}
              >
                {showPassword ? "👁️" : "👁️‍🗨️"}
              </button>
            </div>

            {password && (passwordFocused || !passwordValidation.isValid) && (
              <Validations
                password={password}
                passwordValidation={passwordValidation}
              />
            )}
          </div>

          {error && <div className={styles["error-message"]}>{error}</div>}

          <button
            type="submit"
            className={`${styles["login-button"]} ${
              isLoading ? styles.loading : ""
            }`}
            disabled={isLoading}
          >
            {isLoading ? "Logging in..." : "Log In"}
          </button>
        </form>

        <div className={styles["login-footer"]}>
          <p>
            Test accounts:
            <br />
            Editor: <strong>jane.smith</strong> / <strong>Editor123!</strong>
            <br />
            Viewer: <strong>bob.johnson</strong> / <strong>Viewer123!</strong>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
