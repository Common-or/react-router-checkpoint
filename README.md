# Movie App — React Router Checkpoint

A simple React app to list favorite movies and TV shows, add new ones, filter them, and open a page with the description and trailer for each movie.

- Live: https://react-router-checkpoint-five.vercel.app
- Repository: https://github.com/Common-or/react-router-checkpoint

## Run locally

```bash
npm install
npm run dev
```

## Routes

- `/` — home page: add form, filters and movie list.
- `/movie/:id` — movie description and trailer page, with a link back to the home page.

Clicking a movie card takes you to its description/trailer page.

## Components

- `MovieCard` — clickable card with title, description, poster and rating.
- `MovieList` — renders the list of movie cards.
- `Filter` — filter by title and minimum rating.
- `AddMovieForm` — form to add a new movie.
- `Home` — home page.
- `MovieDetails` — description + embedded trailer page.

Each movie has: `id`, `title`, `description`, `posterURL`, `trailerLink`, `rating`.

## Hooks & router

- `useState` — movie list, filters, form fields.
- `useMemo` — filtered movie list.
- `BrowserRouter`, `Routes`, `Route`, `Link`, `useParams` from `react-router-dom`.
