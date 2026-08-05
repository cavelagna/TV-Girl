let audio = null;
let currentButton = null;

function resetButton(button) {
    if (!button) return;
    button.textContent = "▶";
    button.classList.remove("playing");
    button.setAttribute("aria-pressed", "false");
}

function setPlayingButton(button) {
    if (!button) return;
    button.textContent = "⏸";
    button.classList.add("playing");
    button.setAttribute("aria-pressed", "true");
}

document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".play-btn").forEach((button) => {
        button.addEventListener("click", async () => {
            const music = button.dataset.music;
            if (!music) return;

            if (currentButton === button && audio) {
                if (!audio.paused) {
                    audio.pause();
                    resetButton(button);
                    currentButton = null;
                    return;
                }

                try {
                    await audio.play();
                    setPlayingButton(button);
                } catch (error) {
                    console.error("Erro ao retomar a música:", error);
                    resetButton(button);
                    currentButton = null;
                    audio = null;
                }
                return;
            }

            if (currentButton && currentButton !== button) {
                resetButton(currentButton);
            }

            if (audio) {
                audio.pause();
                audio.currentTime = 0;
            }

            const nextAudio = new Audio(music);
            audio = nextAudio;

            nextAudio.addEventListener("ended", () => {
                resetButton(button);
                if (currentButton === button) {
                    currentButton = null;
                }
            });

            try {
                await nextAudio.play();
                setPlayingButton(button);
                currentButton = button;
            } catch (error) {
                console.error("Não foi possível reproduzir a música:", error);
                resetButton(button);
                currentButton = null;
                audio = null;
            }
        });
    });
});