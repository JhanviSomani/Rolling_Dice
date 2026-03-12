let dice = document.querySelector(".dice");
let rollBtn = document.querySelector(".roll-dice-btn");

let randomDice = () => {
  let randomNumber = Math.floor(Math.random() * 6) + 1;

  rollDice(randomNumber);
};

let rollDice = (randomNumber) => {
  dice.style.animation = "rolling 4s";
  setTimeout(() => {
    switch (randomNumber) {
      case 1:
        dice.style.transform = "rotateX(0deg) rotateY(0deg)";
        break;
      case 6:
        dice.style.transform = "rotateX(180deg) rotateY(0deg)";
        break;
      case 2:
        dice.style.transform = "rotateX(90deg) rotateY(0deg)";
        break;
      case 5:
        dice.style.transform = "rotateX(-90deg) rotateY(0deg)";
        break;
      case 3:
        dice.style.transform = "rotateX(0deg) rotateY(90deg)";
        break;
      case 4:
        dice.style.transform = "rotateX(0deg) rotateY(-90deg)";
        break;
      default:
        break;
    }
    dice.style.animation = "none";
  }, 4050);
};
rollBtn.addEventListener("click", randomDice);

// STRUCTURE "Click event -> generate random number -> start animation -> after animation -> rotate dice"

// "Professional Version"

// Method 2:

// const dice = document.querySelector(".dice");
// const rollBtn = document.querySelector(".roll-dice-btn");

// const rotations = {
//   1: "rotateX(0deg) rotateY(0deg)",
//   2: "rotateX(90deg) rotateY(0deg)",
//   3: "rotateX(0deg) rotateY(90deg)",
//   4: "rotateX(0deg) rotateY(-90deg)",
//   5: "rotateX(-90deg) rotateY(0deg)",
//   6: "rotateX(180deg) rotateY(0deg)",
// };

// function randomDice() {
//   const random = Math.floor(Math.random() * 6) + 1;
//   rollDice(random);
// }

// function rollDice(number) {
//   dice.style.animation = "rolling 1s";

//   setTimeout(() => {
//     dice.style.transform = rotations[number];
//     dice.style.animation = "none";
//   }, 1000);
// }

// rollBtn.addEventListener("click", randomDice);