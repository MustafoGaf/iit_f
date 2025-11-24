import { Link } from "react-router";
import "../styles/404.css";
export default function NotFount() {
  return (
    <section className="not_found">
      <div className="main">
        <h1 className="error">404</h1>
        <div className="text">
          Ooops!!! The page you are looking for is not found
        </div>
        <Link className="back-home" to={"/"}>
          Back to home
        </Link>
      </div>
    </section>
  );
}
