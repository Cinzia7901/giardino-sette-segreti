const passwordCorretta = "BALCONE";

function controllaPassword() {

    const password = document
        .getElementById("password")
        .value
        .trim()
        .toUpperCase();

    const errore = document.getElementById("errore");
    const login = document.getElementById("login");
    const missione = document.getElementById("missione");
    const sigillo = document.getElementById("sigillo");

    if(password === passwordCorretta){

        errore.innerHTML = "";

        sigillo.classList.add("attivo");

        setTimeout(function(){

            login.style.display="none";

            missione.style.display="block";

        },900);

    }

    else{

        errore.innerHTML="La Parola Custodita non è corretta.";

    }

}

const audio=document.getElementById("audio");

const playButton=document.getElementById("playButton");

const fine=document.getElementById("fine");

playButton.addEventListener("click",function(){

    playButton.disabled=true;

    audio.play();

});

audio.addEventListener("ended",function(){

    fine.style.display="block";

    playButton.innerHTML="✔ Messaggio ascoltato";

});