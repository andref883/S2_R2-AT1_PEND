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
    li.className = "list-group-item d-flex align-items-center justify-content-between";

    const div = document.createElement("div");
    div.className = "d-flex align-items-center";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "form-check-input me-2";

    const span = document.createElement("span");
    span.textContent = texto;

    checkbox.addEventListener("change", function(){

        if(checkbox.checked){
            span.style.textDecoration = "line-through";
            span.style.color = "gray";
        }else{
            span.style.textDecoration = "none";
            span.style.color = "black";
        }

    });

    const btnRemover = document.createElement("button");
    btnRemover.textContent = "Remover";
    btnRemover.className = "btn btn-danger btn-sm";

    btnRemover.addEventListener("click", function(){

        lista.removeChild(li);

    });

    div.appendChild(checkbox);
    div.appendChild(span);

    li.appendChild(div);
    li.appendChild(btnRemover);

    lista.appendChild(li);

    input.value = "";

    mensagem.textContent = "Tarefa adicionada!";
    mensagem.className = "text-success";

});