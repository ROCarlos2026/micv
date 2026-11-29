"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([[684],{

/***/ 4684
/*!***********************************************************!*\
  !*** ./node_modules/@ionic/core/components/p-BmVRXR1y.js ***!
  \***********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   startFocusVisible: () => (/* binding */ e)
/* harmony export */ });
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
const o = "ion-focused",
  t = ["Tab", "ArrowDown", "Space", "Escape", " ", "Shift", "Enter", "ArrowLeft", "ArrowRight", "ArrowUp", "Home", "End"],
  e = e => {
    let s = [],
      n = !0;
    const c = e ? e.shadowRoot : document,
      u = e || document.body,
      r = t => {
        s.forEach(t => t.classList.remove(o)), t.forEach(t => t.classList.add(o)), s = t;
      },
      d = () => {
        n = !1, r([]);
      },
      f = o => {
        n = t.includes(o.key), n || r([]);
      },
      i = o => {
        if (n && void 0 !== o.composedPath) {
          const t = o.composedPath().filter(o => !!o.classList && o.classList.contains("ion-focusable"));
          r(t);
        }
      },
      w = () => {
        c.activeElement === u && r([]);
      };
    return c.addEventListener("keydown", f), c.addEventListener("focusin", i), c.addEventListener("focusout", w), c.addEventListener("touchstart", d, {
      passive: !0
    }), c.addEventListener("mousedown", d), {
      destroy: () => {
        c.removeEventListener("keydown", f), c.removeEventListener("focusin", i), c.removeEventListener("focusout", w), c.removeEventListener("touchstart", d), c.removeEventListener("mousedown", d);
      },
      setFocus: r
    };
  };


/***/ }

}]);
//# sourceMappingURL=684.4b89d91d1edb3236.js.map