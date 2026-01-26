export default function FareBanner({ depFare, retFare }) {
  const total = depFare + retFare;

  return (
    <div className="fare-banner">
      <span>Departure: ₹{depFare}</span>
      <span>Return: ₹{retFare}</span>
      <strong>Total: ₹{total}</strong>
    </div>
  );
}
