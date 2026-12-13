
import { useState } from 'react'
import { FaPlus, FaTrash } from 'react-icons/fa'

import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function Home({ user, theme, toggleTheme, onLogout }) {

  const [task, setTask] = useState('')

  const [tasks, setTasks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('tasks')) || []
    } catch {
      return []
    }
  })

  // Ajouter une tâche
  const addTask = (e) => {
    e.preventDefault()

    if (!task.trim()) return

    const newTask = {
      id: Date.now(),
      title: task.trim()
    }

    const updatedTasks = [...tasks, newTask]

    setTasks(updatedTasks)
    localStorage.setItem('tasks', JSON.stringify(updatedTasks))

    setTask('')
  }

  // Supprimer une tâche
  const deleteTask = (id) => {

    const updatedTasks = tasks.filter(
      item => item.id !== id
    )

    setTasks(updatedTasks)
    localStorage.setItem('tasks', JSON.stringify(updatedTasks))
  }

  return (
    <div className="min-h-screen flex flex-col bg-base-200">

      {/* Navbar */}
      <Navbar
        user={user}
        theme={theme}
        toggleTheme={toggleTheme}
        onLogout={onLogout}
      />

      {/* Contenu principal */}
      <main
        id="tasks"
        className="flex-1 w-full max-w-6xl mx-auto px-5 py-8"
      >

        {/* Titre et compteur */}
        <div className="flex justify-between items-center mb-6">

          <h1 className="text-2xl font-bold">
            Ma To-Do List
          </h1>

          <div className="badge badge-primary badge-lg gap-2">
            {tasks.length} tâches
          </div>

        </div>

        {/* Formulaire d'ajout */}
        <form
          onSubmit={addTask}
          className="flex flex-col sm:flex-row gap-3 mb-8"
        >

          <input
            type="text"
            placeholder="Nouvelle tâche"
            className="input input-bordered bg-base-100 flex-1"
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />

          <button
            type="submit"
            className="btn btn-primary"
          >
            <FaPlus />
            Ajouter
          </button>

        </form>

        {/* Liste des tâches */}
        <div className="space-y-4">

          {tasks.length === 0 ? (

            <div className="text-center py-16 bg-base-100 rounded-xl shadow-sm">

              <h2 className="text-xl font-semibold mb-2">
                Aucune tâche pour le moment
              </h2>

              <p className="opacity-60">
                Ajoutez votre première tâche !
              </p>

            </div>

          ) : (

            tasks.map((item) => (

              <div
                key={item.id}
                className="card bg-base-100 shadow-md"
              >

                <div className="card-body flex-row items-center justify-between p-5">

                  {/* Nom de la tâche uniquement */}
                  <h2 className="font-bold text-lg">
                    {item.title}
                  </h2>

                  {/* Bouton supprimer */}
                  <button
                    onClick={() => deleteTask(item.id)}
                    className="btn btn-error btn-sm text-white"
                  >
                    <FaTrash />
                    Supprimer
                  </button>

                </div>

              </div>

            ))

          )}

        </div>

      </main>

      {/* Footer */}
      <Footer />

    </div>
  )
}

export default Home
