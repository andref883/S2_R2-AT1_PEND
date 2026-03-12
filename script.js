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

    li.className = "list-group-item d-flex justify-content-between align-items-center";

    const span = document.createElement("span");
    span.textContent = texto;

    const btnRemover = document.createElement("button");
    btnRemover.textContent = "Remover";
    btnRemover.className = "btn btn-danger btn-sm";

    btnRemover.addEventListener("click", function(){

        lista.removeChild(li);

    });

    li.appendChild(span);
    li.appendChild(btnRemover);

    lista.appendChild(li);

    input.value = "";

    mensagem.textContent = "Tarefa adicionada!";
    mensagem.className = "text-success";

});