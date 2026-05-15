import { Component } from 'react'
import { NavLink } from 'react-router-dom'

export class Header extends Component {
  render() {
    return (
      <header className="page-header">
        <div className="page-header__text">
          <h1>Beauty Product Finder</h1>
          <p>Search the first page of makeup products by brand.</p>
        </div>
        <nav className="page-header__nav" aria-label="Main navigation">
          <NavLink
            className={({ isActive }) =>
              ['page-header__nav-link', isActive ? 'page-header__nav-link--active' : '']
                .filter(Boolean)
                .join(' ')
            }
            end
            to="/"
          >
            Home
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              ['page-header__nav-link', isActive ? 'page-header__nav-link--active' : '']
                .filter(Boolean)
                .join(' ')
            }
            to="/about"
          >
            About
          </NavLink>
        </nav>
      </header>
    )
  }
}
