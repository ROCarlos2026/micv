"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([[957],{

/***/ 957
/*!***********************************************************!*\
  !*** ./node_modules/@ionic/core/components/p-BWbz71uB.js ***!
  \***********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   startInputShims: () => (/* binding */ K)
/* harmony export */ });
/* harmony import */ var C_Users_DELL_Desktop_CVWeb_micv_node_modules_babel_runtime_helpers_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/asyncToGenerator.js */ 5386);
/* harmony import */ var C_Users_DELL_Desktop_CVWeb_micv_node_modules_babel_runtime_helpers_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(C_Users_DELL_Desktop_CVWeb_micv_node_modules_babel_runtime_helpers_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _p_ZjP4CjeZ_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./p-ZjP4CjeZ.js */ 291);
/* harmony import */ var _p_D5_mEbGJ_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./p-D5_mEbGJ.js */ 8438);
/* harmony import */ var _p_CUQjkOdi_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./p-CUQjkOdi.js */ 5127);
/* harmony import */ var _p_BMPN55of_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./p-BMPN55of.js */ 541);
/* harmony import */ var _p_Dj4J3LkD_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./p-Dj4J3LkD.js */ 8273);

/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */





const l = new WeakMap(),
  f = (o, t, n, i = 0, a = !1) => {
    l.has(o) !== n && (n ? w(o, t, i, a) : p(o, t));
  },
  w = (o, t, n, i = !1) => {
    const a = t.parentNode,
      e = t.cloneNode(!1);
    e.classList.add("cloned-input"), e.tabIndex = -1, i && (e.disabled = !0);
    const r = (0,_p_Dj4J3LkD_js__WEBPACK_IMPORTED_MODULE_5__.i)(o);
    e.style.insetInlineStart = r ? a.offsetWidth - t.offsetLeft - t.offsetWidth + "px" : `${t.offsetLeft}px`, a.appendChild(e), l.set(o, e);
    const s = r ? 9999 : -9999;
    o.style.pointerEvents = "none", t.style.transform = `translate3d(${s}px,${n}px,0) scale(0)`;
  },
  p = (o, t) => {
    const n = l.get(o);
    n && (l.delete(o), n.remove()), o.style.pointerEvents = "", t.style.transform = "";
  },
  m = "input, textarea, [no-blur], [contenteditable]",
  b = "$ionPaddingTimer",
  h = (o, t, n) => {
    const i = o[b];
    i && clearTimeout(i), t > 0 ? o.style.setProperty("--keyboard-offset", `${t}px`) : o[b] = setTimeout(() => {
      o.style.setProperty("--keyboard-offset", "0px"), n && n();
    }, 120);
  },
  y = (o, t, n) => {
    o.addEventListener("focusout", () => {
      t && h(t, 0, n);
    }, {
      once: !0
    });
  };
