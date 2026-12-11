/* proteger.js · 2026-12-11 (Johann: «proteger el código de la página en general»).
   Frena a los curiosos: clic derecho, Ctrl+U (ver código), Ctrl+S (guardar página) y
   F12 / Ctrl+Shift+I, J, C (herramientas de desarrollador).
   OJO: NO es seguridad de verdad. Quien sepa, igual ve el código (menú del navegador).
   Lo que protege de verdad: en el Básico y en Correspondencia las respuestas de las
   evaluaciones con nota, las diapositivas y las notas viven en Firebase con sus reglas
   (revisado por Kenji, 11-dic). Medio/Intensivo/Día 2 aún traen respuestas en la página.
   NO bloquea: copiar texto, pegar en formularios ni imprimir (Ctrl+P, constancias). */
(function () {
  function esCampo(el) {
    return el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable);
  }
  document.addEventListener('contextmenu', function (e) {
    if (!esCampo(e.target)) e.preventDefault();
  });
  document.addEventListener('keydown', function (e) {
    var k = (e.key || '').toLowerCase();
    var ctrl = e.ctrlKey || e.metaKey;
    if (e.key === 'F12'
        || (ctrl && (k === 'u' || k === 's'))
        || (ctrl && e.shiftKey && (k === 'i' || k === 'j' || k === 'c'))) {
      e.preventDefault();
    }
  });
})();
