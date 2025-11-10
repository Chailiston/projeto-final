
document.addEventListener("DOMContentLoaded", function() {

    const medicosPorEspecialidade = {
        cardiologia: ["Dr. André Silva", "Dra. Beatriz Costa"],
        clinico_geral: ["Dr. Carlos Souza", "Dra. Daniela Lima"],
        dermatologia: ["Dra. Elisa Fernandes"],
        ortopedia: ["Dr. Fernando Moreira", "Dra. Gabriela Alves"]
    };


    const selectEspecialidade = document.getElementById("especialidade");
    const selectMedico = document.getElementById("medico");
    const formAgendamento = document.getElementById("agendamento-form");


    const comprovanteDiv = document.getElementById("comprovante");
    const inputDataHora = document.getElementById("data_consulta");


    const compEspecialidade = document.getElementById("comp-especialidade");
    const compMedico = document.getElementById("comp-medico");
    const compDataHora = document.getElementById("comp-data-hora");




    selectEspecialidade.addEventListener("change", function() {
        const especialidadeSelecionada = selectEspecialidade.value;
        selectMedico.innerHTML = '<option value="">Selecione...</option>';

        if (especialidadeSelecionada && medicosPorEspecialidade[especialidadeSelecionada]) {
            selectMedico.disabled = false;
            const medicos = medicosPorEspecialidade[especialidadeSelecionada];
            medicos.forEach(function(medico) {
                const option = document.createElement("option");
                option.value = medico; 
                option.textContent = medico;
                selectMedico.appendChild(option);
            });
        } else {
            selectMedico.disabled = true;
            selectMedico.innerHTML = '<option value="">Selecione uma especialidade primeiro...</option>';
        }
    });


    formAgendamento.addEventListener("submit", function(evento) {
        evento.preventDefault(); 

 
        const especialidadeTexto = selectEspecialidade.options[selectEspecialidade.selectedIndex].text;
        const medicoTexto = selectMedico.options[selectMedico.selectedIndex].text;

   
        const dataHoraValor = new Date(inputDataHora.value);
        const dataFormatada = new Intl.DateTimeFormat('pt-BR', {
            dateStyle: 'full',
            timeStyle: 'short'
        }).format(dataHoraValor);

        
        compEspecialidade.textContent = especialidadeTexto;
        compMedico.textContent = medicoTexto;
        compDataHora.textContent = dataFormatada;

       
        formAgendamento.classList.add("hidden"); 
        comprovanteDiv.classList.remove("hidden");
    });

});