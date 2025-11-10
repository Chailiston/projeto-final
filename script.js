
document.addEventListener("DOMContentLoaded", function() {

  
    const loginForm = document.getElementById("login-form");


    loginForm.addEventListener("submit", function(evento) {


        evento.preventDefault(); 

     
        const username = document.getElementById("username").value; 
        const password = document.getElementById("password").value;

      
        if (username === "" || password === "") {
            alert("Por favor, preencha o usuário e a senha.");
        } else {

       
            localStorage.setItem("nomeUsuarioLogado", username);
         

            
            alert("Login realizado com sucesso! Redirecionando...");

     
            window.location.href = "home.html";
        }
    });
});