import { Link } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  return (
    <nav>
      <Link className = "home-icon" to="/"></Link>
      <Link className = "daily" to="/daily-log"></Link>
      <Link className = "calendar" to="/calendar"></Link>
      <Link className = "health"    to="/health-records"></Link>
    </nav>
  );
}

export default Navbar;