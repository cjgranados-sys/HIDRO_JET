'use strict';

(() => {
    // SI existe .Header, selecciono .HeaderBoton, .Menu y todos los .MenuA.
    // Cuando hago CLICK en .HeaderBoton,
    // .Menu y .HeaderBoton hacen TOGGLE de 'isActive' y actualizan sus aria.
    // Cuando hago CLICK en cualquier .MenuA,
    // .Menu y .HeaderBoton hacen REMOVE de 'isActive' y actualizan sus aria.

    const header = document.querySelector(`.Header`);
    if (!header) return;

    const headerBoton = header.querySelector(`.HeaderBoton`);
    const menu = header.querySelector(`.Menu`);
    const enlacesMenu = header.querySelectorAll(`.MenuA`);
    if (!headerBoton || !menu) return;

    headerBoton.addEventListener(`click`, () => {
        const abierto = menu.classList.toggle(`isActive`);
        headerBoton.classList.toggle(`isActive`, abierto);
        headerBoton.setAttribute(`aria-expanded`, abierto);
        headerBoton.setAttribute(`aria-label`, abierto ? `Cerrar menú` : `Abrir menú`);
    });

    enlacesMenu.forEach((_, i) => {
        enlacesMenu[i].addEventListener(`click`, () => {
            menu.classList.remove(`isActive`);
            headerBoton.classList.remove(`isActive`);
            headerBoton.setAttribute(`aria-expanded`, `false`);
            headerBoton.setAttribute(`aria-label`, `Abrir menú`);
        });
    });
})();


(() => {
    // SI existe .HeroPista, selecciono .HeroVideo.Desktop y .HeroVideo.Mobile.
    // Elijo videoActivo según consultaMobile (max-width: 30rem, sincronizado con CSS)
    // y activo su carga si tiene preload 'none'.
    // Cuando carga loadedmetadata, sincronizo el video con la posición actual del scroll.
    // Cuando hago SCROLL o RESIZE en window, calculo progresoObjetivo de .HeroPista entre 0 y 1.
    // En cada fotograma con requestAnimationFrame, si videoActivo tiene duration
    // y hay movimiento pendiente, suavizo progresoActual y actualizo videoActivo.currentTime.
    // SECCIÓN HECHA CON AYUDA DE IA

    const pista = document.querySelector(`.HeroPista`);
    if (!pista) return;

    const videoDesktop = pista.querySelector(`.HeroVideo.Desktop`);
    const videoMobile = pista.querySelector(`.HeroVideo.Mobile`);
    const consultaMobile = window.matchMedia(`(max-width: 30rem)`);

    let progresoObjetivo = 0;
    let progresoActual = 0;

    const actualizarObjetivo = () => {
        const rect = pista.getBoundingClientRect();
        const recorridoTotal = pista.offsetHeight - window.innerHeight;
        if (recorridoTotal <= 0) return;

        let progreso = -rect.top / recorridoTotal;

        if (progreso < 0) {
            progreso = 0;
        }

        if (progreso > 1) {
            progreso = 1;
        }

        progresoObjetivo = progreso;
    };

    [videoDesktop, videoMobile].forEach((video) => {
        if (!video) return;
        video.addEventListener(`loadedmetadata`, () => {
            if (video.duration) {
                video.currentTime = progresoActual * video.duration;
            }
        });
    });

    window.addEventListener(`scroll`, actualizarObjetivo, { passive: true });
    window.addEventListener(`resize`, actualizarObjetivo);
    actualizarObjetivo();

    const animar = () => {
        let videoActivo;
        if (consultaMobile.matches) {
            videoActivo = videoMobile;
        } else {
            videoActivo = videoDesktop;
        }

        if (videoActivo) {
            if (videoActivo.preload === `none`) {
                videoActivo.preload = `auto`;
                videoActivo.load();
            }

            if (videoActivo.duration && Math.abs(progresoObjetivo - progresoActual) > 0.0001) {
                progresoActual += (progresoObjetivo - progresoActual) * 0.1;
                videoActivo.currentTime = progresoActual * videoActivo.duration;
            }
        }

        requestAnimationFrame(animar);
    };

    animar();
})();


