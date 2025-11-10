
document.addEventListener("DOMContentLoaded", function() {

 
    const cadastroForm = document.getElementById("cadastro-form");

 
    cadastroForm.addEventListener("submit", function(evento) {

      
        evento.preventDefault(); 

   
        const nome = document.getElementById("nome").value;
        const email = document.getElementById("email").value;
        const cpf = document.getElementById("cpf").value;
        const password = document.getElementById("password").value;

        if (nome === "" || email === "" || cpf === "" || password === "") {
            alert("Por favor, preencha todos os campos obrigatórios.");
        } else {

 
            localStorage.setItem("nomeUsuarioLogado", nome);
    

            alert("Cadastro realizado com sucesso! Você será redirecionado para a tela de login.");

            window.location.href = "index.html";
        }
    });
});