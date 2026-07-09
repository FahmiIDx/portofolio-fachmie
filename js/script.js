/**
 * JavaScript Scroll Reveal Animation — Fachmie Digital Portfolio
 */
document.addEventListener("DOMContentLoaded", () => {
    const animatedElements = document.querySelectorAll(".reveal-element");

    // Konfigurasi observer: Animasi terpicu jika elemen muncul 15% di layar
    const observerOptions = {
        root: null,
        threshold: 0.15,
        rootMargin: "0px"
    };

    const elementObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Tambahkan kelas active untuk memicu transisi CSS
                entry.target.classList.add("active");
                // Hentikan observasi pada elemen ini agar animasi hanya berjalan sekali
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Daftarkan semua elemen berkelas .reveal-element ke dalam observer
    animatedElements.forEach(element => {
        elementObserver.observe(element);
    });
});