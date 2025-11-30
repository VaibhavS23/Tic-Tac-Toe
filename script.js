let boxes = document.querySelectorAll(".btn");

let turnO = true;
const winPatterns = [[0, 1, 2],
[0, 3, 6],
[0, 4, 8],
[1, 4, 7],
[2, 5, 8],
[2, 4, 6],
[3, 4, 5],
[6, 7, 8]];

/*reset game function */

document.addEventListener("DOMContentLoaded", () => {
    let mainreset = document.getElementById("resetbtnid");
    console.log(mainreset);

    mainreset.addEventListener("click", () => {
        turnO=true;
       enable();
  

    });
});
let mainreset = document.getElementById("newgame");
    console.log(mainreset);

    mainreset.addEventListener("click", () => {
        turnO=true;
       enable();
let hide = document.querySelector('.winner');
                let list = hide.classList
                list.add('hide');
    });




/*box inner html changing in the game */
boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (turnO) {
            box.innerHTML = "X";
            turnO = false;
            box.disabled = true;
        }
        else {
            box.innerHTML = "O";
            turnO = true;
            box.disabled = true;
        }
        winnerCheck();
    })
})

/*winning pattrn check*/
let winnerCheck = () => {
    winPatterns.forEach((e) => {
        val1 = boxes[e[0]].innerText;
        val2 = boxes[e[1]].innerText;
        val3 = boxes[e[2]].innerText;

        if (val1 !== "" && val2 !== "" && val3 !== "") {
            if (val1 == val2 && val2 == val3) {
                console.log("winner");
                const firstO = localStorage.getItem('first-name');
                const secX = localStorage.getItem('second-name');


                let hide = document.querySelector('.hide');
                let list = hide.classList
                list.remove('hide');
                console.log(hide);
                if (val1 == 'O') {
                    let winner = document.querySelector('.winheading');
                    winner.innerText = winner.innerText + ` Wuhooo Congratulations ${firstO} You Won The Game`
                    localStorage.removeItem('first-name');
                    localStorage.removeItem('second-name');
                    disable()
                }
                else {
                    let winner = document.querySelector('.winheading');
                    winner.innerText = winner.innerText + ` Wuhooo Congratulations ${secX} You Won The Game`
                    localStorage.removeItem('first-name');
                    localStorage.removeItem('second-name');
                    disable()
                }
            }
        }
    })
}





function disable() {

    for (e of boxes) {
    e.disabled=true;
    }
};
const enable=()=>{
    for( let e of boxes){
        e.disabled=false;
        e.innerText=" ";
    }
};





