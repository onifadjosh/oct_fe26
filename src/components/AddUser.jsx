import { useFormik } from "formik";
import * as yup from "yup";

const strongPassword =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

const AddUser = ({ submitUser }) => {
  const formik = useFormik({
    initialValues: {
      firstname: "",
      lastname: "",
      email: "",
      password: "",
    },

    onSubmit: (values, { resetForm }) => {
      submitUser(values);
      resetForm();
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
    }),
  });

  const errorFor = (name) =>
    formik.touched[name] && formik.errors[name] ? formik.errors[name] : null;

  return (
    <section className="panel" style={{ marginBottom: "28px" }}>
      <header className="panel__head">
        <span className="eyebrow">New record</span>
        <div style={{ fontWeight: 600, letterSpacing: "-0.01em" }}>
          Add a user
        </div>
      </header>

      <div className="panel__body">
        <form onSubmit={formik.handleSubmit} noValidate>
          <div className="field-row">
            <div className="field">
              <label className="field__label" htmlFor="add-firstname">
                Firstname
              </label>
              <input
                id="add-firstname"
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
              <label className="field__label" htmlFor="add-lastname">
                Lastname
              </label>
              <input
                id="add-lastname"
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

          <div className="field-row">
            <div className="field">
              <label className="field__label" htmlFor="add-email">
                Email
              </label>
              <input
                id="add-email"
                name="email"
                type="email"
                placeholder="ada@example.com"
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
              <label className="field__label" htmlFor="add-password">
                <span>Password</span>
                <span className="field__meta">8+ chars</span>
              </label>
              <input
                id="add-password"
                name="password"
                type="password"
                placeholder="••••••••"
                className={`input ${errorFor("password") ? "is-error" : ""}`}
                value={formik.values.password}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {errorFor("password") ? (
                <small className="field__error">{formik.errors.password}</small>
              ) : null}
            </div>
          </div>

          <div className="btn-row">
            <button type="submit" className="btn-mono btn-mono--solid">
              Add user
            </button>
            <button
              type="button"
              className="btn-mono btn-mono--ghost"
              onClick={() => formik.resetForm()}
            >
              Clear
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default AddUser;
