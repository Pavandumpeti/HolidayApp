export default function FlightCard({ flight, active, onClick }) {
  return (
    <div className={`flight-card ${active ? "active" : ""}`} onClick={onClick}>
      <div>
        <strong>{flight.airline}</strong>
        <div>{flight.time}</div>
      </div>
      <div>
        <span>₹{flight.price}</span>
      </div>
    </div>
  );
}
