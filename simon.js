let gameseq = [];
let userseq=[];

let highscore = Number(localStorage.getItem("highscore")) || 0;



let btns = ["yellow","red","purple","green"];

let started = false;
let level = 0;

let h3 = document.querySelector("h3");

document.addEventListener("keypress",function(){
    if(started==false){
        console.log("game started");
        started = true;

        levelUp();
    }
});

function btnflash(btn){
    btn.classList.add("flash");
    setTimeout(function (){
      btn.classList.remove("flash");
    },250);
}

function userflash(btn){
    btn.classList.add("userflash");
    setTimeout(function (){
      btn.classList.remove("userflash");
    },250);
}

function levelUp() {
  userseq = [];
  level++;
  h3.innerText = `Level ${level}`; 

  let randIdx = Math.floor(Math.random()*3);
  let randcolor = btns[randIdx];
  let  randbtn = document.querySelector(`.${randcolor}`);
  gameseq.push(randcolor);
  console.log(gameseq);
  btnflash(randbtn);
  
  
}

function hghscore(){
 let h2 = document.querySelector("h2");
 
 if(level > highscore ){
  highscore = level ;
  h2.innerText = `congratulation you made new high score ${highscore}`;
  
}else {
  h2.innerText = `High Score : ${highscore}`;
}
}

function checkans(idx){
  if(userseq[idx]==gameseq[idx]){
    if(userseq.length==gameseq.length){
      setTimeout(levelUp,1000);
    }
  }else{
    h3.innerHTML = `Game over ! Your score was <b>${level}</b> <br>  press any key to start .`
    document.querySelector("body").style.backgroundColor="red";
    setTimeout(function (){
    document.querySelector("body").style.backgroundColor="white";
    },150); 
     hghscore();
    reset();

  }
}

function btnpress() {
  
let btn = this;
userflash(btn);

usercolor = btn.getAttribute("id");
userseq.push(usercolor);

checkans(userseq.length-1);
}

let allbtns = document.querySelectorAll(".btn");
for(btn of allbtns){
  btn.addEventListener("click",btnpress);
}

function reset(){
  started = false ;
  gameseq = [];
  userseq = [];
  level = 0;
}
