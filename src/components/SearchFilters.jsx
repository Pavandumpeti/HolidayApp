export default function SearchFilters() {
  return (
    <div className="filters">
      <input placeholder="Destination City" />
      <input type="date" />
      <select>
        <option>2 Adults, 2 Children</option>
      </select>

      <div className="hotel">
        <span>Hotel:</span>
        <button>3★</button>
        <button>4★</button>
        <button className="active">5★</button>
      </div>

      <label><input type="checkbox" /> Add Lunch</label>
      <label><input type="checkbox" /> Add Dinner</label>

      <button className="search-btn">🔍</button>
    </div>
  );
}
