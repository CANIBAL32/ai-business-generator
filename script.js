const btn = document.getElementById('generateBtn');
const input = document.getElementById('userInput');
const responseText = document.getElementById('aiResponse');
const resultContainer = document.getElementById('resultContainer');
const loader = document.getElementById('loader');

const templates = [
    "Una plataforma de suscripción para [TEMA] usando realidad aumentada.",
    "Un servicio de consultoría basado en datos sobre [TEMA] para pequeñas empresas.",
    "Una app móvil que conecta a expertos en [TEMA] con principiantes mediante videollamadas.",
    "Un e-commerce ecológico especializado únicamente en productos de [TEMA] sostenibles."
];

btn.addEventListener('click', () => {
    const topic = input.value.trim();
    if (topic === "") return alert("Escribe un tema");

    // Mostrar carga
    resultContainer.classList.remove('hidden');
    loader.style.display = "block";
    responseText.innerText = "La IA está pensando...";

    // Simular retraso de procesamiento de IA
    setTimeout(() => {
        loader.style.display = "none";
        const randomTemplate = templates[Math.floor(Math.random() * templates.length)];
        const finalIdea = randomTemplate.replace("[TEMA]", topic);
        responseText.innerText = finalIdea;
    }, 2000);
});