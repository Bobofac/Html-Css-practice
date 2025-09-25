// Animation du texte en arrière-plan
gsap.from(".background-text", {
    opacity: 0,
    scale: 0.8,
    duration: 1.5,
    ease: "power2.out"
});

// Animation de l’image PNG
gsap.from(".center-image", {
    y: 100,
    opacity: 0,
    duration: 1.5,
    ease: "bounce.out",
    delay: 0.5 // Pour laisser le texte apparaître d'abord
});
