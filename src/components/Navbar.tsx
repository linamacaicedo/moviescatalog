import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar">
      <h1>MovieHub</h1>
      <div className="nav-links">
        <Link to="/catalogue">Catalogue</Link>
        <Link to="/saved">Saved</Link>
      </div>
    </nav>
  );
};

export default Navbar;