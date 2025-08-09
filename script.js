let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#newGame-btn");
let newGame = document.querySelector(".new-game");
let msg = document.querySelector(".msg");
let drawDiv = document.querySelector(".draw");
let drawMsg = document.querySelector(".draw-match-msg");

let turn0 = true;
let gameOver = false;

let winnerCombinations = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (turn0) {
      box.innerText = "0";
      turn0 = false;
    } else {
      box.innerText = "X";
      turn0 = true;
    }
    box.disabled = true;
    checkWinner();
  });
});

const resetGame = () => {
  turn0 = true;
  gameOver = false;
  enableddBox();
  newGame.classList.add("hide");
  drawDiv.classList.add("hide");
  drawMsg.innerText = "";
};

const enableddBox = () => {
  for (let box of boxes) {
    box.disabled = false;
    box.innerText = "";
  }
};

const disabledBox = () => {
  for (let box of boxes) {
    box.disabled = true;
  }
};

const showWinner = (winner) => {
  newGame.classList.remove("hide");
  msg.innerText = `Congratulations!, Winner is ${winner}`;

  disabledBox();
};

const showDraw = () => {
  newGame.classList.remove("hide");
  drawDiv.classList.remove("hide");
  msg.innerText = "";
  drawMsg.innerText = "The Game is Draw";
};

const drawCondition = () => {
  let count = 0;
  boxes.forEach((box) => {
    if (box.innerText !== "") {
      count++;
    }
  });
  if (count === 9 && !gameOver) {
    showDraw();
  }
};

const checkWinner = () => {
  for (let value of winnerCombinations) {
    let pos1 = boxes[value[0]].innerText;
    let pos2 = boxes[value[1]].innerText;
    let pos3 = boxes[value[2]].innerText;

    if (pos1 != "" && pos2 != "" && pos3 != "") {
      if (pos1 === pos2 && pos2 === pos3) {
        showWinner(pos1);
        gameOver = true;
        return;
      }
    }
  }
  if (!gameOver) {
    drawCondition();
  }
};

newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);
