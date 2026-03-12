const botao = document.getElementById("btnMostrar");

botao.addEventListener("click", function(){

    const nome = document.getElementById("inputNome").value;

    const mensagem = document.getElementById("mensagem");

    mensagem.textContent = "Olá " + nome + ", seja bem-vindo!";

});