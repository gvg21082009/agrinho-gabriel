// Formulário de envio
document.getElementById("envioForm").addEventListener("submit", function(e) {
    e.preventDefault();
    const feedback = document.getElementById("feedback");
    feedback.textContent = "Obrigado por enviar sua participação!";
    this.reset();
});

// Quiz educativo
const respostas = document.querySelectorAll(".resposta");
const resultado = document.getElementById("resultado");

respostas.forEach(btn => {
    btn.addEventListener("click", () => {
        if (btn.textContent === "Respeito") {
            resultado.textContent = "Correto! O Agrinho promove valores como respeito e cidadania.";
        } else {
            resultado.textContent = "Ops! Tente novamente.";
        }
    });
});