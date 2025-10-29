import "./style.css";

let app = document.querySelector("#app");
let buttonNewBattle = document.getElementById("nbattle-btn");
let paraphFighting = document.createElement("p");
let buttonBattle = document.createElement("button");
let pokemonWinner;
let pokemonWinnerType;
let h3Winner = document.createElement("h3");
let paraphTypeWinner = document.createElement("p");

document.addEventListener("DOMContentLoaded", (event) => {
  buttonNewBattle.addEventListener("click", newBattle);

  async function newBattle() {
    buttonNewBattle.disabled = true;
    app.innerHTML = "";

    let idFighter1 = pokeIdRandom();
    let idFighter2 = pokeIdRandom();

    // let dataFighter1 = await pokeData(
    //   `https://pokeapi.co/api/v2/pokemon/${idFighter1}`
    // );
    // let dataFighter2 = await pokeData(
    //   `https://pokeapi.co/api/v2/pokemon/${idFighter2}`
    // );

    const [dataFighter1, dataFighter2] = await Promise.all([
      pokeData(`https://pokeapi.co/api/v2/pokemon/${idFighter1}`),
      pokeData(`https://pokeapi.co/api/v2/pokemon/${idFighter2}`),
    ]);

    let battleTittle = document.createElement("h1");

    battleTittle.textContent = `${dataFighter1.name} VS ${dataFighter2.name}`;

    app.appendChild(battleTittle);

    let fightersContainer = document.createElement("div");
    fightersContainer.classList.add("fighters-container");

    let card1 = pokeCard(dataFighter1);
    let card2 = pokeCard(dataFighter2);


    if (dataFighter1.stats[1].base_stat > dataFighter2.stats[1].base_stat) {
      pokemonWinner = dataFighter1.name;
      pokemonWinnerType = dataFighter1.types[0].type.name;
      card1.id = "winner-card";
      card2.id = "loser-card";
    } else {
      pokemonWinner = dataFighter2.name;
      pokemonWinnerType = dataFighter2.types[0].type.name;
      card2.id = "winner-card";
      card1.id = "loser-card";
    }

    fightersContainer.appendChild(card1);
    fightersContainer.appendChild(card2);

    app.appendChild(fightersContainer);

    let paraphBattle = document.createElement("p");

    paraphBattle.textContent = "Winner is the one with higher Attack stat";

    app.appendChild(paraphBattle);

    buttonBattle = document.createElement("button");
    buttonBattle.id = "start-battle-btn";
    buttonBattle.textContent = "Battle";
    buttonBattle.addEventListener("click", startBattle);

    app.appendChild(buttonBattle);
    buttonNewBattle.disabled = false;
  }

  //Función asíncrona para traer la información de los Pokemon

  async function pokeData(url) {
    try {
      const response = await fetch(`${url}`);
      const pokemon = await response.json();
      return pokemon;
    } catch (error) {
      app.innerHTML = "<p>Error fetching data</p>";
    }
  }

  function pokeIdRandom() {
    return Math.floor(Math.random() * 1025 + 1);
  }

  function pokePositionTypeRandom(max) {
    return Math.floor(Math.random() * max);
  }

  function pokeCard(dataFighter) {
    const card = document.createElement("div");
    card.classList.add("pokemon-card");

    const name = document.createElement("h2");
    const image = document.createElement("img");
    const atack = document.createElement("p");

    name.textContent = dataFighter.name;

    image.src = dataFighter.sprites.front_default;
    image.alt = "Imagen pokemon";

    image.addEventListener("mouseover", imageBack);
    image.addEventListener("mouseout", imageFront);

    function imageBack() {
      image.src = dataFighter.sprites.back_default;
    }
    function imageFront() {
      image.src = dataFighter.sprites.front_default;
    }
    const atackStat = dataFighter.stats[1].base_stat;
    atack.textContent = `Atack: ${atackStat}`;

    card.appendChild(name);
    card.appendChild(image);
    card.appendChild(atack);

    return card;
  }

  function pokeTypeCard(dataFighter) {
    const card = document.createElement("div");
    card.classList.add("pokemon-card");

    const image = document.createElement("img");

    image.src = dataFighter.sprites.front_default;
    image.alt = "Imagen pokemon";

    card.appendChild(image);

    return card;
  }

  function startBattle() {
    buttonBattle.disabled = true;
    buttonNewBattle.disabled = true;

    paraphFighting.innerHTML = "";
    h3Winner.innerHTML = "";
    paraphTypeWinner.innerHTML = "";
    let previousSameTypeDiv = document.getElementById("pokemon-winner-type");
    if (previousSameTypeDiv) {
      previousSameTypeDiv.remove();
    }

    buttonBattle.textContent = "Fighting";
    // app.appendChild(paraphFighting);

    setTimeout(() => {
      buttonBattle.textContent = "Fighting.";
    }, 500);

    setTimeout(() => {
      buttonBattle.textContent = "Fighting..";
    }, 1000);

    setTimeout(() => {
      buttonBattle.textContent = "Fighting...";
    }, 1500);

    setTimeout(() => {
      buttonNewBattle.disabled = false;
      buttonBattle.textContent = "Battle";

      let winnerCard = document.getElementById("winner-card");
      let loserCard = document.getElementById("loser-card");
      if (winnerCard) winnerCard.classList.add("highlight-winner");
      if (loserCard) loserCard.classList.add("fade-loser");

      h3Winner.textContent = `Winner: ${pokemonWinner}`;
      paraphTypeWinner.textContent = `Type: ${pokemonWinnerType}`;

      app.appendChild(h3Winner);
      app.appendChild(paraphTypeWinner);
      sameType(pokemonWinnerType);
    }, 2000);
  }

  async function sameType(type_name) {
    const response = await fetch(`https://pokeapi.co/api/v2/type/${type_name}`);
    const dataTypes = await response.json();

    let availablePokemon = dataTypes.pokemon.filter((p) => {
      return p.pokemon.name !== pokemonWinner;
    });

    let divPokemonWinnerType = document.createElement("div");
    divPokemonWinnerType.id = "pokemon-winner-type";
    app.appendChild(divPokemonWinnerType);

    if (availablePokemon.length === 0) {
      divPokemonWinnerType.innerHTML =
        "<p>¡No hay otros Pokémon de este tipo!</p>";
      return;
    }

    let promises = [];

    let index1 = pokePositionTypeRandom(availablePokemon.length);
    let pokemonSameType1 = availablePokemon[index1];
    promises.push(pokeData(pokemonSameType1.pokemon.url));
    availablePokemon.splice(index1, 1);

    // let dataPokemonSameType1 = await pokeData(pokemonSameType1.pokemon.url);
    // let cardSameTypeWinner1 = pokeTypeCard(dataPokemonSameType1);
    // divPokemonWinnerType.appendChild(cardSameTypeWinner1);

    if (availablePokemon.length > 0) {
      let index2 = pokePositionTypeRandom(availablePokemon.length);
      let pokemonSameType2 = availablePokemon[index2];
      promises.push(pokeData(pokemonSameType2.pokemon.url));
      availablePokemon.splice(index2, 1);

      // let dataPokemonSameType2 = await pokeData(pokemonSameType2.pokemon.url);
      // let cardSameTypeWinner2 = pokeTypeCard(dataPokemonSameType2);
      // divPokemonWinnerType.appendChild(cardSameTypeWinner2);
    }

    if (availablePokemon.length > 0) {
      let index3 = pokePositionTypeRandom(availablePokemon.length);
      let pokemonSameType3 = availablePokemon[index3];
      promises.push(pokeData(pokemonSameType3.pokemon.url));

      // let dataPokemonSameType3 = await pokeData(pokemonSameType3.pokemon.url);
      // let cardSameTypeWinner3 = pokeTypeCard(dataPokemonSameType3);
      // divPokemonWinnerType.appendChild(cardSameTypeWinner3);
    }

    const results = await Promise.all(promises);

    results.forEach((pokemonData) => {
      const card = pokeTypeCard(pokemonData);
      divPokemonWinnerType.appendChild(card);
    });
  }
});
