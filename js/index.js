'use strict';
(() => {
    // Cuando hago CLICK en .HeaderBoton,
    // .Menu y .HeaderBoton hacen TOGGLE de 'isActive' y actualizan sus aria
    // Cuando hago CLICK en cualquier .MenuA,
    // .Menu y .HeaderBoton hacen REMOVE de 'isActive'

    const header = document.querySelector(`.Header`)
    const headerBoton = header.querySelector(`.HeaderBoton`)
    const menu = header.querySelector(`.Menu`)
    const enlacesMenu = header.querySelectorAll(`.MenuA`)

    headerBoton.addEventListener(`click` , () => {
        const abierto = menu.classList.toggle(`isActive`)
        headerBoton.classList.toggle(`isActive` , abierto)
        headerBoton.setAttribute(`aria-expanded` , abierto)
        headerBoton.setAttribute(`aria-label` , abierto ? `Cerrar menú` : `Abrir menú`)
    })

    enlacesMenu.forEach(( _ , i ) => {
        enlacesMenu[i].addEventListener(`click` , () => {
            menu.classList.remove(`isActive`)
            headerBoton.classList.remove(`isActive`)
            headerBoton.setAttribute(`aria-expanded` , `false`)
            headerBoton.setAttribute(`aria-label` , `Abrir menú`)
        })
    })
})();


// Cuando hago CLICK en .AcordeonBtn,
    // SI .AcordeonItem con MISMO INDEX tiene la clase 'isActive',
    // se le REMOVE la clase 'isActive'
    // SINO,
    // a TODOS .AcordeonItem se le REMOVE la clase 'isActive'
    // y a .AcordeonItem con MISMO INDEX se le ADD la clase 'isActive'
    (() => {
    const acordeon = document.querySelector(`.Acordeon`)
    const acordeonItem = acordeon.querySelectorAll(`.AcordeonItem`)
    const acordeonBtn = acordeon.querySelectorAll(`.AcordeonBtn`)

    acordeonBtn.forEach((_, i) => {
        acordeonBtn[i].addEventListener(`click`, () => {
            if (acordeonItem[i].classList.contains(`isActive`)) {
                acordeonItem[i].classList.remove(`isActive`)
            } else {
                acordeonItem.forEach((_, j) => {
                    acordeonItem[j].classList.remove(`isActive`)
                })
                acordeonItem[i].classList.add(`isActive`)
            }
        })
    })
})()