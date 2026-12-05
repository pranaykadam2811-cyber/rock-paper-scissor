//CHapter 9. Building Game: Stone , Paper and Scissors

// build LOGIC , not syntax !
//ctrl + /  = comment out

// let rockk = document.querySelector("#rock");
// rockk.addEventListener("click", () => {
//   console.log("Rock");
// });

// let paperr = document.querySelector("#paper");
// paperr.addEventListener("click", () => {
//   console.log("paper");
// });

// let scissorr = document.querySelector("#scissor");
// scissorr.addEventListener("click", () => {
//   console.log("scissor");
// });

let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");


choices.forEach((choice) => {   //supervisor forEach , "choice" is a class name of each room(div)
  choice.addEventListener("click", () => { // 3 rooms par guard rakhega
    const userchoice = choice.getAttribute("id");
    playgame(userchoice);  // guard  "playgame" naam ke function ko call karega , "user ne _ ko click kiya hai"
  });
});


const playgame = (userchoice) => {
  console.log ( "userchoice =" , userchoice);
  const compChoice = genCompChoice();
  console.log("Computer choice=", compChoice);

  if(userchoice===compChoice) {
    msg.innerText= `Game draw ho gya ! dono ne ${userchoice} chuna. Phir se khel`;
  } else {
    let userWin = true; //shuru me maan lo user jeeta and comp haar gya
    if (userchoice==="rock") {
      if(compChoice==="paper") {
        userWin=false;
      } else {
        userWin= true;
      }
    } else if ( userchoice ==="paper") {
      if(compChoice==="scissor") {
        userWin = false;
      } else {
        userWin=true;
      }
    } else{
      if(compChoice==="rock") {
        userWin = false;
      } else{
        userWin= true;
      }
    }
   if(userWin===true) {
     userScore++;
     userScorePara.innerText = userScore
     msg.innerText= ` YOU WON !, tere ${userchoice} ne computer ke ${compChoice} ko hara diya. `
     msg.style.backgroundColor = "green";
   } else {
     compScore++;
     compScorePara.innerText = compScore;
     msg.innerText= ` computer won. uske ${compChoice} ne tere ${userchoice} ko hara diya , Try Again!!`
     msg.style.backgroundColor = "red";
   }
  }
}

const msg = document.querySelector("#msg");
const userScorePara= document.querySelector("#userscore");
const compScorePara= document.querySelector("#comp-score");





const genCompChoice = () => {
let options=["rock" , "paper" , "scissor"];
let randIdx= Math.floor(Math.random()*3);
return options[randIdx];
};



