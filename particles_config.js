// UPOZORNENIE: Tento kód závisí od knižnice particles.js, ktorá je načítaná cez CDN v index.html.

// Táto funkcia zabezpečí, že sa kód spustí, až keď je načítaná knižnica particles.js
window.onload = function() {
    
    // Spustenie particles.js s konfiguráciou
    particlesJS("particles-js", {
        "particles": {
            "number": {
                "value": 80, // Počet partiklov
                "density": {
                    "enable": true,
                    "value_area": 800
                }
            },
            "color": {
                "value": "#34D399" // Zelená farba partiklov (primary-color)
            },
            "shape": {
                "type": "circle",
                "stroke": {
                    "width": 0,
                    "color": "#000000"
                },
                "polygon": {
                    "nb_sides": 5
                }
            },
            "opacity": {
                "value": 0.5,
                "random": false,
                "anim": {
                    "enable": false,
                    "speed": 1,
                    "opacity_min": 0.1,
                    "sync": false
                }
            },
            "size": {
                "value": 3,
                "random": true,
                "anim": {
                    "enable": false,
                    "speed": 40,
                    "size_min": 0.1,
                    "sync": false
                }
            },
            "line_linked": {
                "enable": true,
                "distance": 150,
                "color": "#059669", // Tmavo-zelené linky (primary-dark)
                "opacity": 0.4,
                "width": 1
            },
            "move": {
                "enable": true,
                "speed": 3, // Rýchlosť pohybu
                "direction": "none",
                "random": false,
                "straight": false,
                "out_mode": "out",
                "bounce": false,
                "attract": {
                    "enable": false,
                    "rotateX": 600,
                    "rotateY": 1200
                }
            }
        },
        "interactivity": {
            "detect_on": "canvas",
            "events": {
                "onhover": {
                    "enable": true,
                    "mode": "grab" // Efekt pri prejdení myšou: partikle sa prichytia
                },
                "onclick": {
                    "enable": true,
                    "mode": "push" // Efekt pri kliknutí: pribudnú partikle
                },
                "resize": true
            },
            "modes": {
                "grab": {
                    "distance": 200,
                    "line_linked": {
                        "opacity": 1
                    }
                },
                "push": {
                    "particles_nb": 4
                }
            }
        },
        "retina_detect": true
    });
};