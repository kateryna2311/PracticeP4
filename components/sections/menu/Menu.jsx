

import './Menu.css';

const MenuRow = ({ name, nutrition, volume, price }) => (
  <tr>
    <td className="text-left">{name}</td>
    <td>{nutrition}</td>
    <td>{volume}</td>
    <td>{price}</td>
  </tr>
);

const MenuTable = ({ title, id, children }) => (
  <section className="menu-section" id={id}>
    <h2 className="section-header">{title}</h2>
    <div className="responsive-table">
      <table>
        <thead>
          <tr className="tr-header">
            <th> </th>
            <th>Б / Ж / В (г)</th>
            <th>Об'єм</th>
            <th>Ціна</th>
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  </section>
);

const menuData = [
  {
    title: "Кава",
    items: [
      { name: "Еспресо", nutrition: "0,04 / 0,06 / 0,24", volume: "30 мл", price: "30 грн" },
      { name: "Мак’ято", nutrition: "0,27 / 0,21 / 0,75", volume: "35 мл", price: "40 грн" },
      { name: "Еспресо з молоком", nutrition: "0,75 / 0,53 / 1,87", volume: "60 мл", price: "45 грн" },
      { name: "Флетвайт", nutrition: "2,55 / 2,04 / 4,05", volume: "150 мл", price: "55 грн" },
      { name: "Флетвайт (безлактозне)", nutrition: "2,33 / 2,04 / 4,05", volume: "150 мл", price: "60 грн" },
      { name: "Флетвайт (кокосове)", nutrition: "0,47 / 2,04 / 3,2", volume: "150 мл", price: "65 грн" },
      { name: "Флетвайт (бананове)", nutrition: "2,4 / 1,65 / 5,84", volume: "150 мл", price: "65 грн" },
      { name: "Флетвайт (мигдалеве)", nutrition: "0,54 / 1,43 / 3,27", volume: "150 мл", price: "65 грн" },
      { name: "Капучино (звичайне)", nutrition: "3,11 / 2,46 / 4,76", volume: "150 мл", price: "60 грн" },
      { name: "Капучино (безлактозне)", nutrition: "2,52 / 2,46 / 4,76", volume: "150 мл", price: "65 грн" },
      { name: "Капучино (кокосове)", nutrition: "0,53 / 2,46 / 3,69", volume: "150 мл", price: "70 грн" },
      { name: "Капучино (бананове)", nutrition: "2,93 / 1,98 / 6,96", volume: "150 мл", price: "70 грн" },
      { name: "Капучино (мигдалеве)", nutrition: "0,61 / 1,69 / 3,79", volume: "150 мл", price: "70 грн" },
      { name: "Лате (звичайне)", nutrition: "3,89 / 3,06 / 5,89", volume: "180 мл", price: "65 грн" },
      { name: "Лате (безлактозне)", nutrition: "3,53 / 3,06 / 5,89", volume: "180 мл", price: "70 грн" },
      { name: "Лате (кокосове)", nutrition: "0,65 / 3,06 / 4,55", volume: "180 мл", price: "75 грн" },
      { name: "Лате (бананове)", nutrition: "3,64 / 2,45 / 8,64", volume: "180 мл", price: "75 грн" },
      { name: "Лате (мигдалеве)", nutrition: "0,76 / 2,09 / 4,68", volume: "180 мл", price: "75 грн" },
      { name: "Ice Лате (звичайне)", nutrition: "5,84 / 5,06 / 9,71", volume: "230 мл", price: "80 грн" },
      { name: "Ice Лате (безлактозне)", nutrition: "5,84 / 5,06 / 9,71", volume: "230 мл", price: "85 грн" },
      { name: "Ice Лате (кокосове)", nutrition: "1,06 / 5,06 / 7,5", volume: "230 мл", price: "90 грн" },
      { name: "Ice Лате (бананове)", nutrition: "6,05 / 4,07 / 14,31", volume: "230 мл", price: "90 грн" },
      { name: "Ice Лате (мигдалеве)", nutrition: "1,24 / 3,47 / 7,71", volume: "230 мл", price: "90 грн" }
    ]
  },
  {
    title: "Какао",
    items: [
      { name: "Какао (звичайне)", nutrition: "4,75 / 3,46 / 6,1", volume: "180 мл", price: "65 грн" },
      { name: "Какао (безлактозне)", nutrition: "4,39 / 3,44 / 4,75", volume: "180 мл", price: "70 грн" },
      { name: "Какао (кокосове)", nutrition: "1,51 / 3,44 / 4,75", volume: "180 мл", price: "75 грн" },
      { name: "Какао (бананове)", nutrition: "4,5 / 2,83 / 8,84", volume: "180 мл", price: "75 грн" },
      { name: "Какао (мигдалеве)", nutrition: "1,62 / 2,47 / 4,88", volume: "180 мл", price: "75 грн" },
      { name: "Ice Какао (звичайне)", nutrition: "7,52 / 5,54 / 9,96", volume: "230 мл", price: "80 грн" },
      { name: "Ice Какао (безлактозне)", nutrition: "6,92 / 5,54 / 9,96", volume: "230 мл", price: "85 грн" },
      { name: "Ice Какао (кокосове)", nutrition: "2,14 / 5,54 / 7,75", volume: "230 мл", price: "90 грн" },
      { name: "Ice Какао (бананове)", nutrition: "7,13 / 4,53 / 14,56", volume: "230 мл", price: "90 грн" },
      { name: "Ice Какао (мигдалеве)", nutrition: "2,32 / 3,93 / 7,96", volume: "230 мл", price: "90 грн" }
    ]
  },
  {
    title: "Курземе (цикорій)",
    id: "kurzemes",
    items: [
      { name: "Курземе (цикорій)", nutrition: "0,17 / 0,0 / 2,28", volume: "30 мл", price: "30 грн" },
      { name: "Курземе лате (звичайне)", nutrition: "4,1 / 3,1 / 7,92", volume: "180 мл", price: "65 грн" },
      { name: "Курземе лате (безлактозне)", nutrition: "3,65 / 3,01 / 7,92", volume: "180 мл", price: "70 грн" },
      { name: "Курземе лате (кокосове)", nutrition: "0,77 / 3,01 / 6,61", volume: "180 мл", price: "75 грн" },
      { name: "Курземе лате (бананове)", nutrition: "3,76 / 2,39 / 10,61", volume: "180 мл", price: "75 грн" },
      { name: "Курземе лате (мигдалеве)", nutrition: "0,88 / 2,03 / 6,71", volume: "180 мл", price: "75 грн" },
      { name: "Курземе капучино (звичайне)", nutrition: "6,6 / 4,99 / 12,26", volume: "150 мл", price: "60 грн" },
      { name: "Курземе капучино (безлактозне)", nutrition: "6,0 / 4,99 / 12,26", volume: "150 мл", price: "65 грн" },
      { name: "Курземе капучино (кокосове)", nutrition: "1,22 / 4,99 / 10,05", volume: "150 мл", price: "70 грн" },
      { name: "Курземе капучино (бананове)", nutrition: "6,21 / 4,0 / 16,86", volume: "150 мл", price: "70 грн" },
      { name: "Курземе капучино (мигдалеве)", nutrition: "1,4 / 3,4 / 10,26", volume: "150 мл", price: "70 грн" },
      { name: "Курземе Ice Лате (звичайне)", nutrition: "6,0 / 4,99 / 12,26", volume: "230 мл", price: "80 грн" },
      { name: "Курземе Ice Лате (безлактозне)", nutrition: "6,0 / 4,99 / 12,26", volume: "230 мл", price: "85 грн" },
      { name: "Курземе Ice Лате (кокосове)", nutrition: "1,22 / 4,99 / 10,05", volume: "230 мл", price: "90 грн" },
      { name: "Курземе Ice Лате (бананове)", nutrition: "6,21 / 4,0 / 16,86", volume: "230 мл", price: "90 грн" },
      { name: "Курземе Ice Лате (мигдалеве)", nutrition: "1,4 / 3,4 / 10,26", volume: "230 мл", price: "90 грн" }
    ]
  },
  {
    title: "Інші напої",
    id: "otherdrinks",
    items: [
      { name: "Чай в асортименті", nutrition: "0,0 / 0,0 / 0,0", volume: "300 мл", price: "50 грн" },
      { name: "Лимонад трав’яний", nutrition: "0,26 / 0,06 / 25,2", volume: "300 мл", price: "60 грн" },
      { name: "Лимонад трав’яний на стевії", nutrition: "0,24 / 0,06 / 4,77", volume: "300 мл", price: "70 грн" }
    ]
  },
  {
    title: "Десерти",
    items: [
      { name: "Яблучно-цибулевий тарт", nutrition: "2,5 / 8,0 / 25,0", volume: "120 г", price: "85 грн" },
      { name: "Грушева галета", nutrition: "2,0 / 6,5 / 20,0", volume: "100 г", price: "65 грн" },
      { name: "Марципановий тарт", nutrition: "4,0 / 10,0 / 30,0", volume: "120 г", price: "85 грн" },
      { name: "Шардовердон", nutrition: "3,5 / 9,0 / 28,0", volume: "110 г", price: "85 грн" },
      { name: "Шардовердон на стевії", nutrition: "3,2 / 8,5 / 27,0", volume: "110 г", price: "90 грн" }
    ]
  }
];


function Menu() {
  return (
    <div className="container" id="Menu">
      <div className="menu-heading">
        <h1>Меню</h1>
      </div>

      <div className="main-content">
        {menuData.map((section) => (
          <MenuTable
            key={section.title}
            title={section.title}
            id={section.id}
          >
            {section.items.map((item) => (
              <MenuRow
                key={item.name}
                name={item.name}
                nutrition={item.nutrition}
                volume={item.volume}
                price={item.price}
              />
            ))}
          </MenuTable>
        ))}
      </div>
    </div>
  );
}

export default Menu;
