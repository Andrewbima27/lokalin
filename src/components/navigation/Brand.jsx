import { Link } from "react-router-dom";

export default function Brand({ onClick }) {
  return (
    <Link to="/" onClick={onClick} className="brand" aria-label="Lokalin, beranda">
      <img src="/favicon.svg" width="34" height="34" alt="" />
      lokalin
    </Link>
  );
}
