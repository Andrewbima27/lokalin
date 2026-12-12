import { Link } from "react-router-dom";

export default function Brand({ seller = false }) {
  return (
    <Link to={seller ? "/seller/dashboard" : "/"} className="brand" aria-label={seller ? "Lokalin, ringkasan usaha" : "Lokalin, beranda"}>
      <img src="/favicon.svg" width="34" height="34" alt="" />
      lokalin
    </Link>
  );
}
