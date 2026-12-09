
function jawaban(benar) {
    const hasil = document.getElementById("hasil");

    if (benar) {
        hasil.textContent =
            "Benar! Kita harus membantu korban dan melaporkan kejadian kepada orang yang dipercaya.";
        hasil.style.color = "green";
    } else {
        hasil.textContent =
            "Jawaban kurang tepat. Jangan ikut melakukan perundungan!";
        hasil.style.color = "red";
    }
}
