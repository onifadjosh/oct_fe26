import { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { increaseCount, increaseCountBy } from "../redux/appSlice";

const Home = () => {
  const [number, setnumber] = useState(0);
  const count = useSelector((state) => state.count);
  const dispatch = useDispatch();

  return (
    <div className="shell">
      <header className="page-head">
        <span className="eyebrow">Workspace</span>
        <h1 className="title title--hero">
          One directory, no colour.
        </h1>
        <p className="subtitle subtitle--measure">
          A monochrome user management console. Register an account, sign in,
          then add, edit and remove people in the directory.
        </p>
        <div className="btn-row btn-row--spaced">
          <Link to="/users" className="btn-mono btn-mono--solid">
            Open directory
          </Link>
          <Link to="/register" className="btn-mono btn-mono--outline">
            Create an account
          </Link>
        </div>
      </header>

      <section className="panel panel--narrow">
        <header className="panel__head">
          <span className="eyebrow">Redux demo</span>
          <div style={{ fontWeight: 600, letterSpacing: "-0.01em" }}>
            Shared counter
          </div>
        </header>
        <div className="panel__body">
          <div className="stat__value stat__value--lg">
            {count}
          </div>

          <div className="field">
            <label className="field__label" htmlFor="step">
              Step
            </label>
            <input
              id="step"
              type="number"
              className="input"
              placeholder="Increase by"
              onChange={(e) => setnumber(e.target.value)}
            />
          </div>

          <div className="btn-row">
            <button
              className="btn-mono btn-mono--solid"
              onClick={() => dispatch(increaseCount())}
            >
              +1
            </button>
            <button
              className="btn-mono btn-mono--outline"
              onClick={() => dispatch(increaseCountBy(Number(number)))}
            >
              + {number || 0}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
