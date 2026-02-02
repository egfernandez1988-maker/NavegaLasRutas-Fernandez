const products = [
  {
    id: "1",
    name: "Mazo Commander",
    price: 25000,
    category: "commander",
    description: "Mazo preconstruido Commander",
    stock: 10,
    image: "https://upload.wikimedia.org/wikipedia/en/3/3f/Magic_the_Gathering_card_back.jpg",
  },
  {
    id: "2",
    name: "Sobre Booster",
    price: 5000,
    category: "boosters",
    description: "Sobre Magic The Gathering",
    stock: 30,
    image: "https://upload.wikimedia.org/wikipedia/en/a/aa/Magic_the_Gathering_Booster_Pack.jpg",
  },
  {
    id: "3",
    name: "Caja Booster",
    price: 120000,
    category: "boosters",
    description: "Caja sellada de boosters",
    stock: 5,
    image: "https://upload.wikimedia.org/wikipedia/commons/5/5a/Magic_The_Gathering_Booster_Box.jpg",
  },
];

export const getProducts = () => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(products), 800);
  });
};

export const getProductById = (id) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(products.find((p) => p.id === id));
    }, 800);
  });
};