let S = 0;
const D = "data-ionic-skip-scroll-assist",
  M = o => {
    if (document.activeElement === o) return;
    const t = o.getAttribute("id"),
      n = o.closest(`label[for="${t}"]`),
      i = document.activeElement?.closest(`label[for="${t}"]`);
    null !== n && n === i || (o.setAttribute(D, "true"), o.focus());
  },
  x = /*#__PURE__*/function () {
    var _x7 = C_Users_DELL_Desktop_CVWeb_micv_node_modules_babel_runtime_helpers_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0___default()(function* (o, t, a, e, r, s, d = !1, c = 0, u = !0) {
      if (!a && !e) return;
      const l = ((o, t, n, i) => ((o, t, n, i) => {
        const a = o.top,
          e = o.bottom,
          r = t.top,
          s = r + 15,
          d = Math.min(t.bottom, i - n) - 50 - e,
          c = s - a,
          u = Math.round(d < 0 ? -d : c > 0 ? -c : 0),
          l = Math.min(u, a - r),
          f = Math.abs(l);
        return {
          scrollAmount: l,
          scrollDuration: Math.min(400, Math.max(150, f / .3)),
          scrollPadding: n,
          inputSafeY: 4 - (a - s)
        };
      })((o.closest("ion-item,[ion-item]") ?? o).getBoundingClientRect(), t.getBoundingClientRect(), n, i))(o, a || e, r, c);
      if (a && Math.abs(l.scrollAmount) < 4) return M(t), void (s && null !== a && (h(a, S), y(t, a, () => S = 0)));
      if (f(o, t, !0, l.inputSafeY, d), M(t), s && a && (S = l.scrollPadding, h(a, S)), "undefined" != typeof window) {
        let e;
        const _r = /*#__PURE__*/function () {
            var _r2 = C_Users_DELL_Desktop_CVWeb_micv_node_modules_babel_runtime_helpers_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0___default()(function* () {
              void 0 !== e && clearTimeout(e), window.removeEventListener("ionKeyboardDidShow", d), window.removeEventListener("ionKeyboardDidShow", _r), a && (yield (0,_p_D5_mEbGJ_js__WEBPACK_IMPORTED_MODULE_2__.h)(a, 0, l.scrollAmount, l.scrollDuration)), f(o, t, !1, l.inputSafeY), document.activeElement === t && M(t), s && y(t, a, () => S = 0);
            });
            function r() {
              return _r2.apply(this, arguments);
            }
            return r;
          }(),
          d = () => {
            window.removeEventListener("ionKeyboardDidShow", d), window.addEventListener("ionKeyboardDidShow", _r);
          };
        if (a) {
          const o = yield (0,_p_D5_mEbGJ_js__WEBPACK_IMPORTED_MODULE_2__.g)(a);
          if (u && l.scrollAmount > o.scrollHeight - o.clientHeight - o.scrollTop) return "password" === t.type ? (l.scrollAmount += 50, window.addEventListener("ionKeyboardDidShow", d)) : window.addEventListener("ionKeyboardDidShow", _r), void (e = setTimeout(_r, 1e3));
        }
        _r();
      }
    });
    function x(_x, _x2, _x3, _x4, _x5, _x6) {
      return _x7.apply(this, arguments);
    }
    return x;
  }(),
  K = /*#__PURE__*/function () {
    var _K = C_Users_DELL_Desktop_CVWeb_micv_node_modules_babel_runtime_helpers_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0___default()(function* (n, i) {
      if (void 0 === _p_ZjP4CjeZ_js__WEBPACK_IMPORTED_MODULE_1__.d) return;
      const u = "ios" === i,
        l = "android" === i,
        w = n.getNumber("keyboardHeight", 290),
        p = n.getBoolean("scrollAssist", !0),
        b = n.getBoolean("hideCaretOnScroll", u),
        h = n.getBoolean("inputBlurring", !1),
        y = n.getBoolean("scrollPadding", !0),
        S = Array.from(_p_ZjP4CjeZ_js__WEBPACK_IMPORTED_MODULE_1__.d.querySelectorAll("ion-input, ion-textarea")),
        M = new WeakMap(),
        K = new WeakMap(),
        j = yield _p_BMPN55of_js__WEBPACK_IMPORTED_MODULE_4__.K.getResizeMode(),
        k = /*#__PURE__*/function () {
          var _k = C_Users_DELL_Desktop_CVWeb_micv_node_modules_babel_runtime_helpers_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0___default()(function* (t) {
            yield new Promise(o => (0,_p_CUQjkOdi_js__WEBPACK_IMPORTED_MODULE_3__.c)(t, o));
            const n = t.shadowRoot || t,
              i = n.querySelector("input") || n.querySelector("textarea"),
              c = (0,_p_D5_mEbGJ_js__WEBPACK_IMPORTED_MODULE_2__.a)(t),
              u = c ? null : t.closest("ion-footer");
            if (i) {
              if (c && b && !M.has(t)) {
                const o = ((o, t, n) => {
                  if (!n || !t) return () => {};
                  const i = n => {
                      var i;
                      (i = t) === i.getRootNode().activeElement && f(o, t, n);
                    },
                    a = () => f(o, t, !1),
                    s = () => i(!0),
                    d = () => i(!1);
                  return (0,_p_CUQjkOdi_js__WEBPACK_IMPORTED_MODULE_3__.a)(n, "ionScrollStart", s), (0,_p_CUQjkOdi_js__WEBPACK_IMPORTED_MODULE_3__.a)(n, "ionScrollEnd", d), t.addEventListener("blur", a), () => {
                    (0,_p_CUQjkOdi_js__WEBPACK_IMPORTED_MODULE_3__.b)(n, "ionScrollStart", s), (0,_p_CUQjkOdi_js__WEBPACK_IMPORTED_MODULE_3__.b)(n, "ionScrollEnd", d), t.removeEventListener("blur", a);
                  };
                })(t, i, c);
                M.set(t, o);
              }
              if ("date" !== i.type && "datetime-local" !== i.type && (c || u) && p && !K.has(t)) {
                const n = ((t, n, i, a, e, r, s, c = !1) => {
                  const u = r && (void 0 === s || s.mode === _p_BMPN55of_js__WEBPACK_IMPORTED_MODULE_4__.a.None);
                  let l = !1;
                  const f = void 0 !== _p_ZjP4CjeZ_js__WEBPACK_IMPORTED_MODULE_1__.w ? _p_ZjP4CjeZ_js__WEBPACK_IMPORTED_MODULE_1__.w.innerHeight : 0,
                    w = o => {
                      !1 !== l ? x(t, n, i, a, o.detail.keyboardHeight, u, c, f, !1) : l = !0;
                    },
                    p = () => {
                      l = !1, _p_ZjP4CjeZ_js__WEBPACK_IMPORTED_MODULE_1__.w?.removeEventListener("ionKeyboardDidShow", w), t.removeEventListener("focusout", p);
                    },
                    m = /*#__PURE__*/function () {
                      var _m = C_Users_DELL_Desktop_CVWeb_micv_node_modules_babel_runtime_helpers_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0___default()(function* () {
                        n.hasAttribute(D) ? n.removeAttribute(D) : (x(t, n, i, a, e, u, c, f), _p_ZjP4CjeZ_js__WEBPACK_IMPORTED_MODULE_1__.w?.addEventListener("ionKeyboardDidShow", w), t.addEventListener("focusout", p));
                      });
                      function m() {
                        return _m.apply(this, arguments);
                      }
                      return m;
                    }();
                  return t.addEventListener("focusin", m), () => {
                    t.removeEventListener("focusin", m), _p_ZjP4CjeZ_js__WEBPACK_IMPORTED_MODULE_1__.w?.removeEventListener("ionKeyboardDidShow", w), t.removeEventListener("focusout", p);
                  };
                })(t, i, c, u, w, y, j, l);
                K.set(t, n);
              }
            }
          });
          function k(_x0) {
            return _k.apply(this, arguments);
          }
          return k;
        }();
      h && (() => {
        let o = !0,
          t = !1;
        const n = document;
        (0,_p_CUQjkOdi_js__WEBPACK_IMPORTED_MODULE_3__.a)(n, "ionScrollStart", () => {
          t = !0;
        }), n.addEventListener("focusin", () => {
          o = !0;
        }, !0), n.addEventListener("touchend", i => {
          if (t) return void (t = !1);
          const a = n.activeElement;
          if (!a) return;
          if (a.matches(m)) return;
          const e = i.target;
          e !== a && (e.matches(m) || e.closest(m) || (o = !1, setTimeout(() => {
            o || a.blur();
          }, 50)));
        }, !1);
      })();
      for (const o of S) k(o);
      _p_ZjP4CjeZ_js__WEBPACK_IMPORTED_MODULE_1__.d.addEventListener("ionInputDidLoad", o => {
        k(o.detail);
      }), _p_ZjP4CjeZ_js__WEBPACK_IMPORTED_MODULE_1__.d.addEventListener("ionInputDidUnload", o => {
        (o => {
          if (b) {
            const t = M.get(o);
            t && t(), M.delete(o);
          }
          if (p) {
            const t = K.get(o);
            t && t(), K.delete(o);
          }
        })(o.detail);
      });
    });
    function K(_x8, _x9) {
      return _K.apply(this, arguments);
    }
    return K;
  }();


/***/ }

}]);
//# sourceMappingURL=957.780f3bbc559fe317.js.map