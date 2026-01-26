import { useState } from "react";

export default function HeaderTabs() {
  const [holiday, setHoliday] = useState("indian");
  const [pkg, setPkg] = useState("with");

  return (
    <div className="header-tabs">
      <div className="tab-row">
        <button
          className={holiday === "indian" ? "active" : ""}
          onClick={() => setHoliday("indian")}
        >
          Indian Holidays
        </button>
        <button
          className={holiday === "intl" ? "active" : ""}
          onClick={() => setHoliday("intl")}
        >
          International Holidays
        </button>
      </div>

      <div className="tab-row">
        <button
          className={pkg === "with" ? "active" : ""}
          onClick={() => setPkg("with")}
        >
          Package with Flights
        </button>
        <button
          className={pkg === "without" ? "active" : ""}
          onClick={() => setPkg("without")}
        >
          Package without Flights
        </button>
      </div>
    </div>
  );
}
