const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function startGame() {
  console.log("\n🎮 Welcome to the Number Guessing Game!");
  console.log("I'm thinking of a number between 1 and 100.\n");

  const randomNumber = Math.floor(Math.random() * 100) + 1;

  console.log("Select difficulty level:");
  console.log("1. Easy (10 chances)");
  console.log("2. Medium (5 chances)");
  console.log("3. Hard (3 chances)");

  rl.question("Enter your choice: ", (choice) => {

    let chances;

    if (choice === "1") chances = 10;
    else if (choice === "2") chances = 5;
    else if (choice === "3") chances = 3;
    else {
      console.log("Invalid choice. Defaulting to Medium.");
      chances = 5;
    }

    console.log(`\nYou have ${chances} chances. Let's start!\n`);

    let attempts = 0;

    function askGuess() {
      rl.question("Enter your guess: ", (guess) => {

        const userGuess = Number(guess);
        attempts++;
        chances--;

        if (userGuess === randomNumber) {
          console.log(`🎉 Congratulations! You guessed the number in ${attempts} attempts.`);
          playAgain();
        } 
        else if (chances === 0) {
          console.log(`❌ Game Over! The correct number was ${randomNumber}.`);
          playAgain();
        } 
        else if (userGuess > randomNumber) {
          console.log("Incorrect! The number is less than your guess.");
          console.log(`Chances left: ${chances}\n`);
          askGuess();
        } 
        else {
          console.log("Incorrect! The number is greater than your guess.");
          console.log(`Chances left: ${chances}\n`);
          askGuess();
        }
      });
    }

    askGuess();
  });
}

function playAgain() {
  rl.question("\nDo you want to play again? (yes/no): ", (answer) => {
    if (answer.toLowerCase() === "yes") {
      startGame();
    } else {
      console.log("Thanks for playing! 👋");
      rl.close();
    }
  });
}

startGame();