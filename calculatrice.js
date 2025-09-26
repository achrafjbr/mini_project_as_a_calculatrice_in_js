const prompt = require("prompt-sync")({ sigint: true });
let calculateHistoryArray = [];
startProgram();

function addition(number_1, number_2) {
  return number_1 + number_2;
}
function soustraction(number_1, number_2) {
  return number_1 - number_2;
}
function multiplication(number_1, number_2) {
  return number_1 * number_2;
}
function division(number_1, number_2) {
  return number_1 / number_2;
}
function factorielle(number_1) {
  if (number_1 == 1) {
    return 1;
  }
  return number_1 * factorielle(number_1 - 1);
}
function puissance(number_1, number_2) {
  return number_1 ** number_2;
}
function racineCarree(number_1) {
  return Math.sqrt(number_1);
}

// Operation to be executed.
function executeCalculation(operation, number_1, number_2) {
  if (operation == "+") {
    return `${number_1} + ${number_2} = ${addition(number_1, number_2)}`;
  } else if (operation === "-")
    return `${number_1} - ${number_2} = ${soustraction(number_1, number_2)}`;
  else if (operation === "*")
    return `${number_1} * ${number_2} = ${multiplication(number_1, number_2)}`;
  else if (operation === "/")
    return `${number_1} / ${number_2} = ${division(number_1, number_2)}`;
  else if (operation === "^")
    return `${number_1} ^ ${number_2} = ${puissance(number_1, number_2)}`;
  else if (operation === "√") return `√${number_1} = ${racineCarree(number_1)}`;
  else if (operation === "!") return `!${number_1}  = ${factorielle(number_1)}`;
}

// Show menu.
function showMenu() {
  console.log(
    " ----------------------------------------------------------\n\n  ********** Which operation do you wanna execute ********** : \n \n - Entre symbol (+) for addition. \n - Entre symbol (-) for soustraction. \n - Entre symbol (*) for multiplication. \n - Entre symbol (/) for division. \n - Entre symbol (^) for puissance. \n - Entre symbol (√) for racineCarree. \n - Entre symbol (!) for factorielle. \n\n ---------------------------------------------------------- \n "
  );
}

// The program start from here.
function startProgram() {
  let exit = "";
  do {
    showMenu(); // Show the menu to the user.
    let operation = prompt("Entre operator symbol : ");

    // Asking user to entre two number for calculing them.
    let number_1 = 0;
    let number_2 = 0;
    let result = 0;

    if (operation == "√" || operation == "!") {
      number_1 = +prompt("Entre a number : ");
      if (number_1 < 0 && operation == "!") {
          number_1 = +prompt("Factorial is not defined for negative numbers. Rentre a number : ");
        }
        if (number_1 < 0 && operation == "√") {
          console.log("");
          number_1 = +prompt("Square root is not defined for negative numbers. Rentre a number : ");
        }
            result = executeCalculation(operation, number_1);
    } else {
      number_1 = +prompt("Entre the first number : ");
      number_2 = +prompt("Entre the second number : ");
      if (operation == "/" && number_2 == 0) {
        number_2 = +prompt(
          "You can't divide by 0. Rentre the second number : "
        );
      }

      result = executeCalculation(operation, number_1, number_2);
    }

    console.log(`
            ************************************ \n
            The result of your operation is : ${result}\n
            ************************************ \n`);
    calculateHistoryArray.push(result);

    let calculationHistory = prompt(
      'If You wanna show the "History" click "H", or click on any tab to continue... '
    );
    showCalculationHistory(calculationHistory);
    exit = prompt(
      'Warning ! if you wanna exit the program entre "YES", or click on any tab to continue... '
    );
  } while (exitProgram(exit) != "YES");
}

function exitProgram(exit) {
  return exit.toUpperCase();
}

function showCalculationHistory(show) {
  if (show.toUpperCase() == "H") {
    console.log(" Calculation History is : ");
    console.log("*******************************************");
    for (let index = 0; index < calculateHistoryArray.length; index++) {
      const calculation = calculateHistoryArray[index];
      const number = index + 1;
      console.log(`- ${number} ---> (${calculation}) `);
    }
    console.log("*******************************************");
  }
  return;
}
