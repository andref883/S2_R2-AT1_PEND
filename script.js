const btnAdicionar = document.getElementById("btnAdicionar");

btnAdicionar.addEventListener("click", function(){

    const input = document.getElementById("inputTarefa");
    const lista = document.getElementById("listaTarefas");
    const mensagem = document.getElementById("mensagem");

    const texto = input.value.trim();

    if(texto === ""){

        mensagem.textContent = "Tarefa vazia!";
        mensagem.className = "text-danger";

        return;
    }

    const li = document.createElement("li");

    li.className = "list-group-item";

    li.textContent = texto;

    lista.appendChild(li);

    input.value = "";


    mensagem.textContent = "Tarefa adicionada com sucesso!";
    mensagem.className = "text-success";

});