const input = document.querySelector("#numero-chute");
const botao = document.querySelector("#tentar");
let numeroSecreto = Math.floor(Math.random() * 100) + 1;
let chances = 5;

function comparar() {

    chances--;
    document.getElementById("chances").innerText = chances;

    let mensagem = "";

    const valor = Number(input.value);
    const diferenca = Math.abs(valor - numeroSecreto);

    if(input > 100 || input < 0) {
        document.getElementById("resposta").innerText = "Digite um número entre 0 e 100";
        alert("Por favor, digite um número entre 0 e 100");
    }
    else {

        if(valor == numeroSecreto){
            document.getElementById("resposta").innerText = "Parabéns, você acertou!!!";
            alert("PARABÉNS, você acertou!!!!!🎉🎉");
            acabar();
        }
        else{
            if(valor > numeroSecreto){
                mensagem = "Seu número é maior, ";
            } else {
                mensagem = "Seu número é menor, ";
            } 
            
            if (diferenca >= 50) {
                mensagem += "e você está MUITO longe";
            } else if (diferenca >= 25) {
                mensagem += "e você está longe";
            } else if (diferenca > 10) {
                mensagem += "e você está próximo";
            } else {
                mensagem += "e você está MUITO perto";
            }
            document.getElementById("resposta").innerText = mensagem;
        }
    }   
    input.value = ('');

    if(chances == 0){
        alert("Acabaram as suas chances!, um novo número será escolhido.");
        acabar();
    }
}

function acabar(){
    numeroSecreto = Math.floor(Math.random() * 100) + 1;
    chances = 5;
    document.getElementById("chances").innerText = chances;
    input.value = ('');
    document.getElementById("resposta").innerText = "!";
}
    
