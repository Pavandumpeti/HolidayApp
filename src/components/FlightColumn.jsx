import FlightCard from "./FlightCard";

export default function FlightColumn({ title, flights, selected, onSelect }) {
  return (
    <div>
      <h3>{title}</h3>
      {flights.map(flight => (
        <FlightCard
          key={flight.id}
          flight={flight}
          active={selected?.id === flight.id}
          onClick={() => onSelect(flight)}
        />
      ))}
    </div>
  );
}
