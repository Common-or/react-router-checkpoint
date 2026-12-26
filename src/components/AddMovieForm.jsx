import { useState } from 'react'

const emptyForm = {
  title: '',
  description: '',
  posterURL: '',
  trailerLink: '',
  rating: '',
}

export default function AddMovieForm({ onAdd }) {
  const [form, setForm] = useState(emptyForm)

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  function handleSubmit(event) {
    event.preventDefault()

    const title = form.title.trim()
    if (!title) return

    onAdd({
      id: Date.now(),
      title,
      description: form.description.trim() || 'No description.',
      posterURL:
        form.posterURL.trim() ||
        `https://placehold.co/300x450?text=${encodeURIComponent(title)}`,
      trailerLink: form.trailerLink.trim(),
      rating: Number(form.rating),
    })

    setForm(emptyForm)
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <h2>Add a movie</h2>

      <div className="form-fields">
        <label>
          Title
          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="e.g. Interstellar"
            required
          />
        </label>

        <label>
          Rating (0–10)
          <input
            name="rating"
            type="number"
            min="0"
            max="10"
            step="0.1"
            value={form.rating}
            onChange={handleChange}
            placeholder="e.g. 8.5"
            required
          />
        </label>

        <label className="full-width">
          Description
          <input
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Short description"
          />
        </label>

        <label>
          Poster URL
          <input
            name="posterURL"
            type="url"
            value={form.posterURL}
            onChange={handleChange}
            placeholder="https://... (optional)"
          />
        </label>

        <label>
          Trailer link (embed URL)
          <input
            name="trailerLink"
            type="url"
            value={form.trailerLink}
            onChange={handleChange}
            placeholder="https://www.youtube.com/embed/..."
          />
        </label>

        <button type="submit">Add movie</button>
      </div>
    </form>
  )
}
