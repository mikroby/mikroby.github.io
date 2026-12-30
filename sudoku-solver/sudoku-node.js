"use strict";

import { extreme as inputBoard } from "./js/example-boards.js";
import { solve } from "./js/solve.js";

const displayInTerminal = (input) => {
  input.forEach((row, index) => {
    const rowMixedArray = row.map((value) => (value ? value : "·"));

    if (index % 3 === 0 && index !== 0) {
      console.log("─────┼─────┼─────");
    }

    const rowString = rowMixedArray.join(" ");
    const finalRow = `${rowString.slice(0, 5)}│${rowString.slice(
      6,
      11
    )}│${rowString.slice(12)}`;

    console.log(finalRow);
  });
};

// display original board
console.log("\n Sudoku Solver Node.js version \n");
console.log("ORIGINAL BOARD:");
displayInTerminal(inputBoard);

// send board to solver
const { outputBoard, isBoardSolved, iteration } = solve(inputBoard);

// display final result
console.log("\n" + (isBoardSolved ?
  `I have solved the board in ${iteration} iteration.` :
  `I can not solve the board. last iteration#: ${iteration}`
));

// display solved board
console.log("\nRESULTED BOARD:");
displayInTerminal(outputBoard);
