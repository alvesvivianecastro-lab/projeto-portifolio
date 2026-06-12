document
.getElementById("formulario")
.addEventListener("submit", function(event){

    let nome =
    document.getElementById("nome").value;

    if(nome.length < 3){

        alert("Nome deve possuir pelo menos 3 letras.");

        event.preventDefault();
    }

});