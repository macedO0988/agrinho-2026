// Aguarda o carregamento do DOM para inicializar os seletores e listeners
document.addEventListener("DOMContentLoaded", () => {
    
    /* ==========================================================================
       LÓGICA DO ACCORDION EXPANSÍVEL
       ========================================================================== */
    const accordionHeaders = document.querySelectorAll(".accordion-header");
    
    accordionHeaders.forEach(header => {
        header.addEventListener("click", function() {
            const item = this.parentElement;
            
            // Fecha outros itens abertos para manter comportamento limpo
            document.querySelectorAll(".accordion-item").forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove("active");
                }
            });
            
            // Alterna o estado do item atual
            item.classList.toggle("active");
        });
    });

    /* ==========================================================================
       LÓGICA DO FORMULÁRIO DE INSCRIÇÃO
       ========================================================================== */
    const cadastroForm = document.getElementById("cadastro-seminario");
    if (cadastroForm) {
        cadastroForm.addEventListener("submit", (e) => {
            e.preventDefault(); // Impede o recarregamento assíncrono da página
            const nome = document.getElementById("nome").value;
            alert(`Parabéns, ${nome}! Sua inscrição no seminário on-line da AgroFuturo foi confirmada com sucesso.`);
            cadastroForm.reset();
        });
    }

    /* ==========================================================================
       SISTEMA DE COMENTÁRIOS DO LEITOR
       ========================================================================== */
    const commentForm = document.getElementById("comment-form");
    const commentList = document.getElementById("comments-list");
    
    if (commentForm && commentList) {
        commentForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const text = document.getElementById("txt-comment").value;
            
            const commentDiv = document.createElement("div");
            commentDiv.classList.add("comment-item");
            commentDiv.innerHTML = `<p style="margin:0;"><strong>Leitor:</strong> ${text}</p>`;
            
            commentList.prepend(commentDiv);
            document.getElementById("txt-comment").value = "";
        });
    }

    /* ==========================================================================
       API DE ACESSIBILIDADE E CONTROLE DE INTERFACE
       ========================================================================== */
    const rootHtml = document.documentElement;
    
    // Controles de Tamanho de Fonte
    document.getElementById("btn-aumentar").addEventListener("click", () => {
        rootHtml.classList.remove("fonte-pequena");
        rootHtml.classList.add("fonte-grande");
    });
    
    document.getElementById("btn-diminuir").addEventListener("click", () => {
        rootHtml.classList.remove("fonte-grande");
        rootHtml.classList.add("fonte-pequena");
    });

    // Alternador de Modo Claro/Escuro
    document.getElementById("btn-tema").addEventListener("click", () => {
        document.body.classList.toggle("light-mode");
    });

    // Funcionalidade de Leitura por Voz (SpeechSynthesis API)
    const btnVoz = document.getElementById("btn-voz");
    const btnPararVoz = document.getElementById("btn-parar-voz");
    let somUterance = null;

    btnVoz.addEventListener("click", () => {
        // Alvo de extração: lê apenas os textos informativos da tag <main>
        const contentSection = document.querySelector(".content-section");
        if (!contentSection) return;

        // Limpa elementos de interação ou scripts textuais para não poluir a leitura por voz
        const textoParaLer = contentSection.innerText;

        // Cancela leituras anteriores em andamento
        window.speechSynthesis.cancel();

        somUterance = new SpeechSynthesisUtterance(textoParaLer);
        somUterance.lang = "pt-BR";

        somUterance.onstart = () => {
            btnPararVoz.disabled = false;
            btnVoz.innerText = "🗣️ Lendo...";
        };

        somUterance.onend = () => {
            btnPararVoz.disabled = true;
            btnVoz.innerText = "🔊 Ler";
        };

        window.speechSynthesis.speak(somUterance);
    });

    btnPararVoz.addEventListener("click", () => {
        window.speechSynthesis.cancel();
        btnPararVoz.disabled = true;
        btnVoz.innerText = "🔊 Ler";
    });
});