let boxes=document.querySelectorAll(".box");
let reset=document.querySelector("#reset-button");
let newgamebutton=document.querySelector("#new-button");
let msgContainer=document.querySelector(".Msg-container");
let Msg=document.querySelector("#Msg");

let turnO=true;

const winpattern=[[0,1,2],[0,3,6],[0,4,8],[1,4,7],[2,5,8],[2,4,6],[3,4,5],[6,7,8]];

boxes.forEach((box)=>{
box.addEventListener("click",() =>{
console.log("Box was clicked");
//player O
if(turnO){
box.innerText="O";
turnO=false;
}
else{
    //Player X
box.innerText="X";
turnO=true;
}
box.disabled=true;
check_Winner();
});
});

const enableBoxes=()=>{
for(let box of boxes){
box.disabled=false;
box.innerText="";
}
}

const disableBoxes=()=>{
for(let box of boxes){
box.disabled=true;
}
}

const show_Winner=(winner)=>{
Msg.innerText=`Congratulations,Winner is ${winner}`;
msgContainer.classList.remove("hide");
disableBoxes();
}

const check_Winner=()=>{
for (let pattern of winpattern){
let pos1Val=boxes[pattern[0]].innerText;
let pos2Val=boxes[pattern[1]].innerText;
let pos3Val=boxes[pattern[2]].innerText;

if(pos1Val!="" && pos2Val!="" && pos3Val!=""){
    if(pos1Val===pos2Val  && pos2Val===pos3Val){
    console.log("Yes!!! You are Winner",pos1Val);
    show_Winner(pos1Val);
    }
}
}
};

const resetGame=()=>{
turnO =true;
enableBoxes();
msgContainer.classList.add("hide");
}

newgamebutton.addEventListener("click",resetGame);
reset.addEventListener("click",resetGame);
