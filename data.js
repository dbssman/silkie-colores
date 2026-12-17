/*
 * data.js — ensambla los módulos de content/ en un único objeto SILKIE_DATA.
 * No hace falta editar este archivo para añadir contenido: edita los archivos de content/.
 *
 * En el navegador: content/*.js (antes que data.js) registran su parte en window.SILKIE_CONTENT.
 * En Node: se cargan con require() para los tests y el motor genético.
 */
(function (root) {
  'use strict';
  let capas, variantes, guia, razas;
  if (typeof module === 'object' && module.exports) {
    capas = require('./content/capas.js');
    variantes = require('./content/variantes.js');
    guia = require('./content/guia.js');
    razas = require('./content/razas.js');
  } else {
    const C = root.SILKIE_CONTENT || {};
    capas = C.capas || {};
    variantes = C.variantes || {};
    guia = C.guia || {};
    razas = C.razas || {};
  }
  const DATA = Object.assign({}, capas, guia, variantes, razas);
  if (typeof module === 'object' && module.exports) module.exports = DATA;
  else root.SILKIE_DATA = DATA;
})(typeof self !== 'undefined' ? self : this);
