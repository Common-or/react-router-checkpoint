import { useMemo, useState } from 'react'
import AddMovieForm from '../components/AddMovieForm'
import Filter from '../components/Filter'
import MovieList from '../components/MovieList'

export default function Home({ movies, onAdd }) {
  const [title, setTitle] = useState('')
  const [minRating, setMinRating] = useState(0)

  const filteredMovies = useMemo(() => {
    return movies.filter(
      (movie) =>
        movie.title.toLowerCase().includes(title.toLowerCase()) &&
        movie.rating >= minRating,
    )
  }, [movies, title, minRating])

  return (
    <>
      <h1>My Favorite Movies</h1>

      <AddMovieForm onAdd={onAdd} />

      <h2>Movies ({filteredMovies.length})</h2>

      <Filter
        title={title}
        minRating={minRating}
        onTitleChange={setTitle}
        onMinRatingChange={setMinRating}
      />

      <MovieList movies={filteredMovies} />
    </>
  )
}
