
document.addEventListener("DOMContentLoaded", function() {

  
    const nomePacienteSpan = document.getElementById("nome-paciente");


    const nomeSalvo = localStorage.getItem("nomeUsuarioLogado");

    if (nomeSalvo) {

        nomePacienteSpan.textContent = nomeSalvo;
    } else {

        nomePacienteSpan.textContent = "Paciente";
    }


    const logoutButton = document.querySelector(".btn-logout");

    if (logoutButton) {
        logoutButton.addEventListener("click", function() {

            localStorage.removeItem("nomeUsuarioLogado");

        });
    }
});