import { useFormik } from "formik";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import * as yup from "yup";

const Login = () => {
  const navigate = useNavigate();
  const [showPassword, setshowPassword] = useState(false);

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
      remember: false,
    },

    onSubmit: async (values) => {
      console.log(values);
      navigate("/users");
    },

    // Sign-in only checks shape, never strength — a correct old password
    // that fails today's rules still has to be able to log in.
    validationSchema: yup.object({
      email: yup
        .string()
        .email("Invalid email address")
        .required("Email is required"),
      password: yup.string().required("Password is required"),
    }),
  });

  const errorFor = (name) =>
    formik.touched[name] && formik.errors[name] ? formik.errors[name] : null;

  return (
    <div className="auth">
      <div className="auth__card">
        <div className="auth__head">
          <span className="eyebrow">Welcome back</span>
          <h1 className="title">Sign in</h1>
          <p className="subtitle">Use the email you registered with.</p>
        </div>

        <form onSubmit={formik.handleSubmit} noValidate>
          <div className="field">
            <label className="field__label" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="ada@example.com"
              autoComplete="email"
              className={`input ${errorFor("email") ? "is-error" : ""}`}
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {errorFor("email") ? (
              <small className="field__error">{formik.errors.email}</small>
            ) : null}
          </div>

          <div className="field">
            <label className="field__label" htmlFor="password">
              <span>Password</span>
              <button
                type="button"
                className="btn-mono btn-mono--ghost btn-mono--sm"
                onClick={() => setshowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </label>
            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              autoComplete="current-password"
              className={`input ${errorFor("password") ? "is-error" : ""}`}
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {errorFor("password") ? (
              <small className="field__error">{formik.errors.password}</small>
            ) : null}
          </div>

          <label
            className="hint"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              marginBottom: "20px",
              cursor: "pointer",
            }}
          >
            <input
              type="checkbox"
              name="remember"
              checked={formik.values.remember}
              onChange={formik.handleChange}
              style={{ accentColor: "#0a0a0a" }}
            />
            Keep me signed in
          </label>

          <button
            type="submit"
            className="btn-mono btn-mono--solid btn-mono--block"
            disabled={formik.isSubmitting}
          >
            {formik.isSubmitting ? "Signing in…" : "Sign in"}
          </button>
        </form>

        <p className="auth__footer">
          No account yet? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
