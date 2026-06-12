let pontos = 0;

function verificar(tipo, resposta){

let correta = 0;

if(tipo === "vacas"){
correta = 4;
}

if(tipo === "garrafas"){
correta = 6;
}

if(tipo === "passaros"){
correta = 5;
}

if(resposta === correta){

alert("Parabéns! Você acertou.");

pontos++;

document.getElementById("pontos").innerHTML = pontos;

}else{

alert("Resposta incorreta. Tente novamente.");

}

}
