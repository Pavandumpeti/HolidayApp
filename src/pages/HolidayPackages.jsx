import { useState } from "react";
import Sidebar from "../components/Sidebar";
import HeaderTabs from "../components/HeaderTabs";
import SearchFilters from "../components/SearchFilters";
import RouteBar from "../components/RouteBar";
import FareBanner from "../components/FareBanner";
import FlightColumn from "../components/FlightColumn";
import { departureFlights, returnFlights } from "../data/flights";

export default function HolidayPackages() {
  const [selectedDeparture, setSelectedDeparture] = useState(null);
  const [selectedReturn, setSelectedReturn] = useState(null);

  return (
    <div className="app-layout">
      <Sidebar />

      <div className="main-content">
        <HeaderTabs />
        <SearchFilters />
        <RouteBar />

        <FareBanner
          depFare={selectedDeparture?.price || 0}
          retFare={selectedReturn?.price || 0}
        />

        <div className="flights-grid">
          <FlightColumn
            title="Departure"
            flights={departureFlights}
            selected={selectedDeparture}
            onSelect={setSelectedDeparture}
          />

          <FlightColumn
            title="Return"
            flights={returnFlights}
            selected={selectedReturn}
            onSelect={setSelectedReturn}
          />
        </div>
      </div>
    </div>
  );
}
