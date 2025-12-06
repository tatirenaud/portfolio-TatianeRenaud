document.getElementById("formContato").addEventListener("submit", function(e){
    e.preventDefault();

    let nome = document.getElementById("nome").value.trim();
    let email = document.getElementById("email").value.trim();
    let mensagem = document.getElementById("mensagem").value.trim();
    let retorno = document.getElementById("retorno");

    if(nome === "" || email === "" || mensagem === ""){
        retorno.innerText = "Preencha todos os campos.";
        retorno.style.color = "red";
        return;
    }

    if(!email.includes("@") || !email.includes(".")){
        retorno.innerText = "E-mail inválido.";
        retorno.style.color = "red";
        return;
    }

    retorno.innerText = "Mensagem enviada com sucesso!";
    retorno.style.color = "green";

    document.getElementById("formContato").reset();
});
