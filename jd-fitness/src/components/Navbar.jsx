import { Link } from 'react-router-dom';

import '../styles/Navbar.css';

const navItems = [
  { name: 'About', path: '/about' },
  { name: 'Trainers', path: '/trainers' },
  { name: 'Programs', path: '/programs' },
  { name: 'Contact', path: '/contact' },
  { name: 'Gallery', path: '/gallery' },
];

function Navbar() {

  return (
    <nav className="navbar">

      <ul className="navbar__list">

        {navItems.map((item) => (

          <li
            key={item.name}
            className="navbar__item"
          >

            <Link
              to={item.path}
              className="navbar__link"
            >
              {item.name}
            </Link>

          </li>

        ))}

      </ul>

    </nav>
  );
}

export default Navbar;