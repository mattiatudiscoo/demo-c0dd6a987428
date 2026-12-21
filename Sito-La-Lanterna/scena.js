(() => {
 'use strict';
 document.querySelectorAll('[data-vai-gin]').forEach(a=>a.addEventListener('click',()=>document.querySelector('[data-tipo="gin"]')?.click()));
})();
