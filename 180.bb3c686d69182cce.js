"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([[180],{

/***/ 4180
/*!***********************************************************!*\
  !*** ./node_modules/@ionic/core/components/p-DaojW_d_.js ***!
  \***********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   startTapClick: () => (/* binding */ i)
/* harmony export */ });
/* harmony import */ var _p_ZjP4CjeZ_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./p-ZjP4CjeZ.js */ 291);
/* harmony import */ var _p_CUQjkOdi_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./p-CUQjkOdi.js */ 5127);
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */


const i = i => {
    if (void 0 === _p_ZjP4CjeZ_js__WEBPACK_IMPORTED_MODULE_0__.d) return;
    let s,
      p,
      u,
      d = 0;
    const l = i.getBoolean("animated", !0) && i.getBoolean("rippleEffect", !0),
      v = new WeakMap(),
      m = () => {
        u && clearTimeout(u), u = void 0, s && (b(!1), s = void 0);
      },
      j = (t, i) => {
        if (t && t === s) return;
        u && clearTimeout(u), u = void 0;
        const {
          x: o,
          y: r
        } = (0,_p_CUQjkOdi_js__WEBPACK_IMPORTED_MODULE_1__.v)(i);
        if (s) {
          if (v.has(s)) throw new Error("internal error");
          s.classList.contains(a) || w(s, o, r), b(!0);
        }
        if (t) {
          const e = v.get(t);
          e && (clearTimeout(e), v.delete(t)), t.classList.remove(a);
          const i = () => {
            w(t, o, r), u = void 0;
          };
          n(t) ? i() : u = setTimeout(i, c);
        }
        s = t;
      },
      w = (t, e, i) => {
        if (d = Date.now(), t.classList.add(a), !l) return;
        const o = r(t);
        null !== o && (T(), p = o.addRipple(e, i));
      },
      T = () => {
        void 0 !== p && (p.then(t => t()), p = void 0);
      },
      b = t => {
        T();
        const e = s;
        if (!e) return;
        const i = f - Date.now() + d;
        if (t && i > 0 && !n(e)) {
          const t = setTimeout(() => {
            e.classList.remove(a), v.delete(e);
          }, f);
          v.set(e, t);
        } else e.classList.remove(a);
      };
    _p_ZjP4CjeZ_js__WEBPACK_IMPORTED_MODULE_0__.d.addEventListener("ionGestureCaptured", m), _p_ZjP4CjeZ_js__WEBPACK_IMPORTED_MODULE_0__.d.addEventListener("pointerdown", t => {
      s || 2 === t.button || j(o(t), t);
    }, !0), _p_ZjP4CjeZ_js__WEBPACK_IMPORTED_MODULE_0__.d.addEventListener("pointerup", t => {
      j(void 0, t);
    }, !0), _p_ZjP4CjeZ_js__WEBPACK_IMPORTED_MODULE_0__.d.addEventListener("pointercancel", m, !0);
  },
  o = t => {
    if (void 0 === t.composedPath) return t.target.closest(".ion-activatable");
    {
      const e = t.composedPath();
      for (let t = 0; t < e.length - 2; t++) {
        const i = e[t];
        if (!(i instanceof ShadowRoot) && i.classList.contains("ion-activatable")) return i;
      }
    }
  },
  n = t => t.classList.contains("ion-activatable-instant"),
  r = t => {
    if (t.shadowRoot) {
      const e = t.shadowRoot.querySelector("ion-ripple-effect");
      if (e) return e;
    }
    return t.querySelector("ion-ripple-effect");
  },
  a = "ion-activated",
  c = 100,
  f = 150;


/***/ }

}]);
//# sourceMappingURL=180.bb3c686d69182cce.js.map