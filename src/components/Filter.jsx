export default function Filter({ title, minRating, onTitleChange, onMinRatingChange }) {
  return (
    <div className="filter">
      <label>
        Title
        <input
          type="text"
          value={title}
          onChange={(event) => onTitleChange(event.target.value)}
          placeholder="Search by title"
        />
      </label>

      <label>
        Minimum rating
        <select
          value={minRating}
          onChange={(event) => onMinRatingChange(Number(event.target.value))}
        >
          <option value={0}>All ratings</option>
          <option value={6}>6+</option>
          <option value={7}>7+</option>
          <option value={8}>8+</option>
          <option value={9}>9+</option>
        </select>
      </label>
    </div>
  )
}
