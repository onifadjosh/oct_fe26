import { useFormik } from "formik";
import { useState } from "react";
import * as yup from "yup";

const initials = (user) =>
  `${user.firstname?.[0] ?? ""}${user.lastname?.[0] ?? ""}`.toUpperCase();

const domainOf = (email) => email?.split("@")[1] ?? "—";

/* Mounted fresh per edit, so Formik initialises from the selected user
   instead of starting blank. */
const EditUserModal = ({ user, onCancel, onSave }) => {
  const formik = useFormik({
    initialValues: {
      firstname: user.firstname,
      lastname: user.lastname,
      email: user.email,
    },

    onSubmit: (values) => onSave(user.id, values),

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
    }),
  });

  const errorFor = (name) =>
    formik.touched[name] && formik.errors[name] ? formik.errors[name] : null;

  return (
    <div
      className="modal-mono"
      role="dialog"
      aria-modal="true"
      aria-label="Edit user"
      onClick={onCancel}
    >
      <div className="modal-mono__card" onClick={(e) => e.stopPropagation()}>
        <form onSubmit={formik.handleSubmit} noValidate>
          <header className="modal-mono__head">
            <div>
              <span className="eyebrow">Edit record</span>
              <div style={{ fontWeight: 600 }}>
                {user.firstname} {user.lastname}
              </div>
            </div>
            <button
              type="button"
              className="icon-btn"
              onClick={onCancel}
              aria-label="Close"
            >
              ✕
            </button>
          </header>

          <div className="modal-mono__body">
            <div className="field-row">
              <div className="field">
                <label className="field__label" htmlFor="edit-firstname">
                  Firstname
                </label>
                <input
                  id="edit-firstname"
                  name="firstname"
                  type="text"
                  className={`input ${
                    errorFor("firstname") ? "is-error" : ""
                  }`}
                  value={formik.values.firstname}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
                {errorFor("firstname") ? (
                  <small className="field__error">
                    {formik.errors.firstname}
                  </small>
                ) : null}
              </div>

              <div className="field">
                <label className="field__label" htmlFor="edit-lastname">
                  Lastname
                </label>
                <input
                  id="edit-lastname"
                  name="lastname"
                  type="text"
                  className={`input ${errorFor("lastname") ? "is-error" : ""}`}
                  value={formik.values.lastname}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
                {errorFor("lastname") ? (
                  <small className="field__error">
                    {formik.errors.lastname}
                  </small>
                ) : null}
              </div>
            </div>

            <div className="field" style={{ marginBottom: 0 }}>
              <label className="field__label" htmlFor="edit-email">
                Email
              </label>
              <input
                id="edit-email"
                name="email"
                type="email"
                className={`input ${errorFor("email") ? "is-error" : ""}`}
                value={formik.values.email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {errorFor("email") ? (
                <small className="field__error">{formik.errors.email}</small>
              ) : null}
            </div>
          </div>

          <footer className="modal-mono__foot">
            <button
              type="button"
              className="btn-mono btn-mono--ghost"
              onClick={onCancel}
            >
              Cancel
            </button>
            <button type="submit" className="btn-mono btn-mono--solid">
              Save changes
            </button>
          </footer>
        </form>
      </div>
    </div>
  );
};

const DisplayUser = ({ allUsers, deleteUser, editUser }) => {
  const [query, setquery] = useState("");
  const [editingId, seteditingId] = useState(null);

  const term = query.trim().toLowerCase();
  const visible = term
    ? allUsers.filter((user) =>
        `${user.firstname} ${user.lastname} ${user.email}`
          .toLowerCase()
          .includes(term),
      )
    : allUsers;

  const editing = allUsers.find((user) => user.id === editingId) ?? null;

  const saveEdit = (id, values) => {
    editUser(id, values);
    seteditingId(null);
  };

  return (
    <>
      <section className="panel">
        <header className="panel__head row-between">
          <div>
            <span className="eyebrow">Directory</span>
            <div style={{ fontWeight: 600, letterSpacing: "-0.01em" }}>
              {allUsers.length} {allUsers.length === 1 ? "user" : "users"}
            </div>
          </div>
          <input
            type="search"
            className="input search-input"
            placeholder="Search name or email"
            value={query}
            onChange={(e) => setquery(e.target.value)}
          />
        </header>

        {visible.length === 0 ? (
          <div className="empty">
            <div className="empty__mark">{allUsers.length === 0 ? "+" : "?"}</div>
            <p className="empty__title">
              {allUsers.length === 0 ? "No users yet" : "No matches"}
            </p>
            <p className="empty__text">
              {allUsers.length === 0
                ? "Add the first record with the form above."
                : `Nothing matches “${query}”.`}
            </p>
          </div>
        ) : (
          <div className="table-scroll">
            <table className="table-mono">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Domain</th>
                  <th>Role</th>
                  <th style={{ textAlign: "right" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {visible.map((user) => {
                  // Owner is the first record overall, not the first row of a
                  // filtered view.
                  const isOwner = allUsers[0]?.id === user.id;
                  return (
                  <tr key={user.id}>
                    <td className="cell--user">
                      <div className="cell-name">
                        <div
                          className={`avatar ${isOwner ? "avatar--solid" : ""}`}
                        >
                          {initials(user)}
                        </div>
                        <div className="cell-name__text">
                          <div className="cell-name__title">
                            {user.firstname} {user.lastname}
                          </div>
                          <div className="cell-name__sub">{user.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="hint cell--domain">{domainOf(user.email)}</td>
                    <td className="cell--role">
                      <span className={`tag ${isOwner ? "tag--solid" : ""}`}>
                        {isOwner ? "Owner" : "Member"}
                      </span>
                    </td>
                    <td className="cell--actions">
                      <div className="table-mono__actions">
                        <button
                          className="btn-mono btn-mono--outline btn-mono--sm"
                          onClick={() => seteditingId(user.id)}
                        >
                          Edit
                        </button>
                        <button
                          className="btn-mono btn-mono--ghost btn-mono--sm"
                          onClick={() => deleteUser(user.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {editing ? (
        <EditUserModal
          user={editing}
          onCancel={() => seteditingId(null)}
          onSave={saveEdit}
        />
      ) : null}
    </>
  );
};

export default DisplayUser;
