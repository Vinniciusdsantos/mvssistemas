
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
});

function calcularOrcamento() {
    const valor = document.getElementById("servico").value;
    document.getElementById("resultadoOrcamento").innerText = "Valor estimado: R$ " + parseFloat(valor).toFixed(2);
    const link = "https://wa.me/SEUNUMERO?text=Olá! Gostaria de um orçamento para o serviço de valor R$ " + parseFloat(valor).toFixed(2);
    document.getElementById("botaoWhatsApp").href = link;
}
