  const imagenes = document.querySelectorAll(".carrusel img");
    const puntos = document.querySelectorAll(".indicadores button");

    let imagenCentral = 1;

    function actualizarCarrusel() {
        imagenes.forEach((imagen, i) => {
            imagen.classList.remove("central", "izquierda", "derecha");

            if (i === imagenCentral) {
                imagen.classList.add("central");
            } else if (i === (imagenCentral + 1) % 3) {
                imagen.classList.add("derecha");
            } else {
                imagen.classList.add("izquierda");
            }
        });

        puntos.forEach((punto, i) => {
            punto.classList.toggle("activo", i === imagenCentral);
        });
    }

    function cambiarCarrusel() {
        imagenCentral = (imagenCentral + 1) % 3;
        actualizarCarrusel();
    }

    imagenes.forEach((imagen, i) => {
        imagen.addEventListener("click", () => {
            imagenCentral = i;
            actualizarCarrusel();
        });
    });

    puntos.forEach((punto, i) => {
        punto.addEventListener("click", () => {
            imagenCentral = i;
            actualizarCarrusel();
        });
    });

    setInterval(cambiarCarrusel, 5000);