
import {
  FaGithub,
  FaTwitter,
  FaLinkedin
} from 'react-icons/fa'

function Footer() {
  return (
    <footer
      id="footer"
      className="bg-base-200 text-base-content px-8 py-10 mt-12"
    >
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

        <div>
          <h2 className="text-2xl font-bold mb-4">
            To-Do App
          </h2>
          <p className="opacity-70">
            Gérez vos tâches efficacement avec style et simplicité.
          </p>
        </div>

        <div>
          <h3 className="font-bold text-lg mb-4">Liens Utiles</h3>
          <ul className="space-y-3">
            <li><a href="/">Accueil</a></li>
            <li><a href="#footer">À propos</a></li>
            <li><a href="#footer">Contact</a></li>
            <li><a href="#footer">Politique de confidentialité</a></li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-lg mb-4">Ressources</h3>
          <ul className="space-y-3">
            <li><a href="#footer">Documentation</a></li>
            <li><a href="#footer">FAQ</a></li>
            <li><a href="#footer">Blog</a></li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-lg mb-4">Suivez-nous</h3>

          <div className="flex gap-4 text-xl mb-4">
            <a href="https://github.com"><FaGithub /></a>
            <a href="https://twitter.com"><FaTwitter /></a>
            <a href="https://linkedin.com"><FaLinkedin /></a>
          </div>

          <p className="text-sm opacity-70">
            © {new Date().getFullYear()} To-Do App. Tous droits réservés.
          </p>
        </div>

      </div>
    </footer>
  )
}

export default Footer
