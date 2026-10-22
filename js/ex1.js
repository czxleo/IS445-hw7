const houses = [
  { code: "ST", name: "Stark" },
  { code: "LA", name: "Lannister" },
  { code: "BA", name: "Baratheon" },
  { code: "TA", name: "Targaryen" }
];

const getCharacters = (houseCode) => {
  switch (houseCode) {
    case "ST":
      return ["Eddard", "Catelyn", "Robb", "Sansa", "Arya", "Jon Snow"];
    case "LA":
      return ["Tywin", "Cersei", "Jaime", "Tyrion"];
    case "BA":
      return ["Robert", "Stannis", "Renly"];
    case "TA":
      return ["Aerys", "Daenerys", "Viserys"];
    default:
      return [];
  }
};

const houseSelect = document.querySelector("#house");
const characterList = document.querySelector("#characters");

houses.forEach((house) => {
  const option = document.createElement("option");
  option.value = house.code;
  option.textContent = house.name;
  houseSelect.appendChild(option);
});

houseSelect.addEventListener("change", () => {
  characterList.replaceChildren();

  const characters = getCharacters(houseSelect.value);

  characters.forEach((character) => {
    const item = document.createElement("li");
    item.textContent = character;
    characterList.appendChild(item);
  });
});