import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="container">
      <div className="state-box">
        <h1 className="big-404">404</h1>
        <h3>This scene was cut from the film</h3>
        <p>The page you are looking for doesn't exist or has moved.</p>
        <Link to="/" className="btn">Back to home</Link>
      </div>
    </div>
  );
}
