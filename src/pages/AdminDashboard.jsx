import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import RestaurantCard from "../components/RestaurantCard";

export default function AdminDashboard() {
  const [restaurants, setRestaurants] = useState([]);
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("evaData")) || [];
    setRestaurants(data);
  }, []);

  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete?")) return;

    const updated = restaurants.filter(r => r.restaurantID !== id);
    localStorage.setItem("evaData", JSON.stringify(updated));
    setRestaurants(updated);
    alert("Restaurant deleted successfully");
  };

  const handleUpdate = (data) => {
    localStorage.setItem("updateData", JSON.stringify(data));
    navigate("/admin/restaurants/update");
  };

  return (
    <>
      <Navbar {...{ search, setSearch, filterType, setFilterType }} />
      <h2>Admin Dashboard</h2>

      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
        {restaurants
          .filter(r =>
            (r.restaurantName + r.address).toLowerCase().includes(search.toLowerCase())
          )
          .filter(r => (filterType ? r.type === filterType : true))
          .map(r => (
            <RestaurantCard
              key={r.restaurantID}
              data={r}
              isAdmin
              onDelete={handleDelete}
              onUpdate={handleUpdate}
            />
          ))}
      </div>
    </>
  );
}