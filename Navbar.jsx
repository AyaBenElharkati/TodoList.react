
import { useState } from 'react'
import {
  FaBars,
  FaSun,
  FaMoon,
  FaTasks,
  FaUser,
  FaCog,
  FaSignOutAlt
} from 'react-icons/fa'

function Navbar({ user, theme, toggleTheme, onLogout }) {

  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="navbar bg-base-100 shadow-md px-4 md:px-8 sticky top-0 z-50">

      <div className="navbar-start">

        <div className="dropdown">
          <button
            className="btn btn-ghost btn-circle"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <FaBars className="text-xl" />
          </button>

          {menuOpen && (
            <ul className="menu dropdown-content bg-base-100 rounded-box z-50 mt-3 w-56 p-3 shadow-xl">
              <li>
                <a href="#tasks" onClick={() => setMenuOpen(false)}>
                  <FaTasks /> Mes tâches
                </a>
              </li>
              <li>
                <a href="#footer" onClick={() => setMenuOpen(false)}>
                  À propos
                </a>
              </li>
            </ul>
          )}
        </div>

        <a href="/" className="btn btn-ghost text-xl font-bold">
          To-Do App
        </a>

      </div>

      <div className="navbar-end gap-2">

        <div className="tooltip" data-tip="Changer le thème">
          <button
            onClick={toggleTheme}
            className="btn btn-ghost btn-circle"
          >
            {theme === 'light'
              ? <FaMoon className="text-xl" />
              : <FaSun className="text-xl" />
            }
          </button>
        </div>

        <div className="dropdown dropdown-end">

          <button
            tabIndex={0}
            className="btn btn-ghost btn-circle avatar"
          >
            <div className="w-10 rounded-full bg-primary text-primary-content flex items-center justify-center">
              {user.photo ? (
                <img src={user.photo} alt="Profil" />
              ) : (
                <FaUser />
              )}
            </div>
          </button>

          <ul
            tabIndex={0}
            className="menu dropdown-content bg-base-100 rounded-box z-50 mt-3 w-72 p-4 shadow-xl"
          >

            <li className="menu-title text-base-content text-center">
              COMPTE
            </li>

            <div className="flex items-center gap-3 p-3">

              <div className="avatar placeholder">
                <div className="bg-primary text-primary-content rounded-full w-12">
                  <span>{user.name.charAt(0).toUpperCase()}</span>
                </div>
              </div>

              <div className="min-w-0">
                <p className="font-bold">{user.name}</p>
                <p className="text-sm opacity-60 break-all">
                  {user.email}
                </p>
              </div>

            </div>

            <li>
              <a href="#footer">
                <FaCog /> Paramètres
              </a>
            </li>

            <li>
              <button onClick={onLogout} className="text-error">
                <FaSignOutAlt /> Déconnexion
              </button>
            </li>

          </ul>
        </div>

      </div>
    </div>
  )
}

export default Navbar
