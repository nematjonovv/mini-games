const gameData = [
  {
    id: 1,
    image: "./images/snake.png",
    path: "./games/snake/snake.html",
  },
  {
    id: 2,
    image: "./images/flappybird.png",
    path: "./games/flappy-bird/flappybird.html",
  },
];
const gameBox = document.getElementById("game-box");

gameData.map(
  (g) =>
    (gameBox.innerHTML += `
  <a href=${g.path}
        class="block border border-gray-800 rounded-2xl overflow-hidden hover:border-gray-600 transition-all duration-200 cursor-pointer w-48 h-48">
        <img src=${g.image} alt="Snake" class="w-full h-full object-contain">
      </a>
  `),
);
