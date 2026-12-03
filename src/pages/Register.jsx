import axios from "axios";
import { useFormik } from "formik";
import { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import * as yup from "yup";
import {
  ACCEPTED_PHOTO_TYPES,
  MAX_PHOTO_BYTES,
  dataUrlBytes,
  readPhotoAsDataUrl,
} from "../utils/image";
import Cookies from "universal-cookie";
import { jwtDecode } from "jwt-decode";

// Same four rules as Formikk.jsx, plus a confirmation that has to match.
const strongPassword =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

const strengthOf = (password) => {
  const checks = [
    /[a-z]/.test(password) && /[A-Z]/.test(password),
    /\d/.test(password),
    /[@$!%*?&]/.test(password),
    password.length >= 8,
  ];
  return checks.filter(Boolean).length;
};

const Register = () => {
  const cookies = new Cookies()
  const navigate = useNavigate();
  const [submitted, setsubmitted] = useState(false);
  const [photoError, setphotoError] = useState("");
  const [reading, setreading] = useState(false);
  const fileInput = useRef(null);

  const formik = useFormik({
    initialValues: {
      firstname: "",
      lastname: "",
      email: "",
      password: "",
      confirmPassword: "",
      photo: "",
    },

    onSubmit: async (values) => {
      console.log(values);
      // `photo` is a base64 data URI — what cloudinary.uploader.upload()
      // takes directly from req.body.
      let body = {
        firstname: values.firstname,
        lastname: values.lastname,
        email: values.email,
        password: values.password,
        photo: values.photo,
      };
      // 
      try {
        let response= await axios.post(`${import.meta.env.VITE_BASE_URL}/register`, body)

        console.log(response);
        if(response.status==201){
          alert("Account created successfully")
          const token = response.data.data.token
          const tokenInfo = await jwtDecode(token)
          
          cookies.set("token", token, {expires:new Date(tokenInfo.exp*1000)})
          navigate("/makerequest")

        }
        setsubmitted(true);
        
      } catch (error) {
        console.log(error);
        
        alert("Error creating user!")
      }
    },

    validationSchema: yup.object({
      firstname: yup
        .string()
        .min(3, "Minimum of three characters")
        .required("Firstname is required"),
      lastname: yup
        .string()
        .min(3, "Minimum of three characters")
        .required("Lastname is required"),
      email: yup
        .string()
        .email("Invalid email address")
        .required("Email is required"),
      password: yup
        .string()
        .required("Password is required")
        .matches(strongPassword, "Weak password"),
      confirmPassword: yup
        .string()
        .required("Please confirm your password")
        .oneOf([yup.ref("password")], "Passwords do not match"),
      photo: yup.string().required("A profile photo is required"),
    }),
  });

  // An error only shows once the field has been visited.
  const errorFor = (name) =>
    formik.touched[name] && formik.errors[name] ? formik.errors[name] : null;

  const handlePhoto = async (event) => {
    const file = event.currentTarget.files?.[0];
    // Clearing the input lets the same file be picked again after a removal.
    event.currentTarget.value = "";
    if (!file) return;

    setphotoError("");
    formik.setFieldTouched("photo", true, false);

    if (!ACCEPTED_PHOTO_TYPES.includes(file.type)) {
      setphotoError("Use a JPEG, PNG or WebP image");
      return;
    }

    if (file.size > MAX_PHOTO_BYTES) {
      setphotoError("That image is over 5 MB — pick a smaller one");
      return;
    }

    setreading(true);
    try {
      const dataUrl = await readPhotoAsDataUrl(file);
      console.log(dataUrl);
      
      formik.setFieldValue("photo", dataUrl);
    } catch (error) {
      setphotoError(error.message);
    } finally {
      setreading(false);
    }
  };

  const removePhoto = () => {
    setphotoError("");
    formik.setFieldValue("photo", "");
    if (fileInput.current) fileInput.current.value = "";
  };

  const photoProblem = photoError || errorFor("photo");

  const strength = strengthOf(formik.values.password);

  return (
    <div className="auth">
      <div className="auth__card">
        <div className="auth__head">
          <span className="eyebrow">Create account</span>
          <h1 className="title">Register</h1>
          <p className="subtitle">
            Add yourself to the directory. All fields are required.
          </p>
        </div>

        {submitted ? (
          <div className="notice">
            <span>
              <strong>Account created.</strong> Values were logged to the
              console — wire <code>onSubmit</code> to your API when it exists.
            </span>
          </div>
        ) : null}

        <form onSubmit={formik.handleSubmit} noValidate>
          <div className="field">
            <span className="field__label">Profile photo</span>

            <div className="photo">
              <div
                className={`photo__preview ${
                  photoProblem ? "is-error" : ""
                }`}
              >
                {formik.values.photo ? (
                  <img
                    src={formik.values.photo}
                    alt="Your selected profile photo"
                  />
                ) : (
                  <span className="photo__placeholder" aria-hidden="true">
                    {reading ? "…" : "+"}
                  </span>
                )}
              </div>

              <div className="photo__actions">
                <input
                  ref={fileInput}
                  id="photo"
                  name="photo"
                  type="file"
                  className="sr-only"
                  accept={ACCEPTED_PHOTO_TYPES.join(",")}
                  onChange={handlePhoto}
                />
                <label htmlFor="photo" className="btn-mono btn-mono--outline btn-mono--sm">
                  {reading
                    ? "Reading…"
                    : formik.values.photo
                      ? "Replace"
                      : "Choose photo"}
                </label>

                {formik.values.photo ? (
                  <button
                    type="button"
                    className="btn-mono btn-mono--ghost btn-mono--sm"
                    onClick={removePhoto}
                  >
                    Remove
                  </button>
                ) : null}

                <span className="photo__meta">
                  {formik.values.photo
                    ? `Square, 512px · ~${Math.round(
                        dataUrlBytes(formik.values.photo) / 1024,
                      )} KB`
                    : "JPEG, PNG or WebP · up to 5 MB"}
                </span>
              </div>
            </div>

            {photoProblem ? (
              <small className="field__error">{photoProblem}</small>
            ) : null}
          </div>

          <div className="field-row">
            <div className="field">
              <label className="field__label" htmlFor="firstname">
                Firstname
              </label>
              <input
                id="firstname"
                name="firstname"
                type="text"
                placeholder="Ada"
                className={`input ${errorFor("firstname") ? "is-error" : ""}`}
                value={formik.values.firstname}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {errorFor("firstname") ? (
                <small className="field__error">{formik.errors.firstname}</small>
              ) : null}
            </div>

            <div className="field">
              <label className="field__label" htmlFor="lastname">
                Lastname
              </label>
              <input
                id="lastname"
                name="lastname"
                type="text"
                placeholder="Lovelace"
                className={`input ${errorFor("lastname") ? "is-error" : ""}`}
                value={formik.values.lastname}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {errorFor("lastname") ? (
                <small className="field__error">{formik.errors.lastname}</small>
              ) : null}
            </div>
          </div>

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
              <span className="field__meta">8+ chars</span>
            </label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="••••••••"
              autoComplete="new-password"
              className={`input ${errorFor("password") ? "is-error" : ""}`}
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            <div className="meter" aria-hidden="true">
              {[0, 1, 2, 3].map((i) => (
                <span
                  key={i}
                  className={`meter__bar ${i < strength ? "is-on" : ""}`}
                />
              ))}
            </div>
            {errorFor("password") ? (
              <small className="field__error">{formik.errors.password}</small>
            ) : (
              <small className="field__meta">
                Needs upper and lower case, a number and one of @$!%*?&
              </small>
            )}
          </div>

          <div className="field">
            <label className="field__label" htmlFor="confirmPassword">
              Confirm password
            </label>
            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              placeholder="••••••••"
              autoComplete="new-password"
              className={`input ${
                errorFor("confirmPassword") ? "is-error" : ""
              }`}
              value={formik.values.confirmPassword}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {errorFor("confirmPassword") ? (
              <small className="field__error">
                {formik.errors.confirmPassword}
              </small>
            ) : null}
          </div>

          <button
            type="submit"
            className="btn-mono btn-mono--solid btn-mono--block"
            disabled={formik.isSubmitting}

            onClick={formik.handleSubmit}
          >
            {formik.isSubmitting ? "Creating account…" : "Create account"}
          </button>
        </form>

        <div className="auth__rule">or</div>

        <button
          type="button"
          className="btn-mono btn-mono--outline btn-mono--block"
          onClick={() => navigate("/users")}
        >
          Browse the directory
        </button>

        <p className="auth__footer">
          Already registered? <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
