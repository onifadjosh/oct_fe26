import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="shell shell--narrow" style={{ textAlign: "center" }}>
      <span className="eyebrow">Error 404</span>
      <h1 className="title title--display">
        404
      </h1>
      <p className="subtitle" style={{ marginTop: "8px" }}>
        We couldn&apos;t find the page you are looking for.
      </p>
      <Link
        to="/"
        className="btn-mono btn-mono--solid"
        style={{ marginTop: "24px" }}
      >
        Back home
      </Link>
    </div>
  );
};

export default NotFound;
