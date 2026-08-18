import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="header">
      <div className="container nav">
        <h1>My Blog</h1>

        <nav>
          <Link to="/">Home</Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;