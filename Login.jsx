
import { useState } from 'react'
import { FaTasks } from 'react-icons/fa'

function Login({ onLogin }) {

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()

    if (
      email === 'aya@gmail.com' &&
      password === 'aya123456'
    ) {
      onLogin({
        name: 'Aya',
        email: 'aya@gmail.com',
        photo: ''
      })
    } else {
      setError('Email ou mot de passe incorrect.')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200 p-5">

      <div className="card bg-base-100 shadow-xl w-full max-w-md">

        <div className="card-body">

          <div className="flex justify-center mb-4">
            <FaTasks className="text-primary text-5xl" />
          </div>

          <h1 className="text-3xl font-bold text-center">
            To-Do App
          </h1>

          <p className="text-center text-base-content/60 mb-5">
            Connectez-vous à votre compte
          </p>

          {error && (
            <div className="alert alert-error mb-3">
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit}>

            <label className="label">
              <span className="label-text font-semibold">
                Adresse Email
              </span>
            </label>

            <input
              type="email"
              placeholder="Entrez votre email"
              className="input input-bordered w-full mb-4"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label className="label">
              <span className="label-text font-semibold">
                Mot de passe
              </span>
            </label>

            <input
              type="password"
              placeholder="Entrez votre mot de passe"
              className="input input-bordered w-full mb-6"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button
              type="submit"
              className="btn btn-primary w-full"
            >
              Se connecter
            </button>

          </form>

        </div>
      </div>
    </div>
  )
}

export default Login
