let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".click");
const msg = document.querySelector("#msg");
const userScorePara = document.querySelector("#user")
const compScorePara = document.querySelector("#comp")


const genCompChoice = () => {
    const options = ["rock", "paper", "scissors"];
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];
}

const drawGame = () => {
    msg.innerText = "game was draw.";
    msg.style.backgroundColor = "#081b31";
}

const showWinner = (userWin, userChoice, CompChoice) => {
    if(userWin) {
        userScore++;
        userScorePara.innerText = userScore;
        msg.innerText = `you win! your ${userChoice} beats ${CompChoice}`;
        msg.style.backgroundColor = "green"; 
    } else{
        compScore++;
        compScorePara.innerText = compScore;
        msg.innerText = `you lose. ${CompChoice} beats your ${userChoice}`;
        msg.style.backgroundColor = "red";
    }
}

const playGame = (userChoice) => {
    console.log("user choice", userChoice);
    const CompChoice = genCompChoice();
    console.log("comp choice =", CompChoice);

    if (userChoice === CompChoice) {
        drawGame();
    } else {
        let userWin = true;
        if (userChoice === "rock") {
            userWin = CompChoice === "paper" ? false : true;
        } else if (userChoice === "paper") {
            CompChoice === "scissors" ? false : true;
        } else {
            userWin = CompChoice === "rock" ? false : true;
        }
        showWinner(userWin, userChoice, CompChoice); 
    }
};

choices.forEach((click) => {
    click.addEventListener("click", () => {
        const userChoice = click.getAttribute("id");
        playGame(userChoice);
    });
});