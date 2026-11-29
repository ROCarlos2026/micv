"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([[359],{

/***/ 6359
/*!***********************************************************!*\
  !*** ./node_modules/@ionic/core/components/p-CRb2xRCz.js ***!
  \***********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   mdTransitionAnimation: () => (/* binding */ o)
/* harmony export */ });
/* harmony import */ var _p_ChsJlFCQ_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./p-ChsJlFCQ.js */ 7661);
/* harmony import */ var _p_LkEGRiq0_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./p-LkEGRiq0.js */ 3692);
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */


const o = (o, r) => {
  const a = "40px",
    s = "back" === r.direction,
    n = r.leavingEl,
    e = (0,_p_LkEGRiq0_js__WEBPACK_IMPORTED_MODULE_1__.g)(r.enteringEl),
    c = e.querySelector("ion-toolbar"),
    p = (0,_p_ChsJlFCQ_js__WEBPACK_IMPORTED_MODULE_0__.c)();
  if (p.addElement(e).fill("both").beforeRemoveClass("ion-page-invisible"), s ? p.duration((r.duration ?? 0) || 200).easing("cubic-bezier(0.47,0,0.745,0.715)") : p.duration((r.duration ?? 0) || 280).easing("cubic-bezier(0.36,0.66,0.04,1)").fromTo("transform", `translateY(${a})`, "translateY(0px)").fromTo("opacity", .01, 1), c) {
    const i = (0,_p_ChsJlFCQ_js__WEBPACK_IMPORTED_MODULE_0__.c)();
    i.addElement(c), p.addAnimation(i);
  }
  if (n && s) {
    p.duration((r.duration ?? 0) || 200).easing("cubic-bezier(0.47,0,0.745,0.715)");
    const o = (0,_p_ChsJlFCQ_js__WEBPACK_IMPORTED_MODULE_0__.c)();
    o.addElement((0,_p_LkEGRiq0_js__WEBPACK_IMPORTED_MODULE_1__.g)(n)).onFinish(t => {
      1 === t && o.elements.length > 0 && o.elements[0].style.setProperty("display", "none");
    }).fromTo("transform", "translateY(0px)", `translateY(${a})`).fromTo("opacity", 1, 0), p.addAnimation(o);
  }
  return p;
};


/***/ }

}]);
//# sourceMappingURL=359.adea379b6715c34a.js.map