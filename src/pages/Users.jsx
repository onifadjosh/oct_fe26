import { useState } from "react";
import AddUser from "../components/AddUser";
import DisplayUser from "../components/DisplayUser";

let nextId = 0;
const makeId = () => `u${++nextId}`;

const Users = () => {
  const [allUsers, setallUsers] = useState([]);

  // Records carry an id so search, edit and delete stay correct while the
  // visible rows are filtered.
  const submitUser = (user) => {
    setallUsers([...allUsers, { ...user, id: makeId() }]);
  };

  const deleteUser = (id) => {
    setallUsers(allUsers.filter((user) => user.id !== id));
  };

  const editUser = (id, changes) => {
    setallUsers(
      allUsers.map((user) => (user.id === id ? { ...user, ...changes } : user)),
    );
  };

  const domains = new Set(
    allUsers.map((user) => user.email?.split("@")[1]).filter(Boolean),
  );

  return (
    <div className="shell">
      <header className="page-head row-between">
        <div>
          <span className="eyebrow">Administration</span>
          <h1 className="title">User management</h1>
          <p className="subtitle">
            Create, edit and remove the people in this workspace.
          </p>
        </div>
      </header>

      <div className="stats">
        <div className="stat">
          <div className="stat__value">
            {String(allUsers.length).padStart(2, "0")}
          </div>
          <div className="stat__label">Total users</div>
        </div>
        <div className="stat">
          <div className="stat__value">
            {String(domains.size).padStart(2, "0")}
          </div>
          <div className="stat__label">Email domains</div>
        </div>
        <div className="stat">
          <div className="stat__value">
            {allUsers.length ? allUsers[allUsers.length - 1].firstname : "—"}
          </div>
          <div className="stat__label">Last added</div>
        </div>
      </div>

      <AddUser submitUser={submitUser} />

      <DisplayUser
        allUsers={allUsers}
        deleteUser={deleteUser}
        editUser={editUser}
      />
    </div>
  );
};

export default Users;
