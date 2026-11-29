import GoodsCard from './GoodsCard';

const goodsList = [
  { id: 1, name: 'Помідор', price: 100, image: './images/tomato.jpg' },
  { id: 2, name: 'Огірок', price: 200, image: './images/cucumber.jpg' },
  { id: 3, name: 'Морква', price: 30, image: './images/carrot.jpg' },
  { id: 4, name: 'Картопля', price: 25, image: './images/potato.jpg' },
  { id: 5, name: 'Броколі', price: 80, image: './images/broccoli.jpg' },
  { id: 6, name: 'Болгарський перець', price: 80, image: './images/bell_pepper.jpg' },
];

function GoodsGallery() {
  return (
    <section className="gallery-section">
      <h2>Галерея товарів</h2>
      <div className="goods-gallery">
        {goodsList.map((item) => (
          <GoodsCard
            key={item.id}
            image={item.image}
            name={item.name}
            price={item.price}
          />
        ))}
      </div>
    </section>
  );
}

export default GoodsGallery;