(() => {
    // SI existe .Acordeon, selecciono todos los .AcordeonItem y .AcordeonBtn.
    // Cuando hago CLICK en .AcordeonBtn,
    // SI .AcordeonItem con MISMO INDEX tiene la clase 'isActive',
    // se le REMOVE la clase 'isActive' y su aria-expanded pasa a 'false'.
    // SINO,
    // a TODOS .AcordeonItem se le REMOVE la clase 'isActive' y sus aria-expanded pasan a 'false'
    // y a .AcordeonItem con MISMO INDEX se le ADD la clase 'isActive' y su aria-expanded pasa a 'true'.

    const acordeon = document.querySelector(`.Acordeon`);

    if (acordeon) {
        const acordeonItem = acordeon.querySelectorAll(`.AcordeonItem`);
        const acordeonBtn = acordeon.querySelectorAll(`.AcordeonBtn`);

        acordeonBtn.forEach((_, i) => {
            acordeonBtn[i].addEventListener(`click`, () => {
                if (acordeonItem[i].classList.contains(`isActive`)) {
                    acordeonItem[i].classList.remove(`isActive`);
                    acordeonBtn[i].setAttribute(`aria-expanded`, `false`);
                } else {
                    acordeonItem.forEach((_, j) => {
                        acordeonItem[j].classList.remove(`isActive`);
                        acordeonBtn[j].setAttribute(`aria-expanded`, `false`);
                    });
                    acordeonItem[i].classList.add(`isActive`);
                    acordeonBtn[i].setAttribute(`aria-expanded`, `true`);
                }
            });
        });
    }
})();


(() => {
    // Selecciono .PillarContenedor, los 7 .PillarLi, los 7 .PillarImgLi y .PillarImgDiv.
    // Sincronizo el pilar activo al cargar y cuando hago SCROLL o RESIZE en window.
    // Con actualizacionPendiente pido un solo requestAnimationFrame por fotograma.
    // En actualizarPilar mido getBoundingClientRect().top contra lineaDisparo
    // (centro en escritorio o debajo de la imagen fija en tablet y móvil)
    // y aplico 'isActive' solo cuando cambia el índice.
    // SECCIÓN HECHA CON AYUDA DE IA

    const seccionPilares = document.querySelector(`.PillarContenedor`);
    if (!seccionPilares) return;

    const contenedorImg = seccionPilares.querySelector(`.PillarImgDiv`);
    const pilaresTexto = seccionPilares.querySelectorAll(`.PillarLi`);
    const pilaresImg = seccionPilares.querySelectorAll(`.PillarImgLi`);
    if (!pilaresTexto.length || pilaresTexto.length !== pilaresImg.length) return;

    const consultaApilado = window.matchMedia(`(max-width: 48rem)`);
    let actualizacionPendiente = false;
    let indiceActual = -1;

    const activarPilar = (indice) => {
        if (indice === indiceActual) return;

        pilaresTexto.forEach((_, i) => {
            pilaresTexto[i].classList.toggle(`isActive`, i === indice);
            pilaresImg[i].classList.toggle(`isActive`, i === indice);
        });

        indiceActual = indice;
    };

    const obtenerLineaDisparo = () => {
        if (consultaApilado.matches && contenedorImg) {
            const rectImg = contenedorImg.getBoundingClientRect();
            return rectImg.bottom + 32;
        }
        return window.innerHeight * 0.5;
    };

    const actualizarPilar = () => {
        actualizacionPendiente = false;
        const lineaDisparo = obtenerLineaDisparo();
        let nuevoIndice = 0;

        pilaresTexto.forEach((_, i) => {
            const rect = pilaresTexto[i].getBoundingClientRect();
            if (rect.top <= lineaDisparo) {
                nuevoIndice = i;
            }
        });

        activarPilar(nuevoIndice);
    };

    const pedirActualizacion = () => {
        if (actualizacionPendiente) return;
        actualizacionPendiente = true;
        requestAnimationFrame(actualizarPilar);
    };

    actualizarPilar();
    window.addEventListener(`scroll`, pedirActualizacion, { passive: true });
    window.addEventListener(`resize`, pedirActualizacion);
})();