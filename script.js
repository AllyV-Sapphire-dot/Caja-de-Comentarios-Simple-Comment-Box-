// 1. Elementos del DOM
const commentForm = document.getElementById('comment-form');
const commentInput = document.getElementById('comment-input');
const commentsContainer = document.getElementById('comments-container');

// 2. Escucha el evento Submit del Formulario
commentForm.addEventListener('submit', (event) => {
    event.preventDefault(); // Previene recarga de página

    const text = commentInput.value.trim();
    if (text === "") return;

    // Quitar el texto de lista vacía
    const noComments = commentsContainer.querySelector('.no-comments');
    if (noComments) noComments.remove();

    // 3. Crear Fecha y Hora Mágica
    const ahora = new Date();
    const opcionesFecha = { year: 'numeric', month: 'short', day: 'numeric' };
    const opcionesHora = { hour: '2-digit', minute: '2-digit' };
    
    const fechaFormateada = `${ahora.toLocaleDateString('es-ES', opcionesFecha)} - ${ahora.toLocaleTimeString('es-ES', opcionesHora)}`;
    const isoString = ahora.toISOString();

    // 4. Crear el elemento <article> de la nota
    const commentCard = document.createElement('article');
    commentCard.classList.add('comment-card');

    // Inyectar HTML Interno semántico con cursiva
    commentCard.innerHTML = `
        <p class="comment-text">${text}</p>
        <footer class="comment-footer">
            <time class="comment-date" datetime="${isoString}">⏱️ ${fechaFormateada}</time>
        </footer>
        <button class="btn-delete" type="button" aria-label="Eliminar comentario">✕</button>
    `;

    // 5. Agregar el Evento para eliminar esta nota específica
    const deleteBtn = commentCard.querySelector('.btn-delete');
    deleteBtn.addEventListener('click', () => {
        commentCard.remove();
        
        // Si ya no quedan notas, restaurar el mensaje lindo por defecto
        if (commentsContainer.children.length === 0) {
            commentsContainer.innerHTML = '<p class="no-comments">Nadie ha escrito aún... ¡Sé la primera persona! 💕</p>';
        }
    });

    // 6. Colocar la nota arriba del todo (Prepend)
    commentsContainer.prepend(commentCard);

    // 7. Resetear cuadro de texto y enfocar
    commentForm.reset();
    commentInput.focus();
});