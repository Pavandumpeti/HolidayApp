export default function Sidebar() {
  const menu = [
    "Dashboard",
    "Leads",
    "Itineraries",
    "Google Reviews",
    "Vouchers",
    "Accounts",
    "Reports",
    "Customer Support"
  ];

  return (
    <aside className="sidebar">
      <h2 className="logo">gogaga</h2>
      {menu.map(item => (
        <div key={item} className="menu-item">
          {item}
        </div>
      ))}
    </aside>
  );
}
