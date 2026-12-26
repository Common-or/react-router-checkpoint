import { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import MovieDetails from './pages/MovieDetails'
import initialMovies from './movies'

export default function App() {
  const [movies, setMovies] = useState(initialMovies)

  function addMovie(movie) {
    setMovies([movie, ...movies])
  }

  return (
    <div className="app">
      <Routes>
        <Route path="/" element={<Home movies={movies} onAdd={addMovie} />} />
        <Route path="/movie/:id" element={<MovieDetails movies={movies} />} />
      </Routes>
    </div>
  )
}
