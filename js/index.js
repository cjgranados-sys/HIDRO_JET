'use strict';

(() => {
    // SI existe .Header, selecciono .HeaderBoton, .Menu y todos los .MenuA.
    // Cuando hago CLICK en .HeaderBoton,
    // .Menu y .HeaderBoton hacen TOGGLE de 'isActive' guardando el estado en isOpen y actualizan sus aria.
    // Cuando hago CLICK en cualquier .MenuA,
    // .Menu y .HeaderBoton hacen REMOVE de 'isActive' y actualizan sus aria.

    const header = document.querySelector(`.Header`)
    if (!header) return

    const headerBoton = header.querySelector(`.HeaderBoton`)
    const menu = header.querySelector(`.Menu`)
    const enlacesMenu = header.querySelectorAll(`.MenuA`)
    if (!headerBoton || !menu) return

    const cerrarMenu = () => {
        menu.classList.remove(`isActive`)
        headerBoton.classList.remove(`isActive`)
        headerBoton.setAttribute(`aria-expanded`, `false`)
        headerBoton.setAttribute(`aria-label`, `Abrir menú`)
    }

    headerBoton.addEventListener(`click`, () => {
        const isOpen = menu.classList.toggle(`isActive`)
        headerBoton.classList.toggle(`isActive`, isOpen)
        headerBoton.setAttribute(`aria-expanded`, String(isOpen))
        headerBoton.setAttribute(`aria-label`, isOpen ? `Cerrar menú` : `Abrir menú`)
    })

    enlacesMenu.forEach((enlace) => {
        enlace.addEventListener(`click`, cerrarMenu)
    })
})();


(() => {
    // SI existe .HeroPista, selecciono .HeroVideo.Desktop y .HeroVideo.Mobile.
    // Elijo videoActivo según consultaMobile (max-width: 30rem, sincronizado con CSS)
    // y activo su carga si tiene preload 'none'.
    // Cuando carga loadedmetadata, sincronizo el video con la posición actual del scroll.
    // Cuando hago SCROLL, RESIZE o cambio de consultaMobile, calculo progresoObjetivo entre 0 y 1
    // y SI isAnimating es false, lo paso a true y lanzo requestAnimationFrame.
    // En animar, SI videoActivo tiene duration y queda movimiento pendiente,
    // suavizo progresoActual, actualizo videoActivo.currentTime y pido otro fotograma.
    // SINO, fijo progresoActual y paso isAnimating a false para detener el bucle.
    // SECCIÓN HECHA CON AYUDA DE IA

    const pista = document.querySelector(`.HeroPista`)
    if (!pista) return;

    const videoDesktop = pista.querySelector(`.HeroVideo.Desktop`)
    const videoMobile = pista.querySelector(`.HeroVideo.Mobile`)
    const consultaMobile = window.matchMedia(`(max-width: 30rem)`)

    let progresoObjetivo = 0
    let progresoActual = 0
    let isAnimating = false

    const obtenerVideoActivo = () => (consultaMobile.matches ? videoMobile : videoDesktop)

    const asegurarCargaVideo = (video) => {
        if (video && video.preload === `none`) {
            video.preload = `auto`
            video.load()
        }
    }

    const actualizarObjetivo = () => {
        const rect = pista.getBoundingClientRect()
        const recorridoTotal = pista.offsetHeight - window.innerHeight
        if (recorridoTotal <= 0) return

        // Limitamos el progreso entre 0 y 1
        const progreso = -rect.top / recorridoTotal
        progresoObjetivo = Math.max(0, Math.min(1, progreso))
    };

    const animar = () => {
        const videoActivo = obtenerVideoActivo()
        asegurarCargaVideo(videoActivo)

        // Si el vídeo aún no tiene duration, detenemos el bucle
        if (!videoActivo || !videoActivo.duration) {
            isAnimating = false
            return
        }

        const diferencia = progresoObjetivo - progresoActual

        if (Math.abs(diferencia) > 0.0001) {
            progresoActual += diferencia * 0.1
            videoActivo.currentTime = progresoActual * videoActivo.duration;
            requestAnimationFrame(animar)
        } else {
            progresoActual = progresoObjetivo
            videoActivo.currentTime = progresoActual * videoActivo.duration;
            isAnimating = false
        }
    };

    const handleScroll = () => {
        actualizarObjetivo()
        const videoActivo = obtenerVideoActivo()
        asegurarCargaVideo(videoActivo)

        if (!isAnimating) {
            isAnimating = true
            requestAnimationFrame(animar)
        }
    };

    // Sincronizo el fotograma inicial cuando se cargan los metadatos del vídeo
    [videoDesktop, videoMobile].forEach((video) => {
        if (!video) return
        video.addEventListener(`loadedmetadata`, () => {
            if (video.duration) {
                progresoActual = progresoObjetivo
                video.currentTime = progresoActual * video.duration
            }
        });
    });

    window.addEventListener(`scroll`, handleScroll, { passive: true })
    window.addEventListener(`resize`, handleScroll)
    consultaMobile.addEventListener(`change`, handleScroll)
    handleScroll()
})();


(() => {
    // SI existe .Acordeon, selecciono todos los .AcordeonItem y .AcordeonBtn.
    // Cuando hago CLICK en .AcordeonBtn, compruebo en isItemOpen
    // SI .AcordeonItem con MISMO INDEX tiene la clase 'isActive'.
    // A TODOS .AcordeonItem se les REMOVE la clase 'isActive' y su aria-expanded pasa a 'false'.
    // SI NO estaba abierto (!isItemOpen),
    // a .AcordeonItem con MISMO INDEX se le ADD la clase 'isActive' y su aria-expanded pasa a 'true'.

    const acordeon = document.querySelector(`.Acordeon`)
    if (!acordeon) return;

    const acordeonItem = acordeon.querySelectorAll(`.AcordeonItem`)
    const acordeonBtn = acordeon.querySelectorAll(`.AcordeonBtn`)

    acordeonBtn.forEach((boton, i) => {
        boton.addEventListener(`click`, () => {
            const isItemOpen = acordeonItem[i].classList.contains(`isActive`)

            acordeonItem.forEach((item, j) => {
                item.classList.remove(`isActive`)
                acordeonBtn[j].setAttribute(`aria-expanded`, `false`)
            });

            if (!isItemOpen) {
                acordeonItem[i].classList.add(`isActive`)
                boton.setAttribute(`aria-expanded`, `true`)
            }
        })
    })
})();


(() => {
    // Selecciono .PillarContenedor, los 7 .PillarLi, los 7 .PillarImgLi y .PillarImgDiv.
    // Sincronizo el pilar activo al cargar y cuando hago SCROLL o RESIZE en window.
    // Con isUpdatePending pido un solo requestAnimationFrame por fotograma.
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
    let isUpdatePending = false;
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
        isUpdatePending = false;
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
        if (isUpdatePending) return;
        isUpdatePending = true;
        requestAnimationFrame(actualizarPilar);
    };

    actualizarPilar();
    window.addEventListener(`scroll`, pedirActualizacion, { passive: true });
    window.addEventListener(`resize`, pedirActualizacion);
})();