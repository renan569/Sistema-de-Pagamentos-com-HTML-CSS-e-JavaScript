function abrirChat() {
    const chat = document.getElementById("chat-box");

    if(chat.style.display === "block"){
        chat.style.display = "none";
    } else {
        chat.style.display = "block";
    }
}