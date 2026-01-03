import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import RestaurantCard from "../components/RestaurantCard";

export default function CustomerDashboard() {
  const [restaurants, setRestaurants] = useState([]);
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("");

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("evaData")) || [];
    setRestaurants(data);
  }, []);

  return (
    <>
      <Navbar {...{ search, setSearch, filterType, setFilterType }} />
      <h2>Customer Dashboard</h2>

      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
        {restaurants
          .filter(r =>
            (r.restaurantName + r.address).toLowerCase().includes(search.toLowerCase())
          )
          .filter(r => (filterType ? r.type === filterType : true))
          .map(r => (
            <RestaurantCard key={r.restaurantID} data={r} />
          ))}
      </div>
    </>
  );
}