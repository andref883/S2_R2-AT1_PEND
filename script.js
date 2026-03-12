const input = document.getElementById("inputItem");
const botao = document.getElementById("btnAdicionar");
const lista = document.getElementById("lista");
const mensagem = document.getElementById("mensagem");

function adicionarItem(){

    const texto = input.value.trim();

    if(texto === ""){

        mensagem.textContent = "Digite um item!";
        mensagem.className = "text-danger";

        return;
    }

    const li = document.createElement("li");

    li.className = "list-group-item";

    li.textContent = texto;

    lista.appendChild(li);

    input.value = "";

    mensagem.textContent = "Item adicionado!";
    mensagem.className = "text-success";

}

botao.addEventListener("click", adicionarItem);

input.addEventListener("keypress", function(e){

    if(e.key === "Enter"){
        adicionarItem();
    }

});