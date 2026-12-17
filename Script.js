
function tesSuara() {

    const status = document.getElementById("status");

    if (!window.speechSynthesis) {
        status.innerText = "Browser tidak mendukung suara.";
        return;
    }

    const synth = window.speechSynthesis;

    synth.cancel();
    synth.resume();

    const ucapan = new SpeechSynthesisUtterance(
        "Halo. Tes suara berhasil. Aplikasi informasi suhu siap digunakan."
    );

    ucapan.lang = "id-ID";
    ucapan.volume = 1;
    ucapan.rate = 0.85;
    ucapan.pitch = 1;

    ucapan.onstart = function() {
        status.innerText = "Suara sedang diputar...";
    };

    ucapan.onend = function() {
        status.innerText = "Tes suara selesai.";
    };

    ucapan.onerror = function(event) {
        status.innerText = "Kesalahan suara: " + event.error;
    };

    synth.speak(ucapan);
}
