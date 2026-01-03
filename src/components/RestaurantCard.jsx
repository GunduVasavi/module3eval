export default function RestaurantCard({ data, isAdmin, onDelete, onUpdate }) {
  return (
    <div style={{ border: "1px solid gray", padding: "10px", width: "250px" }}>
      <img src={data.image} width="100%" />
      <h3>{data.restaurantName}</h3>
      <p>{data.address}</p>
      <p>{data.type}</p>
      <p>Parking: {data.parkingLot ? "Yes" : "No"}</p>

      {isAdmin && (
        <>
          <button onClick={() => onUpdate(data)}>Update</button>
          <button onClick={() => onDelete(data.restaurantID)}>Delete</button>
        </>
      )}
    </div>
  );
}