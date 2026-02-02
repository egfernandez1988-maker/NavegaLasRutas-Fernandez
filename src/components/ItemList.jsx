import Item from "./Item";

const ItemList = ({ items }) => {
  return (
    <div style={{ display: "flex", gap: "20px", padding: "20px" }}>
      {items.map((item) => (
        <Item key={item.id} {...item} />
      ))}
    </div>
  );
};

export default ItemList;
