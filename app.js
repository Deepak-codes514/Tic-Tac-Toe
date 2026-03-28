let Boxes = document.querySelectorAll(".Box");
let ResetBtn = document.querySelector("#Reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgcontainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turn0 = true;

const winPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
];

const ResetGame = ()=> {
    turn0 = true;
    enableBoxes();
    msgcontainer.classList.add("hide");
};


Boxes.forEach((Box) => {
    Box.addEventListener("click", () => {
        if(turn0) {
            Box.innerText = "0";
            turn0 = false;
        } else {
            Box.innerText = "X";
            turn0 = true;
        }
        Box.disabled = true;

        checkwinner();
    });
});

const disableBoxes = () => {
    for(let Box of Boxes) {
        Box.disabled = true;
    }
}

const enableBoxes = () => {
    for(let Box of Boxes) {
        Box.disabled = false;
        Box.innerText = "";
    }
}

const showWinner = (winner) => {
    msg.innerText = `Congratulation, Winner is ${winner}`;
    msgcontainer.classList.remove("hide");
    disableBoxes();
}

const checkwinner = () => {
    for(let pattern of winPatterns) {
       let pos1val = Boxes[pattern[0]].innerText;
       let pos2val = Boxes[pattern[1]].innerText;
       let pos3val = Boxes[pattern[2]].innerText;

        if (pos1val != "" && pos2val != "" && pos3val != "") {
            if (pos1val === pos2val && pos2val === pos3val) {
                console.log("Winner", pos1val);
                showWinner(pos1val);
            }
        }
    }
};

newGameBtn.addEventListener("click", ResetGame);
ResetBtn.addEventListener("click", ResetGame);
