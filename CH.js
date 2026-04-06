function togglePlay(audioId, btn) {
    const targetAudio = document.getElementById(audioId);
    const allAudios = document.querySelectorAll('audio');
    const allButtons = document.querySelectorAll('.play-btn');

    if (!targetAudio.paused) {
        targetAudio.pause();
        updateButton(btn, false);
    } else {
        // Matikan semua lagu lain dulu
        allAudios.forEach((audio, index) => {
            audio.pause();
            audio.currentTime = 0;
            updateButton(allButtons[index], false);
        });

        // Putar yang dipilih
        targetAudio.play().catch(e => {
            console.error("Gagal putar! Cek nama file di folder.", e);
            alert("File audio tidak ditemukan! Pastikan nama file di kode dan folder sama persis.");
        });
        updateButton(btn, true);
    }
}

function updateButton(btn, isPlaying) {
    if(!btn) return;
    const icon = btn.querySelector('.icon');
    const text = btn.querySelector('.text');
    if (isPlaying) {
        btn.style.background = "#e74c3c";
        icon.innerText = "⏸";
        text.innerText = "Berhenti";
    } else {
        btn.style.background = "#f2b705";
        icon.innerText = "▶";
        text.innerText = "Putar Lagu";
    }
}