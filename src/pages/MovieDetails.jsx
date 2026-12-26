import { Link, useParams } from 'react-router-dom'

export default function MovieDetails({ movies }) {
  const { id } = useParams()
  const movie = movies.find((movie) => String(movie.id) === id)

  if (!movie) {
    return (
      <>
        <Link to="/" className="back-link">← Back to home</Link>
        <p>Movie not found.</p>
      </>
    )
  }

  return (
    <>
      <Link to="/" className="back-link">← Back to home</Link>

      <div className="movie-details">
        <img src={movie.posterURL} alt={movie.title} />

        <div>
          <h1>{movie.title}</h1>
          <p className="rating">Rating: {movie.rating}/10</p>
          <p>{movie.description}</p>

          <h2>Trailer</h2>
          {movie.trailerLink ? (
            <iframe
              className="trailer"
              src={movie.trailerLink}
              title={`${movie.title} trailer`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <p>No trailer available.</p>
          )}
        </div>
      </div>
    </>
  )
}
