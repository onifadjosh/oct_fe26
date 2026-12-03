import { useFormik } from "formik";
import React, { useState } from "react";
import * as yup from "yup";

const Formikk = () => {
  const formik = useFormik({
    initialValues: {
      firstname: "",
      lastname: "",
      email: "",
      password: "",
    },

    onSubmit: async () => {
      console.log(formik.values);
    },
    validationSchema: yup.object({
      firstname: yup
        .string()
        .min(3, "Minimum of three Char")
        .required("Firstname is required"),
      lastname: yup
        .string()
        .min(3, "Minimum of three Char")
        .required("Lastname is required"),
      email: yup
        .string()
        .email("invalid email address")
        .required("Email is required"),
      password: yup
        .string()
        .required("Password is required")
        .matches(
          /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
          "Weak password",
        ),
    }),
  });

  // console.log(formik.values);
  console.log(formik.errors);
  

  return (
    <div>
      <input
        type="text"
        name="firstname"
        placeholder="Firstname"
        onChange={formik.handleChange}
      />
      <small className="text-danger">{formik.errors.firstname}</small><br />
      <input
        type="text"
        name="lastname"
        placeholder="Lastname"
        onChange={formik.handleChange}
      />
      <small className="text-danger">{formik.errors.lastname}</small><br />
      <input
        type="text"
        name="email"
        placeholder="Email"
        onChange={formik.handleChange}
      />
      <small className="text-danger">{formik.errors.email}</small><br />
      <input
        type="text"
        name="password"
        placeholder="Password"
        onChange={formik.handleChange}
      />
      <small className="text-danger">{formik.errors.password}</small><br />

      <button type="submit" onClick={formik.handleSubmit}>
        Submit
      </button>
    </div>
  );
};

export default Formikk;
