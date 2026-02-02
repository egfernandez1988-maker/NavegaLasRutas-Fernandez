import ItemCount from "./ItemCount";

const ItemDetail = ({ name, description, price, stock, image }) => {
  return (
    <div style={styles.container}>
      <img src={image} alt={name} style={styles.img} />

      <div>
        <h2>{name}</h2>
        <p>{description}</p>
        <p>${price}</p>

        <ItemCount stock={stock} />
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    gap: "30px",
    padding: "30px",
  },
  img: {
    width: "300px",
    borderRadius: "10px",
    objectFit: "cover",
  },
};

export default ItemDetail;
