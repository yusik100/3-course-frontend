import { Component } from 'react';

class Content extends Component {
  constructor(props) {
    super(props);
    this.state = {
      element10Class: '',
      element11Class: '',
    };
  }

  toggleColor = (elementKey) => {
    this.setState((prevState) => ({
      [elementKey]:
        prevState[elementKey] === 'color-variant-1'
          ? 'color-variant-2'
          : 'color-variant-1',
    }));
  };

  render() {
    const { element10Class, element11Class } = this.state;

    return (
      <main>
        <p>
          Дата народження: 15.07.2006;
          <br />
          Місце народження: м. Одеса
        </p>
        <p>
          Освіта: Одеський ліцей №4, м. Одеса;
          <br />
          НТУУ "КПІ", м. Київ
        </p>
        <p>Хоббі:</p>
        <ul>
          <li>Прогулянки</li>
          <li>Ігри</li>
          <li
            id="element-10"
            className={element10Class}
            onClick={() => this.toggleColor('element10Class')}
            style={{ cursor: 'pointer' }}
          >
            В'язання
          </li>
        </ul>
        <p
          id="element-11"
          className={element11Class}
          onClick={() => this.toggleColor('element11Class')}
          style={{ cursor: 'pointer' }}
        >
          Улюблені книги:
        </p>
        <ol>
          <li>"Небудь-де", Н. Гейман</li>
          <li>"Соляріс", С. Лем</li>
          <li>"Час жити і час помирати", Е. М. Ремарк</li>
        </ol>
        <p>
          Львів - це історичне місто на заході України, відоме своєю унікальною
          європейською архітектурою. Його центральна частина є об'єктом
          Світової спадщини ЮНЕСКО; Львів привертає увагу старовинними
          будинками, площею Ринок та вузькими вуличками з бруківкою. Це сучасне
          місто, яке чудово зберігає свій історичний колорит, має безліч цікавих
          музеїв і завжди залишає приємні враження після відвідування
        </p>
      </main>
    );
  }
}

export default Content;