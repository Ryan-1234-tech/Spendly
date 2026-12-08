// main.js — students will add JavaScript here as features are built

// "See how it works" video modal (landing page)
const videoModal = document.getElementById("video-modal");

if (videoModal) {
    const holder = videoModal.querySelector(".lp-modal-video");
    const closeButton = videoModal.querySelector(".lp-modal-close");
    let pressedBackdrop = false;

    document.getElementById("video-open").addEventListener("click", () => {
        // A new iframe each time, so playback always starts from the beginning
        const iframe = document.createElement("iframe");
        iframe.title = "YouTube video: how to track your spending";
        iframe.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
        iframe.allowFullscreen = true;
        iframe.referrerPolicy = "strict-origin-when-cross-origin";
        iframe.src = videoModal.dataset.videoSrc;
        holder.replaceChildren(iframe);

        videoModal.showModal();
        closeButton.focus();
    });

    closeButton.addEventListener("click", () => videoModal.close());

    // The dialog itself is only the target when the backdrop is clicked.
    // Checking mousedown too stops a drag from inside closing the modal.
    videoModal.addEventListener("mousedown", (event) => {
        pressedBackdrop = event.target === videoModal;
    });
    videoModal.addEventListener("click", (event) => {
        if (pressedBackdrop && event.target === videoModal) videoModal.close();
    });

    // Fires for the close button, backdrop and Escape: removing the iframe stops audio
    videoModal.addEventListener("close", () => holder.replaceChildren());
}
