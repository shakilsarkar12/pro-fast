import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import toast from "react-hot-toast";
import { SearchIcon } from "lucide-react";

// Fix for default Leaflet marker icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

// Helper component to fly to selected district
const FlyToLocation = ({ lat, lng }) => {
  const map = useMap();
  useEffect(() => {
    if (lat && lng) {
      map.flyTo([lat, lng], 14, { duration: 1.5 });
    }
  }, [lat, lng, map]);
  return null;
};

const Coverage = () => {
  const [districts, setDistricts] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [suggestions, setSuggestions] = useState([]);
    const [selectedLocation, setSelectedLocation] = useState(null);
    const [userLocation, setUserLocation] = useState(null);

  // Fetch data from public folder
  useEffect(() => {
    fetch("/districts.json")
      .then((res) => res.json())
      .then((data) => setDistricts(data))
      .catch((err) => console.error("Failed to fetch:", err));
  }, []);
    
  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
        },
        (error) => {
          console.error("Error getting location:", error);
        }
      );
    } else {
      console.log("Geolocation not available");
    }
  }, []);

  // Handle input change for suggestions
  const handleInputChange = (e) => {
    const value = e.target.value;
    setSearchText(value);

    if (value.trim() === "") {
      setSuggestions([]);
      return;
    }

    const filtered = districts.filter((item) =>
      item.district.toLowerCase().includes(value.toLowerCase())
    );
    setSuggestions(filtered);
  };

  // When user clicks a suggestion
  const handleSuggestionClick = (district) => {
    setSearchText(district.district);
    setSuggestions([]);
    setSelectedLocation({
      lat: district.latitude,
      lng: district.longitude,
    });
  };

  // Optional: fallback manual search button
  const handleSearchClick = () => {
    const match = districts.find((item) =>
      item.district.toLowerCase().includes(searchText.toLowerCase())
    );
    if (match) {
      setSelectedLocation({ lat: match.latitude, lng: match.longitude });
    } else {
      toast.error("District not found");
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 md:p-10 lg:p-16 mb-16">
      <h1 className="text-3xl md:text-4xl font-bold text-secondary mb-6">
        We are available in 64 districts
      </h1>

      <div className="relative w-full max-w-md my-8">
        <div className="relative">
          <input
            type="text"
            placeholder="Search your district..."
            className="w-full py-2.5 pl-12 pr-6 rounded-full bg-gray-100 focus:outline-none focus:ring focus:ring-lime-400 text-sm"
            value={searchText}
            onChange={handleInputChange}
          />
          <button
            onClick={handleSearchClick}
            className="bg-primary px-6 py-2.5 text-sm rounded-full font-medium absolute right-0 top-0"
          >
            Search
                  </button>
                  <SearchIcon size={20} className="absolute left-3 top-2.5"/>
        </div>

        {suggestions.length > 0 && (
          <ul className="absolute z-10 bg-white border border-gray-300 rounded mt-1 w-full max-h-60 overflow-y-auto shadow">
            {suggestions.map((item, index) => (
              <li
                key={index}
                className="px-4 py-2 hover:bg-lime-100 cursor-pointer text-sm"
                onClick={() => handleSuggestionClick(item)}
              >
                {item.district}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="divider h-[2px]"></div>

      <h2 className="text-xl font-semibold my-6 text-[#002e36]">
        We deliver almost all over Bangladesh
      </h2>

      <div className="h-[600px] rounded-lg overflow-hidden relative z-0">
        <MapContainer
          center={[23.985, 90.3563]}
          zoom={7}
          scrollWheelZoom={false} // Disable mouse scroll zoom
          className="h-full w-full"
        >
          <TileLayer
            attribution="&copy; OpenStreetMap contributors"
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {districts.map((district, idx) => (
            <Marker
              key={idx}
              position={[district.latitude, district.longitude]}
            >
              <Popup>
                <div className="font-semibold text-sm">
                  <div>
                    {district.district}, {district.region}
                  </div>
                  <div>Areas: {district.covered_area.join(", ")}</div>
                  <div>
                    <a
                      href={district.flowchart}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-500 underline"
                    >
                      Flowchart
                    </a>
                  </div>
                </div>
              </Popup>
            </Marker>
          ))}

          {selectedLocation && (
            <FlyToLocation
              lat={selectedLocation.lat}
              lng={selectedLocation.lng}
            />
          )}
        </MapContainer>
      </div>
    </div>
  );
};

export default Coverage;
