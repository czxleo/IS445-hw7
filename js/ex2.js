const countryList = [
  "Afghanistan",
  "Albania",
  "Algeria",
  "Andorra",
  "Angola",
  "Anguilla",
  "Antarctica",
  "Antigua-and-Barbuda",
  "Argentina",
  "Armenia",
  "Aruba",
  "Australia",
  "Austria",
  "Azerbaijan"
];

const countryInput = document.querySelector("#country");
const suggestions = document.querySelector("#suggestions");

countryInput.addEventListener("input", () => {
  suggestions.replaceChildren();

  const searchText = countryInput.value.trim().toLowerCase();

  if (searchText === "") {
    return;
  }

  const matches = countryList.filter((country) =>
    country.toLowerCase().startsWith(searchText)
  );

  matches.forEach((country) => {
    const suggestion = document.createElement("div");
    suggestion.className = "suggestion";
    suggestion.textContent = country;

    suggestion.addEventListener("click", () => {
      countryInput.value = country;
      suggestions.replaceChildren();
    });

    suggestions.appendChild(suggestion);
  });
});

document.addEventListener("click", (event) => {
  if (event.target !== countryInput && !suggestions.contains(event.target)) {
    suggestions.replaceChildren();
  }
});