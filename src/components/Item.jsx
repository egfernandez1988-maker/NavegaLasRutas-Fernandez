import { Link } from "react-router-dom";

const Item = ({ id, name, price, image }) => {
  return (
    <div style={styles.card}>
      <img src={image} alt={name} style={styles.img} />

      <h3>{name}</h3>
      <p>${price}</p>

      <Link to={`/item/${id}`}>Ver detalle</Link>
    </div>
  );
};

const styles = {
  card: {
    width: "200px",
    border: "1px solid #ccc",
    padding: "15px",
    textAlign: "center",
    borderRadius: "8px",
  },
  img: {
    width: "100%",
    height: "150px",
    objectFit: "cover",
    marginBottom: "10px",
  },
};

export default Item;
