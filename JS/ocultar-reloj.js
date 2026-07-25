const cronometro = document.getElementById("cronometro-fijo");
const zonaCronometro = document.getElementById("zona-cronometro");

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                cronometro.classList.add("visible");
            } else {
                cronometro.classList.remove("visible");
            }
        });
    },
    {
        threshold: 0.1
    }
);

observer.observe(zonaCronometro);