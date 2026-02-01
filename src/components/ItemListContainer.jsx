const ItemListContainer = ({ greeting }) => {
  return (
    <main style={styles.container}>
      <h1>{greeting}</h1>
    </main>
  );
};

const styles = {
  container: {
    padding: "40px",
    textAlign: "center",
  },
};

export default ItemListContainer;
