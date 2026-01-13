let randomNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;
let maxattempts = 10;
let prevoiusguess = [];

function checkguess(){
    let userguess = Number(document.getElementById('guessfield').value);
    if(attempts >= maxattempts){
        document.getElementById('result').innerHTML = "!!!Game over!!!";
        return;
      }
    attempts++;
    prevoiusguess.push(userguess);

    document.getElementById('previous').innerHTML =
    "previous guess:" + prevoiusguess.join(", ");

    if(userguess === randomNumber){
        document.getElementById('result').innerHTML =
        "!!!you have guessed the correct number!!!";
        document.getElementById('hint').innerHTML = "";
        return;
    }
    document.getElementById('result').innerHTML =
    "!!! wrong Number !!!";
    if(userguess < randomNumber){
        document.getElementById('hint').innerHTML = 
        "!!!last guess was to low!!!";
    }
    else{
        document.getElementById('hint').innerHTML =
        "!!!last guess was to high!!!";
    }
    if (attempts === maxattempts) {
        document.getElementById('result').innerHTML =
        `game over! the number was ${randomnumber}`;
    }
}
    function restart(){
        randomNumber = Math.floor(Math.random() * 100) + 1;
        attempts = 0;
        prevoiusguess = []; 

        document.getElementById('guessfield').innerHTML = "";
        document.getElementById('previous').innerHTML = "";
        document.getElementById('result').innerHTML = "";
        document.getElementById('hint').innerHTML = "";
  }

