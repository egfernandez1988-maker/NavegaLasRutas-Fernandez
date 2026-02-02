import { Link } from "react-router-dom";
import CartWidget from "./CartWidget";

const NavBar = () => {
  return (
    <nav style={styles.nav}>
      <Link to="/" style={styles.logo}>MagicStore</Link>

      <ul style={styles.links}>
        <li><Link to="/category/boosters">Boosters</Link></li>
        <li><Link to="/category/commander">Commander</Link></li>
      </ul>

      <CartWidget />
    </nav>
  );
};

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    padding: "20px",
    backgroundColor: "#222",
    color: "#fff",
  },
  logo: {
    color: "#fff",
    textDecoration: "none",
    fontWeight: "bold",
  },
  links: {
    listStyle: "none",
    display: "flex",
    gap: "20px",
  },
};

export default NavBar;
