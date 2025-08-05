const uscores=document.getElementById("uscore")
const cscores=document.getElementById("cscore")
const rest=document.getElementById("res")
var ucount=0
var ccount=0
var result=" ";
function uwins(){
    if(ucount==10){
        result="User Wins"
        rest.innerHTML="result"
        alert("User Wins");
        time();
    }
}
function cwins()
{
    if(ccount==10){
        result="Computer Wins"
        rest.innerHTML="result"
        alert("Computer Wins");
        time();
    }
}
function time(){
    setTimeout(() => {
        result=0;
        ccount=0;
        ucount=0;
        cscores.innerHTML=ccount;
        uscores.innerHTML=ucount;
        rest.innerHTML=result
    },5000);
}
function rock(){
    const num=(Math.round(Math.random()*100))
    let computer=" "
    if(num>=0 && num<=33){
        computer="Rock"
    }
    else if(num>=34 && num<=66){
        computer="Paper"
    }
    else{
        computer="Scissor"
    }
    console.log(computer)
    var result=" ";
    if(computer==="Rock")
        result="Tie"
    else if(computer==="Paper"){
        result="Lose"
        ccount++;
        cscores.innerHTML=ccount;
        cwins();
    }
    else{
        result="Win"
        ucount++;
        uscores.innerHTML=ucount;
        uwins();
    }
    rest.innerHTML=result
}
function paper(){
    const num=(Math.round(Math.random()*100))
    let computer=" "
    if(num>=0 && num<=33){
        computer="Rock"
    }
    else if(num>=34 && num<=66){
        computer="Paper"
    }
    else{
        computer="Scissor"
    }
    console.log(computer)
    var result=" ";
    if(computer==="Rock"){
        result="Win"
        ucount++;
        uscores.innerHTML=ucount;
        uwins();
    }
    else if(computer==="Paper")
        result="Tie"
    else{
        result="Lose"
        ccount++;
        cscores.innerHTML=ccount;
        cwins();
    }
    rest.innerHTML=result
}
function scissor(){
    const num=(Math.round(Math.random()*100))
    let computer=" "
    if(num>=0 && num<=33){
        computer="Rock"
    }
    else if(num>=34 && num<=66){
        computer="Paper"
    }
    else{
        computer="Scissor"
    }
    console.log(computer)
    var result=" ";
    if(computer==="Rock"){
        result="Lose"
        ccount++;
        cscores.innerHTML=ccount;
        cwins();
    }
    else if(computer==="Paper"){
        result="Win"
        ucount++;
        uscores.innerHTML=ucount;
        uwins();
    }
    else
        result="Tie"
    rest.innerHTML=result
}