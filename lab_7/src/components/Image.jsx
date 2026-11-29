import { useState } from 'react';

function Image() {
  const [isVisible, setIsVisible] = useState(true);
  const [width, setWidth] = useState(900);

  const handleAdd = () => {
    if (!isVisible) {
      setIsVisible(true);
      setWidth(900);
    }
  };

  const handleIncrease = () => {
    if (isVisible) {
      setWidth((prev) => prev + 50);
    }
  };

  const handleDecrease = () => {
    if (isVisible && width > 50) {
      setWidth((prev) => prev - 50);
    }
  };

  const handleDelete = () => {
    setIsVisible(false);
  };

  return (
    <section>
      <div id="photo-wrapper">
        <a
          href="https://lviv.travel/"
          target="_blank"
          rel="noreferrer"
          title="Офіційний туристичний сайт Львова"
        >
          {isVisible && (
            <img
              id="lviv-photo"
              src="./lviv.jpg"
              alt="Фото міста Львів"
              width={width}
            />
          )}
        </a>
      </div>

      <div className="action-buttons">
        <button onClick={handleAdd}>Додати</button>
        <button onClick={handleIncrease}>Збільшити</button>
        <button onClick={handleDecrease}>Зменшити</button>
        <button onClick={handleDelete}>Видалити</button>
      </div>
    </section>
  );
}

export default Image;