const caixa = document.querySelector("#caixa-magica");

let tamanho = 300;

document.addEventListener("keydown", function(event){

    let tecla = event.key.toLowerCase();

    caixa.innerText = event.key;

    // vermelho
    if(tecla === "r"){
        caixa.style.backgroundColor = "red";
    }

    // azul
    if(tecla === "b"){
        caixa.style.backgroundColor = "blue";
    }

    // verde
    if(tecla === "g"){
        caixa.style.backgroundColor = "green";
    }

    // branco
    if(tecla === "w"){
        caixa.style.backgroundColor = "white";
    }

    // amarelo
    if(tecla === "y"){
        caixa.style.backgroundColor = "yellow";
    }

    // roxo
    if(tecla === "p"){
        caixa.style.backgroundColor = "purple";
    }

    // aumenta tamanho
    if(event.key === "Enter"){
        tamanho += 50;

        caixa.style.width = tamanho + "px";
        caixa.style.height = tamanho + "px";
    }

    // diminui tamanho
    if(event.key === "-" && tamanho > 100){
        tamanho -= 50;

        caixa.style.width = tamanho + "px";
        caixa.style.height = tamanho + "px";
    }

    // apaga texto
    if(event.key === "Backspace"){
        event.preventDefault();
        caixa.innerText = "";
    }

});