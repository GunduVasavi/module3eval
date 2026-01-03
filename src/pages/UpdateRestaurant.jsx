import { useRef } from "react";
import { useNavigate } from "react-router-dom";

export default function UpdateRestaurant() {
  const data = JSON.parse(localStorage.getItem("updateData"));
  const navigate = useNavigate();

  const nameRef = useRef();
  const addressRef = useRef();

  const handleUpdate = () => {
   if (!window.confirm("Are you sure you want to update?")) return;
const restaurants = JSON.parse(localStorage.getItem("evaData")) || [];

    const updated = restaurants.map(r =>
      r.restaurantID === data.restaurantID
        ? { ...r, restaurantName: nameRef.current.value, address: addressRef.current.value }
        : r
    );

    localStorage.setItem("evaData", JSON.stringify(updated));
    alert("Restaurant updated successfully");
    navigate("/admin/dashboard");
  };

  return (
    <div>
      <h2>Update Restaurant</h2>
      <input ref={nameRef} defaultValue={data.restaurantName} />
      <input ref={addressRef} defaultValue={data.address} />
      <button onClick={handleUpdate}>Update</button>
    </div>
  );
}