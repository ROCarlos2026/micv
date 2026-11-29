"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([[818],{

/***/ 5818
/*!***********************************************************!*\
  !*** ./node_modules/@ionic/core/components/p-Ds5vN3iu.js ***!
  \***********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   createSwipeBackGesture: () => (/* binding */ s)
/* harmony export */ });
/* harmony import */ var _p_CUQjkOdi_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./p-CUQjkOdi.js */ 5127);
/* harmony import */ var _p_Dj4J3LkD_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./p-Dj4J3LkD.js */ 8273);
/* harmony import */ var _p_D0YpjgON_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./p-D0YpjgON.js */ 4678);
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */



const s = (s, e, n, a, c) => {
  const i = s.ownerDocument.defaultView;
  let p = (0,_p_Dj4J3LkD_js__WEBPACK_IMPORTED_MODULE_1__.i)(s);
  const m = t => p ? -t.deltaX : t.deltaX;
  return (0,_p_D0YpjgON_js__WEBPACK_IMPORTED_MODULE_2__.createGesture)({
    el: s,
    gestureName: "goback-swipe",
    gesturePriority: 101,
    threshold: 10,
    canStart: t => (p = (0,_p_Dj4J3LkD_js__WEBPACK_IMPORTED_MODULE_1__.i)(s), (t => {
      const {
        startX: o
      } = t;
      return p ? o >= i.innerWidth - 50 : o <= 50;
    })(t) && e()),
    onStart: n,
    onMove: t => {
      const o = m(t);
      a(o / i.innerWidth);
    },
    onEnd: o => {
      const r = m(o),
        s = i.innerWidth,
        e = r / s,
        n = (t => p ? -t.velocityX : t.velocityX)(o),
        a = n >= 0 && (n > .2 || r > s / 2),
        j = (a ? 1 - e : e) * s;
      let f = 0;
      if (j > 5) {
        const t = j / Math.abs(n);
        f = Math.min(t, 540);
      }
      c(a, e <= 0 ? .01 : (0,_p_CUQjkOdi_js__WEBPACK_IMPORTED_MODULE_0__.e)(0, e, .9999), f);
    }
  });
};


/***/ }

}]);
//# sourceMappingURL=818.ec07cc8b56dad940.js.map