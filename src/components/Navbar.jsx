import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Navbar({ search, setSearch, filterType, setFilterType }) {
  const { logout, role } = useContext(AuthContext);

  return (
    <div style={{ padding: "10px", borderBottom: "1px solid gray" }}>
      <input
        placeholder="Search by name or address"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select value={filterType} onChange={(e) => setFilterType(e.target.value)}>
        <option value="">All</option>
        <option value="Rajasthani">Rajasthani</option>
        <option value="Gujarati">Gujarati</option>
        <option value="Mughlai">Mughlai</option>
        <option value="Jain">Jain</option>
        <option value="Thai">Thai</option>
        <option value="North Indian">North Indian</option>
        <option value="South Indian">South Indian</option>
      </select>

      <button onClick={logout}>Logout ({role})</button>
    </div>
  );
}