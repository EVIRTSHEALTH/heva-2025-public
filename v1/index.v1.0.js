(function (Fr) {
  typeof define == "function" && define.amd ? define(Fr) : Fr();
})(function () {
  "use strict";
  var Fr = document.createElement("style");
  (Fr.textContent = `body{margin:0;padding:0}
/*$vite$:1*/`),
    document.head.appendChild(Fr);
  function dc() {
    console.log("Button hover effects applied.");
  }
  class uc {
    constructor() {
      (this.elements = {
        nav: document.querySelector("[data-nav]"),
        navTop: document.querySelector("[data-nav-top]"),
        menu: document.querySelector("[data-menu]"),
        menuContentElements: document.querySelectorAll("[data-menu-content]"),
        menuLinks: document.querySelectorAll("[data-menu-link]"),
        menuTrigger: document.querySelector("[data-nav-link='menu-trigger']"),
        overlay: document.querySelector("[data-nav-overlay]"),
      }),
        (this.bridgeElement = this.createBridgeElement()),
        document.body.appendChild(this.bridgeElement),
        (this.state = {
          isOpen: !1,
          closeTimeout: null,
          resizeTimer: null,
          activeMenuLink: this.elements.menuLinks[0],
          activeMenuContent: this.elements.menuContentElements[0],
          isOverTrigger: !1,
        }),
        (this.config = { closeDelay: 200, resizeDelay: 100 }),
        (this.handleMouseMove = this.handleMouseMove.bind(this)),
        (this.handleResize = this.handleResize.bind(this)),
        (this.handleEscape = this.handleEscape.bind(this)),
        (this.handleTriggerEnter = this.handleTriggerEnter.bind(this)),
        (this.handleTriggerLeave = this.handleTriggerLeave.bind(this)),
        this.init();
    }
    init() {
      if (!this.validateElements()) {
        console.error("Required navigation elements not found");
        return;
      }
      this.setupEventListeners(), this.setVariables();
    }
    createBridgeElement() {
      const e = document.createElement("div");
      return (
        (e.style.cssText = `
      position: fixed;
      pointer-events: none;
      z-index: -1;
      opacity: 0;
    `),
        e
      );
    }
    updateBridgePosition() {
      if (!this.state.isOpen) return;
      const e = this.elements.menuTrigger.getBoundingClientRect(),
        t = this.elements.menu.getBoundingClientRect();
      this.bridgeElement.style.cssText = `
      position: fixed;
      top: ${e.bottom}px;
      left: ${Math.min(e.left, t.left)}px;
      width: ${Math.max(e.width, t.width)}px;
      height: ${t.top - e.bottom}px;
      pointer-events: auto;
      z-index: 999;
    `;
    }
    validateElements() {
      return (
        this.elements.nav &&
        this.elements.navTop &&
        this.elements.menu &&
        this.elements.overlay &&
        this.elements.menuTrigger
      );
    }
    calculateHeights() {
      const e = this.elements.navTop.offsetHeight,
        t = this.state.activeMenuContent
          ? this.state.activeMenuContent.offsetHeight
          : 0;
      return { navTopHeight: e, activeContentHeight: t };
    }
    setVariables() {
      const { navTopHeight: e, activeContentHeight: t } =
          this.calculateHeights(),
        i = this.state.isOpen ? e + t : e;
      this.elements.nav.style.setProperty("--nav-height", `${i}px`);
    }
    shouldKeepOpen(e) {
      return (
        this.elements.menu.contains(e.target) ||
        this.state.isOverTrigger ||
        e.target === this.bridgeElement
      );
    }
    openMenu() {
      this.clearCloseTimeout(),
        this.elements.menu.setAttribute("menu-status", "active"),
        this.elements.overlay.setAttribute("data-nav-overlay", "active"),
        this.elements.menuTrigger.setAttribute(
          "data-nav-link",
          "menu-trigger-active"
        ),
        (this.state.isOpen = !0),
        this.setVariables(),
        this.updateBridgePosition();
    }
    closeMenu() {
      this.elements.menu.setAttribute("menu-status", "hidden"),
        this.elements.overlay.setAttribute("data-nav-overlay", ""),
        this.elements.menuTrigger.setAttribute("data-nav-link", "menu-trigger"),
        (this.state.isOpen = !1),
        this.setVariables(),
        (this.bridgeElement.style.pointerEvents = "none");
    }
    clearCloseTimeout() {
      this.state.closeTimeout &&
        (clearTimeout(this.state.closeTimeout),
        (this.state.closeTimeout = null));
    }
    handleTriggerEnter() {
      (this.state.isOverTrigger = !0),
        this.clearCloseTimeout(),
        this.state.isOpen || this.openMenu();
    }
    handleTriggerLeave() {
      this.state.isOverTrigger = !1;
    }
    handleMouseMove(e) {
      this.state.isOpen &&
        (this.shouldKeepOpen(e)
          ? this.clearCloseTimeout()
          : this.state.closeTimeout ||
            (this.state.closeTimeout = setTimeout(() => {
              this.closeMenu(), (this.state.closeTimeout = null);
            }, this.config.closeDelay)));
    }
    activateLink(e, t) {
      this.state.activeMenuLink &&
        this.state.activeMenuLink.classList.remove("active"),
        this.state.activeMenuContent &&
          this.state.activeMenuContent.classList.remove("active"),
        e.classList.add("active"),
        t.classList.add("active"),
        (this.state.activeMenuLink = e),
        (this.state.activeMenuContent = t),
        this.setVariables();
    }
    handleResize() {
      clearTimeout(this.state.resizeTimer),
        (this.state.resizeTimer = setTimeout(() => {
          this.setVariables(), this.state.isOpen && this.updateBridgePosition();
        }, this.config.resizeDelay));
    }
    handleEscape(e) {
      e.key === "Escape" && this.state.isOpen && this.closeMenu();
    }
    setupEventListeners() {
      this.elements.menuTrigger.addEventListener(
        "mouseenter",
        this.handleTriggerEnter
      ),
        this.elements.menuTrigger.addEventListener(
          "mouseleave",
          this.handleTriggerLeave
        ),
        this.elements.menu.addEventListener("mouseenter", () =>
          this.clearCloseTimeout()
        ),
        document.addEventListener("mousemove", this.handleMouseMove),
        this.elements.menuLinks.forEach((e) => {
          e.addEventListener("mouseenter", () => {
            const t = document.querySelector(
              `[data-menu-content="${e.getAttribute("data-menu-link")}"]`
            );
            t && this.activateLink(e, t);
          });
        }),
        this.elements.overlay.addEventListener("click", () => this.closeMenu()),
        window.addEventListener("resize", this.handleResize),
        document.addEventListener("keydown", this.handleEscape);
    }
    destroy() {
      document.removeEventListener("mousemove", this.handleMouseMove),
        window.removeEventListener("resize", this.handleResize),
        document.removeEventListener("keydown", this.handleEscape),
        this.elements.menuTrigger.removeEventListener(
          "mouseenter",
          this.handleTriggerEnter
        ),
        this.elements.menuTrigger.removeEventListener(
          "mouseleave",
          this.handleTriggerLeave
        ),
        this.bridgeElement &&
          this.bridgeElement.parentNode &&
          this.bridgeElement.parentNode.removeChild(this.bridgeElement),
        this.clearCloseTimeout(),
        this.state.resizeTimer && clearTimeout(this.state.resizeTimer);
    }
  }
  function fc() {
    return new uc();
  }
  function ui(n) {
    if (n === void 0)
      throw new ReferenceError(
        "this hasn't been initialised - super() hasn't been called"
      );
    return n;
  }
  function Va(n, e) {
    (n.prototype = Object.create(e.prototype)),
      (n.prototype.constructor = n),
      (n.__proto__ = e);
  }
  /*!
   * GSAP 3.13.0
   * https://gsap.com
   *
   * @license Copyright 2008-2025, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
   */ var Tt = {
      autoSleep: 120,
      force3D: "auto",
      nullTargetWarn: 1,
      units: { lineHeight: "" },
    },
    fr = { duration: 0.5, overwrite: !1, delay: 0 },
    yn,
    Ue,
    _e,
    Ft = 1e8,
    fe = 1 / Ft,
    bn = Math.PI * 2,
    pc = bn / 4,
    hc = 0,
    qa = Math.sqrt,
    mc = Math.cos,
    gc = Math.sin,
    Xe = function (e) {
      return typeof e == "string";
    },
    Me = function (e) {
      return typeof e == "function";
    },
    fi = function (e) {
      return typeof e == "number";
    },
    xn = function (e) {
      return typeof e > "u";
    },
    ti = function (e) {
      return typeof e == "object";
    },
    gt = function (e) {
      return e !== !1;
    },
    Sn = function () {
      return typeof window < "u";
    },
    Cs = function (e) {
      return Me(e) || Xe(e);
    },
    Wa =
      (typeof ArrayBuffer == "function" && ArrayBuffer.isView) ||
      function () {},
    et = Array.isArray,
    Tn = /(?:-?\.?\d|\.)+/gi,
    Ua = /[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,
    pr = /[-+=.]*\d+[.e-]*\d*[a-z%]*/g,
    En = /[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,
    ja = /[+-]=-?[.\d]+/,
    Ka = /[^,'"\[\]\s]+/gi,
    vc = /^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,
    Se,
    ii,
    Mn,
    Cn,
    Et = {},
    Ps = {},
    Za,
    Qa = function (e) {
      return (Ps = mr(e, Et)) && wt;
    },
    Pn = function (e, t) {
      return console.warn(
        "Invalid property",
        e,
        "set to",
        t,
        "Missing plugin? gsap.registerPlugin()"
      );
    },
    Yr = function (e, t) {
      return !t && console.warn(e);
    },
    Ja = function (e, t) {
      return (e && (Et[e] = t) && Ps && (Ps[e] = t)) || Et;
    },
    Nr = function () {
      return 0;
    },
    _c = { suppressEvents: !0, isStart: !0, kill: !1 },
    As = { suppressEvents: !0, kill: !1 },
    wc = { suppressEvents: !0 },
    An = {},
    Si = [],
    kn = {},
    eo,
    Mt = {},
    On = {},
    to = 30,
    ks = [],
    Ln = "",
    Dn = function (e) {
      var t = e[0],
        i,
        r;
      if ((ti(t) || Me(t) || (e = [e]), !(i = (t._gsap || {}).harness))) {
        for (r = ks.length; r-- && !ks[r].targetTest(t); );
        i = ks[r];
      }
      for (r = e.length; r--; )
        (e[r] && (e[r]._gsap || (e[r]._gsap = new Oo(e[r], i)))) ||
          e.splice(r, 1);
      return e;
    },
    Ni = function (e) {
      return e._gsap || Dn(Nt(e))[0]._gsap;
    },
    io = function (e, t, i) {
      return (i = e[t]) && Me(i)
        ? e[t]()
        : (xn(i) && e.getAttribute && e.getAttribute(t)) || i;
    },
    vt = function (e, t) {
      return (e = e.split(",")).forEach(t) || e;
    },
    ke = function (e) {
      return Math.round(e * 1e5) / 1e5 || 0;
    },
    De = function (e) {
      return Math.round(e * 1e7) / 1e7 || 0;
    },
    hr = function (e, t) {
      var i = t.charAt(0),
        r = parseFloat(t.substr(2));
      return (
        (e = parseFloat(e)),
        i === "+" ? e + r : i === "-" ? e - r : i === "*" ? e * r : e / r
      );
    },
    yc = function (e, t) {
      for (var i = t.length, r = 0; e.indexOf(t[r]) < 0 && ++r < i; );
      return r < i;
    },
    Os = function () {
      var e = Si.length,
        t = Si.slice(0),
        i,
        r;
      for (kn = {}, Si.length = 0, i = 0; i < e; i++)
        (r = t[i]),
          r && r._lazy && (r.render(r._lazy[0], r._lazy[1], !0)._lazy = 0);
    },
    In = function (e) {
      return !!(e._initted || e._startAt || e.add);
    },
    ro = function (e, t, i, r) {
      Si.length && !Ue && Os(),
        e.render(t, i, !!(Ue && t < 0 && In(e))),
        Si.length && !Ue && Os();
    },
    so = function (e) {
      var t = parseFloat(e);
      return (t || t === 0) && (e + "").match(Ka).length < 2
        ? t
        : Xe(e)
        ? e.trim()
        : e;
    },
    no = function (e) {
      return e;
    },
    Ct = function (e, t) {
      for (var i in t) i in e || (e[i] = t[i]);
      return e;
    },
    bc = function (e) {
      return function (t, i) {
        for (var r in i)
          r in t || (r === "duration" && e) || r === "ease" || (t[r] = i[r]);
      };
    },
    mr = function (e, t) {
      for (var i in t) e[i] = t[i];
      return e;
    },
    ao = function n(e, t) {
      for (var i in t)
        i !== "__proto__" &&
          i !== "constructor" &&
          i !== "prototype" &&
          (e[i] = ti(t[i]) ? n(e[i] || (e[i] = {}), t[i]) : t[i]);
      return e;
    },
    Ls = function (e, t) {
      var i = {},
        r;
      for (r in e) r in t || (i[r] = e[r]);
      return i;
    },
    Xr = function (e) {
      var t = e.parent || Se,
        i = e.keyframes ? bc(et(e.keyframes)) : Ct;
      if (gt(e.inherit))
        for (; t; ) i(e, t.vars.defaults), (t = t.parent || t._dp);
      return e;
    },
    xc = function (e, t) {
      for (var i = e.length, r = i === t.length; r && i-- && e[i] === t[i]; );
      return i < 0;
    },
    oo = function (e, t, i, r, s) {
      var o = e[r],
        a;
      if (s) for (a = t[s]; o && o[s] > a; ) o = o._prev;
      return (
        o
          ? ((t._next = o._next), (o._next = t))
          : ((t._next = e[i]), (e[i] = t)),
        t._next ? (t._next._prev = t) : (e[r] = t),
        (t._prev = o),
        (t.parent = t._dp = e),
        t
      );
    },
    Ds = function (e, t, i, r) {
      i === void 0 && (i = "_first"), r === void 0 && (r = "_last");
      var s = t._prev,
        o = t._next;
      s ? (s._next = o) : e[i] === t && (e[i] = o),
        o ? (o._prev = s) : e[r] === t && (e[r] = s),
        (t._next = t._prev = t.parent = null);
    },
    Ti = function (e, t) {
      e.parent &&
        (!t || e.parent.autoRemoveChildren) &&
        e.parent.remove &&
        e.parent.remove(e),
        (e._act = 0);
    },
    Xi = function (e, t) {
      if (e && (!t || t._end > e._dur || t._start < 0))
        for (var i = e; i; ) (i._dirty = 1), (i = i.parent);
      return e;
    },
    Sc = function (e) {
      for (var t = e.parent; t && t.parent; )
        (t._dirty = 1), t.totalDuration(), (t = t.parent);
      return e;
    },
    zn = function (e, t, i, r) {
      return (
        e._startAt &&
        (Ue
          ? e._startAt.revert(As)
          : (e.vars.immediateRender && !e.vars.autoRevert) ||
            e._startAt.render(t, !0, r))
      );
    },
    Tc = function n(e) {
      return !e || (e._ts && n(e.parent));
    },
    lo = function (e) {
      return e._repeat ? gr(e._tTime, (e = e.duration() + e._rDelay)) * e : 0;
    },
    gr = function (e, t) {
      var i = Math.floor((e = De(e / t)));
      return e && i === e ? i - 1 : i;
    },
    Is = function (e, t) {
      return (
        (e - t._start) * t._ts +
        (t._ts >= 0 ? 0 : t._dirty ? t.totalDuration() : t._tDur)
      );
    },
    zs = function (e) {
      return (e._end = De(
        e._start + (e._tDur / Math.abs(e._ts || e._rts || fe) || 0)
      ));
    },
    Rs = function (e, t) {
      var i = e._dp;
      return (
        i &&
          i.smoothChildTiming &&
          e._ts &&
          ((e._start = De(
            i._time -
              (e._ts > 0
                ? t / e._ts
                : ((e._dirty ? e.totalDuration() : e._tDur) - t) / -e._ts)
          )),
          zs(e),
          i._dirty || Xi(i, e)),
        e
      );
    },
    co = function (e, t) {
      var i;
      if (
        ((t._time ||
          (!t._dur && t._initted) ||
          (t._start < e._time && (t._dur || !t.add))) &&
          ((i = Is(e.rawTime(), t)),
          (!t._dur || Gr(0, t.totalDuration(), i) - t._tTime > fe) &&
            t.render(i, !0)),
        Xi(e, t)._dp && e._initted && e._time >= e._dur && e._ts)
      ) {
        if (e._dur < e.duration())
          for (i = e; i._dp; )
            i.rawTime() >= 0 && i.totalTime(i._tTime), (i = i._dp);
        e._zTime = -fe;
      }
    },
    ri = function (e, t, i, r) {
      return (
        t.parent && Ti(t),
        (t._start = De(
          (fi(i) ? i : i || e !== Se ? Yt(e, i, t) : e._time) + t._delay
        )),
        (t._end = De(
          t._start + (t.totalDuration() / Math.abs(t.timeScale()) || 0)
        )),
        oo(e, t, "_first", "_last", e._sort ? "_start" : 0),
        Rn(t) || (e._recent = t),
        r || co(e, t),
        e._ts < 0 && Rs(e, e._tTime),
        e
      );
    },
    uo = function (e, t) {
      return (
        (Et.ScrollTrigger || Pn("scrollTrigger", t)) &&
        Et.ScrollTrigger.create(t, e)
      );
    },
    fo = function (e, t, i, r, s) {
      if ((Vn(e, t, s), !e._initted)) return 1;
      if (
        !i &&
        e._pt &&
        !Ue &&
        ((e._dur && e.vars.lazy !== !1) || (!e._dur && e.vars.lazy)) &&
        eo !== At.frame
      )
        return Si.push(e), (e._lazy = [s, r]), 1;
    },
    Ec = function n(e) {
      var t = e.parent;
      return t && t._ts && t._initted && !t._lock && (t.rawTime() < 0 || n(t));
    },
    Rn = function (e) {
      var t = e.data;
      return t === "isFromStart" || t === "isStart";
    },
    Mc = function (e, t, i, r) {
      var s = e.ratio,
        o =
          t < 0 ||
          (!t &&
            ((!e._start && Ec(e) && !(!e._initted && Rn(e))) ||
              ((e._ts < 0 || e._dp._ts < 0) && !Rn(e))))
            ? 0
            : 1,
        a = e._rDelay,
        c = 0,
        l,
        d,
        h;
      if (
        (a &&
          e._repeat &&
          ((c = Gr(0, e._tDur, t)),
          (d = gr(c, a)),
          e._yoyo && d & 1 && (o = 1 - o),
          d !== gr(e._tTime, a) &&
            ((s = 1 - o),
            e.vars.repeatRefresh && e._initted && e.invalidate())),
        o !== s || Ue || r || e._zTime === fe || (!t && e._zTime))
      ) {
        if (!e._initted && fo(e, t, r, i, c)) return;
        for (
          h = e._zTime,
            e._zTime = t || (i ? fe : 0),
            i || (i = t && !h),
            e.ratio = o,
            e._from && (o = 1 - o),
            e._time = 0,
            e._tTime = c,
            l = e._pt;
          l;

        )
          l.r(o, l.d), (l = l._next);
        t < 0 && zn(e, t, i, !0),
          e._onUpdate && !i && Pt(e, "onUpdate"),
          c && e._repeat && !i && e.parent && Pt(e, "onRepeat"),
          (t >= e._tDur || t < 0) &&
            e.ratio === o &&
            (o && Ti(e, 1),
            !i &&
              !Ue &&
              (Pt(e, o ? "onComplete" : "onReverseComplete", !0),
              e._prom && e._prom()));
      } else e._zTime || (e._zTime = t);
    },
    Cc = function (e, t, i) {
      var r;
      if (i > t)
        for (r = e._first; r && r._start <= i; ) {
          if (r.data === "isPause" && r._start > t) return r;
          r = r._next;
        }
      else
        for (r = e._last; r && r._start >= i; ) {
          if (r.data === "isPause" && r._start < t) return r;
          r = r._prev;
        }
    },
    vr = function (e, t, i, r) {
      var s = e._repeat,
        o = De(t) || 0,
        a = e._tTime / e._tDur;
      return (
        a && !r && (e._time *= o / e._dur),
        (e._dur = o),
        (e._tDur = s ? (s < 0 ? 1e10 : De(o * (s + 1) + e._rDelay * s)) : o),
        a > 0 && !r && Rs(e, (e._tTime = e._tDur * a)),
        e.parent && zs(e),
        i || Xi(e.parent, e),
        e
      );
    },
    po = function (e) {
      return e instanceof ct ? Xi(e) : vr(e, e._dur);
    },
    Pc = { _start: 0, endTime: Nr, totalDuration: Nr },
    Yt = function n(e, t, i) {
      var r = e.labels,
        s = e._recent || Pc,
        o = e.duration() >= Ft ? s.endTime(!1) : e._dur,
        a,
        c,
        l;
      return Xe(t) && (isNaN(t) || t in r)
        ? ((c = t.charAt(0)),
          (l = t.substr(-1) === "%"),
          (a = t.indexOf("=")),
          c === "<" || c === ">"
            ? (a >= 0 && (t = t.replace(/=/, "")),
              (c === "<" ? s._start : s.endTime(s._repeat >= 0)) +
                (parseFloat(t.substr(1)) || 0) *
                  (l ? (a < 0 ? s : i).totalDuration() / 100 : 1))
            : a < 0
            ? (t in r || (r[t] = o), r[t])
            : ((c = parseFloat(t.charAt(a - 1) + t.substr(a + 1))),
              l && i && (c = (c / 100) * (et(i) ? i[0] : i).totalDuration()),
              a > 1 ? n(e, t.substr(0, a - 1), i) + c : o + c))
        : t == null
        ? o
        : +t;
    },
    Hr = function (e, t, i) {
      var r = fi(t[1]),
        s = (r ? 2 : 1) + (e < 2 ? 0 : 1),
        o = t[s],
        a,
        c;
      if ((r && (o.duration = t[1]), (o.parent = i), e)) {
        for (a = o, c = i; c && !("immediateRender" in a); )
          (a = c.vars.defaults || {}), (c = gt(c.vars.inherit) && c.parent);
        (o.immediateRender = gt(a.immediateRender)),
          e < 2 ? (o.runBackwards = 1) : (o.startAt = t[s - 1]);
      }
      return new Ie(t[0], o, t[s + 1]);
    },
    Ei = function (e, t) {
      return e || e === 0 ? t(e) : t;
    },
    Gr = function (e, t, i) {
      return i < e ? e : i > t ? t : i;
    },
    tt = function (e, t) {
      return !Xe(e) || !(t = vc.exec(e)) ? "" : t[1];
    },
    Ac = function (e, t, i) {
      return Ei(i, function (r) {
        return Gr(e, t, r);
      });
    },
    $n = [].slice,
    ho = function (e, t) {
      return (
        e &&
        ti(e) &&
        "length" in e &&
        ((!t && !e.length) || (e.length - 1 in e && ti(e[0]))) &&
        !e.nodeType &&
        e !== ii
      );
    },
    kc = function (e, t, i) {
      return (
        i === void 0 && (i = []),
        e.forEach(function (r) {
          var s;
          return (Xe(r) && !t) || ho(r, 1)
            ? (s = i).push.apply(s, Nt(r))
            : i.push(r);
        }) || i
      );
    },
    Nt = function (e, t, i) {
      return _e && !t && _e.selector
        ? _e.selector(e)
        : Xe(e) && !i && (Mn || !wr())
        ? $n.call((t || Cn).querySelectorAll(e), 0)
        : et(e)
        ? kc(e, i)
        : ho(e)
        ? $n.call(e, 0)
        : e
        ? [e]
        : [];
    },
    Bn = function (e) {
      return (
        (e = Nt(e)[0] || Yr("Invalid scope") || {}),
        function (t) {
          var i = e.current || e.nativeElement || e;
          return Nt(
            t,
            i.querySelectorAll
              ? i
              : i === e
              ? Yr("Invalid scope") || Cn.createElement("div")
              : e
          );
        }
      );
    },
    mo = function (e) {
      return e.sort(function () {
        return 0.5 - Math.random();
      });
    },
    go = function (e) {
      if (Me(e)) return e;
      var t = ti(e) ? e : { each: e },
        i = Hi(t.ease),
        r = t.from || 0,
        s = parseFloat(t.base) || 0,
        o = {},
        a = r > 0 && r < 1,
        c = isNaN(r) || a,
        l = t.axis,
        d = r,
        h = r;
      return (
        Xe(r)
          ? (d = h = { center: 0.5, edges: 0.5, end: 1 }[r] || 0)
          : !a && c && ((d = r[0]), (h = r[1])),
        function (m, p, f) {
          var u = (f || t).length,
            g = o[u],
            w,
            v,
            _,
            y,
            b,
            M,
            x,
            C,
            S;
          if (!g) {
            if (((S = t.grid === "auto" ? 0 : (t.grid || [1, Ft])[1]), !S)) {
              for (
                x = -Ft;
                x < (x = f[S++].getBoundingClientRect().left) && S < u;

              );
              S < u && S--;
            }
            for (
              g = o[u] = [],
                w = c ? Math.min(S, u) * d - 0.5 : r % S,
                v = S === Ft ? 0 : c ? (u * h) / S - 0.5 : (r / S) | 0,
                x = 0,
                C = Ft,
                M = 0;
              M < u;
              M++
            )
              (_ = (M % S) - w),
                (y = v - ((M / S) | 0)),
                (g[M] = b =
                  l ? Math.abs(l === "y" ? y : _) : qa(_ * _ + y * y)),
                b > x && (x = b),
                b < C && (C = b);
            r === "random" && mo(g),
              (g.max = x - C),
              (g.min = C),
              (g.v = u =
                (parseFloat(t.amount) ||
                  parseFloat(t.each) *
                    (S > u
                      ? u - 1
                      : l
                      ? l === "y"
                        ? u / S
                        : S
                      : Math.max(S, u / S)) ||
                  0) * (r === "edges" ? -1 : 1)),
              (g.b = u < 0 ? s - u : s),
              (g.u = tt(t.amount || t.each) || 0),
              (i = i && u < 0 ? Po(i) : i);
          }
          return (
            (u = (g[m] - g.min) / g.max || 0),
            De(g.b + (i ? i(u) : u) * g.v) + g.u
          );
        }
      );
    },
    Fn = function (e) {
      var t = Math.pow(10, ((e + "").split(".")[1] || "").length);
      return function (i) {
        var r = De(Math.round(parseFloat(i) / e) * e * t);
        return (r - (r % 1)) / t + (fi(i) ? 0 : tt(i));
      };
    },
    vo = function (e, t) {
      var i = et(e),
        r,
        s;
      return (
        !i &&
          ti(e) &&
          ((r = i = e.radius || Ft),
          e.values
            ? ((e = Nt(e.values)), (s = !fi(e[0])) && (r *= r))
            : (e = Fn(e.increment))),
        Ei(
          t,
          i
            ? Me(e)
              ? function (o) {
                  return (s = e(o)), Math.abs(s - o) <= r ? s : o;
                }
              : function (o) {
                  for (
                    var a = parseFloat(s ? o.x : o),
                      c = parseFloat(s ? o.y : 0),
                      l = Ft,
                      d = 0,
                      h = e.length,
                      m,
                      p;
                    h--;

                  )
                    s
                      ? ((m = e[h].x - a),
                        (p = e[h].y - c),
                        (m = m * m + p * p))
                      : (m = Math.abs(e[h] - a)),
                      m < l && ((l = m), (d = h));
                  return (
                    (d = !r || l <= r ? e[d] : o),
                    s || d === o || fi(o) ? d : d + tt(o)
                  );
                }
            : Fn(e)
        )
      );
    },
    _o = function (e, t, i, r) {
      return Ei(et(e) ? !t : i === !0 ? !!(i = 0) : !r, function () {
        return et(e)
          ? e[~~(Math.random() * e.length)]
          : (i = i || 1e-5) &&
              (r = i < 1 ? Math.pow(10, (i + "").length - 2) : 1) &&
              Math.floor(
                Math.round(
                  (e - i / 2 + Math.random() * (t - e + i * 0.99)) / i
                ) *
                  i *
                  r
              ) / r;
      });
    },
    Oc = function () {
      for (var e = arguments.length, t = new Array(e), i = 0; i < e; i++)
        t[i] = arguments[i];
      return function (r) {
        return t.reduce(function (s, o) {
          return o(s);
        }, r);
      };
    },
    Lc = function (e, t) {
      return function (i) {
        return e(parseFloat(i)) + (t || tt(i));
      };
    },
    Dc = function (e, t, i) {
      return yo(e, t, 0, 1, i);
    },
    wo = function (e, t, i) {
      return Ei(i, function (r) {
        return e[~~t(r)];
      });
    },
    Ic = function n(e, t, i) {
      var r = t - e;
      return et(e)
        ? wo(e, n(0, e.length), t)
        : Ei(i, function (s) {
            return ((r + ((s - e) % r)) % r) + e;
          });
    },
    zc = function n(e, t, i) {
      var r = t - e,
        s = r * 2;
      return et(e)
        ? wo(e, n(0, e.length - 1), t)
        : Ei(i, function (o) {
            return (o = (s + ((o - e) % s)) % s || 0), e + (o > r ? s - o : o);
          });
    },
    Vr = function (e) {
      for (var t = 0, i = "", r, s, o, a; ~(r = e.indexOf("random(", t)); )
        (o = e.indexOf(")", r)),
          (a = e.charAt(r + 7) === "["),
          (s = e.substr(r + 7, o - r - 7).match(a ? Ka : Tn)),
          (i +=
            e.substr(t, r - t) +
            _o(a ? s : +s[0], a ? 0 : +s[1], +s[2] || 1e-5)),
          (t = o + 1);
      return i + e.substr(t, e.length - t);
    },
    yo = function (e, t, i, r, s) {
      var o = t - e,
        a = r - i;
      return Ei(s, function (c) {
        return i + (((c - e) / o) * a || 0);
      });
    },
    Rc = function n(e, t, i, r) {
      var s = isNaN(e + t)
        ? 0
        : function (p) {
            return (1 - p) * e + p * t;
          };
      if (!s) {
        var o = Xe(e),
          a = {},
          c,
          l,
          d,
          h,
          m;
        if ((i === !0 && (r = 1) && (i = null), o))
          (e = { p: e }), (t = { p: t });
        else if (et(e) && !et(t)) {
          for (d = [], h = e.length, m = h - 2, l = 1; l < h; l++)
            d.push(n(e[l - 1], e[l]));
          h--,
            (s = function (f) {
              f *= h;
              var u = Math.min(m, ~~f);
              return d[u](f - u);
            }),
            (i = t);
        } else r || (e = mr(et(e) ? [] : {}, e));
        if (!d) {
          for (c in t) Hn.call(a, e, c, "get", t[c]);
          s = function (f) {
            return Un(f, a) || (o ? e.p : e);
          };
        }
      }
      return Ei(i, s);
    },
    bo = function (e, t, i) {
      var r = e.labels,
        s = Ft,
        o,
        a,
        c;
      for (o in r)
        (a = r[o] - t),
          a < 0 == !!i && a && s > (a = Math.abs(a)) && ((c = o), (s = a));
      return c;
    },
    Pt = function (e, t, i) {
      var r = e.vars,
        s = r[t],
        o = _e,
        a = e._ctx,
        c,
        l,
        d;
      if (s)
        return (
          (c = r[t + "Params"]),
          (l = r.callbackScope || e),
          i && Si.length && Os(),
          a && (_e = a),
          (d = c ? s.apply(l, c) : s.call(l)),
          (_e = o),
          d
        );
    },
    qr = function (e) {
      return (
        Ti(e),
        e.scrollTrigger && e.scrollTrigger.kill(!!Ue),
        e.progress() < 1 && Pt(e, "onInterrupt"),
        e
      );
    },
    _r,
    xo = [],
    So = function (e) {
      if (e)
        if (((e = (!e.name && e.default) || e), Sn() || e.headless)) {
          var t = e.name,
            i = Me(e),
            r =
              t && !i && e.init
                ? function () {
                    this._props = [];
                  }
                : e,
            s = {
              init: Nr,
              render: Un,
              add: Hn,
              kill: Qc,
              modifier: Zc,
              rawVars: 0,
            },
            o = {
              targetTest: 0,
              get: 0,
              getSetter: Wn,
              aliases: {},
              register: 0,
            };
          if ((wr(), e !== r)) {
            if (Mt[t]) return;
            Ct(r, Ct(Ls(e, s), o)),
              mr(r.prototype, mr(s, Ls(e, o))),
              (Mt[(r.prop = t)] = r),
              e.targetTest && (ks.push(r), (An[t] = 1)),
              (t =
                (t === "css"
                  ? "CSS"
                  : t.charAt(0).toUpperCase() + t.substr(1)) + "Plugin");
          }
          Ja(t, r), e.register && e.register(wt, r, _t);
        } else xo.push(e);
    },
    pe = 255,
    Wr = {
      aqua: [0, pe, pe],
      lime: [0, pe, 0],
      silver: [192, 192, 192],
      black: [0, 0, 0],
      maroon: [128, 0, 0],
      teal: [0, 128, 128],
      blue: [0, 0, pe],
      navy: [0, 0, 128],
      white: [pe, pe, pe],
      olive: [128, 128, 0],
      yellow: [pe, pe, 0],
      orange: [pe, 165, 0],
      gray: [128, 128, 128],
      purple: [128, 0, 128],
      green: [0, 128, 0],
      red: [pe, 0, 0],
      pink: [pe, 192, 203],
      cyan: [0, pe, pe],
      transparent: [pe, pe, pe, 0],
    },
    Yn = function (e, t, i) {
      return (
        (e += e < 0 ? 1 : e > 1 ? -1 : 0),
        ((e * 6 < 1
          ? t + (i - t) * e * 6
          : e < 0.5
          ? i
          : e * 3 < 2
          ? t + (i - t) * (2 / 3 - e) * 6
          : t) *
          pe +
          0.5) |
          0
      );
    },
    To = function (e, t, i) {
      var r = e ? (fi(e) ? [e >> 16, (e >> 8) & pe, e & pe] : 0) : Wr.black,
        s,
        o,
        a,
        c,
        l,
        d,
        h,
        m,
        p,
        f;
      if (!r) {
        if ((e.substr(-1) === "," && (e = e.substr(0, e.length - 1)), Wr[e]))
          r = Wr[e];
        else if (e.charAt(0) === "#") {
          if (
            (e.length < 6 &&
              ((s = e.charAt(1)),
              (o = e.charAt(2)),
              (a = e.charAt(3)),
              (e =
                "#" +
                s +
                s +
                o +
                o +
                a +
                a +
                (e.length === 5 ? e.charAt(4) + e.charAt(4) : ""))),
            e.length === 9)
          )
            return (
              (r = parseInt(e.substr(1, 6), 16)),
              [r >> 16, (r >> 8) & pe, r & pe, parseInt(e.substr(7), 16) / 255]
            );
          (e = parseInt(e.substr(1), 16)),
            (r = [e >> 16, (e >> 8) & pe, e & pe]);
        } else if (e.substr(0, 3) === "hsl") {
          if (((r = f = e.match(Tn)), !t))
            (c = (+r[0] % 360) / 360),
              (l = +r[1] / 100),
              (d = +r[2] / 100),
              (o = d <= 0.5 ? d * (l + 1) : d + l - d * l),
              (s = d * 2 - o),
              r.length > 3 && (r[3] *= 1),
              (r[0] = Yn(c + 1 / 3, s, o)),
              (r[1] = Yn(c, s, o)),
              (r[2] = Yn(c - 1 / 3, s, o));
          else if (~e.indexOf("="))
            return (r = e.match(Ua)), i && r.length < 4 && (r[3] = 1), r;
        } else r = e.match(Tn) || Wr.transparent;
        r = r.map(Number);
      }
      return (
        t &&
          !f &&
          ((s = r[0] / pe),
          (o = r[1] / pe),
          (a = r[2] / pe),
          (h = Math.max(s, o, a)),
          (m = Math.min(s, o, a)),
          (d = (h + m) / 2),
          h === m
            ? (c = l = 0)
            : ((p = h - m),
              (l = d > 0.5 ? p / (2 - h - m) : p / (h + m)),
              (c =
                h === s
                  ? (o - a) / p + (o < a ? 6 : 0)
                  : h === o
                  ? (a - s) / p + 2
                  : (s - o) / p + 4),
              (c *= 60)),
          (r[0] = ~~(c + 0.5)),
          (r[1] = ~~(l * 100 + 0.5)),
          (r[2] = ~~(d * 100 + 0.5))),
        i && r.length < 4 && (r[3] = 1),
        r
      );
    },
    Eo = function (e) {
      var t = [],
        i = [],
        r = -1;
      return (
        e.split(Mi).forEach(function (s) {
          var o = s.match(pr) || [];
          t.push.apply(t, o), i.push((r += o.length + 1));
        }),
        (t.c = i),
        t
      );
    },
    Mo = function (e, t, i) {
      var r = "",
        s = (e + r).match(Mi),
        o = t ? "hsla(" : "rgba(",
        a = 0,
        c,
        l,
        d,
        h;
      if (!s) return e;
      if (
        ((s = s.map(function (m) {
          return (
            (m = To(m, t, 1)) &&
            o +
              (t
                ? m[0] + "," + m[1] + "%," + m[2] + "%," + m[3]
                : m.join(",")) +
              ")"
          );
        })),
        i && ((d = Eo(e)), (c = i.c), c.join(r) !== d.c.join(r)))
      )
        for (l = e.replace(Mi, "1").split(pr), h = l.length - 1; a < h; a++)
          r +=
            l[a] +
            (~c.indexOf(a)
              ? s.shift() || o + "0,0,0,0)"
              : (d.length ? d : s.length ? s : i).shift());
      if (!l)
        for (l = e.split(Mi), h = l.length - 1; a < h; a++) r += l[a] + s[a];
      return r + l[h];
    },
    Mi = (function () {
      var n =
          "(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",
        e;
      for (e in Wr) n += "|" + e + "\\b";
      return new RegExp(n + ")", "gi");
    })(),
    $c = /hsl[a]?\(/,
    Co = function (e) {
      var t = e.join(" "),
        i;
      if (((Mi.lastIndex = 0), Mi.test(t)))
        return (
          (i = $c.test(t)),
          (e[1] = Mo(e[1], i)),
          (e[0] = Mo(e[0], i, Eo(e[1]))),
          !0
        );
    },
    Ur,
    At = (function () {
      var n = Date.now,
        e = 500,
        t = 33,
        i = n(),
        r = i,
        s = 1e3 / 240,
        o = s,
        a = [],
        c,
        l,
        d,
        h,
        m,
        p,
        f = function u(g) {
          var w = n() - r,
            v = g === !0,
            _,
            y,
            b,
            M;
          if (
            ((w > e || w < 0) && (i += w - t),
            (r += w),
            (b = r - i),
            (_ = b - o),
            (_ > 0 || v) &&
              ((M = ++h.frame),
              (m = b - h.time * 1e3),
              (h.time = b = b / 1e3),
              (o += _ + (_ >= s ? 4 : s - _)),
              (y = 1)),
            v || (c = l(u)),
            y)
          )
            for (p = 0; p < a.length; p++) a[p](b, m, M, g);
        };
      return (
        (h = {
          time: 0,
          frame: 0,
          tick: function () {
            f(!0);
          },
          deltaRatio: function (g) {
            return m / (1e3 / (g || 60));
          },
          wake: function () {
            Za &&
              (!Mn &&
                Sn() &&
                ((ii = Mn = window),
                (Cn = ii.document || {}),
                (Et.gsap = wt),
                (ii.gsapVersions || (ii.gsapVersions = [])).push(wt.version),
                Qa(Ps || ii.GreenSockGlobals || (!ii.gsap && ii) || {}),
                xo.forEach(So)),
              (d = typeof requestAnimationFrame < "u" && requestAnimationFrame),
              c && h.sleep(),
              (l =
                d ||
                function (g) {
                  return setTimeout(g, (o - h.time * 1e3 + 1) | 0);
                }),
              (Ur = 1),
              f(2));
          },
          sleep: function () {
            (d ? cancelAnimationFrame : clearTimeout)(c), (Ur = 0), (l = Nr);
          },
          lagSmoothing: function (g, w) {
            (e = g || 1 / 0), (t = Math.min(w || 33, e));
          },
          fps: function (g) {
            (s = 1e3 / (g || 240)), (o = h.time * 1e3 + s);
          },
          add: function (g, w, v) {
            var _ = w
              ? function (y, b, M, x) {
                  g(y, b, M, x), h.remove(_);
                }
              : g;
            return h.remove(g), a[v ? "unshift" : "push"](_), wr(), _;
          },
          remove: function (g, w) {
            ~(w = a.indexOf(g)) && a.splice(w, 1) && p >= w && p--;
          },
          _listeners: a,
        }),
        h
      );
    })(),
    wr = function () {
      return !Ur && At.wake();
    },
    se = {},
    Bc = /^[\d.\-M][\d.\-,\s]/,
    Fc = /["']/g,
    Yc = function (e) {
      for (
        var t = {},
          i = e.substr(1, e.length - 3).split(":"),
          r = i[0],
          s = 1,
          o = i.length,
          a,
          c,
          l;
        s < o;
        s++
      )
        (c = i[s]),
          (a = s !== o - 1 ? c.lastIndexOf(",") : c.length),
          (l = c.substr(0, a)),
          (t[r] = isNaN(l) ? l.replace(Fc, "").trim() : +l),
          (r = c.substr(a + 1).trim());
      return t;
    },
    Nc = function (e) {
      var t = e.indexOf("(") + 1,
        i = e.indexOf(")"),
        r = e.indexOf("(", t);
      return e.substring(t, ~r && r < i ? e.indexOf(")", i + 1) : i);
    },
    Xc = function (e) {
      var t = (e + "").split("("),
        i = se[t[0]];
      return i && t.length > 1 && i.config
        ? i.config.apply(
            null,
            ~e.indexOf("{") ? [Yc(t[1])] : Nc(e).split(",").map(so)
          )
        : se._CE && Bc.test(e)
        ? se._CE("", e)
        : i;
    },
    Po = function (e) {
      return function (t) {
        return 1 - e(1 - t);
      };
    },
    Ao = function n(e, t) {
      for (var i = e._first, r; i; )
        i instanceof ct
          ? n(i, t)
          : i.vars.yoyoEase &&
            (!i._yoyo || !i._repeat) &&
            i._yoyo !== t &&
            (i.timeline
              ? n(i.timeline, t)
              : ((r = i._ease),
                (i._ease = i._yEase),
                (i._yEase = r),
                (i._yoyo = t))),
          (i = i._next);
    },
    Hi = function (e, t) {
      return (e && (Me(e) ? e : se[e] || Xc(e))) || t;
    },
    Gi = function (e, t, i, r) {
      i === void 0 &&
        (i = function (c) {
          return 1 - t(1 - c);
        }),
        r === void 0 &&
          (r = function (c) {
            return c < 0.5 ? t(c * 2) / 2 : 1 - t((1 - c) * 2) / 2;
          });
      var s = { easeIn: t, easeOut: i, easeInOut: r },
        o;
      return (
        vt(e, function (a) {
          (se[a] = Et[a] = s), (se[(o = a.toLowerCase())] = i);
          for (var c in s)
            se[
              o + (c === "easeIn" ? ".in" : c === "easeOut" ? ".out" : ".inOut")
            ] = se[a + "." + c] = s[c];
        }),
        s
      );
    },
    ko = function (e) {
      return function (t) {
        return t < 0.5 ? (1 - e(1 - t * 2)) / 2 : 0.5 + e((t - 0.5) * 2) / 2;
      };
    },
    Nn = function n(e, t, i) {
      var r = t >= 1 ? t : 1,
        s = (i || (e ? 0.3 : 0.45)) / (t < 1 ? t : 1),
        o = (s / bn) * (Math.asin(1 / r) || 0),
        a = function (d) {
          return d === 1 ? 1 : r * Math.pow(2, -10 * d) * gc((d - o) * s) + 1;
        },
        c =
          e === "out"
            ? a
            : e === "in"
            ? function (l) {
                return 1 - a(1 - l);
              }
            : ko(a);
      return (
        (s = bn / s),
        (c.config = function (l, d) {
          return n(e, l, d);
        }),
        c
      );
    },
    Xn = function n(e, t) {
      t === void 0 && (t = 1.70158);
      var i = function (o) {
          return o ? --o * o * ((t + 1) * o + t) + 1 : 0;
        },
        r =
          e === "out"
            ? i
            : e === "in"
            ? function (s) {
                return 1 - i(1 - s);
              }
            : ko(i);
      return (
        (r.config = function (s) {
          return n(e, s);
        }),
        r
      );
    };
  vt("Linear,Quad,Cubic,Quart,Quint,Strong", function (n, e) {
    var t = e < 5 ? e + 1 : e;
    Gi(
      n + ",Power" + (t - 1),
      e
        ? function (i) {
            return Math.pow(i, t);
          }
        : function (i) {
            return i;
          },
      function (i) {
        return 1 - Math.pow(1 - i, t);
      },
      function (i) {
        return i < 0.5
          ? Math.pow(i * 2, t) / 2
          : 1 - Math.pow((1 - i) * 2, t) / 2;
      }
    );
  }),
    (se.Linear.easeNone = se.none = se.Linear.easeIn),
    Gi("Elastic", Nn("in"), Nn("out"), Nn()),
    (function (n, e) {
      var t = 1 / e,
        i = 2 * t,
        r = 2.5 * t,
        s = function (a) {
          return a < t
            ? n * a * a
            : a < i
            ? n * Math.pow(a - 1.5 / e, 2) + 0.75
            : a < r
            ? n * (a -= 2.25 / e) * a + 0.9375
            : n * Math.pow(a - 2.625 / e, 2) + 0.984375;
        };
      Gi(
        "Bounce",
        function (o) {
          return 1 - s(1 - o);
        },
        s
      );
    })(7.5625, 2.75),
    Gi("Expo", function (n) {
      return Math.pow(2, 10 * (n - 1)) * n + n * n * n * n * n * n * (1 - n);
    }),
    Gi("Circ", function (n) {
      return -(qa(1 - n * n) - 1);
    }),
    Gi("Sine", function (n) {
      return n === 1 ? 1 : -mc(n * pc) + 1;
    }),
    Gi("Back", Xn("in"), Xn("out"), Xn()),
    (se.SteppedEase =
      se.steps =
      Et.SteppedEase =
        {
          config: function (e, t) {
            e === void 0 && (e = 1);
            var i = 1 / e,
              r = e + (t ? 0 : 1),
              s = t ? 1 : 0,
              o = 1 - fe;
            return function (a) {
              return (((r * Gr(0, o, a)) | 0) + s) * i;
            };
          },
        }),
    (fr.ease = se["quad.out"]),
    vt(
      "onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",
      function (n) {
        return (Ln += n + "," + n + "Params,");
      }
    );
  var Oo = function (e, t) {
      (this.id = hc++),
        (e._gsap = this),
        (this.target = e),
        (this.harness = t),
        (this.get = t ? t.get : io),
        (this.set = t ? t.getSetter : Wn);
    },
    jr = (function () {
      function n(t) {
        (this.vars = t),
          (this._delay = +t.delay || 0),
          (this._repeat = t.repeat === 1 / 0 ? -2 : t.repeat || 0) &&
            ((this._rDelay = t.repeatDelay || 0),
            (this._yoyo = !!t.yoyo || !!t.yoyoEase)),
          (this._ts = 1),
          vr(this, +t.duration, 1, 1),
          (this.data = t.data),
          _e && ((this._ctx = _e), _e.data.push(this)),
          Ur || At.wake();
      }
      var e = n.prototype;
      return (
        (e.delay = function (i) {
          return i || i === 0
            ? (this.parent &&
                this.parent.smoothChildTiming &&
                this.startTime(this._start + i - this._delay),
              (this._delay = i),
              this)
            : this._delay;
        }),
        (e.duration = function (i) {
          return arguments.length
            ? this.totalDuration(
                this._repeat > 0 ? i + (i + this._rDelay) * this._repeat : i
              )
            : this.totalDuration() && this._dur;
        }),
        (e.totalDuration = function (i) {
          return arguments.length
            ? ((this._dirty = 0),
              vr(
                this,
                this._repeat < 0
                  ? i
                  : (i - this._repeat * this._rDelay) / (this._repeat + 1)
              ))
            : this._tDur;
        }),
        (e.totalTime = function (i, r) {
          if ((wr(), !arguments.length)) return this._tTime;
          var s = this._dp;
          if (s && s.smoothChildTiming && this._ts) {
            for (
              Rs(this, i), !s._dp || s.parent || co(s, this);
              s && s.parent;

            )
              s.parent._time !==
                s._start +
                  (s._ts >= 0
                    ? s._tTime / s._ts
                    : (s.totalDuration() - s._tTime) / -s._ts) &&
                s.totalTime(s._tTime, !0),
                (s = s.parent);
            !this.parent &&
              this._dp.autoRemoveChildren &&
              ((this._ts > 0 && i < this._tDur) ||
                (this._ts < 0 && i > 0) ||
                (!this._tDur && !i)) &&
              ri(this._dp, this, this._start - this._delay);
          }
          return (
            (this._tTime !== i ||
              (!this._dur && !r) ||
              (this._initted && Math.abs(this._zTime) === fe) ||
              (!i && !this._initted && (this.add || this._ptLookup))) &&
              (this._ts || (this._pTime = i), ro(this, i, r)),
            this
          );
        }),
        (e.time = function (i, r) {
          return arguments.length
            ? this.totalTime(
                Math.min(this.totalDuration(), i + lo(this)) %
                  (this._dur + this._rDelay) || (i ? this._dur : 0),
                r
              )
            : this._time;
        }),
        (e.totalProgress = function (i, r) {
          return arguments.length
            ? this.totalTime(this.totalDuration() * i, r)
            : this.totalDuration()
            ? Math.min(1, this._tTime / this._tDur)
            : this.rawTime() >= 0 && this._initted
            ? 1
            : 0;
        }),
        (e.progress = function (i, r) {
          return arguments.length
            ? this.totalTime(
                this.duration() *
                  (this._yoyo && !(this.iteration() & 1) ? 1 - i : i) +
                  lo(this),
                r
              )
            : this.duration()
            ? Math.min(1, this._time / this._dur)
            : this.rawTime() > 0
            ? 1
            : 0;
        }),
        (e.iteration = function (i, r) {
          var s = this.duration() + this._rDelay;
          return arguments.length
            ? this.totalTime(this._time + (i - 1) * s, r)
            : this._repeat
            ? gr(this._tTime, s) + 1
            : 1;
        }),
        (e.timeScale = function (i, r) {
          if (!arguments.length) return this._rts === -fe ? 0 : this._rts;
          if (this._rts === i) return this;
          var s =
            this.parent && this._ts ? Is(this.parent._time, this) : this._tTime;
          return (
            (this._rts = +i || 0),
            (this._ts = this._ps || i === -fe ? 0 : this._rts),
            this.totalTime(
              Gr(-Math.abs(this._delay), this.totalDuration(), s),
              r !== !1
            ),
            zs(this),
            Sc(this)
          );
        }),
        (e.paused = function (i) {
          return arguments.length
            ? (this._ps !== i &&
                ((this._ps = i),
                i
                  ? ((this._pTime =
                      this._tTime || Math.max(-this._delay, this.rawTime())),
                    (this._ts = this._act = 0))
                  : (wr(),
                    (this._ts = this._rts),
                    this.totalTime(
                      this.parent && !this.parent.smoothChildTiming
                        ? this.rawTime()
                        : this._tTime || this._pTime,
                      this.progress() === 1 &&
                        Math.abs(this._zTime) !== fe &&
                        (this._tTime -= fe)
                    ))),
              this)
            : this._ps;
        }),
        (e.startTime = function (i) {
          if (arguments.length) {
            this._start = i;
            var r = this.parent || this._dp;
            return (
              r && (r._sort || !this.parent) && ri(r, this, i - this._delay),
              this
            );
          }
          return this._start;
        }),
        (e.endTime = function (i) {
          return (
            this._start +
            (gt(i) ? this.totalDuration() : this.duration()) /
              Math.abs(this._ts || 1)
          );
        }),
        (e.rawTime = function (i) {
          var r = this.parent || this._dp;
          return r
            ? i &&
              (!this._ts ||
                (this._repeat && this._time && this.totalProgress() < 1))
              ? this._tTime % (this._dur + this._rDelay)
              : this._ts
              ? Is(r.rawTime(i), this)
              : this._tTime
            : this._tTime;
        }),
        (e.revert = function (i) {
          i === void 0 && (i = wc);
          var r = Ue;
          return (
            (Ue = i),
            In(this) &&
              (this.timeline && this.timeline.revert(i),
              this.totalTime(-0.01, i.suppressEvents)),
            this.data !== "nested" && i.kill !== !1 && this.kill(),
            (Ue = r),
            this
          );
        }),
        (e.globalTime = function (i) {
          for (var r = this, s = arguments.length ? i : r.rawTime(); r; )
            (s = r._start + s / (Math.abs(r._ts) || 1)), (r = r._dp);
          return !this.parent && this._sat ? this._sat.globalTime(i) : s;
        }),
        (e.repeat = function (i) {
          return arguments.length
            ? ((this._repeat = i === 1 / 0 ? -2 : i), po(this))
            : this._repeat === -2
            ? 1 / 0
            : this._repeat;
        }),
        (e.repeatDelay = function (i) {
          if (arguments.length) {
            var r = this._time;
            return (this._rDelay = i), po(this), r ? this.time(r) : this;
          }
          return this._rDelay;
        }),
        (e.yoyo = function (i) {
          return arguments.length ? ((this._yoyo = i), this) : this._yoyo;
        }),
        (e.seek = function (i, r) {
          return this.totalTime(Yt(this, i), gt(r));
        }),
        (e.restart = function (i, r) {
          return (
            this.play().totalTime(i ? -this._delay : 0, gt(r)),
            this._dur || (this._zTime = -fe),
            this
          );
        }),
        (e.play = function (i, r) {
          return i != null && this.seek(i, r), this.reversed(!1).paused(!1);
        }),
        (e.reverse = function (i, r) {
          return (
            i != null && this.seek(i || this.totalDuration(), r),
            this.reversed(!0).paused(!1)
          );
        }),
        (e.pause = function (i, r) {
          return i != null && this.seek(i, r), this.paused(!0);
        }),
        (e.resume = function () {
          return this.paused(!1);
        }),
        (e.reversed = function (i) {
          return arguments.length
            ? (!!i !== this.reversed() &&
                this.timeScale(-this._rts || (i ? -fe : 0)),
              this)
            : this._rts < 0;
        }),
        (e.invalidate = function () {
          return (this._initted = this._act = 0), (this._zTime = -fe), this;
        }),
        (e.isActive = function () {
          var i = this.parent || this._dp,
            r = this._start,
            s;
          return !!(
            !i ||
            (this._ts &&
              this._initted &&
              i.isActive() &&
              (s = i.rawTime(!0)) >= r &&
              s < this.endTime(!0) - fe)
          );
        }),
        (e.eventCallback = function (i, r, s) {
          var o = this.vars;
          return arguments.length > 1
            ? (r
                ? ((o[i] = r),
                  s && (o[i + "Params"] = s),
                  i === "onUpdate" && (this._onUpdate = r))
                : delete o[i],
              this)
            : o[i];
        }),
        (e.then = function (i) {
          var r = this;
          return new Promise(function (s) {
            var o = Me(i) ? i : no,
              a = function () {
                var l = r.then;
                (r.then = null),
                  Me(o) && (o = o(r)) && (o.then || o === r) && (r.then = l),
                  s(o),
                  (r.then = l);
              };
            (r._initted && r.totalProgress() === 1 && r._ts >= 0) ||
            (!r._tTime && r._ts < 0)
              ? a()
              : (r._prom = a);
          });
        }),
        (e.kill = function () {
          qr(this);
        }),
        n
      );
    })();
  Ct(jr.prototype, {
    _time: 0,
    _start: 0,
    _end: 0,
    _tTime: 0,
    _tDur: 0,
    _dirty: 0,
    _repeat: 0,
    _yoyo: !1,
    parent: null,
    _initted: !1,
    _rDelay: 0,
    _ts: 1,
    _dp: 0,
    ratio: 0,
    _zTime: -fe,
    _prom: 0,
    _ps: !1,
    _rts: 1,
  });
  var ct = (function (n) {
    Va(e, n);
    function e(i, r) {
      var s;
      return (
        i === void 0 && (i = {}),
        (s = n.call(this, i) || this),
        (s.labels = {}),
        (s.smoothChildTiming = !!i.smoothChildTiming),
        (s.autoRemoveChildren = !!i.autoRemoveChildren),
        (s._sort = gt(i.sortChildren)),
        Se && ri(i.parent || Se, ui(s), r),
        i.reversed && s.reverse(),
        i.paused && s.paused(!0),
        i.scrollTrigger && uo(ui(s), i.scrollTrigger),
        s
      );
    }
    var t = e.prototype;
    return (
      (t.to = function (r, s, o) {
        return Hr(0, arguments, this), this;
      }),
      (t.from = function (r, s, o) {
        return Hr(1, arguments, this), this;
      }),
      (t.fromTo = function (r, s, o, a) {
        return Hr(2, arguments, this), this;
      }),
      (t.set = function (r, s, o) {
        return (
          (s.duration = 0),
          (s.parent = this),
          Xr(s).repeatDelay || (s.repeat = 0),
          (s.immediateRender = !!s.immediateRender),
          new Ie(r, s, Yt(this, o), 1),
          this
        );
      }),
      (t.call = function (r, s, o) {
        return ri(this, Ie.delayedCall(0, r, s), o);
      }),
      (t.staggerTo = function (r, s, o, a, c, l, d) {
        return (
          (o.duration = s),
          (o.stagger = o.stagger || a),
          (o.onComplete = l),
          (o.onCompleteParams = d),
          (o.parent = this),
          new Ie(r, o, Yt(this, c)),
          this
        );
      }),
      (t.staggerFrom = function (r, s, o, a, c, l, d) {
        return (
          (o.runBackwards = 1),
          (Xr(o).immediateRender = gt(o.immediateRender)),
          this.staggerTo(r, s, o, a, c, l, d)
        );
      }),
      (t.staggerFromTo = function (r, s, o, a, c, l, d, h) {
        return (
          (a.startAt = o),
          (Xr(a).immediateRender = gt(a.immediateRender)),
          this.staggerTo(r, s, a, c, l, d, h)
        );
      }),
      (t.render = function (r, s, o) {
        var a = this._time,
          c = this._dirty ? this.totalDuration() : this._tDur,
          l = this._dur,
          d = r <= 0 ? 0 : De(r),
          h = this._zTime < 0 != r < 0 && (this._initted || !l),
          m,
          p,
          f,
          u,
          g,
          w,
          v,
          _,
          y,
          b,
          M,
          x;
        if (
          (this !== Se && d > c && r >= 0 && (d = c),
          d !== this._tTime || o || h)
        ) {
          if (
            (a !== this._time &&
              l &&
              ((d += this._time - a), (r += this._time - a)),
            (m = d),
            (y = this._start),
            (_ = this._ts),
            (w = !_),
            h && (l || (a = this._zTime), (r || !s) && (this._zTime = r)),
            this._repeat)
          ) {
            if (
              ((M = this._yoyo),
              (g = l + this._rDelay),
              this._repeat < -1 && r < 0)
            )
              return this.totalTime(g * 100 + r, s, o);
            if (
              ((m = De(d % g)),
              d === c
                ? ((u = this._repeat), (m = l))
                : ((b = De(d / g)),
                  (u = ~~b),
                  u && u === b && ((m = l), u--),
                  m > l && (m = l)),
              (b = gr(this._tTime, g)),
              !a &&
                this._tTime &&
                b !== u &&
                this._tTime - b * g - this._dur <= 0 &&
                (b = u),
              M && u & 1 && ((m = l - m), (x = 1)),
              u !== b && !this._lock)
            ) {
              var C = M && b & 1,
                S = C === (M && u & 1);
              if (
                (u < b && (C = !C),
                (a = C ? 0 : d % l ? l : d),
                (this._lock = 1),
                (this.render(a || (x ? 0 : De(u * g)), s, !l)._lock = 0),
                (this._tTime = d),
                !s && this.parent && Pt(this, "onRepeat"),
                this.vars.repeatRefresh && !x && (this.invalidate()._lock = 1),
                (a && a !== this._time) ||
                  w !== !this._ts ||
                  (this.vars.onRepeat && !this.parent && !this._act))
              )
                return this;
              if (
                ((l = this._dur),
                (c = this._tDur),
                S &&
                  ((this._lock = 2),
                  (a = C ? l : -1e-4),
                  this.render(a, !0),
                  this.vars.repeatRefresh && !x && this.invalidate()),
                (this._lock = 0),
                !this._ts && !w)
              )
                return this;
              Ao(this, x);
            }
          }
          if (
            (this._hasPause &&
              !this._forcing &&
              this._lock < 2 &&
              ((v = Cc(this, De(a), De(m))), v && (d -= m - (m = v._start))),
            (this._tTime = d),
            (this._time = m),
            (this._act = !_),
            this._initted ||
              ((this._onUpdate = this.vars.onUpdate),
              (this._initted = 1),
              (this._zTime = r),
              (a = 0)),
            !a && d && !s && !b && (Pt(this, "onStart"), this._tTime !== d))
          )
            return this;
          if (m >= a && r >= 0)
            for (p = this._first; p; ) {
              if (
                ((f = p._next), (p._act || m >= p._start) && p._ts && v !== p)
              ) {
                if (p.parent !== this) return this.render(r, s, o);
                if (
                  (p.render(
                    p._ts > 0
                      ? (m - p._start) * p._ts
                      : (p._dirty ? p.totalDuration() : p._tDur) +
                          (m - p._start) * p._ts,
                    s,
                    o
                  ),
                  m !== this._time || (!this._ts && !w))
                ) {
                  (v = 0), f && (d += this._zTime = -fe);
                  break;
                }
              }
              p = f;
            }
          else {
            p = this._last;
            for (var T = r < 0 ? r : m; p; ) {
              if (
                ((f = p._prev), (p._act || T <= p._end) && p._ts && v !== p)
              ) {
                if (p.parent !== this) return this.render(r, s, o);
                if (
                  (p.render(
                    p._ts > 0
                      ? (T - p._start) * p._ts
                      : (p._dirty ? p.totalDuration() : p._tDur) +
                          (T - p._start) * p._ts,
                    s,
                    o || (Ue && In(p))
                  ),
                  m !== this._time || (!this._ts && !w))
                ) {
                  (v = 0), f && (d += this._zTime = T ? -fe : fe);
                  break;
                }
              }
              p = f;
            }
          }
          if (
            v &&
            !s &&
            (this.pause(),
            (v.render(m >= a ? 0 : -fe)._zTime = m >= a ? 1 : -1),
            this._ts)
          )
            return (this._start = y), zs(this), this.render(r, s, o);
          this._onUpdate && !s && Pt(this, "onUpdate", !0),
            ((d === c && this._tTime >= this.totalDuration()) || (!d && a)) &&
              (y === this._start || Math.abs(_) !== Math.abs(this._ts)) &&
              (this._lock ||
                ((r || !l) &&
                  ((d === c && this._ts > 0) || (!d && this._ts < 0)) &&
                  Ti(this, 1),
                !s &&
                  !(r < 0 && !a) &&
                  (d || a || !c) &&
                  (Pt(
                    this,
                    d === c && r >= 0 ? "onComplete" : "onReverseComplete",
                    !0
                  ),
                  this._prom &&
                    !(d < c && this.timeScale() > 0) &&
                    this._prom())));
        }
        return this;
      }),
      (t.add = function (r, s) {
        var o = this;
        if ((fi(s) || (s = Yt(this, s, r)), !(r instanceof jr))) {
          if (et(r))
            return (
              r.forEach(function (a) {
                return o.add(a, s);
              }),
              this
            );
          if (Xe(r)) return this.addLabel(r, s);
          if (Me(r)) r = Ie.delayedCall(0, r);
          else return this;
        }
        return this !== r ? ri(this, r, s) : this;
      }),
      (t.getChildren = function (r, s, o, a) {
        r === void 0 && (r = !0),
          s === void 0 && (s = !0),
          o === void 0 && (o = !0),
          a === void 0 && (a = -Ft);
        for (var c = [], l = this._first; l; )
          l._start >= a &&
            (l instanceof Ie
              ? s && c.push(l)
              : (o && c.push(l),
                r && c.push.apply(c, l.getChildren(!0, s, o)))),
            (l = l._next);
        return c;
      }),
      (t.getById = function (r) {
        for (var s = this.getChildren(1, 1, 1), o = s.length; o--; )
          if (s[o].vars.id === r) return s[o];
      }),
      (t.remove = function (r) {
        return Xe(r)
          ? this.removeLabel(r)
          : Me(r)
          ? this.killTweensOf(r)
          : (r.parent === this && Ds(this, r),
            r === this._recent && (this._recent = this._last),
            Xi(this));
      }),
      (t.totalTime = function (r, s) {
        return arguments.length
          ? ((this._forcing = 1),
            !this._dp &&
              this._ts &&
              (this._start = De(
                At.time -
                  (this._ts > 0
                    ? r / this._ts
                    : (this.totalDuration() - r) / -this._ts)
              )),
            n.prototype.totalTime.call(this, r, s),
            (this._forcing = 0),
            this)
          : this._tTime;
      }),
      (t.addLabel = function (r, s) {
        return (this.labels[r] = Yt(this, s)), this;
      }),
      (t.removeLabel = function (r) {
        return delete this.labels[r], this;
      }),
      (t.addPause = function (r, s, o) {
        var a = Ie.delayedCall(0, s || Nr, o);
        return (
          (a.data = "isPause"), (this._hasPause = 1), ri(this, a, Yt(this, r))
        );
      }),
      (t.removePause = function (r) {
        var s = this._first;
        for (r = Yt(this, r); s; )
          s._start === r && s.data === "isPause" && Ti(s), (s = s._next);
      }),
      (t.killTweensOf = function (r, s, o) {
        for (var a = this.getTweensOf(r, o), c = a.length; c--; )
          Ci !== a[c] && a[c].kill(r, s);
        return this;
      }),
      (t.getTweensOf = function (r, s) {
        for (var o = [], a = Nt(r), c = this._first, l = fi(s), d; c; )
          c instanceof Ie
            ? yc(c._targets, a) &&
              (l
                ? (!Ci || (c._initted && c._ts)) &&
                  c.globalTime(0) <= s &&
                  c.globalTime(c.totalDuration()) > s
                : !s || c.isActive()) &&
              o.push(c)
            : (d = c.getTweensOf(a, s)).length && o.push.apply(o, d),
            (c = c._next);
        return o;
      }),
      (t.tweenTo = function (r, s) {
        s = s || {};
        var o = this,
          a = Yt(o, r),
          c = s,
          l = c.startAt,
          d = c.onStart,
          h = c.onStartParams,
          m = c.immediateRender,
          p,
          f = Ie.to(
            o,
            Ct(
              {
                ease: s.ease || "none",
                lazy: !1,
                immediateRender: !1,
                time: a,
                overwrite: "auto",
                duration:
                  s.duration ||
                  Math.abs(
                    (a - (l && "time" in l ? l.time : o._time)) / o.timeScale()
                  ) ||
                  fe,
                onStart: function () {
                  if ((o.pause(), !p)) {
                    var g =
                      s.duration ||
                      Math.abs(
                        (a - (l && "time" in l ? l.time : o._time)) /
                          o.timeScale()
                      );
                    f._dur !== g && vr(f, g, 0, 1).render(f._time, !0, !0),
                      (p = 1);
                  }
                  d && d.apply(f, h || []);
                },
              },
              s
            )
          );
        return m ? f.render(0) : f;
      }),
      (t.tweenFromTo = function (r, s, o) {
        return this.tweenTo(s, Ct({ startAt: { time: Yt(this, r) } }, o));
      }),
      (t.recent = function () {
        return this._recent;
      }),
      (t.nextLabel = function (r) {
        return r === void 0 && (r = this._time), bo(this, Yt(this, r));
      }),
      (t.previousLabel = function (r) {
        return r === void 0 && (r = this._time), bo(this, Yt(this, r), 1);
      }),
      (t.currentLabel = function (r) {
        return arguments.length
          ? this.seek(r, !0)
          : this.previousLabel(this._time + fe);
      }),
      (t.shiftChildren = function (r, s, o) {
        o === void 0 && (o = 0);
        for (var a = this._first, c = this.labels, l; a; )
          a._start >= o && ((a._start += r), (a._end += r)), (a = a._next);
        if (s) for (l in c) c[l] >= o && (c[l] += r);
        return Xi(this);
      }),
      (t.invalidate = function (r) {
        var s = this._first;
        for (this._lock = 0; s; ) s.invalidate(r), (s = s._next);
        return n.prototype.invalidate.call(this, r);
      }),
      (t.clear = function (r) {
        r === void 0 && (r = !0);
        for (var s = this._first, o; s; )
          (o = s._next), this.remove(s), (s = o);
        return (
          this._dp && (this._time = this._tTime = this._pTime = 0),
          r && (this.labels = {}),
          Xi(this)
        );
      }),
      (t.totalDuration = function (r) {
        var s = 0,
          o = this,
          a = o._last,
          c = Ft,
          l,
          d,
          h;
        if (arguments.length)
          return o.timeScale(
            (o._repeat < 0 ? o.duration() : o.totalDuration()) /
              (o.reversed() ? -r : r)
          );
        if (o._dirty) {
          for (h = o.parent; a; )
            (l = a._prev),
              a._dirty && a.totalDuration(),
              (d = a._start),
              d > c && o._sort && a._ts && !o._lock
                ? ((o._lock = 1), (ri(o, a, d - a._delay, 1)._lock = 0))
                : (c = d),
              d < 0 &&
                a._ts &&
                ((s -= d),
                ((!h && !o._dp) || (h && h.smoothChildTiming)) &&
                  ((o._start += d / o._ts), (o._time -= d), (o._tTime -= d)),
                o.shiftChildren(-d, !1, -1 / 0),
                (c = 0)),
              a._end > s && a._ts && (s = a._end),
              (a = l);
          vr(o, o === Se && o._time > s ? o._time : s, 1, 1), (o._dirty = 0);
        }
        return o._tDur;
      }),
      (e.updateRoot = function (r) {
        if ((Se._ts && (ro(Se, Is(r, Se)), (eo = At.frame)), At.frame >= to)) {
          to += Tt.autoSleep || 120;
          var s = Se._first;
          if ((!s || !s._ts) && Tt.autoSleep && At._listeners.length < 2) {
            for (; s && !s._ts; ) s = s._next;
            s || At.sleep();
          }
        }
      }),
      e
    );
  })(jr);
  Ct(ct.prototype, { _lock: 0, _hasPause: 0, _forcing: 0 });
  var Hc = function (e, t, i, r, s, o, a) {
      var c = new _t(this._pt, e, t, 0, 1, $o, null, s),
        l = 0,
        d = 0,
        h,
        m,
        p,
        f,
        u,
        g,
        w,
        v;
      for (
        c.b = i,
          c.e = r,
          i += "",
          r += "",
          (w = ~r.indexOf("random(")) && (r = Vr(r)),
          o && ((v = [i, r]), o(v, e, t), (i = v[0]), (r = v[1])),
          m = i.match(En) || [];
        (h = En.exec(r));

      )
        (f = h[0]),
          (u = r.substring(l, h.index)),
          p ? (p = (p + 1) % 5) : u.substr(-5) === "rgba(" && (p = 1),
          f !== m[d++] &&
            ((g = parseFloat(m[d - 1]) || 0),
            (c._pt = {
              _next: c._pt,
              p: u || d === 1 ? u : ",",
              s: g,
              c: f.charAt(1) === "=" ? hr(g, f) - g : parseFloat(f) - g,
              m: p && p < 4 ? Math.round : 0,
            }),
            (l = En.lastIndex));
      return (
        (c.c = l < r.length ? r.substring(l, r.length) : ""),
        (c.fp = a),
        (ja.test(r) || w) && (c.e = 0),
        (this._pt = c),
        c
      );
    },
    Hn = function (e, t, i, r, s, o, a, c, l, d) {
      Me(r) && (r = r(s || 0, e, o));
      var h = e[t],
        m =
          i !== "get"
            ? i
            : Me(h)
            ? l
              ? e[
                  t.indexOf("set") || !Me(e["get" + t.substr(3)])
                    ? t
                    : "get" + t.substr(3)
                ](l)
              : e[t]()
            : h,
        p = Me(h) ? (l ? Uc : zo) : qn,
        f;
      if (
        (Xe(r) &&
          (~r.indexOf("random(") && (r = Vr(r)),
          r.charAt(1) === "=" &&
            ((f = hr(m, r) + (tt(m) || 0)), (f || f === 0) && (r = f))),
        !d || m !== r || Gn)
      )
        return !isNaN(m * r) && r !== ""
          ? ((f = new _t(
              this._pt,
              e,
              t,
              +m || 0,
              r - (m || 0),
              typeof h == "boolean" ? Kc : Ro,
              0,
              p
            )),
            l && (f.fp = l),
            a && f.modifier(a, this, e),
            (this._pt = f))
          : (!h && !(t in e) && Pn(t, r),
            Hc.call(this, e, t, m, r, p, c || Tt.stringFilter, l));
    },
    Gc = function (e, t, i, r, s) {
      if (
        (Me(e) && (e = Kr(e, s, t, i, r)),
        !ti(e) || (e.style && e.nodeType) || et(e) || Wa(e))
      )
        return Xe(e) ? Kr(e, s, t, i, r) : e;
      var o = {},
        a;
      for (a in e) o[a] = Kr(e[a], s, t, i, r);
      return o;
    },
    Lo = function (e, t, i, r, s, o) {
      var a, c, l, d;
      if (
        Mt[e] &&
        (a = new Mt[e]()).init(
          s,
          a.rawVars ? t[e] : Gc(t[e], r, s, o, i),
          i,
          r,
          o
        ) !== !1 &&
        ((i._pt = c = new _t(i._pt, s, e, 0, 1, a.render, a, 0, a.priority)),
        i !== _r)
      )
        for (l = i._ptLookup[i._targets.indexOf(s)], d = a._props.length; d--; )
          l[a._props[d]] = c;
      return a;
    },
    Ci,
    Gn,
    Vn = function n(e, t, i) {
      var r = e.vars,
        s = r.ease,
        o = r.startAt,
        a = r.immediateRender,
        c = r.lazy,
        l = r.onUpdate,
        d = r.runBackwards,
        h = r.yoyoEase,
        m = r.keyframes,
        p = r.autoRevert,
        f = e._dur,
        u = e._startAt,
        g = e._targets,
        w = e.parent,
        v = w && w.data === "nested" ? w.vars.targets : g,
        _ = e._overwrite === "auto" && !yn,
        y = e.timeline,
        b,
        M,
        x,
        C,
        S,
        T,
        L,
        P,
        O,
        D,
        z,
        R,
        A;
      if (
        (y && (!m || !s) && (s = "none"),
        (e._ease = Hi(s, fr.ease)),
        (e._yEase = h ? Po(Hi(h === !0 ? s : h, fr.ease)) : 0),
        h &&
          e._yoyo &&
          !e._repeat &&
          ((h = e._yEase), (e._yEase = e._ease), (e._ease = h)),
        (e._from = !y && !!r.runBackwards),
        !y || (m && !r.stagger))
      ) {
        if (
          ((P = g[0] ? Ni(g[0]).harness : 0),
          (R = P && r[P.prop]),
          (b = Ls(r, An)),
          u &&
            (u._zTime < 0 && u.progress(1),
            t < 0 && d && a && !p
              ? u.render(-1, !0)
              : u.revert(d && f ? As : _c),
            (u._lazy = 0)),
          o)
        ) {
          if (
            (Ti(
              (e._startAt = Ie.set(
                g,
                Ct(
                  {
                    data: "isStart",
                    overwrite: !1,
                    parent: w,
                    immediateRender: !0,
                    lazy: !u && gt(c),
                    startAt: null,
                    delay: 0,
                    onUpdate:
                      l &&
                      function () {
                        return Pt(e, "onUpdate");
                      },
                    stagger: 0,
                  },
                  o
                )
              ))
            ),
            (e._startAt._dp = 0),
            (e._startAt._sat = e),
            t < 0 && (Ue || (!a && !p)) && e._startAt.revert(As),
            a && f && t <= 0 && i <= 0)
          ) {
            t && (e._zTime = t);
            return;
          }
        } else if (d && f && !u) {
          if (
            (t && (a = !1),
            (x = Ct(
              {
                overwrite: !1,
                data: "isFromStart",
                lazy: a && !u && gt(c),
                immediateRender: a,
                stagger: 0,
                parent: w,
              },
              b
            )),
            R && (x[P.prop] = R),
            Ti((e._startAt = Ie.set(g, x))),
            (e._startAt._dp = 0),
            (e._startAt._sat = e),
            t < 0 && (Ue ? e._startAt.revert(As) : e._startAt.render(-1, !0)),
            (e._zTime = t),
            !a)
          )
            n(e._startAt, fe, fe);
          else if (!t) return;
        }
        for (
          e._pt = e._ptCache = 0, c = (f && gt(c)) || (c && !f), M = 0;
          M < g.length;
          M++
        ) {
          if (
            ((S = g[M]),
            (L = S._gsap || Dn(g)[M]._gsap),
            (e._ptLookup[M] = D = {}),
            kn[L.id] && Si.length && Os(),
            (z = v === g ? M : v.indexOf(S)),
            P &&
              (O = new P()).init(S, R || b, e, z, v) !== !1 &&
              ((e._pt = C =
                new _t(e._pt, S, O.name, 0, 1, O.render, O, 0, O.priority)),
              O._props.forEach(function (k) {
                D[k] = C;
              }),
              O.priority && (T = 1)),
            !P || R)
          )
            for (x in b)
              Mt[x] && (O = Lo(x, b, e, z, S, v))
                ? O.priority && (T = 1)
                : (D[x] = C =
                    Hn.call(e, S, x, "get", b[x], z, v, 0, r.stringFilter));
          e._op && e._op[M] && e.kill(S, e._op[M]),
            _ &&
              e._pt &&
              ((Ci = e),
              Se.killTweensOf(S, D, e.globalTime(t)),
              (A = !e.parent),
              (Ci = 0)),
            e._pt && c && (kn[L.id] = 1);
        }
        T && Bo(e), e._onInit && e._onInit(e);
      }
      (e._onUpdate = l),
        (e._initted = (!e._op || e._pt) && !A),
        m && t <= 0 && y.render(Ft, !0, !0);
    },
    Vc = function (e, t, i, r, s, o, a, c) {
      var l = ((e._pt && e._ptCache) || (e._ptCache = {}))[t],
        d,
        h,
        m,
        p;
      if (!l)
        for (
          l = e._ptCache[t] = [], m = e._ptLookup, p = e._targets.length;
          p--;

        ) {
          if (((d = m[p][t]), d && d.d && d.d._pt))
            for (d = d.d._pt; d && d.p !== t && d.fp !== t; ) d = d._next;
          if (!d)
            return (
              (Gn = 1),
              (e.vars[t] = "+=0"),
              Vn(e, a),
              (Gn = 0),
              c ? Yr(t + " not eligible for reset") : 1
            );
          l.push(d);
        }
      for (p = l.length; p--; )
        (h = l[p]),
          (d = h._pt || h),
          (d.s = (r || r === 0) && !s ? r : d.s + (r || 0) + o * d.c),
          (d.c = i - d.s),
          h.e && (h.e = ke(i) + tt(h.e)),
          h.b && (h.b = d.s + tt(h.b));
    },
    qc = function (e, t) {
      var i = e[0] ? Ni(e[0]).harness : 0,
        r = i && i.aliases,
        s,
        o,
        a,
        c;
      if (!r) return t;
      s = mr({}, t);
      for (o in r)
        if (o in s)
          for (c = r[o].split(","), a = c.length; a--; ) s[c[a]] = s[o];
      return s;
    },
    Wc = function (e, t, i, r) {
      var s = t.ease || r || "power1.inOut",
        o,
        a;
      if (et(t))
        (a = i[e] || (i[e] = [])),
          t.forEach(function (c, l) {
            return a.push({ t: (l / (t.length - 1)) * 100, v: c, e: s });
          });
      else
        for (o in t)
          (a = i[o] || (i[o] = [])),
            o === "ease" || a.push({ t: parseFloat(e), v: t[o], e: s });
    },
    Kr = function (e, t, i, r, s) {
      return Me(e)
        ? e.call(t, i, r, s)
        : Xe(e) && ~e.indexOf("random(")
        ? Vr(e)
        : e;
    },
    Do = Ln + "repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,autoRevert",
    Io = {};
  vt(Do + ",id,stagger,delay,duration,paused,scrollTrigger", function (n) {
    return (Io[n] = 1);
  });
  var Ie = (function (n) {
    Va(e, n);
    function e(i, r, s, o) {
      var a;
      typeof r == "number" && ((s.duration = r), (r = s), (s = null)),
        (a = n.call(this, o ? r : Xr(r)) || this);
      var c = a.vars,
        l = c.duration,
        d = c.delay,
        h = c.immediateRender,
        m = c.stagger,
        p = c.overwrite,
        f = c.keyframes,
        u = c.defaults,
        g = c.scrollTrigger,
        w = c.yoyoEase,
        v = r.parent || Se,
        _ = (et(i) || Wa(i) ? fi(i[0]) : "length" in r) ? [i] : Nt(i),
        y,
        b,
        M,
        x,
        C,
        S,
        T,
        L;
      if (
        ((a._targets = _.length
          ? Dn(_)
          : Yr(
              "GSAP target " + i + " not found. https://gsap.com",
              !Tt.nullTargetWarn
            ) || []),
        (a._ptLookup = []),
        (a._overwrite = p),
        f || m || Cs(l) || Cs(d))
      ) {
        if (
          ((r = a.vars),
          (y = a.timeline =
            new ct({
              data: "nested",
              defaults: u || {},
              targets: v && v.data === "nested" ? v.vars.targets : _,
            })),
          y.kill(),
          (y.parent = y._dp = ui(a)),
          (y._start = 0),
          m || Cs(l) || Cs(d))
        ) {
          if (((x = _.length), (T = m && go(m)), ti(m)))
            for (C in m) ~Do.indexOf(C) && (L || (L = {}), (L[C] = m[C]));
          for (b = 0; b < x; b++)
            (M = Ls(r, Io)),
              (M.stagger = 0),
              w && (M.yoyoEase = w),
              L && mr(M, L),
              (S = _[b]),
              (M.duration = +Kr(l, ui(a), b, S, _)),
              (M.delay = (+Kr(d, ui(a), b, S, _) || 0) - a._delay),
              !m &&
                x === 1 &&
                M.delay &&
                ((a._delay = d = M.delay), (a._start += d), (M.delay = 0)),
              y.to(S, M, T ? T(b, S, _) : 0),
              (y._ease = se.none);
          y.duration() ? (l = d = 0) : (a.timeline = 0);
        } else if (f) {
          Xr(Ct(y.vars.defaults, { ease: "none" })),
            (y._ease = Hi(f.ease || r.ease || "none"));
          var P = 0,
            O,
            D,
            z;
          if (et(f))
            f.forEach(function (R) {
              return y.to(_, R, ">");
            }),
              y.duration();
          else {
            M = {};
            for (C in f)
              C === "ease" || C === "easeEach" || Wc(C, f[C], M, f.easeEach);
            for (C in M)
              for (
                O = M[C].sort(function (R, A) {
                  return R.t - A.t;
                }),
                  P = 0,
                  b = 0;
                b < O.length;
                b++
              )
                (D = O[b]),
                  (z = {
                    ease: D.e,
                    duration: ((D.t - (b ? O[b - 1].t : 0)) / 100) * l,
                  }),
                  (z[C] = D.v),
                  y.to(_, z, P),
                  (P += z.duration);
            y.duration() < l && y.to({}, { duration: l - y.duration() });
          }
        }
        l || a.duration((l = y.duration()));
      } else a.timeline = 0;
      return (
        p === !0 && !yn && ((Ci = ui(a)), Se.killTweensOf(_), (Ci = 0)),
        ri(v, ui(a), s),
        r.reversed && a.reverse(),
        r.paused && a.paused(!0),
        (h ||
          (!l &&
            !f &&
            a._start === De(v._time) &&
            gt(h) &&
            Tc(ui(a)) &&
            v.data !== "nested")) &&
          ((a._tTime = -fe), a.render(Math.max(0, -d) || 0)),
        g && uo(ui(a), g),
        a
      );
    }
    var t = e.prototype;
    return (
      (t.render = function (r, s, o) {
        var a = this._time,
          c = this._tDur,
          l = this._dur,
          d = r < 0,
          h = r > c - fe && !d ? c : r < fe ? 0 : r,
          m,
          p,
          f,
          u,
          g,
          w,
          v,
          _,
          y;
        if (!l) Mc(this, r, s, o);
        else if (
          h !== this._tTime ||
          !r ||
          o ||
          (!this._initted && this._tTime) ||
          (this._startAt && this._zTime < 0 !== d) ||
          this._lazy
        ) {
          if (((m = h), (_ = this.timeline), this._repeat)) {
            if (((u = l + this._rDelay), this._repeat < -1 && d))
              return this.totalTime(u * 100 + r, s, o);
            if (
              ((m = De(h % u)),
              h === c
                ? ((f = this._repeat), (m = l))
                : ((g = De(h / u)),
                  (f = ~~g),
                  f && f === g ? ((m = l), f--) : m > l && (m = l)),
              (w = this._yoyo && f & 1),
              w && ((y = this._yEase), (m = l - m)),
              (g = gr(this._tTime, u)),
              m === a && !o && this._initted && f === g)
            )
              return (this._tTime = h), this;
            f !== g &&
              (_ && this._yEase && Ao(_, w),
              this.vars.repeatRefresh &&
                !w &&
                !this._lock &&
                m !== u &&
                this._initted &&
                ((this._lock = o = 1),
                (this.render(De(u * f), !0).invalidate()._lock = 0)));
          }
          if (!this._initted) {
            if (fo(this, d ? r : m, o, s, h)) return (this._tTime = 0), this;
            if (a !== this._time && !(o && this.vars.repeatRefresh && f !== g))
              return this;
            if (l !== this._dur) return this.render(r, s, o);
          }
          if (
            ((this._tTime = h),
            (this._time = m),
            !this._act && this._ts && ((this._act = 1), (this._lazy = 0)),
            (this.ratio = v = (y || this._ease)(m / l)),
            this._from && (this.ratio = v = 1 - v),
            !a && h && !s && !g && (Pt(this, "onStart"), this._tTime !== h))
          )
            return this;
          for (p = this._pt; p; ) p.r(v, p.d), (p = p._next);
          (_ && _.render(r < 0 ? r : _._dur * _._ease(m / this._dur), s, o)) ||
            (this._startAt && (this._zTime = r)),
            this._onUpdate &&
              !s &&
              (d && zn(this, r, s, o), Pt(this, "onUpdate")),
            this._repeat &&
              f !== g &&
              this.vars.onRepeat &&
              !s &&
              this.parent &&
              Pt(this, "onRepeat"),
            (h === this._tDur || !h) &&
              this._tTime === h &&
              (d && !this._onUpdate && zn(this, r, !0, !0),
              (r || !l) &&
                ((h === this._tDur && this._ts > 0) || (!h && this._ts < 0)) &&
                Ti(this, 1),
              !s &&
                !(d && !a) &&
                (h || a || w) &&
                (Pt(this, h === c ? "onComplete" : "onReverseComplete", !0),
                this._prom &&
                  !(h < c && this.timeScale() > 0) &&
                  this._prom()));
        }
        return this;
      }),
      (t.targets = function () {
        return this._targets;
      }),
      (t.invalidate = function (r) {
        return (
          (!r || !this.vars.runBackwards) && (this._startAt = 0),
          (this._pt = this._op = this._onUpdate = this._lazy = this.ratio = 0),
          (this._ptLookup = []),
          this.timeline && this.timeline.invalidate(r),
          n.prototype.invalidate.call(this, r)
        );
      }),
      (t.resetTo = function (r, s, o, a, c) {
        Ur || At.wake(), this._ts || this.play();
        var l = Math.min(this._dur, (this._dp._time - this._start) * this._ts),
          d;
        return (
          this._initted || Vn(this, l),
          (d = this._ease(l / this._dur)),
          Vc(this, r, s, o, a, d, l, c)
            ? this.resetTo(r, s, o, a, 1)
            : (Rs(this, 0),
              this.parent ||
                oo(
                  this._dp,
                  this,
                  "_first",
                  "_last",
                  this._dp._sort ? "_start" : 0
                ),
              this.render(0))
        );
      }),
      (t.kill = function (r, s) {
        if ((s === void 0 && (s = "all"), !r && (!s || s === "all")))
          return (
            (this._lazy = this._pt = 0),
            this.parent
              ? qr(this)
              : this.scrollTrigger && this.scrollTrigger.kill(!!Ue),
            this
          );
        if (this.timeline) {
          var o = this.timeline.totalDuration();
          return (
            this.timeline.killTweensOf(r, s, Ci && Ci.vars.overwrite !== !0)
              ._first || qr(this),
            this.parent &&
              o !== this.timeline.totalDuration() &&
              vr(this, (this._dur * this.timeline._tDur) / o, 0, 1),
            this
          );
        }
        var a = this._targets,
          c = r ? Nt(r) : a,
          l = this._ptLookup,
          d = this._pt,
          h,
          m,
          p,
          f,
          u,
          g,
          w;
        if ((!s || s === "all") && xc(a, c))
          return s === "all" && (this._pt = 0), qr(this);
        for (
          h = this._op = this._op || [],
            s !== "all" &&
              (Xe(s) &&
                ((u = {}),
                vt(s, function (v) {
                  return (u[v] = 1);
                }),
                (s = u)),
              (s = qc(a, s))),
            w = a.length;
          w--;

        )
          if (~c.indexOf(a[w])) {
            (m = l[w]),
              s === "all"
                ? ((h[w] = s), (f = m), (p = {}))
                : ((p = h[w] = h[w] || {}), (f = s));
            for (u in f)
              (g = m && m[u]),
                g &&
                  ((!("kill" in g.d) || g.d.kill(u) === !0) &&
                    Ds(this, g, "_pt"),
                  delete m[u]),
                p !== "all" && (p[u] = 1);
          }
        return this._initted && !this._pt && d && qr(this), this;
      }),
      (e.to = function (r, s) {
        return new e(r, s, arguments[2]);
      }),
      (e.from = function (r, s) {
        return Hr(1, arguments);
      }),
      (e.delayedCall = function (r, s, o, a) {
        return new e(s, 0, {
          immediateRender: !1,
          lazy: !1,
          overwrite: !1,
          delay: r,
          onComplete: s,
          onReverseComplete: s,
          onCompleteParams: o,
          onReverseCompleteParams: o,
          callbackScope: a,
        });
      }),
      (e.fromTo = function (r, s, o) {
        return Hr(2, arguments);
      }),
      (e.set = function (r, s) {
        return (s.duration = 0), s.repeatDelay || (s.repeat = 0), new e(r, s);
      }),
      (e.killTweensOf = function (r, s, o) {
        return Se.killTweensOf(r, s, o);
      }),
      e
    );
  })(jr);
  Ct(Ie.prototype, { _targets: [], _lazy: 0, _startAt: 0, _op: 0, _onInit: 0 }),
    vt("staggerTo,staggerFrom,staggerFromTo", function (n) {
      Ie[n] = function () {
        var e = new ct(),
          t = $n.call(arguments, 0);
        return t.splice(n === "staggerFromTo" ? 5 : 4, 0, 0), e[n].apply(e, t);
      };
    });
  var qn = function (e, t, i) {
      return (e[t] = i);
    },
    zo = function (e, t, i) {
      return e[t](i);
    },
    Uc = function (e, t, i, r) {
      return e[t](r.fp, i);
    },
    jc = function (e, t, i) {
      return e.setAttribute(t, i);
    },
    Wn = function (e, t) {
      return Me(e[t]) ? zo : xn(e[t]) && e.setAttribute ? jc : qn;
    },
    Ro = function (e, t) {
      return t.set(t.t, t.p, Math.round((t.s + t.c * e) * 1e6) / 1e6, t);
    },
    Kc = function (e, t) {
      return t.set(t.t, t.p, !!(t.s + t.c * e), t);
    },
    $o = function (e, t) {
      var i = t._pt,
        r = "";
      if (!e && t.b) r = t.b;
      else if (e === 1 && t.e) r = t.e;
      else {
        for (; i; )
          (r =
            i.p +
            (i.m
              ? i.m(i.s + i.c * e)
              : Math.round((i.s + i.c * e) * 1e4) / 1e4) +
            r),
            (i = i._next);
        r += t.c;
      }
      t.set(t.t, t.p, r, t);
    },
    Un = function (e, t) {
      for (var i = t._pt; i; ) i.r(e, i.d), (i = i._next);
    },
    Zc = function (e, t, i, r) {
      for (var s = this._pt, o; s; )
        (o = s._next), s.p === r && s.modifier(e, t, i), (s = o);
    },
    Qc = function (e) {
      for (var t = this._pt, i, r; t; )
        (r = t._next),
          (t.p === e && !t.op) || t.op === e
            ? Ds(this, t, "_pt")
            : t.dep || (i = 1),
          (t = r);
      return !i;
    },
    Jc = function (e, t, i, r) {
      r.mSet(e, t, r.m.call(r.tween, i, r.mt), r);
    },
    Bo = function (e) {
      for (var t = e._pt, i, r, s, o; t; ) {
        for (i = t._next, r = s; r && r.pr > t.pr; ) r = r._next;
        (t._prev = r ? r._prev : o) ? (t._prev._next = t) : (s = t),
          (t._next = r) ? (r._prev = t) : (o = t),
          (t = i);
      }
      e._pt = s;
    },
    _t = (function () {
      function n(t, i, r, s, o, a, c, l, d) {
        (this.t = i),
          (this.s = s),
          (this.c = o),
          (this.p = r),
          (this.r = a || Ro),
          (this.d = c || this),
          (this.set = l || qn),
          (this.pr = d || 0),
          (this._next = t),
          t && (t._prev = this);
      }
      var e = n.prototype;
      return (
        (e.modifier = function (i, r, s) {
          (this.mSet = this.mSet || this.set),
            (this.set = Jc),
            (this.m = i),
            (this.mt = s),
            (this.tween = r);
        }),
        n
      );
    })();
  vt(
    Ln +
      "parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger",
    function (n) {
      return (An[n] = 1);
    }
  ),
    (Et.TweenMax = Et.TweenLite = Ie),
    (Et.TimelineLite = Et.TimelineMax = ct),
    (Se = new ct({
      sortChildren: !1,
      defaults: fr,
      autoRemoveChildren: !0,
      id: "root",
      smoothChildTiming: !0,
    })),
    (Tt.stringFilter = Co);
  var Vi = [],
    $s = {},
    ed = [],
    Fo = 0,
    td = 0,
    jn = function (e) {
      return ($s[e] || ed).map(function (t) {
        return t();
      });
    },
    Kn = function () {
      var e = Date.now(),
        t = [];
      e - Fo > 2 &&
        (jn("matchMediaInit"),
        Vi.forEach(function (i) {
          var r = i.queries,
            s = i.conditions,
            o,
            a,
            c,
            l;
          for (a in r)
            (o = ii.matchMedia(r[a]).matches),
              o && (c = 1),
              o !== s[a] && ((s[a] = o), (l = 1));
          l && (i.revert(), c && t.push(i));
        }),
        jn("matchMediaRevert"),
        t.forEach(function (i) {
          return i.onMatch(i, function (r) {
            return i.add(null, r);
          });
        }),
        (Fo = e),
        jn("matchMedia"));
    },
    Yo = (function () {
      function n(t, i) {
        (this.selector = i && Bn(i)),
          (this.data = []),
          (this._r = []),
          (this.isReverted = !1),
          (this.id = td++),
          t && this.add(t);
      }
      var e = n.prototype;
      return (
        (e.add = function (i, r, s) {
          Me(i) && ((s = r), (r = i), (i = Me));
          var o = this,
            a = function () {
              var l = _e,
                d = o.selector,
                h;
              return (
                l && l !== o && l.data.push(o),
                s && (o.selector = Bn(s)),
                (_e = o),
                (h = r.apply(o, arguments)),
                Me(h) && o._r.push(h),
                (_e = l),
                (o.selector = d),
                (o.isReverted = !1),
                h
              );
            };
          return (
            (o.last = a),
            i === Me
              ? a(o, function (c) {
                  return o.add(null, c);
                })
              : i
              ? (o[i] = a)
              : a
          );
        }),
        (e.ignore = function (i) {
          var r = _e;
          (_e = null), i(this), (_e = r);
        }),
        (e.getTweens = function () {
          var i = [];
          return (
            this.data.forEach(function (r) {
              return r instanceof n
                ? i.push.apply(i, r.getTweens())
                : r instanceof Ie &&
                    !(r.parent && r.parent.data === "nested") &&
                    i.push(r);
            }),
            i
          );
        }),
        (e.clear = function () {
          this._r.length = this.data.length = 0;
        }),
        (e.kill = function (i, r) {
          var s = this;
          if (
            (i
              ? (function () {
                  for (var a = s.getTweens(), c = s.data.length, l; c--; )
                    (l = s.data[c]),
                      l.data === "isFlip" &&
                        (l.revert(),
                        l.getChildren(!0, !0, !1).forEach(function (d) {
                          return a.splice(a.indexOf(d), 1);
                        }));
                  for (
                    a
                      .map(function (d) {
                        return {
                          g:
                            d._dur ||
                            d._delay ||
                            (d._sat && !d._sat.vars.immediateRender)
                              ? d.globalTime(0)
                              : -1 / 0,
                          t: d,
                        };
                      })
                      .sort(function (d, h) {
                        return h.g - d.g || -1 / 0;
                      })
                      .forEach(function (d) {
                        return d.t.revert(i);
                      }),
                      c = s.data.length;
                    c--;

                  )
                    (l = s.data[c]),
                      l instanceof ct
                        ? l.data !== "nested" &&
                          (l.scrollTrigger && l.scrollTrigger.revert(),
                          l.kill())
                        : !(l instanceof Ie) && l.revert && l.revert(i);
                  s._r.forEach(function (d) {
                    return d(i, s);
                  }),
                    (s.isReverted = !0);
                })()
              : this.data.forEach(function (a) {
                  return a.kill && a.kill();
                }),
            this.clear(),
            r)
          )
            for (var o = Vi.length; o--; )
              Vi[o].id === this.id && Vi.splice(o, 1);
        }),
        (e.revert = function (i) {
          this.kill(i || {});
        }),
        n
      );
    })(),
    id = (function () {
      function n(t) {
        (this.contexts = []), (this.scope = t), _e && _e.data.push(this);
      }
      var e = n.prototype;
      return (
        (e.add = function (i, r, s) {
          ti(i) || (i = { matches: i });
          var o = new Yo(0, s || this.scope),
            a = (o.conditions = {}),
            c,
            l,
            d;
          _e && !o.selector && (o.selector = _e.selector),
            this.contexts.push(o),
            (r = o.add("onMatch", r)),
            (o.queries = i);
          for (l in i)
            l === "all"
              ? (d = 1)
              : ((c = ii.matchMedia(i[l])),
                c &&
                  (Vi.indexOf(o) < 0 && Vi.push(o),
                  (a[l] = c.matches) && (d = 1),
                  c.addListener
                    ? c.addListener(Kn)
                    : c.addEventListener("change", Kn)));
          return (
            d &&
              r(o, function (h) {
                return o.add(null, h);
              }),
            this
          );
        }),
        (e.revert = function (i) {
          this.kill(i || {});
        }),
        (e.kill = function (i) {
          this.contexts.forEach(function (r) {
            return r.kill(i, !0);
          });
        }),
        n
      );
    })(),
    Bs = {
      registerPlugin: function () {
        for (var e = arguments.length, t = new Array(e), i = 0; i < e; i++)
          t[i] = arguments[i];
        t.forEach(function (r) {
          return So(r);
        });
      },
      timeline: function (e) {
        return new ct(e);
      },
      getTweensOf: function (e, t) {
        return Se.getTweensOf(e, t);
      },
      getProperty: function (e, t, i, r) {
        Xe(e) && (e = Nt(e)[0]);
        var s = Ni(e || {}).get,
          o = i ? no : so;
        return (
          i === "native" && (i = ""),
          e &&
            (t
              ? o(((Mt[t] && Mt[t].get) || s)(e, t, i, r))
              : function (a, c, l) {
                  return o(((Mt[a] && Mt[a].get) || s)(e, a, c, l));
                })
        );
      },
      quickSetter: function (e, t, i) {
        if (((e = Nt(e)), e.length > 1)) {
          var r = e.map(function (d) {
              return wt.quickSetter(d, t, i);
            }),
            s = r.length;
          return function (d) {
            for (var h = s; h--; ) r[h](d);
          };
        }
        e = e[0] || {};
        var o = Mt[t],
          a = Ni(e),
          c = (a.harness && (a.harness.aliases || {})[t]) || t,
          l = o
            ? function (d) {
                var h = new o();
                (_r._pt = 0),
                  h.init(e, i ? d + i : d, _r, 0, [e]),
                  h.render(1, h),
                  _r._pt && Un(1, _r);
              }
            : a.set(e, c);
        return o
          ? l
          : function (d) {
              return l(e, c, i ? d + i : d, a, 1);
            };
      },
      quickTo: function (e, t, i) {
        var r,
          s = wt.to(
            e,
            Ct(
              ((r = {}), (r[t] = "+=0.1"), (r.paused = !0), (r.stagger = 0), r),
              i || {}
            )
          ),
          o = function (c, l, d) {
            return s.resetTo(t, c, l, d);
          };
        return (o.tween = s), o;
      },
      isTweening: function (e) {
        return Se.getTweensOf(e, !0).length > 0;
      },
      defaults: function (e) {
        return e && e.ease && (e.ease = Hi(e.ease, fr.ease)), ao(fr, e || {});
      },
      config: function (e) {
        return ao(Tt, e || {});
      },
      registerEffect: function (e) {
        var t = e.name,
          i = e.effect,
          r = e.plugins,
          s = e.defaults,
          o = e.extendTimeline;
        (r || "").split(",").forEach(function (a) {
          return (
            a &&
            !Mt[a] &&
            !Et[a] &&
            Yr(t + " effect requires " + a + " plugin.")
          );
        }),
          (On[t] = function (a, c, l) {
            return i(Nt(a), Ct(c || {}, s), l);
          }),
          o &&
            (ct.prototype[t] = function (a, c, l) {
              return this.add(On[t](a, ti(c) ? c : (l = c) && {}, this), l);
            });
      },
      registerEase: function (e, t) {
        se[e] = Hi(t);
      },
      parseEase: function (e, t) {
        return arguments.length ? Hi(e, t) : se;
      },
      getById: function (e) {
        return Se.getById(e);
      },
      exportRoot: function (e, t) {
        e === void 0 && (e = {});
        var i = new ct(e),
          r,
          s;
        for (
          i.smoothChildTiming = gt(e.smoothChildTiming),
            Se.remove(i),
            i._dp = 0,
            i._time = i._tTime = Se._time,
            r = Se._first;
          r;

        )
          (s = r._next),
            (t ||
              !(
                !r._dur &&
                r instanceof Ie &&
                r.vars.onComplete === r._targets[0]
              )) &&
              ri(i, r, r._start - r._delay),
            (r = s);
        return ri(Se, i, 0), i;
      },
      context: function (e, t) {
        return e ? new Yo(e, t) : _e;
      },
      matchMedia: function (e) {
        return new id(e);
      },
      matchMediaRefresh: function () {
        return (
          Vi.forEach(function (e) {
            var t = e.conditions,
              i,
              r;
            for (r in t) t[r] && ((t[r] = !1), (i = 1));
            i && e.revert();
          }) || Kn()
        );
      },
      addEventListener: function (e, t) {
        var i = $s[e] || ($s[e] = []);
        ~i.indexOf(t) || i.push(t);
      },
      removeEventListener: function (e, t) {
        var i = $s[e],
          r = i && i.indexOf(t);
        r >= 0 && i.splice(r, 1);
      },
      utils: {
        wrap: Ic,
        wrapYoyo: zc,
        distribute: go,
        random: _o,
        snap: vo,
        normalize: Dc,
        getUnit: tt,
        clamp: Ac,
        splitColor: To,
        toArray: Nt,
        selector: Bn,
        mapRange: yo,
        pipe: Oc,
        unitize: Lc,
        interpolate: Rc,
        shuffle: mo,
      },
      install: Qa,
      effects: On,
      ticker: At,
      updateRoot: ct.updateRoot,
      plugins: Mt,
      globalTimeline: Se,
      core: {
        PropTween: _t,
        globals: Ja,
        Tween: Ie,
        Timeline: ct,
        Animation: jr,
        getCache: Ni,
        _removeLinkedListItem: Ds,
        reverting: function () {
          return Ue;
        },
        context: function (e) {
          return e && _e && (_e.data.push(e), (e._ctx = _e)), _e;
        },
        suppressOverwrites: function (e) {
          return (yn = e);
        },
      },
    };
  vt("to,from,fromTo,delayedCall,set,killTweensOf", function (n) {
    return (Bs[n] = Ie[n]);
  }),
    At.add(ct.updateRoot),
    (_r = Bs.to({}, { duration: 0 }));
  var rd = function (e, t) {
      for (var i = e._pt; i && i.p !== t && i.op !== t && i.fp !== t; )
        i = i._next;
      return i;
    },
    sd = function (e, t) {
      var i = e._targets,
        r,
        s,
        o;
      for (r in t)
        for (s = i.length; s--; )
          (o = e._ptLookup[s][r]),
            o &&
              (o = o.d) &&
              (o._pt && (o = rd(o, r)),
              o && o.modifier && o.modifier(t[r], e, i[s], r));
    },
    Zn = function (e, t) {
      return {
        name: e,
        headless: 1,
        rawVars: 1,
        init: function (r, s, o) {
          o._onInit = function (a) {
            var c, l;
            if (
              (Xe(s) &&
                ((c = {}),
                vt(s, function (d) {
                  return (c[d] = 1);
                }),
                (s = c)),
              t)
            ) {
              c = {};
              for (l in s) c[l] = t(s[l]);
              s = c;
            }
            sd(a, s);
          };
        },
      };
    },
    wt =
      Bs.registerPlugin(
        {
          name: "attr",
          init: function (e, t, i, r, s) {
            var o, a, c;
            this.tween = i;
            for (o in t)
              (c = e.getAttribute(o) || ""),
                (a = this.add(
                  e,
                  "setAttribute",
                  (c || 0) + "",
                  t[o],
                  r,
                  s,
                  0,
                  0,
                  o
                )),
                (a.op = o),
                (a.b = c),
                this._props.push(o);
          },
          render: function (e, t) {
            for (var i = t._pt; i; )
              Ue ? i.set(i.t, i.p, i.b, i) : i.r(e, i.d), (i = i._next);
          },
        },
        {
          name: "endArray",
          headless: 1,
          init: function (e, t) {
            for (var i = t.length; i--; )
              this.add(e, i, e[i] || 0, t[i], 0, 0, 0, 0, 0, 1);
          },
        },
        Zn("roundProps", Fn),
        Zn("modifiers"),
        Zn("snap", vo)
      ) || Bs;
  (Ie.version = ct.version = wt.version = "3.13.0"),
    (Za = 1),
    Sn() && wr(),
    se.Power0,
    se.Power1,
    se.Power2,
    se.Power3,
    se.Power4,
    se.Linear,
    se.Quad,
    se.Cubic,
    se.Quart,
    se.Quint,
    se.Strong,
    se.Elastic,
    se.Back,
    se.SteppedEase,
    se.Bounce,
    se.Sine,
    se.Expo,
    se.Circ;
  /*!
   * CSSPlugin 3.13.0
   * https://gsap.com
   *
   * Copyright 2008-2025, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
   */ var No,
    Pi,
    yr,
    Qn,
    qi,
    Xo,
    Jn,
    nd = function () {
      return typeof window < "u";
    },
    pi = {},
    Wi = 180 / Math.PI,
    br = Math.PI / 180,
    xr = Math.atan2,
    Ho = 1e8,
    ea = /([A-Z])/g,
    ad = /(left|right|width|margin|padding|x)/i,
    od = /[\s,\(]\S/,
    si = {
      autoAlpha: "opacity,visibility",
      scale: "scaleX,scaleY",
      alpha: "opacity",
    },
    ta = function (e, t) {
      return t.set(t.t, t.p, Math.round((t.s + t.c * e) * 1e4) / 1e4 + t.u, t);
    },
    ld = function (e, t) {
      return t.set(
        t.t,
        t.p,
        e === 1 ? t.e : Math.round((t.s + t.c * e) * 1e4) / 1e4 + t.u,
        t
      );
    },
    cd = function (e, t) {
      return t.set(
        t.t,
        t.p,
        e ? Math.round((t.s + t.c * e) * 1e4) / 1e4 + t.u : t.b,
        t
      );
    },
    dd = function (e, t) {
      var i = t.s + t.c * e;
      t.set(t.t, t.p, ~~(i + (i < 0 ? -0.5 : 0.5)) + t.u, t);
    },
    Go = function (e, t) {
      return t.set(t.t, t.p, e ? t.e : t.b, t);
    },
    Vo = function (e, t) {
      return t.set(t.t, t.p, e !== 1 ? t.b : t.e, t);
    },
    ud = function (e, t, i) {
      return (e.style[t] = i);
    },
    fd = function (e, t, i) {
      return e.style.setProperty(t, i);
    },
    pd = function (e, t, i) {
      return (e._gsap[t] = i);
    },
    hd = function (e, t, i) {
      return (e._gsap.scaleX = e._gsap.scaleY = i);
    },
    md = function (e, t, i, r, s) {
      var o = e._gsap;
      (o.scaleX = o.scaleY = i), o.renderTransform(s, o);
    },
    gd = function (e, t, i, r, s) {
      var o = e._gsap;
      (o[t] = i), o.renderTransform(s, o);
    },
    Te = "transform",
    yt = Te + "Origin",
    vd = function n(e, t) {
      var i = this,
        r = this.target,
        s = r.style,
        o = r._gsap;
      if (e in pi && s) {
        if (((this.tfm = this.tfm || {}), e !== "transform"))
          (e = si[e] || e),
            ~e.indexOf(",")
              ? e.split(",").forEach(function (a) {
                  return (i.tfm[a] = hi(r, a));
                })
              : (this.tfm[e] = o.x ? o[e] : hi(r, e)),
            e === yt && (this.tfm.zOrigin = o.zOrigin);
        else
          return si.transform.split(",").forEach(function (a) {
            return n.call(i, a, t);
          });
        if (this.props.indexOf(Te) >= 0) return;
        o.svg &&
          ((this.svgo = r.getAttribute("data-svg-origin")),
          this.props.push(yt, t, "")),
          (e = Te);
      }
      (s || t) && this.props.push(e, t, s[e]);
    },
    qo = function (e) {
      e.translate &&
        (e.removeProperty("translate"),
        e.removeProperty("scale"),
        e.removeProperty("rotate"));
    },
    _d = function () {
      var e = this.props,
        t = this.target,
        i = t.style,
        r = t._gsap,
        s,
        o;
      for (s = 0; s < e.length; s += 3)
        e[s + 1]
          ? e[s + 1] === 2
            ? t[e[s]](e[s + 2])
            : (t[e[s]] = e[s + 2])
          : e[s + 2]
          ? (i[e[s]] = e[s + 2])
          : i.removeProperty(
              e[s].substr(0, 2) === "--"
                ? e[s]
                : e[s].replace(ea, "-$1").toLowerCase()
            );
      if (this.tfm) {
        for (o in this.tfm) r[o] = this.tfm[o];
        r.svg &&
          (r.renderTransform(),
          t.setAttribute("data-svg-origin", this.svgo || "")),
          (s = Jn()),
          (!s || !s.isStart) &&
            !i[Te] &&
            (qo(i),
            r.zOrigin &&
              i[yt] &&
              ((i[yt] += " " + r.zOrigin + "px"),
              (r.zOrigin = 0),
              r.renderTransform()),
            (r.uncache = 1));
      }
    },
    Wo = function (e, t) {
      var i = { target: e, props: [], revert: _d, save: vd };
      return (
        e._gsap || wt.core.getCache(e),
        t &&
          e.style &&
          e.nodeType &&
          t.split(",").forEach(function (r) {
            return i.save(r);
          }),
        i
      );
    },
    Uo,
    ia = function (e, t) {
      var i = Pi.createElementNS
        ? Pi.createElementNS(
            (t || "http://www.w3.org/1999/xhtml").replace(/^https/, "http"),
            e
          )
        : Pi.createElement(e);
      return i && i.style ? i : Pi.createElement(e);
    },
    Xt = function n(e, t, i) {
      var r = getComputedStyle(e);
      return (
        r[t] ||
        r.getPropertyValue(t.replace(ea, "-$1").toLowerCase()) ||
        r.getPropertyValue(t) ||
        (!i && n(e, Sr(t) || t, 1)) ||
        ""
      );
    },
    jo = "O,Moz,ms,Ms,Webkit".split(","),
    Sr = function (e, t, i) {
      var r = t || qi,
        s = r.style,
        o = 5;
      if (e in s && !i) return e;
      for (
        e = e.charAt(0).toUpperCase() + e.substr(1);
        o-- && !(jo[o] + e in s);

      );
      return o < 0 ? null : (o === 3 ? "ms" : o >= 0 ? jo[o] : "") + e;
    },
    ra = function () {
      nd() &&
        window.document &&
        ((No = window),
        (Pi = No.document),
        (yr = Pi.documentElement),
        (qi = ia("div") || { style: {} }),
        ia("div"),
        (Te = Sr(Te)),
        (yt = Te + "Origin"),
        (qi.style.cssText =
          "border-width:0;line-height:0;position:absolute;padding:0"),
        (Uo = !!Sr("perspective")),
        (Jn = wt.core.reverting),
        (Qn = 1));
    },
    Ko = function (e) {
      var t = e.ownerSVGElement,
        i = ia(
          "svg",
          (t && t.getAttribute("xmlns")) || "http://www.w3.org/2000/svg"
        ),
        r = e.cloneNode(!0),
        s;
      (r.style.display = "block"), i.appendChild(r), yr.appendChild(i);
      try {
        s = r.getBBox();
      } catch {}
      return i.removeChild(r), yr.removeChild(i), s;
    },
    Zo = function (e, t) {
      for (var i = t.length; i--; )
        if (e.hasAttribute(t[i])) return e.getAttribute(t[i]);
    },
    Qo = function (e) {
      var t, i;
      try {
        t = e.getBBox();
      } catch {
        (t = Ko(e)), (i = 1);
      }
      return (
        (t && (t.width || t.height)) || i || (t = Ko(e)),
        t && !t.width && !t.x && !t.y
          ? {
              x: +Zo(e, ["x", "cx", "x1"]) || 0,
              y: +Zo(e, ["y", "cy", "y1"]) || 0,
              width: 0,
              height: 0,
            }
          : t
      );
    },
    Jo = function (e) {
      return !!(e.getCTM && (!e.parentNode || e.ownerSVGElement) && Qo(e));
    },
    Ui = function (e, t) {
      if (t) {
        var i = e.style,
          r;
        t in pi && t !== yt && (t = Te),
          i.removeProperty
            ? ((r = t.substr(0, 2)),
              (r === "ms" || t.substr(0, 6) === "webkit") && (t = "-" + t),
              i.removeProperty(
                r === "--" ? t : t.replace(ea, "-$1").toLowerCase()
              ))
            : i.removeAttribute(t);
      }
    },
    Ai = function (e, t, i, r, s, o) {
      var a = new _t(e._pt, t, i, 0, 1, o ? Vo : Go);
      return (e._pt = a), (a.b = r), (a.e = s), e._props.push(i), a;
    },
    el = { deg: 1, rad: 1, turn: 1 },
    wd = { grid: 1, flex: 1 },
    ki = function n(e, t, i, r) {
      var s = parseFloat(i) || 0,
        o = (i + "").trim().substr((s + "").length) || "px",
        a = qi.style,
        c = ad.test(t),
        l = e.tagName.toLowerCase() === "svg",
        d = (l ? "client" : "offset") + (c ? "Width" : "Height"),
        h = 100,
        m = r === "px",
        p = r === "%",
        f,
        u,
        g,
        w;
      if (r === o || !s || el[r] || el[o]) return s;
      if (
        (o !== "px" && !m && (s = n(e, t, i, "px")),
        (w = e.getCTM && Jo(e)),
        (p || o === "%") && (pi[t] || ~t.indexOf("adius")))
      )
        return (
          (f = w ? e.getBBox()[c ? "width" : "height"] : e[d]),
          ke(p ? (s / f) * h : (s / 100) * f)
        );
      if (
        ((a[c ? "width" : "height"] = h + (m ? o : r)),
        (u =
          (r !== "rem" && ~t.indexOf("adius")) ||
          (r === "em" && e.appendChild && !l)
            ? e
            : e.parentNode),
        w && (u = (e.ownerSVGElement || {}).parentNode),
        (!u || u === Pi || !u.appendChild) && (u = Pi.body),
        (g = u._gsap),
        g && p && g.width && c && g.time === At.time && !g.uncache)
      )
        return ke((s / g.width) * h);
      if (p && (t === "height" || t === "width")) {
        var v = e.style[t];
        (e.style[t] = h + r), (f = e[d]), v ? (e.style[t] = v) : Ui(e, t);
      } else
        (p || o === "%") &&
          !wd[Xt(u, "display")] &&
          (a.position = Xt(e, "position")),
          u === e && (a.position = "static"),
          u.appendChild(qi),
          (f = qi[d]),
          u.removeChild(qi),
          (a.position = "absolute");
      return (
        c && p && ((g = Ni(u)), (g.time = At.time), (g.width = u[d])),
        ke(m ? (f * s) / h : f && s ? (h / f) * s : 0)
      );
    },
    hi = function (e, t, i, r) {
      var s;
      return (
        Qn || ra(),
        t in si &&
          t !== "transform" &&
          ((t = si[t]), ~t.indexOf(",") && (t = t.split(",")[0])),
        pi[t] && t !== "transform"
          ? ((s = Qr(e, r)),
            (s =
              t !== "transformOrigin"
                ? s[t]
                : s.svg
                ? s.origin
                : Ys(Xt(e, yt)) + " " + s.zOrigin + "px"))
          : ((s = e.style[t]),
            (!s || s === "auto" || r || ~(s + "").indexOf("calc(")) &&
              (s =
                (Fs[t] && Fs[t](e, t, i)) ||
                Xt(e, t) ||
                io(e, t) ||
                (t === "opacity" ? 1 : 0))),
        i && !~(s + "").trim().indexOf(" ") ? ki(e, t, s, i) + i : s
      );
    },
    yd = function (e, t, i, r) {
      if (!i || i === "none") {
        var s = Sr(t, e, 1),
          o = s && Xt(e, s, 1);
        o && o !== i
          ? ((t = s), (i = o))
          : t === "borderColor" && (i = Xt(e, "borderTopColor"));
      }
      var a = new _t(this._pt, e.style, t, 0, 1, $o),
        c = 0,
        l = 0,
        d,
        h,
        m,
        p,
        f,
        u,
        g,
        w,
        v,
        _,
        y,
        b;
      if (
        ((a.b = i),
        (a.e = r),
        (i += ""),
        (r += ""),
        r.substring(0, 6) === "var(--" &&
          (r = Xt(e, r.substring(4, r.indexOf(")")))),
        r === "auto" &&
          ((u = e.style[t]),
          (e.style[t] = r),
          (r = Xt(e, t) || r),
          u ? (e.style[t] = u) : Ui(e, t)),
        (d = [i, r]),
        Co(d),
        (i = d[0]),
        (r = d[1]),
        (m = i.match(pr) || []),
        (b = r.match(pr) || []),
        b.length)
      ) {
        for (; (h = pr.exec(r)); )
          (g = h[0]),
            (v = r.substring(c, h.index)),
            f
              ? (f = (f + 1) % 5)
              : (v.substr(-5) === "rgba(" || v.substr(-5) === "hsla(") &&
                (f = 1),
            g !== (u = m[l++] || "") &&
              ((p = parseFloat(u) || 0),
              (y = u.substr((p + "").length)),
              g.charAt(1) === "=" && (g = hr(p, g) + y),
              (w = parseFloat(g)),
              (_ = g.substr((w + "").length)),
              (c = pr.lastIndex - _.length),
              _ ||
                ((_ = _ || Tt.units[t] || y),
                c === r.length && ((r += _), (a.e += _))),
              y !== _ && (p = ki(e, t, u, _) || 0),
              (a._pt = {
                _next: a._pt,
                p: v || l === 1 ? v : ",",
                s: p,
                c: w - p,
                m: (f && f < 4) || t === "zIndex" ? Math.round : 0,
              }));
        a.c = c < r.length ? r.substring(c, r.length) : "";
      } else a.r = t === "display" && r === "none" ? Vo : Go;
      return ja.test(r) && (a.e = 0), (this._pt = a), a;
    },
    tl = {
      top: "0%",
      bottom: "100%",
      left: "0%",
      right: "100%",
      center: "50%",
    },
    bd = function (e) {
      var t = e.split(" "),
        i = t[0],
        r = t[1] || "50%";
      return (
        (i === "top" || i === "bottom" || r === "left" || r === "right") &&
          ((e = i), (i = r), (r = e)),
        (t[0] = tl[i] || i),
        (t[1] = tl[r] || r),
        t.join(" ")
      );
    },
    xd = function (e, t) {
      if (t.tween && t.tween._time === t.tween._dur) {
        var i = t.t,
          r = i.style,
          s = t.u,
          o = i._gsap,
          a,
          c,
          l;
        if (s === "all" || s === !0) (r.cssText = ""), (c = 1);
        else
          for (s = s.split(","), l = s.length; --l > -1; )
            (a = s[l]),
              pi[a] && ((c = 1), (a = a === "transformOrigin" ? yt : Te)),
              Ui(i, a);
        c &&
          (Ui(i, Te),
          o &&
            (o.svg && i.removeAttribute("transform"),
            (r.scale = r.rotate = r.translate = "none"),
            Qr(i, 1),
            (o.uncache = 1),
            qo(r)));
      }
    },
    Fs = {
      clearProps: function (e, t, i, r, s) {
        if (s.data !== "isFromStart") {
          var o = (e._pt = new _t(e._pt, t, i, 0, 0, xd));
          return (o.u = r), (o.pr = -10), (o.tween = s), e._props.push(i), 1;
        }
      },
    },
    Zr = [1, 0, 0, 1, 0, 0],
    il = {},
    rl = function (e) {
      return e === "matrix(1, 0, 0, 1, 0, 0)" || e === "none" || !e;
    },
    sl = function (e) {
      var t = Xt(e, Te);
      return rl(t) ? Zr : t.substr(7).match(Ua).map(ke);
    },
    sa = function (e, t) {
      var i = e._gsap || Ni(e),
        r = e.style,
        s = sl(e),
        o,
        a,
        c,
        l;
      return i.svg && e.getAttribute("transform")
        ? ((c = e.transform.baseVal.consolidate().matrix),
          (s = [c.a, c.b, c.c, c.d, c.e, c.f]),
          s.join(",") === "1,0,0,1,0,0" ? Zr : s)
        : (s === Zr &&
            !e.offsetParent &&
            e !== yr &&
            !i.svg &&
            ((c = r.display),
            (r.display = "block"),
            (o = e.parentNode),
            (!o || (!e.offsetParent && !e.getBoundingClientRect().width)) &&
              ((l = 1), (a = e.nextElementSibling), yr.appendChild(e)),
            (s = sl(e)),
            c ? (r.display = c) : Ui(e, "display"),
            l &&
              (a
                ? o.insertBefore(e, a)
                : o
                ? o.appendChild(e)
                : yr.removeChild(e))),
          t && s.length > 6 ? [s[0], s[1], s[4], s[5], s[12], s[13]] : s);
    },
    na = function (e, t, i, r, s, o) {
      var a = e._gsap,
        c = s || sa(e, !0),
        l = a.xOrigin || 0,
        d = a.yOrigin || 0,
        h = a.xOffset || 0,
        m = a.yOffset || 0,
        p = c[0],
        f = c[1],
        u = c[2],
        g = c[3],
        w = c[4],
        v = c[5],
        _ = t.split(" "),
        y = parseFloat(_[0]) || 0,
        b = parseFloat(_[1]) || 0,
        M,
        x,
        C,
        S;
      i
        ? c !== Zr &&
          (x = p * g - f * u) &&
          ((C = y * (g / x) + b * (-u / x) + (u * v - g * w) / x),
          (S = y * (-f / x) + b * (p / x) - (p * v - f * w) / x),
          (y = C),
          (b = S))
        : ((M = Qo(e)),
          (y = M.x + (~_[0].indexOf("%") ? (y / 100) * M.width : y)),
          (b =
            M.y + (~(_[1] || _[0]).indexOf("%") ? (b / 100) * M.height : b))),
        r || (r !== !1 && a.smooth)
          ? ((w = y - l),
            (v = b - d),
            (a.xOffset = h + (w * p + v * u) - w),
            (a.yOffset = m + (w * f + v * g) - v))
          : (a.xOffset = a.yOffset = 0),
        (a.xOrigin = y),
        (a.yOrigin = b),
        (a.smooth = !!r),
        (a.origin = t),
        (a.originIsAbsolute = !!i),
        (e.style[yt] = "0px 0px"),
        o &&
          (Ai(o, a, "xOrigin", l, y),
          Ai(o, a, "yOrigin", d, b),
          Ai(o, a, "xOffset", h, a.xOffset),
          Ai(o, a, "yOffset", m, a.yOffset)),
        e.setAttribute("data-svg-origin", y + " " + b);
    },
    Qr = function (e, t) {
      var i = e._gsap || new Oo(e);
      if ("x" in i && !t && !i.uncache) return i;
      var r = e.style,
        s = i.scaleX < 0,
        o = "px",
        a = "deg",
        c = getComputedStyle(e),
        l = Xt(e, yt) || "0",
        d,
        h,
        m,
        p,
        f,
        u,
        g,
        w,
        v,
        _,
        y,
        b,
        M,
        x,
        C,
        S,
        T,
        L,
        P,
        O,
        D,
        z,
        R,
        A,
        k,
        F,
        E,
        V,
        ae,
        Ce,
        de,
        B;
      return (
        (d = h = m = u = g = w = v = _ = y = 0),
        (p = f = 1),
        (i.svg = !!(e.getCTM && Jo(e))),
        c.translate &&
          ((c.translate !== "none" ||
            c.scale !== "none" ||
            c.rotate !== "none") &&
            (r[Te] =
              (c.translate !== "none"
                ? "translate3d(" +
                  (c.translate + " 0 0").split(" ").slice(0, 3).join(", ") +
                  ") "
                : "") +
              (c.rotate !== "none" ? "rotate(" + c.rotate + ") " : "") +
              (c.scale !== "none"
                ? "scale(" + c.scale.split(" ").join(",") + ") "
                : "") +
              (c[Te] !== "none" ? c[Te] : "")),
          (r.scale = r.rotate = r.translate = "none")),
        (x = sa(e, i.svg)),
        i.svg &&
          (i.uncache
            ? ((k = e.getBBox()),
              (l = i.xOrigin - k.x + "px " + (i.yOrigin - k.y) + "px"),
              (A = ""))
            : (A = !t && e.getAttribute("data-svg-origin")),
          na(e, A || l, !!A || i.originIsAbsolute, i.smooth !== !1, x)),
        (b = i.xOrigin || 0),
        (M = i.yOrigin || 0),
        x !== Zr &&
          ((L = x[0]),
          (P = x[1]),
          (O = x[2]),
          (D = x[3]),
          (d = z = x[4]),
          (h = R = x[5]),
          x.length === 6
            ? ((p = Math.sqrt(L * L + P * P)),
              (f = Math.sqrt(D * D + O * O)),
              (u = L || P ? xr(P, L) * Wi : 0),
              (v = O || D ? xr(O, D) * Wi + u : 0),
              v && (f *= Math.abs(Math.cos(v * br))),
              i.svg && ((d -= b - (b * L + M * O)), (h -= M - (b * P + M * D))))
            : ((B = x[6]),
              (Ce = x[7]),
              (E = x[8]),
              (V = x[9]),
              (ae = x[10]),
              (de = x[11]),
              (d = x[12]),
              (h = x[13]),
              (m = x[14]),
              (C = xr(B, ae)),
              (g = C * Wi),
              C &&
                ((S = Math.cos(-C)),
                (T = Math.sin(-C)),
                (A = z * S + E * T),
                (k = R * S + V * T),
                (F = B * S + ae * T),
                (E = z * -T + E * S),
                (V = R * -T + V * S),
                (ae = B * -T + ae * S),
                (de = Ce * -T + de * S),
                (z = A),
                (R = k),
                (B = F)),
              (C = xr(-O, ae)),
              (w = C * Wi),
              C &&
                ((S = Math.cos(-C)),
                (T = Math.sin(-C)),
                (A = L * S - E * T),
                (k = P * S - V * T),
                (F = O * S - ae * T),
                (de = D * T + de * S),
                (L = A),
                (P = k),
                (O = F)),
              (C = xr(P, L)),
              (u = C * Wi),
              C &&
                ((S = Math.cos(C)),
                (T = Math.sin(C)),
                (A = L * S + P * T),
                (k = z * S + R * T),
                (P = P * S - L * T),
                (R = R * S - z * T),
                (L = A),
                (z = k)),
              g &&
                Math.abs(g) + Math.abs(u) > 359.9 &&
                ((g = u = 0), (w = 180 - w)),
              (p = ke(Math.sqrt(L * L + P * P + O * O))),
              (f = ke(Math.sqrt(R * R + B * B))),
              (C = xr(z, R)),
              (v = Math.abs(C) > 2e-4 ? C * Wi : 0),
              (y = de ? 1 / (de < 0 ? -de : de) : 0)),
          i.svg &&
            ((A = e.getAttribute("transform")),
            (i.forceCSS = e.setAttribute("transform", "") || !rl(Xt(e, Te))),
            A && e.setAttribute("transform", A))),
        Math.abs(v) > 90 &&
          Math.abs(v) < 270 &&
          (s
            ? ((p *= -1),
              (v += u <= 0 ? 180 : -180),
              (u += u <= 0 ? 180 : -180))
            : ((f *= -1), (v += v <= 0 ? 180 : -180))),
        (t = t || i.uncache),
        (i.x =
          d -
          ((i.xPercent =
            d &&
            ((!t && i.xPercent) ||
              (Math.round(e.offsetWidth / 2) === Math.round(-d) ? -50 : 0)))
            ? (e.offsetWidth * i.xPercent) / 100
            : 0) +
          o),
        (i.y =
          h -
          ((i.yPercent =
            h &&
            ((!t && i.yPercent) ||
              (Math.round(e.offsetHeight / 2) === Math.round(-h) ? -50 : 0)))
            ? (e.offsetHeight * i.yPercent) / 100
            : 0) +
          o),
        (i.z = m + o),
        (i.scaleX = ke(p)),
        (i.scaleY = ke(f)),
        (i.rotation = ke(u) + a),
        (i.rotationX = ke(g) + a),
        (i.rotationY = ke(w) + a),
        (i.skewX = v + a),
        (i.skewY = _ + a),
        (i.transformPerspective = y + o),
        (i.zOrigin = parseFloat(l.split(" ")[2]) || (!t && i.zOrigin) || 0) &&
          (r[yt] = Ys(l)),
        (i.xOffset = i.yOffset = 0),
        (i.force3D = Tt.force3D),
        (i.renderTransform = i.svg ? Td : Uo ? nl : Sd),
        (i.uncache = 0),
        i
      );
    },
    Ys = function (e) {
      return (e = e.split(" "))[0] + " " + e[1];
    },
    aa = function (e, t, i) {
      var r = tt(t);
      return ke(parseFloat(t) + parseFloat(ki(e, "x", i + "px", r))) + r;
    },
    Sd = function (e, t) {
      (t.z = "0px"),
        (t.rotationY = t.rotationX = "0deg"),
        (t.force3D = 0),
        nl(e, t);
    },
    ji = "0deg",
    Jr = "0px",
    Ki = ") ",
    nl = function (e, t) {
      var i = t || this,
        r = i.xPercent,
        s = i.yPercent,
        o = i.x,
        a = i.y,
        c = i.z,
        l = i.rotation,
        d = i.rotationY,
        h = i.rotationX,
        m = i.skewX,
        p = i.skewY,
        f = i.scaleX,
        u = i.scaleY,
        g = i.transformPerspective,
        w = i.force3D,
        v = i.target,
        _ = i.zOrigin,
        y = "",
        b = (w === "auto" && e && e !== 1) || w === !0;
      if (_ && (h !== ji || d !== ji)) {
        var M = parseFloat(d) * br,
          x = Math.sin(M),
          C = Math.cos(M),
          S;
        (M = parseFloat(h) * br),
          (S = Math.cos(M)),
          (o = aa(v, o, x * S * -_)),
          (a = aa(v, a, -Math.sin(M) * -_)),
          (c = aa(v, c, C * S * -_ + _));
      }
      g !== Jr && (y += "perspective(" + g + Ki),
        (r || s) && (y += "translate(" + r + "%, " + s + "%) "),
        (b || o !== Jr || a !== Jr || c !== Jr) &&
          (y +=
            c !== Jr || b
              ? "translate3d(" + o + ", " + a + ", " + c + ") "
              : "translate(" + o + ", " + a + Ki),
        l !== ji && (y += "rotate(" + l + Ki),
        d !== ji && (y += "rotateY(" + d + Ki),
        h !== ji && (y += "rotateX(" + h + Ki),
        (m !== ji || p !== ji) && (y += "skew(" + m + ", " + p + Ki),
        (f !== 1 || u !== 1) && (y += "scale(" + f + ", " + u + Ki),
        (v.style[Te] = y || "translate(0, 0)");
    },
    Td = function (e, t) {
      var i = t || this,
        r = i.xPercent,
        s = i.yPercent,
        o = i.x,
        a = i.y,
        c = i.rotation,
        l = i.skewX,
        d = i.skewY,
        h = i.scaleX,
        m = i.scaleY,
        p = i.target,
        f = i.xOrigin,
        u = i.yOrigin,
        g = i.xOffset,
        w = i.yOffset,
        v = i.forceCSS,
        _ = parseFloat(o),
        y = parseFloat(a),
        b,
        M,
        x,
        C,
        S;
      (c = parseFloat(c)),
        (l = parseFloat(l)),
        (d = parseFloat(d)),
        d && ((d = parseFloat(d)), (l += d), (c += d)),
        c || l
          ? ((c *= br),
            (l *= br),
            (b = Math.cos(c) * h),
            (M = Math.sin(c) * h),
            (x = Math.sin(c - l) * -m),
            (C = Math.cos(c - l) * m),
            l &&
              ((d *= br),
              (S = Math.tan(l - d)),
              (S = Math.sqrt(1 + S * S)),
              (x *= S),
              (C *= S),
              d &&
                ((S = Math.tan(d)),
                (S = Math.sqrt(1 + S * S)),
                (b *= S),
                (M *= S))),
            (b = ke(b)),
            (M = ke(M)),
            (x = ke(x)),
            (C = ke(C)))
          : ((b = h), (C = m), (M = x = 0)),
        ((_ && !~(o + "").indexOf("px")) || (y && !~(a + "").indexOf("px"))) &&
          ((_ = ki(p, "x", o, "px")), (y = ki(p, "y", a, "px"))),
        (f || u || g || w) &&
          ((_ = ke(_ + f - (f * b + u * x) + g)),
          (y = ke(y + u - (f * M + u * C) + w))),
        (r || s) &&
          ((S = p.getBBox()),
          (_ = ke(_ + (r / 100) * S.width)),
          (y = ke(y + (s / 100) * S.height))),
        (S =
          "matrix(" +
          b +
          "," +
          M +
          "," +
          x +
          "," +
          C +
          "," +
          _ +
          "," +
          y +
          ")"),
        p.setAttribute("transform", S),
        v && (p.style[Te] = S);
    },
    Ed = function (e, t, i, r, s) {
      var o = 360,
        a = Xe(s),
        c = parseFloat(s) * (a && ~s.indexOf("rad") ? Wi : 1),
        l = c - r,
        d = r + l + "deg",
        h,
        m;
      return (
        a &&
          ((h = s.split("_")[1]),
          h === "short" &&
            ((l %= o), l !== l % (o / 2) && (l += l < 0 ? o : -o)),
          h === "cw" && l < 0
            ? (l = ((l + o * Ho) % o) - ~~(l / o) * o)
            : h === "ccw" && l > 0 && (l = ((l - o * Ho) % o) - ~~(l / o) * o)),
        (e._pt = m = new _t(e._pt, t, i, r, l, ld)),
        (m.e = d),
        (m.u = "deg"),
        e._props.push(i),
        m
      );
    },
    al = function (e, t) {
      for (var i in t) e[i] = t[i];
      return e;
    },
    Md = function (e, t, i) {
      var r = al({}, i._gsap),
        s = "perspective,force3D,transformOrigin,svgOrigin",
        o = i.style,
        a,
        c,
        l,
        d,
        h,
        m,
        p,
        f;
      r.svg
        ? ((l = i.getAttribute("transform")),
          i.setAttribute("transform", ""),
          (o[Te] = t),
          (a = Qr(i, 1)),
          Ui(i, Te),
          i.setAttribute("transform", l))
        : ((l = getComputedStyle(i)[Te]),
          (o[Te] = t),
          (a = Qr(i, 1)),
          (o[Te] = l));
      for (c in pi)
        (l = r[c]),
          (d = a[c]),
          l !== d &&
            s.indexOf(c) < 0 &&
            ((p = tt(l)),
            (f = tt(d)),
            (h = p !== f ? ki(i, c, l, f) : parseFloat(l)),
            (m = parseFloat(d)),
            (e._pt = new _t(e._pt, a, c, h, m - h, ta)),
            (e._pt.u = f || 0),
            e._props.push(c));
      al(a, r);
    };
  vt("padding,margin,Width,Radius", function (n, e) {
    var t = "Top",
      i = "Right",
      r = "Bottom",
      s = "Left",
      o = (e < 3 ? [t, i, r, s] : [t + s, t + i, r + i, r + s]).map(function (
        a
      ) {
        return e < 2 ? n + a : "border" + a + n;
      });
    Fs[e > 1 ? "border" + n : n] = function (a, c, l, d, h) {
      var m, p;
      if (arguments.length < 4)
        return (
          (m = o.map(function (f) {
            return hi(a, f, l);
          })),
          (p = m.join(" ")),
          p.split(m[0]).length === 5 ? m[0] : p
        );
      (m = (d + "").split(" ")),
        (p = {}),
        o.forEach(function (f, u) {
          return (p[f] = m[u] = m[u] || m[((u - 1) / 2) | 0]);
        }),
        a.init(c, p, h);
    };
  });
  var ol = {
    name: "css",
    register: ra,
    targetTest: function (e) {
      return e.style && e.nodeType;
    },
    init: function (e, t, i, r, s) {
      var o = this._props,
        a = e.style,
        c = i.vars.startAt,
        l,
        d,
        h,
        m,
        p,
        f,
        u,
        g,
        w,
        v,
        _,
        y,
        b,
        M,
        x,
        C;
      Qn || ra(),
        (this.styles = this.styles || Wo(e)),
        (C = this.styles.props),
        (this.tween = i);
      for (u in t)
        if (
          u !== "autoRound" &&
          ((d = t[u]), !(Mt[u] && Lo(u, t, i, r, e, s)))
        ) {
          if (
            ((p = typeof d),
            (f = Fs[u]),
            p === "function" && ((d = d.call(i, r, e, s)), (p = typeof d)),
            p === "string" && ~d.indexOf("random(") && (d = Vr(d)),
            f)
          )
            f(this, e, u, d, i) && (x = 1);
          else if (u.substr(0, 2) === "--")
            (l = (getComputedStyle(e).getPropertyValue(u) + "").trim()),
              (d += ""),
              (Mi.lastIndex = 0),
              Mi.test(l) || ((g = tt(l)), (w = tt(d))),
              w ? g !== w && (l = ki(e, u, l, w) + w) : g && (d += g),
              this.add(a, "setProperty", l, d, r, s, 0, 0, u),
              o.push(u),
              C.push(u, 0, a[u]);
          else if (p !== "undefined") {
            if (
              (c && u in c
                ? ((l =
                    typeof c[u] == "function" ? c[u].call(i, r, e, s) : c[u]),
                  Xe(l) && ~l.indexOf("random(") && (l = Vr(l)),
                  tt(l + "") ||
                    l === "auto" ||
                    (l += Tt.units[u] || tt(hi(e, u)) || ""),
                  (l + "").charAt(1) === "=" && (l = hi(e, u)))
                : (l = hi(e, u)),
              (m = parseFloat(l)),
              (v = p === "string" && d.charAt(1) === "=" && d.substr(0, 2)),
              v && (d = d.substr(2)),
              (h = parseFloat(d)),
              u in si &&
                (u === "autoAlpha" &&
                  (m === 1 && hi(e, "visibility") === "hidden" && h && (m = 0),
                  C.push("visibility", 0, a.visibility),
                  Ai(
                    this,
                    a,
                    "visibility",
                    m ? "inherit" : "hidden",
                    h ? "inherit" : "hidden",
                    !h
                  )),
                u !== "scale" &&
                  u !== "transform" &&
                  ((u = si[u]), ~u.indexOf(",") && (u = u.split(",")[0]))),
              (_ = u in pi),
              _)
            ) {
              if (
                (this.styles.save(u),
                p === "string" &&
                  d.substring(0, 6) === "var(--" &&
                  ((d = Xt(e, d.substring(4, d.indexOf(")")))),
                  (h = parseFloat(d))),
                y ||
                  ((b = e._gsap),
                  (b.renderTransform && !t.parseTransform) ||
                    Qr(e, t.parseTransform),
                  (M = t.smoothOrigin !== !1 && b.smooth),
                  (y = this._pt =
                    new _t(this._pt, a, Te, 0, 1, b.renderTransform, b, 0, -1)),
                  (y.dep = 1)),
                u === "scale")
              )
                (this._pt = new _t(
                  this._pt,
                  b,
                  "scaleY",
                  b.scaleY,
                  (v ? hr(b.scaleY, v + h) : h) - b.scaleY || 0,
                  ta
                )),
                  (this._pt.u = 0),
                  o.push("scaleY", u),
                  (u += "X");
              else if (u === "transformOrigin") {
                C.push(yt, 0, a[yt]),
                  (d = bd(d)),
                  b.svg
                    ? na(e, d, 0, M, 0, this)
                    : ((w = parseFloat(d.split(" ")[2]) || 0),
                      w !== b.zOrigin && Ai(this, b, "zOrigin", b.zOrigin, w),
                      Ai(this, a, u, Ys(l), Ys(d)));
                continue;
              } else if (u === "svgOrigin") {
                na(e, d, 1, M, 0, this);
                continue;
              } else if (u in il) {
                Ed(this, b, u, m, v ? hr(m, v + d) : d);
                continue;
              } else if (u === "smoothOrigin") {
                Ai(this, b, "smooth", b.smooth, d);
                continue;
              } else if (u === "force3D") {
                b[u] = d;
                continue;
              } else if (u === "transform") {
                Md(this, d, e);
                continue;
              }
            } else u in a || (u = Sr(u) || u);
            if (
              _ ||
              ((h || h === 0) && (m || m === 0) && !od.test(d) && u in a)
            )
              (g = (l + "").substr((m + "").length)),
                h || (h = 0),
                (w = tt(d) || (u in Tt.units ? Tt.units[u] : g)),
                g !== w && (m = ki(e, u, l, w)),
                (this._pt = new _t(
                  this._pt,
                  _ ? b : a,
                  u,
                  m,
                  (v ? hr(m, v + h) : h) - m,
                  !_ && (w === "px" || u === "zIndex") && t.autoRound !== !1
                    ? dd
                    : ta
                )),
                (this._pt.u = w || 0),
                g !== w && w !== "%" && ((this._pt.b = l), (this._pt.r = cd));
            else if (u in a) yd.call(this, e, u, l, v ? v + d : d);
            else if (u in e) this.add(e, u, l || e[u], v ? v + d : d, r, s);
            else if (u !== "parseTransform") {
              Pn(u, d);
              continue;
            }
            _ ||
              (u in a
                ? C.push(u, 0, a[u])
                : typeof e[u] == "function"
                ? C.push(u, 2, e[u]())
                : C.push(u, 1, l || e[u])),
              o.push(u);
          }
        }
      x && Bo(this);
    },
    render: function (e, t) {
      if (t.tween._time || !Jn())
        for (var i = t._pt; i; ) i.r(e, i.d), (i = i._next);
      else t.styles.revert();
    },
    get: hi,
    aliases: si,
    getSetter: function (e, t, i) {
      var r = si[t];
      return (
        r && r.indexOf(",") < 0 && (t = r),
        t in pi && t !== yt && (e._gsap.x || hi(e, "x"))
          ? i && Xo === i
            ? t === "scale"
              ? hd
              : pd
            : (Xo = i || {}) && (t === "scale" ? md : gd)
          : e.style && !xn(e.style[t])
          ? ud
          : ~t.indexOf("-")
          ? fd
          : Wn(e, t)
      );
    },
    core: { _removeProperty: Ui, _getMatrix: sa },
  };
  (wt.utils.checkPrefix = Sr),
    (wt.core.getStyleSaver = Wo),
    (function (n, e, t, i) {
      var r = vt(n + "," + e + "," + t, function (s) {
        pi[s] = 1;
      });
      vt(e, function (s) {
        (Tt.units[s] = "deg"), (il[s] = 1);
      }),
        (si[r[13]] = n + "," + e),
        vt(i, function (s) {
          var o = s.split(":");
          si[o[1]] = r[o[0]];
        });
    })(
      "x,y,z,scale,scaleX,scaleY,xPercent,yPercent",
      "rotation,rotationX,rotationY,skewX,skewY",
      "transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective",
      "0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY"
    ),
    vt(
      "x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",
      function (n) {
        Tt.units[n] = "px";
      }
    ),
    wt.registerPlugin(ol);
  var Oi = wt.registerPlugin(ol) || wt;
  Oi.core.Tween;
  function Cd() {
    Oi.timeline()
      .to(".transition_logo", {
        yPercent: -100,
        stagger: 0.1,
        ease: "expo.out",
        duration: 0.6,
        delay: 0.5,
      })
      .to(
        ".transition_column",
        { yPercent: -100, stagger: 0.1, ease: "expo.out", duration: 0.8 },
        "-=0.6"
      )
      .set(".transition_wrap", { display: "none" }),
      document.querySelectorAll("a:not(.excluded-class)").forEach((e) => {
        e.addEventListener("click", function (t) {
          let i = this.getAttribute("href"),
            r = this.hostname === window.location.hostname,
            s = !i.includes("#"),
            o = this.getAttribute("target") !== "_blank";
          r &&
            s &&
            o &&
            (t.preventDefault(),
            Oi.timeline({
              onComplete: () => {
                window.location.href = i;
              },
            })
              .set(".transition_wrap", { display: "flex" })
              .fromTo(
                ".transition_column",
                { yPercent: 100 },
                { yPercent: 0, stagger: 0.1, ease: "expo.out", duration: 0.8 }
              )
              .fromTo(
                ".transition_logo",
                { yPercent: 100 },
                { yPercent: 0, stagger: 0.1, ease: "expo.out", duration: 0.6 },
                "=-0.8"
              ));
        });
      }),
      (window.onpageshow = function (e) {
        e.persisted && window.location.reload();
      });
  }
  function Pd(n, e) {
    for (var t = 0; t < e.length; t++) {
      var i = e[t];
      (i.enumerable = i.enumerable || !1),
        (i.configurable = !0),
        "value" in i && (i.writable = !0),
        Object.defineProperty(n, i.key, i);
    }
  }
  function Ad(n, e, t) {
    return e && Pd(n.prototype, e), n;
  }
  /*!
   * Observer 3.13.0
   * https://gsap.com
   *
   * @license Copyright 2008-2025, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
   */ var je,
    Ns,
    kt,
    Li,
    Di,
    Tr,
    ll,
    Zi,
    es,
    cl,
    mi,
    jt,
    dl,
    ul = function () {
      return (
        je ||
        (typeof window < "u" && (je = window.gsap) && je.registerPlugin && je)
      );
    },
    fl = 1,
    Er = [],
    Q = [],
    ni = [],
    ts = Date.now,
    oa = function (e, t) {
      return t;
    },
    kd = function () {
      var e = es.core,
        t = e.bridge || {},
        i = e._scrollers,
        r = e._proxies;
      i.push.apply(i, Q),
        r.push.apply(r, ni),
        (Q = i),
        (ni = r),
        (oa = function (o, a) {
          return t[o](a);
        });
    },
    Ii = function (e, t) {
      return ~ni.indexOf(e) && ni[ni.indexOf(e) + 1][t];
    },
    is = function (e) {
      return !!~cl.indexOf(e);
    },
    dt = function (e, t, i, r, s) {
      return e.addEventListener(t, i, { passive: r !== !1, capture: !!s });
    },
    ut = function (e, t, i, r) {
      return e.removeEventListener(t, i, !!r);
    },
    Xs = "scrollLeft",
    Hs = "scrollTop",
    la = function () {
      return (mi && mi.isPressed) || Q.cache++;
    },
    Gs = function (e, t) {
      var i = function r(s) {
        if (s || s === 0) {
          fl && (kt.history.scrollRestoration = "manual");
          var o = mi && mi.isPressed;
          (s = r.v = Math.round(s) || (mi && mi.iOS ? 1 : 0)),
            e(s),
            (r.cacheID = Q.cache),
            o && oa("ss", s);
        } else
          (t || Q.cache !== r.cacheID || oa("ref")) &&
            ((r.cacheID = Q.cache), (r.v = e()));
        return r.v + r.offset;
      };
      return (i.offset = 0), e && i;
    },
    ft = {
      s: Xs,
      p: "left",
      p2: "Left",
      os: "right",
      os2: "Right",
      d: "width",
      d2: "Width",
      a: "x",
      sc: Gs(function (n) {
        return arguments.length
          ? kt.scrollTo(n, Be.sc())
          : kt.pageXOffset || Li[Xs] || Di[Xs] || Tr[Xs] || 0;
      }),
    },
    Be = {
      s: Hs,
      p: "top",
      p2: "Top",
      os: "bottom",
      os2: "Bottom",
      d: "height",
      d2: "Height",
      a: "y",
      op: ft,
      sc: Gs(function (n) {
        return arguments.length
          ? kt.scrollTo(ft.sc(), n)
          : kt.pageYOffset || Li[Hs] || Di[Hs] || Tr[Hs] || 0;
      }),
    },
    bt = function (e, t) {
      return (
        ((t && t._ctx && t._ctx.selector) || je.utils.toArray)(e)[0] ||
        (typeof e == "string" && je.config().nullTargetWarn !== !1
          ? console.warn("Element not found:", e)
          : null)
      );
    },
    Od = function (e, t) {
      for (var i = t.length; i--; )
        if (t[i] === e || t[i].contains(e)) return !0;
      return !1;
    },
    zi = function (e, t) {
      var i = t.s,
        r = t.sc;
      is(e) && (e = Li.scrollingElement || Di);
      var s = Q.indexOf(e),
        o = r === Be.sc ? 1 : 2;
      !~s && (s = Q.push(e) - 1), Q[s + o] || dt(e, "scroll", la);
      var a = Q[s + o],
        c =
          a ||
          (Q[s + o] =
            Gs(Ii(e, i), !0) ||
            (is(e)
              ? r
              : Gs(function (l) {
                  return arguments.length ? (e[i] = l) : e[i];
                })));
      return (
        (c.target = e),
        a || (c.smooth = je.getProperty(e, "scrollBehavior") === "smooth"),
        c
      );
    },
    ca = function (e, t, i) {
      var r = e,
        s = e,
        o = ts(),
        a = o,
        c = t || 50,
        l = Math.max(500, c * 3),
        d = function (f, u) {
          var g = ts();
          u || g - o > c
            ? ((s = r), (r = f), (a = o), (o = g))
            : i
            ? (r += f)
            : (r = s + ((f - s) / (g - a)) * (o - a));
        },
        h = function () {
          (s = r = i ? 0 : r), (a = o = 0);
        },
        m = function (f) {
          var u = a,
            g = s,
            w = ts();
          return (
            (f || f === 0) && f !== r && d(f),
            o === a || w - a > l
              ? 0
              : ((r + (i ? g : -g)) / ((i ? w : o) - u)) * 1e3
          );
        };
      return { update: d, reset: h, getVelocity: m };
    },
    rs = function (e, t) {
      return (
        t && !e._gsapAllow && e.preventDefault(),
        e.changedTouches ? e.changedTouches[0] : e
      );
    },
    pl = function (e) {
      var t = Math.max.apply(Math, e),
        i = Math.min.apply(Math, e);
      return Math.abs(t) >= Math.abs(i) ? t : i;
    },
    hl = function () {
      (es = je.core.globals().ScrollTrigger), es && es.core && kd();
    },
    ml = function (e) {
      return (
        (je = e || ul()),
        !Ns &&
          je &&
          typeof document < "u" &&
          document.body &&
          ((kt = window),
          (Li = document),
          (Di = Li.documentElement),
          (Tr = Li.body),
          (cl = [kt, Li, Di, Tr]),
          je.utils.clamp,
          (dl = je.core.context || function () {}),
          (Zi = "onpointerenter" in Tr ? "pointer" : "mouse"),
          (ll = Oe.isTouch =
            kt.matchMedia &&
            kt.matchMedia("(hover: none), (pointer: coarse)").matches
              ? 1
              : "ontouchstart" in kt ||
                navigator.maxTouchPoints > 0 ||
                navigator.msMaxTouchPoints > 0
              ? 2
              : 0),
          (jt = Oe.eventTypes =
            (
              "ontouchstart" in Di
                ? "touchstart,touchmove,touchcancel,touchend"
                : "onpointerdown" in Di
                ? "pointerdown,pointermove,pointercancel,pointerup"
                : "mousedown,mousemove,mouseup,mouseup"
            ).split(",")),
          setTimeout(function () {
            return (fl = 0);
          }, 500),
          hl(),
          (Ns = 1)),
        Ns
      );
    };
  (ft.op = Be), (Q.cache = 0);
  var Oe = (function () {
    function n(t) {
      this.init(t);
    }
    var e = n.prototype;
    return (
      (e.init = function (i) {
        Ns || ml(je) || console.warn("Please gsap.registerPlugin(Observer)"),
          es || hl();
        var r = i.tolerance,
          s = i.dragMinimum,
          o = i.type,
          a = i.target,
          c = i.lineHeight,
          l = i.debounce,
          d = i.preventDefault,
          h = i.onStop,
          m = i.onStopDelay,
          p = i.ignore,
          f = i.wheelSpeed,
          u = i.event,
          g = i.onDragStart,
          w = i.onDragEnd,
          v = i.onDrag,
          _ = i.onPress,
          y = i.onRelease,
          b = i.onRight,
          M = i.onLeft,
          x = i.onUp,
          C = i.onDown,
          S = i.onChangeX,
          T = i.onChangeY,
          L = i.onChange,
          P = i.onToggleX,
          O = i.onToggleY,
          D = i.onHover,
          z = i.onHoverEnd,
          R = i.onMove,
          A = i.ignoreCheck,
          k = i.isNormalizer,
          F = i.onGestureStart,
          E = i.onGestureEnd,
          V = i.onWheel,
          ae = i.onEnable,
          Ce = i.onDisable,
          de = i.onClick,
          B = i.scrollSpeed,
          $ = i.capture,
          Y = i.allowClicks,
          G = i.lockAxis,
          oe = i.onLockAxis;
        (this.target = a = bt(a) || Di),
          (this.vars = i),
          p && (p = je.utils.toArray(p)),
          (r = r || 1e-9),
          (s = s || 0),
          (f = f || 1),
          (B = B || 1),
          (o = o || "wheel,touch,pointer"),
          (l = l !== !1),
          c || (c = parseFloat(kt.getComputedStyle(Tr).lineHeight) || 22);
        var Ze,
          ye,
          be,
          j,
          te,
          ve,
          Ye,
          I = this,
          Re = 0,
          nt = 0,
          Rt = i.passive || (!d && i.passive !== !1),
          he = zi(a, ft),
          $t = zi(a, Be),
          Wt = he(),
          Kt = $t(),
          Pe =
            ~o.indexOf("touch") &&
            !~o.indexOf("pointer") &&
            jt[0] === "pointerdown",
          Ut = is(a),
          ue = a.ownerDocument || Li,
          St = [0, 0, 0],
          qe = [0, 0, 0],
          yi = 0,
          Ss = function () {
            return (yi = ts());
          },
          $e = function (q, le) {
            return (
              ((I.event = q) && p && Od(q.target, p)) ||
              (le && Pe && q.pointerType !== "touch") ||
              (A && A(q, le))
            );
          },
          vn = function () {
            I._vx.reset(), I._vy.reset(), ye.pause(), h && h(I);
          },
          bi = function () {
            var q = (I.deltaX = pl(St)),
              le = (I.deltaY = pl(qe)),
              N = Math.abs(q) >= r,
              W = Math.abs(le) >= r;
            L && (N || W) && L(I, q, le, St, qe),
              N &&
                (b && I.deltaX > 0 && b(I),
                M && I.deltaX < 0 && M(I),
                S && S(I),
                P && I.deltaX < 0 != Re < 0 && P(I),
                (Re = I.deltaX),
                (St[0] = St[1] = St[2] = 0)),
              W &&
                (C && I.deltaY > 0 && C(I),
                x && I.deltaY < 0 && x(I),
                T && T(I),
                O && I.deltaY < 0 != nt < 0 && O(I),
                (nt = I.deltaY),
                (qe[0] = qe[1] = qe[2] = 0)),
              (j || be) &&
                (R && R(I),
                be && (g && be === 1 && g(I), v && v(I), (be = 0)),
                (j = !1)),
              ve && !(ve = !1) && oe && oe(I),
              te && (V(I), (te = !1)),
              (Ze = 0);
          },
          Rr = function (q, le, N) {
            (St[N] += q),
              (qe[N] += le),
              I._vx.update(q),
              I._vy.update(le),
              l ? Ze || (Ze = requestAnimationFrame(bi)) : bi();
          },
          $r = function (q, le) {
            G &&
              !Ye &&
              ((I.axis = Ye = Math.abs(q) > Math.abs(le) ? "x" : "y"),
              (ve = !0)),
              Ye !== "y" && ((St[2] += q), I._vx.update(q, !0)),
              Ye !== "x" && ((qe[2] += le), I._vy.update(le, !0)),
              l ? Ze || (Ze = requestAnimationFrame(bi)) : bi();
          },
          Fi = function (q) {
            if (!$e(q, 1)) {
              q = rs(q, d);
              var le = q.clientX,
                N = q.clientY,
                W = le - I.x,
                H = N - I.y,
                U = I.isDragging;
              (I.x = le),
                (I.y = N),
                (U ||
                  ((W || H) &&
                    (Math.abs(I.startX - le) >= s ||
                      Math.abs(I.startY - N) >= s))) &&
                  ((be = U ? 2 : 1), U || (I.isDragging = !0), $r(W, H));
            }
          },
          lr = (I.onPress = function (K) {
            $e(K, 1) ||
              (K && K.button) ||
              ((I.axis = Ye = null),
              ye.pause(),
              (I.isPressed = !0),
              (K = rs(K)),
              (Re = nt = 0),
              (I.startX = I.x = K.clientX),
              (I.startY = I.y = K.clientY),
              I._vx.reset(),
              I._vy.reset(),
              dt(k ? a : ue, jt[1], Fi, Rt, !0),
              (I.deltaX = I.deltaY = 0),
              _ && _(I));
          }),
          re = (I.onRelease = function (K) {
            if (!$e(K, 1)) {
              ut(k ? a : ue, jt[1], Fi, !0);
              var q = !isNaN(I.y - I.startY),
                le = I.isDragging,
                N =
                  le &&
                  (Math.abs(I.x - I.startX) > 3 ||
                    Math.abs(I.y - I.startY) > 3),
                W = rs(K);
              !N &&
                q &&
                (I._vx.reset(),
                I._vy.reset(),
                d &&
                  Y &&
                  je.delayedCall(0.08, function () {
                    if (ts() - yi > 300 && !K.defaultPrevented) {
                      if (K.target.click) K.target.click();
                      else if (ue.createEvent) {
                        var H = ue.createEvent("MouseEvents");
                        H.initMouseEvent(
                          "click",
                          !0,
                          !0,
                          kt,
                          1,
                          W.screenX,
                          W.screenY,
                          W.clientX,
                          W.clientY,
                          !1,
                          !1,
                          !1,
                          !1,
                          0,
                          null
                        ),
                          K.target.dispatchEvent(H);
                      }
                    }
                  })),
                (I.isDragging = I.isGesturing = I.isPressed = !1),
                h && le && !k && ye.restart(!0),
                be && bi(),
                w && le && w(I),
                y && y(I, N);
            }
          }),
          cr = function (q) {
            return (
              q.touches &&
              q.touches.length > 1 &&
              (I.isGesturing = !0) &&
              F(q, I.isDragging)
            );
          },
          Zt = function () {
            return (I.isGesturing = !1) || E(I);
          },
          Qt = function (q) {
            if (!$e(q)) {
              var le = he(),
                N = $t();
              Rr((le - Wt) * B, (N - Kt) * B, 1),
                (Wt = le),
                (Kt = N),
                h && ye.restart(!0);
            }
          },
          Jt = function (q) {
            if (!$e(q)) {
              (q = rs(q, d)), V && (te = !0);
              var le =
                (q.deltaMode === 1
                  ? c
                  : q.deltaMode === 2
                  ? kt.innerHeight
                  : 1) * f;
              Rr(q.deltaX * le, q.deltaY * le, 0), h && !k && ye.restart(!0);
            }
          },
          dr = function (q) {
            if (!$e(q)) {
              var le = q.clientX,
                N = q.clientY,
                W = le - I.x,
                H = N - I.y;
              (I.x = le),
                (I.y = N),
                (j = !0),
                h && ye.restart(!0),
                (W || H) && $r(W, H);
            }
          },
          Br = function (q) {
            (I.event = q), D(I);
          },
          xi = function (q) {
            (I.event = q), z(I);
          },
          Ts = function (q) {
            return $e(q) || (rs(q, d) && de(I));
          };
        (ye = I._dc = je.delayedCall(m || 0.25, vn).pause()),
          (I.deltaX = I.deltaY = 0),
          (I._vx = ca(0, 50, !0)),
          (I._vy = ca(0, 50, !0)),
          (I.scrollX = he),
          (I.scrollY = $t),
          (I.isDragging = I.isGesturing = I.isPressed = !1),
          dl(this),
          (I.enable = function (K) {
            return (
              I.isEnabled ||
                (dt(Ut ? ue : a, "scroll", la),
                o.indexOf("scroll") >= 0 &&
                  dt(Ut ? ue : a, "scroll", Qt, Rt, $),
                o.indexOf("wheel") >= 0 && dt(a, "wheel", Jt, Rt, $),
                ((o.indexOf("touch") >= 0 && ll) ||
                  o.indexOf("pointer") >= 0) &&
                  (dt(a, jt[0], lr, Rt, $),
                  dt(ue, jt[2], re),
                  dt(ue, jt[3], re),
                  Y && dt(a, "click", Ss, !0, !0),
                  de && dt(a, "click", Ts),
                  F && dt(ue, "gesturestart", cr),
                  E && dt(ue, "gestureend", Zt),
                  D && dt(a, Zi + "enter", Br),
                  z && dt(a, Zi + "leave", xi),
                  R && dt(a, Zi + "move", dr)),
                (I.isEnabled = !0),
                (I.isDragging = I.isGesturing = I.isPressed = j = be = !1),
                I._vx.reset(),
                I._vy.reset(),
                (Wt = he()),
                (Kt = $t()),
                K && K.type && lr(K),
                ae && ae(I)),
              I
            );
          }),
          (I.disable = function () {
            I.isEnabled &&
              (Er.filter(function (K) {
                return K !== I && is(K.target);
              }).length || ut(Ut ? ue : a, "scroll", la),
              I.isPressed &&
                (I._vx.reset(), I._vy.reset(), ut(k ? a : ue, jt[1], Fi, !0)),
              ut(Ut ? ue : a, "scroll", Qt, $),
              ut(a, "wheel", Jt, $),
              ut(a, jt[0], lr, $),
              ut(ue, jt[2], re),
              ut(ue, jt[3], re),
              ut(a, "click", Ss, !0),
              ut(a, "click", Ts),
              ut(ue, "gesturestart", cr),
              ut(ue, "gestureend", Zt),
              ut(a, Zi + "enter", Br),
              ut(a, Zi + "leave", xi),
              ut(a, Zi + "move", dr),
              (I.isEnabled = I.isPressed = I.isDragging = !1),
              Ce && Ce(I));
          }),
          (I.kill = I.revert =
            function () {
              I.disable();
              var K = Er.indexOf(I);
              K >= 0 && Er.splice(K, 1), mi === I && (mi = 0);
            }),
          Er.push(I),
          k && is(a) && (mi = I),
          I.enable(u);
      }),
      Ad(n, [
        {
          key: "velocityX",
          get: function () {
            return this._vx.getVelocity();
          },
        },
        {
          key: "velocityY",
          get: function () {
            return this._vy.getVelocity();
          },
        },
      ]),
      n
    );
  })();
  (Oe.version = "3.13.0"),
    (Oe.create = function (n) {
      return new Oe(n);
    }),
    (Oe.register = ml),
    (Oe.getAll = function () {
      return Er.slice();
    }),
    (Oe.getById = function (n) {
      return Er.filter(function (e) {
        return e.vars.id === n;
      })[0];
    }),
    ul() && je.registerPlugin(Oe);
  /*!
   * ScrollTrigger 3.13.0
   * https://gsap.com
   *
   * @license Copyright 2008-2025, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
   */ var X,
    Mr,
    J,
    ge,
    Ot,
    ce,
    da,
    Vs,
    ss,
    ns,
    as,
    qs,
    it,
    Ws,
    ua,
    pt,
    gl,
    vl,
    Cr,
    _l,
    fa,
    wl,
    ht,
    pa,
    yl,
    bl,
    Ri,
    ha,
    ma,
    Pr,
    ga,
    Us,
    va,
    _a,
    js = 1,
    rt = Date.now,
    wa = rt(),
    Ht = 0,
    os = 0,
    xl = function (e, t, i) {
      var r = Lt(e) && (e.substr(0, 6) === "clamp(" || e.indexOf("max") > -1);
      return (i["_" + t + "Clamp"] = r), r ? e.substr(6, e.length - 7) : e;
    },
    Sl = function (e, t) {
      return t && (!Lt(e) || e.substr(0, 6) !== "clamp(")
        ? "clamp(" + e + ")"
        : e;
    },
    Ld = function n() {
      return os && requestAnimationFrame(n);
    },
    Tl = function () {
      return (Ws = 1);
    },
    El = function () {
      return (Ws = 0);
    },
    ai = function (e) {
      return e;
    },
    ls = function (e) {
      return Math.round(e * 1e5) / 1e5 || 0;
    },
    Ml = function () {
      return typeof window < "u";
    },
    Cl = function () {
      return X || (Ml() && (X = window.gsap) && X.registerPlugin && X);
    },
    Qi = function (e) {
      return !!~da.indexOf(e);
    },
    Pl = function (e) {
      return (
        (e === "Height" ? ga : J["inner" + e]) ||
        Ot["client" + e] ||
        ce["client" + e]
      );
    },
    Al = function (e) {
      return (
        Ii(e, "getBoundingClientRect") ||
        (Qi(e)
          ? function () {
              return (cn.width = J.innerWidth), (cn.height = ga), cn;
            }
          : function () {
              return gi(e);
            })
      );
    },
    Dd = function (e, t, i) {
      var r = i.d,
        s = i.d2,
        o = i.a;
      return (o = Ii(e, "getBoundingClientRect"))
        ? function () {
            return o()[r];
          }
        : function () {
            return (t ? Pl(s) : e["client" + s]) || 0;
          };
    },
    Id = function (e, t) {
      return !t || ~ni.indexOf(e)
        ? Al(e)
        : function () {
            return cn;
          };
    },
    oi = function (e, t) {
      var i = t.s,
        r = t.d2,
        s = t.d,
        o = t.a;
      return Math.max(
        0,
        (i = "scroll" + r) && (o = Ii(e, i))
          ? o() - Al(e)()[s]
          : Qi(e)
          ? (Ot[i] || ce[i]) - Pl(r)
          : e[i] - e["offset" + r]
      );
    },
    Ks = function (e, t) {
      for (var i = 0; i < Cr.length; i += 3)
        (!t || ~t.indexOf(Cr[i + 1])) && e(Cr[i], Cr[i + 1], Cr[i + 2]);
    },
    Lt = function (e) {
      return typeof e == "string";
    },
    st = function (e) {
      return typeof e == "function";
    },
    cs = function (e) {
      return typeof e == "number";
    },
    Ji = function (e) {
      return typeof e == "object";
    },
    ds = function (e, t, i) {
      return e && e.progress(t ? 0 : 1) && i && e.pause();
    },
    ya = function (e, t) {
      if (e.enabled) {
        var i = e._ctx
          ? e._ctx.add(function () {
              return t(e);
            })
          : t(e);
        i && i.totalTime && (e.callbackAnimation = i);
      }
    },
    Ar = Math.abs,
    kl = "left",
    Ol = "top",
    ba = "right",
    xa = "bottom",
    er = "width",
    tr = "height",
    us = "Right",
    fs = "Left",
    ps = "Top",
    hs = "Bottom",
    ze = "padding",
    Gt = "margin",
    kr = "Width",
    Sa = "Height",
    Fe = "px",
    Vt = function (e) {
      return J.getComputedStyle(e);
    },
    zd = function (e) {
      var t = Vt(e).position;
      e.style.position = t === "absolute" || t === "fixed" ? t : "relative";
    },
    Ll = function (e, t) {
      for (var i in t) i in e || (e[i] = t[i]);
      return e;
    },
    gi = function (e, t) {
      var i =
          t &&
          Vt(e)[ua] !== "matrix(1, 0, 0, 1, 0, 0)" &&
          X.to(e, {
            x: 0,
            y: 0,
            xPercent: 0,
            yPercent: 0,
            rotation: 0,
            rotationX: 0,
            rotationY: 0,
            scale: 1,
            skewX: 0,
            skewY: 0,
          }).progress(1),
        r = e.getBoundingClientRect();
      return i && i.progress(0).kill(), r;
    },
    Zs = function (e, t) {
      var i = t.d2;
      return e["offset" + i] || e["client" + i] || 0;
    },
    Dl = function (e) {
      var t = [],
        i = e.labels,
        r = e.duration(),
        s;
      for (s in i) t.push(i[s] / r);
      return t;
    },
    Rd = function (e) {
      return function (t) {
        return X.utils.snap(Dl(e), t);
      };
    },
    Ta = function (e) {
      var t = X.utils.snap(e),
        i =
          Array.isArray(e) &&
          e.slice(0).sort(function (r, s) {
            return r - s;
          });
      return i
        ? function (r, s, o) {
            o === void 0 && (o = 0.001);
            var a;
            if (!s) return t(r);
            if (s > 0) {
              for (r -= o, a = 0; a < i.length; a++) if (i[a] >= r) return i[a];
              return i[a - 1];
            } else for (a = i.length, r += o; a--; ) if (i[a] <= r) return i[a];
            return i[0];
          }
        : function (r, s, o) {
            o === void 0 && (o = 0.001);
            var a = t(r);
            return !s || Math.abs(a - r) < o || a - r < 0 == s < 0
              ? a
              : t(s < 0 ? r - e : r + e);
          };
    },
    $d = function (e) {
      return function (t, i) {
        return Ta(Dl(e))(t, i.direction);
      };
    },
    Qs = function (e, t, i, r) {
      return i.split(",").forEach(function (s) {
        return e(t, s, r);
      });
    },
    He = function (e, t, i, r, s) {
      return e.addEventListener(t, i, { passive: !r, capture: !!s });
    },
    Ge = function (e, t, i, r) {
      return e.removeEventListener(t, i, !!r);
    },
    Js = function (e, t, i) {
      (i = i && i.wheelHandler), i && (e(t, "wheel", i), e(t, "touchmove", i));
    },
    Il = {
      startColor: "green",
      endColor: "red",
      indent: 0,
      fontSize: "16px",
      fontWeight: "normal",
    },
    en = { toggleActions: "play", anticipatePin: 0 },
    tn = { top: 0, left: 0, center: 0.5, bottom: 1, right: 1 },
    rn = function (e, t) {
      if (Lt(e)) {
        var i = e.indexOf("="),
          r = ~i ? +(e.charAt(i - 1) + 1) * parseFloat(e.substr(i + 1)) : 0;
        ~i && (e.indexOf("%") > i && (r *= t / 100), (e = e.substr(0, i - 1))),
          (e =
            r +
            (e in tn
              ? tn[e] * t
              : ~e.indexOf("%")
              ? (parseFloat(e) * t) / 100
              : parseFloat(e) || 0));
      }
      return e;
    },
    sn = function (e, t, i, r, s, o, a, c) {
      var l = s.startColor,
        d = s.endColor,
        h = s.fontSize,
        m = s.indent,
        p = s.fontWeight,
        f = ge.createElement("div"),
        u = Qi(i) || Ii(i, "pinType") === "fixed",
        g = e.indexOf("scroller") !== -1,
        w = u ? ce : i,
        v = e.indexOf("start") !== -1,
        _ = v ? l : d,
        y =
          "border-color:" +
          _ +
          ";font-size:" +
          h +
          ";color:" +
          _ +
          ";font-weight:" +
          p +
          ";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";
      return (
        (y += "position:" + ((g || c) && u ? "fixed;" : "absolute;")),
        (g || c || !u) &&
          (y += (r === Be ? ba : xa) + ":" + (o + parseFloat(m)) + "px;"),
        a &&
          (y +=
            "box-sizing:border-box;text-align:left;width:" +
            a.offsetWidth +
            "px;"),
        (f._isStart = v),
        f.setAttribute("class", "gsap-marker-" + e + (t ? " marker-" + t : "")),
        (f.style.cssText = y),
        (f.innerText = t || t === 0 ? e + "-" + t : e),
        w.children[0] ? w.insertBefore(f, w.children[0]) : w.appendChild(f),
        (f._offset = f["offset" + r.op.d2]),
        nn(f, 0, r, v),
        f
      );
    },
    nn = function (e, t, i, r) {
      var s = { display: "block" },
        o = i[r ? "os2" : "p2"],
        a = i[r ? "p2" : "os2"];
      (e._isFlipped = r),
        (s[i.a + "Percent"] = r ? -100 : 0),
        (s[i.a] = r ? "1px" : 0),
        (s["border" + o + kr] = 1),
        (s["border" + a + kr] = 0),
        (s[i.p] = t + "px"),
        X.set(e, s);
    },
    Z = [],
    Ea = {},
    ms,
    zl = function () {
      return rt() - Ht > 34 && (ms || (ms = requestAnimationFrame(vi)));
    },
    Or = function () {
      (!ht || !ht.isPressed || ht.startX > ce.clientWidth) &&
        (Q.cache++,
        ht ? ms || (ms = requestAnimationFrame(vi)) : vi(),
        Ht || rr("scrollStart"),
        (Ht = rt()));
    },
    Ma = function () {
      (bl = J.innerWidth), (yl = J.innerHeight);
    },
    gs = function (e) {
      Q.cache++,
        (e === !0 ||
          (!it &&
            !wl &&
            !ge.fullscreenElement &&
            !ge.webkitFullscreenElement &&
            (!pa ||
              bl !== J.innerWidth ||
              Math.abs(J.innerHeight - yl) > J.innerHeight * 0.25))) &&
          Vs.restart(!0);
    },
    ir = {},
    Bd = [],
    Rl = function n() {
      return Ge(ee, "scrollEnd", n) || nr(!0);
    },
    rr = function (e) {
      return (
        (ir[e] &&
          ir[e].map(function (t) {
            return t();
          })) ||
        Bd
      );
    },
    Dt = [],
    $l = function (e) {
      for (var t = 0; t < Dt.length; t += 5)
        (!e || (Dt[t + 4] && Dt[t + 4].query === e)) &&
          ((Dt[t].style.cssText = Dt[t + 1]),
          Dt[t].getBBox && Dt[t].setAttribute("transform", Dt[t + 2] || ""),
          (Dt[t + 3].uncache = 1));
    },
    Ca = function (e, t) {
      var i;
      for (pt = 0; pt < Z.length; pt++)
        (i = Z[pt]),
          i && (!t || i._ctx === t) && (e ? i.kill(1) : i.revert(!0, !0));
      (Us = !0), t && $l(t), t || rr("revert");
    },
    Bl = function (e, t) {
      Q.cache++,
        (t || !mt) &&
          Q.forEach(function (i) {
            return st(i) && i.cacheID++ && (i.rec = 0);
          }),
        Lt(e) && (J.history.scrollRestoration = ma = e);
    },
    mt,
    sr = 0,
    Fl,
    Fd = function () {
      if (Fl !== sr) {
        var e = (Fl = sr);
        requestAnimationFrame(function () {
          return e === sr && nr(!0);
        });
      }
    },
    Yl = function () {
      ce.appendChild(Pr),
        (ga = (!ht && Pr.offsetHeight) || J.innerHeight),
        ce.removeChild(Pr);
    },
    Nl = function (e) {
      return ss(
        ".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end"
      ).forEach(function (t) {
        return (t.style.display = e ? "none" : "block");
      });
    },
    nr = function (e, t) {
      if (
        ((Ot = ge.documentElement),
        (ce = ge.body),
        (da = [J, ge, Ot, ce]),
        Ht && !e && !Us)
      ) {
        He(ee, "scrollEnd", Rl);
        return;
      }
      Yl(),
        (mt = ee.isRefreshing = !0),
        Q.forEach(function (r) {
          return st(r) && ++r.cacheID && (r.rec = r());
        });
      var i = rr("refreshInit");
      _l && ee.sort(),
        t || Ca(),
        Q.forEach(function (r) {
          st(r) && (r.smooth && (r.target.style.scrollBehavior = "auto"), r(0));
        }),
        Z.slice(0).forEach(function (r) {
          return r.refresh();
        }),
        (Us = !1),
        Z.forEach(function (r) {
          if (r._subPinOffset && r.pin) {
            var s = r.vars.horizontal ? "offsetWidth" : "offsetHeight",
              o = r.pin[s];
            r.revert(!0, 1), r.adjustPinSpacing(r.pin[s] - o), r.refresh();
          }
        }),
        (va = 1),
        Nl(!0),
        Z.forEach(function (r) {
          var s = oi(r.scroller, r._dir),
            o = r.vars.end === "max" || (r._endClamp && r.end > s),
            a = r._startClamp && r.start >= s;
          (o || a) &&
            r.setPositions(
              a ? s - 1 : r.start,
              o ? Math.max(a ? s : r.start + 1, s) : r.end,
              !0
            );
        }),
        Nl(!1),
        (va = 0),
        i.forEach(function (r) {
          return r && r.render && r.render(-1);
        }),
        Q.forEach(function (r) {
          st(r) &&
            (r.smooth &&
              requestAnimationFrame(function () {
                return (r.target.style.scrollBehavior = "smooth");
              }),
            r.rec && r(r.rec));
        }),
        Bl(ma, 1),
        Vs.pause(),
        sr++,
        (mt = 2),
        vi(2),
        Z.forEach(function (r) {
          return st(r.vars.onRefresh) && r.vars.onRefresh(r);
        }),
        (mt = ee.isRefreshing = !1),
        rr("refresh");
    },
    Pa = 0,
    an = 1,
    vs,
    vi = function (e) {
      if (e === 2 || (!mt && !Us)) {
        (ee.isUpdating = !0), vs && vs.update(0);
        var t = Z.length,
          i = rt(),
          r = i - wa >= 50,
          s = t && Z[0].scroll();
        if (
          ((an = Pa > s ? -1 : 1),
          mt || (Pa = s),
          r &&
            (Ht && !Ws && i - Ht > 200 && ((Ht = 0), rr("scrollEnd")),
            (as = wa),
            (wa = i)),
          an < 0)
        ) {
          for (pt = t; pt-- > 0; ) Z[pt] && Z[pt].update(0, r);
          an = 1;
        } else for (pt = 0; pt < t; pt++) Z[pt] && Z[pt].update(0, r);
        ee.isUpdating = !1;
      }
      ms = 0;
    },
    Aa = [
      kl,
      Ol,
      xa,
      ba,
      Gt + hs,
      Gt + us,
      Gt + ps,
      Gt + fs,
      "display",
      "flexShrink",
      "float",
      "zIndex",
      "gridColumnStart",
      "gridColumnEnd",
      "gridRowStart",
      "gridRowEnd",
      "gridArea",
      "justifySelf",
      "alignSelf",
      "placeSelf",
      "order",
    ],
    on = Aa.concat([
      er,
      tr,
      "boxSizing",
      "max" + kr,
      "max" + Sa,
      "position",
      Gt,
      ze,
      ze + ps,
      ze + us,
      ze + hs,
      ze + fs,
    ]),
    Yd = function (e, t, i) {
      Lr(i);
      var r = e._gsap;
      if (r.spacerIsNative) Lr(r.spacerState);
      else if (e._gsap.swappedIn) {
        var s = t.parentNode;
        s && (s.insertBefore(e, t), s.removeChild(t));
      }
      e._gsap.swappedIn = !1;
    },
    ka = function (e, t, i, r) {
      if (!e._gsap.swappedIn) {
        for (var s = Aa.length, o = t.style, a = e.style, c; s--; )
          (c = Aa[s]), (o[c] = i[c]);
        (o.position = i.position === "absolute" ? "absolute" : "relative"),
          i.display === "inline" && (o.display = "inline-block"),
          (a[xa] = a[ba] = "auto"),
          (o.flexBasis = i.flexBasis || "auto"),
          (o.overflow = "visible"),
          (o.boxSizing = "border-box"),
          (o[er] = Zs(e, ft) + Fe),
          (o[tr] = Zs(e, Be) + Fe),
          (o[ze] = a[Gt] = a[Ol] = a[kl] = "0"),
          Lr(r),
          (a[er] = a["max" + kr] = i[er]),
          (a[tr] = a["max" + Sa] = i[tr]),
          (a[ze] = i[ze]),
          e.parentNode !== t &&
            (e.parentNode.insertBefore(t, e), t.appendChild(e)),
          (e._gsap.swappedIn = !0);
      }
    },
    Nd = /([A-Z])/g,
    Lr = function (e) {
      if (e) {
        var t = e.t.style,
          i = e.length,
          r = 0,
          s,
          o;
        for ((e.t._gsap || X.core.getCache(e.t)).uncache = 1; r < i; r += 2)
          (o = e[r + 1]),
            (s = e[r]),
            o
              ? (t[s] = o)
              : t[s] && t.removeProperty(s.replace(Nd, "-$1").toLowerCase());
      }
    },
    ln = function (e) {
      for (var t = on.length, i = e.style, r = [], s = 0; s < t; s++)
        r.push(on[s], i[on[s]]);
      return (r.t = e), r;
    },
    Xd = function (e, t, i) {
      for (var r = [], s = e.length, o = i ? 8 : 0, a; o < s; o += 2)
        (a = e[o]), r.push(a, a in t ? t[a] : e[o + 1]);
      return (r.t = e.t), r;
    },
    cn = { left: 0, top: 0 },
    Xl = function (e, t, i, r, s, o, a, c, l, d, h, m, p, f) {
      st(e) && (e = e(c)),
        Lt(e) &&
          e.substr(0, 3) === "max" &&
          (e = m + (e.charAt(4) === "=" ? rn("0" + e.substr(3), i) : 0));
      var u = p ? p.time() : 0,
        g,
        w,
        v;
      if ((p && p.seek(0), isNaN(e) || (e = +e), cs(e)))
        p &&
          (e = X.utils.mapRange(
            p.scrollTrigger.start,
            p.scrollTrigger.end,
            0,
            m,
            e
          )),
          a && nn(a, i, r, !0);
      else {
        st(t) && (t = t(c));
        var _ = (e || "0").split(" "),
          y,
          b,
          M,
          x;
        (v = bt(t, c) || ce),
          (y = gi(v) || {}),
          (!y || (!y.left && !y.top)) &&
            Vt(v).display === "none" &&
            ((x = v.style.display),
            (v.style.display = "block"),
            (y = gi(v)),
            x ? (v.style.display = x) : v.style.removeProperty("display")),
          (b = rn(_[0], y[r.d])),
          (M = rn(_[1] || "0", i)),
          (e = y[r.p] - l[r.p] - d + b + s - M),
          a && nn(a, M, r, i - M < 20 || (a._isStart && M > 20)),
          (i -= i - M);
      }
      if ((f && ((c[f] = e || -0.001), e < 0 && (e = 0)), o)) {
        var C = e + i,
          S = o._isStart;
        (g = "scroll" + r.d2),
          nn(
            o,
            C,
            r,
            (S && C > 20) ||
              (!S && (h ? Math.max(ce[g], Ot[g]) : o.parentNode[g]) <= C + 1)
          ),
          h &&
            ((l = gi(a)),
            h && (o.style[r.op.p] = l[r.op.p] - r.op.m - o._offset + Fe));
      }
      return (
        p &&
          v &&
          ((g = gi(v)),
          p.seek(m),
          (w = gi(v)),
          (p._caScrollDist = g[r.p] - w[r.p]),
          (e = (e / p._caScrollDist) * m)),
        p && p.seek(u),
        p ? e : Math.round(e)
      );
    },
    Hd = /(webkit|moz|length|cssText|inset)/i,
    Hl = function (e, t, i, r) {
      if (e.parentNode !== t) {
        var s = e.style,
          o,
          a;
        if (t === ce) {
          (e._stOrig = s.cssText), (a = Vt(e));
          for (o in a)
            !+o &&
              !Hd.test(o) &&
              a[o] &&
              typeof s[o] == "string" &&
              o !== "0" &&
              (s[o] = a[o]);
          (s.top = i), (s.left = r);
        } else s.cssText = e._stOrig;
        (X.core.getCache(e).uncache = 1), t.appendChild(e);
      }
    },
    Gl = function (e, t, i) {
      var r = t,
        s = r;
      return function (o) {
        var a = Math.round(e());
        return (
          a !== r &&
            a !== s &&
            Math.abs(a - r) > 3 &&
            Math.abs(a - s) > 3 &&
            ((o = a), i && i()),
          (s = r),
          (r = Math.round(o)),
          r
        );
      };
    },
    dn = function (e, t, i) {
      var r = {};
      (r[t.p] = "+=" + i), X.set(e, r);
    },
    Vl = function (e, t) {
      var i = zi(e, t),
        r = "_scroll" + t.p2,
        s = function o(a, c, l, d, h) {
          var m = o.tween,
            p = c.onComplete,
            f = {};
          l = l || i();
          var u = Gl(i, l, function () {
            m.kill(), (o.tween = 0);
          });
          return (
            (h = (d && h) || 0),
            (d = d || a - l),
            m && m.kill(),
            (c[r] = a),
            (c.inherit = !1),
            (c.modifiers = f),
            (f[r] = function () {
              return u(l + d * m.ratio + h * m.ratio * m.ratio);
            }),
            (c.onUpdate = function () {
              Q.cache++, o.tween && vi();
            }),
            (c.onComplete = function () {
              (o.tween = 0), p && p.call(m);
            }),
            (m = o.tween = X.to(e, c)),
            m
          );
        };
      return (
        (e[r] = i),
        (i.wheelHandler = function () {
          return s.tween && s.tween.kill() && (s.tween = 0);
        }),
        He(e, "wheel", i.wheelHandler),
        ee.isTouch && He(e, "touchmove", i.wheelHandler),
        s
      );
    },
    ee = (function () {
      function n(t, i) {
        Mr ||
          n.register(X) ||
          console.warn("Please gsap.registerPlugin(ScrollTrigger)"),
          ha(this),
          this.init(t, i);
      }
      var e = n.prototype;
      return (
        (e.init = function (i, r) {
          if (
            ((this.progress = this.start = 0),
            this.vars && this.kill(!0, !0),
            !os)
          ) {
            this.update = this.refresh = this.kill = ai;
            return;
          }
          i = Ll(Lt(i) || cs(i) || i.nodeType ? { trigger: i } : i, en);
          var s = i,
            o = s.onUpdate,
            a = s.toggleClass,
            c = s.id,
            l = s.onToggle,
            d = s.onRefresh,
            h = s.scrub,
            m = s.trigger,
            p = s.pin,
            f = s.pinSpacing,
            u = s.invalidateOnRefresh,
            g = s.anticipatePin,
            w = s.onScrubComplete,
            v = s.onSnapComplete,
            _ = s.once,
            y = s.snap,
            b = s.pinReparent,
            M = s.pinSpacer,
            x = s.containerAnimation,
            C = s.fastScrollEnd,
            S = s.preventOverlaps,
            T =
              i.horizontal || (i.containerAnimation && i.horizontal !== !1)
                ? ft
                : Be,
            L = !h && h !== 0,
            P = bt(i.scroller || J),
            O = X.core.getCache(P),
            D = Qi(P),
            z =
              ("pinType" in i
                ? i.pinType
                : Ii(P, "pinType") || (D && "fixed")) === "fixed",
            R = [i.onEnter, i.onLeave, i.onEnterBack, i.onLeaveBack],
            A = L && i.toggleActions.split(" "),
            k = "markers" in i ? i.markers : en.markers,
            F = D ? 0 : parseFloat(Vt(P)["border" + T.p2 + kr]) || 0,
            E = this,
            V =
              i.onRefreshInit &&
              function () {
                return i.onRefreshInit(E);
              },
            ae = Dd(P, D, T),
            Ce = Id(P, D),
            de = 0,
            B = 0,
            $ = 0,
            Y = zi(P, T),
            G,
            oe,
            Ze,
            ye,
            be,
            j,
            te,
            ve,
            Ye,
            I,
            Re,
            nt,
            Rt,
            he,
            $t,
            Wt,
            Kt,
            Pe,
            Ut,
            ue,
            St,
            qe,
            yi,
            Ss,
            $e,
            vn,
            bi,
            Rr,
            $r,
            Fi,
            lr,
            re,
            cr,
            Zt,
            Qt,
            Jt,
            dr,
            Br,
            xi;
          if (
            ((E._startClamp = E._endClamp = !1),
            (E._dir = T),
            (g *= 45),
            (E.scroller = P),
            (E.scroll = x ? x.time.bind(x) : Y),
            (ye = Y()),
            (E.vars = i),
            (r = r || i.animation),
            "refreshPriority" in i &&
              ((_l = 1), i.refreshPriority === -9999 && (vs = E)),
            (O.tweenScroll = O.tweenScroll || {
              top: Vl(P, Be),
              left: Vl(P, ft),
            }),
            (E.tweenTo = G = O.tweenScroll[T.p]),
            (E.scrubDuration = function (N) {
              (cr = cs(N) && N),
                cr
                  ? re
                    ? re.duration(N)
                    : (re = X.to(r, {
                        ease: "expo",
                        totalProgress: "+=0",
                        inherit: !1,
                        duration: cr,
                        paused: !0,
                        onComplete: function () {
                          return w && w(E);
                        },
                      }))
                  : (re && re.progress(1).kill(), (re = 0));
            }),
            r &&
              ((r.vars.lazy = !1),
              (r._initted && !E.isReverted) ||
                (r.vars.immediateRender !== !1 &&
                  i.immediateRender !== !1 &&
                  r.duration() &&
                  r.render(0, !0, !0)),
              (E.animation = r.pause()),
              (r.scrollTrigger = E),
              E.scrubDuration(h),
              (Fi = 0),
              c || (c = r.vars.id)),
            y &&
              ((!Ji(y) || y.push) && (y = { snapTo: y }),
              "scrollBehavior" in ce.style &&
                X.set(D ? [ce, Ot] : P, { scrollBehavior: "auto" }),
              Q.forEach(function (N) {
                return (
                  st(N) &&
                  N.target === (D ? ge.scrollingElement || Ot : P) &&
                  (N.smooth = !1)
                );
              }),
              (Ze = st(y.snapTo)
                ? y.snapTo
                : y.snapTo === "labels"
                ? Rd(r)
                : y.snapTo === "labelsDirectional"
                ? $d(r)
                : y.directional !== !1
                ? function (N, W) {
                    return Ta(y.snapTo)(N, rt() - B < 500 ? 0 : W.direction);
                  }
                : X.utils.snap(y.snapTo)),
              (Zt = y.duration || { min: 0.1, max: 2 }),
              (Zt = Ji(Zt) ? ns(Zt.min, Zt.max) : ns(Zt, Zt)),
              (Qt = X.delayedCall(y.delay || cr / 2 || 0.1, function () {
                var N = Y(),
                  W = rt() - B < 500,
                  H = G.tween;
                if (
                  (W || Math.abs(E.getVelocity()) < 10) &&
                  !H &&
                  !Ws &&
                  de !== N
                ) {
                  var U = (N - j) / he,
                    We = r && !L ? r.totalProgress() : U,
                    ne = W ? 0 : ((We - lr) / (rt() - as)) * 1e3 || 0,
                    Le = X.utils.clamp(-U, 1 - U, (Ar(ne / 2) * ne) / 0.185),
                    at = U + (y.inertia === !1 ? 0 : Le),
                    Ae,
                    xe,
                    me = y,
                    ei = me.onStart,
                    Ee = me.onInterrupt,
                    Bt = me.onComplete;
                  if (
                    ((Ae = Ze(at, E)),
                    cs(Ae) || (Ae = at),
                    (xe = Math.max(0, Math.round(j + Ae * he))),
                    N <= te && N >= j && xe !== N)
                  ) {
                    if (H && !H._initted && H.data <= Ar(xe - N)) return;
                    y.inertia === !1 && (Le = Ae - U),
                      G(
                        xe,
                        {
                          duration: Zt(
                            Ar(
                              (Math.max(Ar(at - We), Ar(Ae - We)) * 0.185) /
                                ne /
                                0.05 || 0
                            )
                          ),
                          ease: y.ease || "power3",
                          data: Ar(xe - N),
                          onInterrupt: function () {
                            return Qt.restart(!0) && Ee && Ee(E);
                          },
                          onComplete: function () {
                            E.update(),
                              (de = Y()),
                              r &&
                                !L &&
                                (re
                                  ? re.resetTo(
                                      "totalProgress",
                                      Ae,
                                      r._tTime / r._tDur
                                    )
                                  : r.progress(Ae)),
                              (Fi = lr =
                                r && !L ? r.totalProgress() : E.progress),
                              v && v(E),
                              Bt && Bt(E);
                          },
                        },
                        N,
                        Le * he,
                        xe - N - Le * he
                      ),
                      ei && ei(E, G.tween);
                  }
                } else E.isActive && de !== N && Qt.restart(!0);
              }).pause())),
            c && (Ea[c] = E),
            (m = E.trigger = bt(m || (p !== !0 && p))),
            (xi = m && m._gsap && m._gsap.stRevert),
            xi && (xi = xi(E)),
            (p = p === !0 ? m : bt(p)),
            Lt(a) && (a = { targets: m, className: a }),
            p &&
              (f === !1 ||
                f === Gt ||
                (f =
                  !f &&
                  p.parentNode &&
                  p.parentNode.style &&
                  Vt(p.parentNode).display === "flex"
                    ? !1
                    : ze),
              (E.pin = p),
              (oe = X.core.getCache(p)),
              oe.spacer
                ? ($t = oe.pinState)
                : (M &&
                    ((M = bt(M)),
                    M && !M.nodeType && (M = M.current || M.nativeElement),
                    (oe.spacerIsNative = !!M),
                    M && (oe.spacerState = ln(M))),
                  (oe.spacer = Pe = M || ge.createElement("div")),
                  Pe.classList.add("pin-spacer"),
                  c && Pe.classList.add("pin-spacer-" + c),
                  (oe.pinState = $t = ln(p))),
              i.force3D !== !1 && X.set(p, { force3D: !0 }),
              (E.spacer = Pe = oe.spacer),
              ($r = Vt(p)),
              (Ss = $r[f + T.os2]),
              (ue = X.getProperty(p)),
              (St = X.quickSetter(p, T.a, Fe)),
              ka(p, Pe, $r),
              (Kt = ln(p))),
            k)
          ) {
            (nt = Ji(k) ? Ll(k, Il) : Il),
              (I = sn("scroller-start", c, P, T, nt, 0)),
              (Re = sn("scroller-end", c, P, T, nt, 0, I)),
              (Ut = I["offset" + T.op.d2]);
            var Ts = bt(Ii(P, "content") || P);
            (ve = this.markerStart = sn("start", c, Ts, T, nt, Ut, 0, x)),
              (Ye = this.markerEnd = sn("end", c, Ts, T, nt, Ut, 0, x)),
              x && (Br = X.quickSetter([ve, Ye], T.a, Fe)),
              !z &&
                !(ni.length && Ii(P, "fixedMarkers") === !0) &&
                (zd(D ? ce : P),
                X.set([I, Re], { force3D: !0 }),
                (vn = X.quickSetter(I, T.a, Fe)),
                (Rr = X.quickSetter(Re, T.a, Fe)));
          }
          if (x) {
            var K = x.vars.onUpdate,
              q = x.vars.onUpdateParams;
            x.eventCallback("onUpdate", function () {
              E.update(0, 0, 1), K && K.apply(x, q || []);
            });
          }
          if (
            ((E.previous = function () {
              return Z[Z.indexOf(E) - 1];
            }),
            (E.next = function () {
              return Z[Z.indexOf(E) + 1];
            }),
            (E.revert = function (N, W) {
              if (!W) return E.kill(!0);
              var H = N !== !1 || !E.enabled,
                U = it;
              H !== E.isReverted &&
                (H &&
                  ((Jt = Math.max(Y(), E.scroll.rec || 0)),
                  ($ = E.progress),
                  (dr = r && r.progress())),
                ve &&
                  [ve, Ye, I, Re].forEach(function (We) {
                    return (We.style.display = H ? "none" : "block");
                  }),
                H && ((it = E), E.update(H)),
                p &&
                  (!b || !E.isActive) &&
                  (H ? Yd(p, Pe, $t) : ka(p, Pe, Vt(p), $e)),
                H || E.update(H),
                (it = U),
                (E.isReverted = H));
            }),
            (E.refresh = function (N, W, H, U) {
              if (!((it || !E.enabled) && !W)) {
                if (p && N && Ht) {
                  He(n, "scrollEnd", Rl);
                  return;
                }
                !mt && V && V(E),
                  (it = E),
                  G.tween && !H && (G.tween.kill(), (G.tween = 0)),
                  re && re.pause(),
                  u &&
                    r &&
                    (r.revert({ kill: !1 }).invalidate(),
                    r.getChildren &&
                      r.getChildren(!0, !0, !1).forEach(function (Yi) {
                        return Yi.vars.immediateRender && Yi.render(0, !0, !0);
                      })),
                  E.isReverted || E.revert(!0, !0),
                  (E._subPinOffset = !1);
                var We = ae(),
                  ne = Ce(),
                  Le = x ? x.duration() : oi(P, T),
                  at = he <= 0.01 || !he,
                  Ae = 0,
                  xe = U || 0,
                  me = Ji(H) ? H.end : i.end,
                  ei = i.endTrigger || m,
                  Ee = Ji(H)
                    ? H.start
                    : i.start ||
                      (i.start === 0 || !m ? 0 : p ? "0 0" : "0 100%"),
                  Bt = (E.pinnedContainer =
                    i.pinnedContainer && bt(i.pinnedContainer, E)),
                  li = (m && Math.max(0, Z.indexOf(E))) || 0,
                  Qe = li,
                  Je,
                  ot,
                  ur,
                  _n,
                  lt,
                  Ne,
                  ci,
                  Ga,
                  cc,
                  Es,
                  di,
                  Ms,
                  wn;
                for (
                  k &&
                  Ji(H) &&
                  ((Ms = X.getProperty(I, T.p)), (wn = X.getProperty(Re, T.p)));
                  Qe-- > 0;

                )
                  (Ne = Z[Qe]),
                    Ne.end || Ne.refresh(0, 1) || (it = E),
                    (ci = Ne.pin),
                    ci &&
                      (ci === m || ci === p || ci === Bt) &&
                      !Ne.isReverted &&
                      (Es || (Es = []), Es.unshift(Ne), Ne.revert(!0, !0)),
                    Ne !== Z[Qe] && (li--, Qe--);
                for (
                  st(Ee) && (Ee = Ee(E)),
                    Ee = xl(Ee, "start", E),
                    j =
                      Xl(
                        Ee,
                        m,
                        We,
                        T,
                        Y(),
                        ve,
                        I,
                        E,
                        ne,
                        F,
                        z,
                        Le,
                        x,
                        E._startClamp && "_startClamp"
                      ) || (p ? -0.001 : 0),
                    st(me) && (me = me(E)),
                    Lt(me) &&
                      !me.indexOf("+=") &&
                      (~me.indexOf(" ")
                        ? (me = (Lt(Ee) ? Ee.split(" ")[0] : "") + me)
                        : ((Ae = rn(me.substr(2), We)),
                          (me = Lt(Ee)
                            ? Ee
                            : (x
                                ? X.utils.mapRange(
                                    0,
                                    x.duration(),
                                    x.scrollTrigger.start,
                                    x.scrollTrigger.end,
                                    j
                                  )
                                : j) + Ae),
                          (ei = m))),
                    me = xl(me, "end", E),
                    te =
                      Math.max(
                        j,
                        Xl(
                          me || (ei ? "100% 0" : Le),
                          ei,
                          We,
                          T,
                          Y() + Ae,
                          Ye,
                          Re,
                          E,
                          ne,
                          F,
                          z,
                          Le,
                          x,
                          E._endClamp && "_endClamp"
                        )
                      ) || -0.001,
                    Ae = 0,
                    Qe = li;
                  Qe--;

                )
                  (Ne = Z[Qe]),
                    (ci = Ne.pin),
                    ci &&
                      Ne.start - Ne._pinPush <= j &&
                      !x &&
                      Ne.end > 0 &&
                      ((Je =
                        Ne.end -
                        (E._startClamp ? Math.max(0, Ne.start) : Ne.start)),
                      ((ci === m && Ne.start - Ne._pinPush < j) || ci === Bt) &&
                        isNaN(Ee) &&
                        (Ae += Je * (1 - Ne.progress)),
                      ci === p && (xe += Je));
                if (
                  ((j += Ae),
                  (te += Ae),
                  E._startClamp && (E._startClamp += Ae),
                  E._endClamp &&
                    !mt &&
                    ((E._endClamp = te || -0.001),
                    (te = Math.min(te, oi(P, T)))),
                  (he = te - j || ((j -= 0.01) && 0.001)),
                  at && ($ = X.utils.clamp(0, 1, X.utils.normalize(j, te, Jt))),
                  (E._pinPush = xe),
                  ve &&
                    Ae &&
                    ((Je = {}),
                    (Je[T.a] = "+=" + Ae),
                    Bt && (Je[T.p] = "-=" + Y()),
                    X.set([ve, Ye], Je)),
                  p && !(va && E.end >= oi(P, T)))
                )
                  (Je = Vt(p)),
                    (_n = T === Be),
                    (ur = Y()),
                    (qe = parseFloat(ue(T.a)) + xe),
                    !Le &&
                      te > 1 &&
                      ((di = (D ? ge.scrollingElement || Ot : P).style),
                      (di = {
                        style: di,
                        value: di["overflow" + T.a.toUpperCase()],
                      }),
                      D &&
                        Vt(ce)["overflow" + T.a.toUpperCase()] !== "scroll" &&
                        (di.style["overflow" + T.a.toUpperCase()] = "scroll")),
                    ka(p, Pe, Je),
                    (Kt = ln(p)),
                    (ot = gi(p, !0)),
                    (Ga = z && zi(P, _n ? ft : Be)()),
                    f
                      ? (($e = [f + T.os2, he + xe + Fe]),
                        ($e.t = Pe),
                        (Qe = f === ze ? Zs(p, T) + he + xe : 0),
                        Qe &&
                          ($e.push(T.d, Qe + Fe),
                          Pe.style.flexBasis !== "auto" &&
                            (Pe.style.flexBasis = Qe + Fe)),
                        Lr($e),
                        Bt &&
                          Z.forEach(function (Yi) {
                            Yi.pin === Bt &&
                              Yi.vars.pinSpacing !== !1 &&
                              (Yi._subPinOffset = !0);
                          }),
                        z && Y(Jt))
                      : ((Qe = Zs(p, T)),
                        Qe &&
                          Pe.style.flexBasis !== "auto" &&
                          (Pe.style.flexBasis = Qe + Fe)),
                    z &&
                      ((lt = {
                        top: ot.top + (_n ? ur - j : Ga) + Fe,
                        left: ot.left + (_n ? Ga : ur - j) + Fe,
                        boxSizing: "border-box",
                        position: "fixed",
                      }),
                      (lt[er] = lt["max" + kr] = Math.ceil(ot.width) + Fe),
                      (lt[tr] = lt["max" + Sa] = Math.ceil(ot.height) + Fe),
                      (lt[Gt] =
                        lt[Gt + ps] =
                        lt[Gt + us] =
                        lt[Gt + hs] =
                        lt[Gt + fs] =
                          "0"),
                      (lt[ze] = Je[ze]),
                      (lt[ze + ps] = Je[ze + ps]),
                      (lt[ze + us] = Je[ze + us]),
                      (lt[ze + hs] = Je[ze + hs]),
                      (lt[ze + fs] = Je[ze + fs]),
                      (Wt = Xd($t, lt, b)),
                      mt && Y(0)),
                    r
                      ? ((cc = r._initted),
                        fa(1),
                        r.render(r.duration(), !0, !0),
                        (yi = ue(T.a) - qe + he + xe),
                        (bi = Math.abs(he - yi) > 1),
                        z && bi && Wt.splice(Wt.length - 2, 2),
                        r.render(0, !0, !0),
                        cc || r.invalidate(!0),
                        r.parent || r.totalTime(r.totalTime()),
                        fa(0))
                      : (yi = he),
                    di &&
                      (di.value
                        ? (di.style["overflow" + T.a.toUpperCase()] = di.value)
                        : di.style.removeProperty("overflow-" + T.a));
                else if (m && Y() && !x)
                  for (ot = m.parentNode; ot && ot !== ce; )
                    ot._pinOffset &&
                      ((j -= ot._pinOffset), (te -= ot._pinOffset)),
                      (ot = ot.parentNode);
                Es &&
                  Es.forEach(function (Yi) {
                    return Yi.revert(!1, !0);
                  }),
                  (E.start = j),
                  (E.end = te),
                  (ye = be = mt ? Jt : Y()),
                  !x && !mt && (ye < Jt && Y(Jt), (E.scroll.rec = 0)),
                  E.revert(!1, !0),
                  (B = rt()),
                  Qt && ((de = -1), Qt.restart(!0)),
                  (it = 0),
                  r &&
                    L &&
                    (r._initted || dr) &&
                    r.progress() !== dr &&
                    r.progress(dr || 0, !0).render(r.time(), !0, !0),
                  (at || $ !== E.progress || x || u || (r && !r._initted)) &&
                    (r &&
                      !L &&
                      (r._initted || $ || r.vars.immediateRender !== !1) &&
                      r.totalProgress(
                        x && j < -0.001 && !$ ? X.utils.normalize(j, te, 0) : $,
                        !0
                      ),
                    (E.progress = at || (ye - j) / he === $ ? 0 : $)),
                  p && f && (Pe._pinOffset = Math.round(E.progress * yi)),
                  re && re.invalidate(),
                  isNaN(Ms) ||
                    ((Ms -= X.getProperty(I, T.p)),
                    (wn -= X.getProperty(Re, T.p)),
                    dn(I, T, Ms),
                    dn(ve, T, Ms - (U || 0)),
                    dn(Re, T, wn),
                    dn(Ye, T, wn - (U || 0))),
                  at && !mt && E.update(),
                  d && !mt && !Rt && ((Rt = !0), d(E), (Rt = !1));
              }
            }),
            (E.getVelocity = function () {
              return ((Y() - be) / (rt() - as)) * 1e3 || 0;
            }),
            (E.endAnimation = function () {
              ds(E.callbackAnimation),
                r &&
                  (re
                    ? re.progress(1)
                    : r.paused()
                    ? L || ds(r, E.direction < 0, 1)
                    : ds(r, r.reversed()));
            }),
            (E.labelToScroll = function (N) {
              return (
                (r &&
                  r.labels &&
                  (j || E.refresh() || j) +
                    (r.labels[N] / r.duration()) * he) ||
                0
              );
            }),
            (E.getTrailing = function (N) {
              var W = Z.indexOf(E),
                H = E.direction > 0 ? Z.slice(0, W).reverse() : Z.slice(W + 1);
              return (
                Lt(N)
                  ? H.filter(function (U) {
                      return U.vars.preventOverlaps === N;
                    })
                  : H
              ).filter(function (U) {
                return E.direction > 0 ? U.end <= j : U.start >= te;
              });
            }),
            (E.update = function (N, W, H) {
              if (!(x && !H && !N)) {
                var U = mt === !0 ? Jt : E.scroll(),
                  We = N ? 0 : (U - j) / he,
                  ne = We < 0 ? 0 : We > 1 ? 1 : We || 0,
                  Le = E.progress,
                  at,
                  Ae,
                  xe,
                  me,
                  ei,
                  Ee,
                  Bt,
                  li;
                if (
                  (W &&
                    ((be = ye),
                    (ye = x ? Y() : U),
                    y && ((lr = Fi), (Fi = r && !L ? r.totalProgress() : ne))),
                  g &&
                    p &&
                    !it &&
                    !js &&
                    Ht &&
                    (!ne && j < U + ((U - be) / (rt() - as)) * g
                      ? (ne = 1e-4)
                      : ne === 1 &&
                        te > U + ((U - be) / (rt() - as)) * g &&
                        (ne = 0.9999)),
                  ne !== Le && E.enabled)
                ) {
                  if (
                    ((at = E.isActive = !!ne && ne < 1),
                    (Ae = !!Le && Le < 1),
                    (Ee = at !== Ae),
                    (ei = Ee || !!ne != !!Le),
                    (E.direction = ne > Le ? 1 : -1),
                    (E.progress = ne),
                    ei &&
                      !it &&
                      ((xe = ne && !Le ? 0 : ne === 1 ? 1 : Le === 1 ? 2 : 3),
                      L &&
                        ((me =
                          (!Ee && A[xe + 1] !== "none" && A[xe + 1]) || A[xe]),
                        (li =
                          r &&
                          (me === "complete" || me === "reset" || me in r)))),
                    S &&
                      (Ee || li) &&
                      (li || h || !r) &&
                      (st(S)
                        ? S(E)
                        : E.getTrailing(S).forEach(function (ur) {
                            return ur.endAnimation();
                          })),
                    L ||
                      (re && !it && !js
                        ? (re._dp._time - re._start !== re._time &&
                            re.render(re._dp._time - re._start),
                          re.resetTo
                            ? re.resetTo(
                                "totalProgress",
                                ne,
                                r._tTime / r._tDur
                              )
                            : ((re.vars.totalProgress = ne),
                              re.invalidate().restart()))
                        : r && r.totalProgress(ne, !!(it && (B || N)))),
                    p)
                  ) {
                    if ((N && f && (Pe.style[f + T.os2] = Ss), !z))
                      St(ls(qe + yi * ne));
                    else if (ei) {
                      if (
                        ((Bt =
                          !N && ne > Le && te + 1 > U && U + 1 >= oi(P, T)),
                        b)
                      )
                        if (!N && (at || Bt)) {
                          var Qe = gi(p, !0),
                            Je = U - j;
                          Hl(
                            p,
                            ce,
                            Qe.top + (T === Be ? Je : 0) + Fe,
                            Qe.left + (T === Be ? 0 : Je) + Fe
                          );
                        } else Hl(p, Pe);
                      Lr(at || Bt ? Wt : Kt),
                        (bi && ne < 1 && at) ||
                          St(qe + (ne === 1 && !Bt ? yi : 0));
                    }
                  }
                  y && !G.tween && !it && !js && Qt.restart(!0),
                    a &&
                      (Ee || (_ && ne && (ne < 1 || !_a))) &&
                      ss(a.targets).forEach(function (ur) {
                        return ur.classList[at || _ ? "add" : "remove"](
                          a.className
                        );
                      }),
                    o && !L && !N && o(E),
                    ei && !it
                      ? (L &&
                          (li &&
                            (me === "complete"
                              ? r.pause().totalProgress(1)
                              : me === "reset"
                              ? r.restart(!0).pause()
                              : me === "restart"
                              ? r.restart(!0)
                              : r[me]()),
                          o && o(E)),
                        (Ee || !_a) &&
                          (l && Ee && ya(E, l),
                          R[xe] && ya(E, R[xe]),
                          _ && (ne === 1 ? E.kill(!1, 1) : (R[xe] = 0)),
                          Ee ||
                            ((xe = ne === 1 ? 1 : 3), R[xe] && ya(E, R[xe]))),
                        C &&
                          !at &&
                          Math.abs(E.getVelocity()) > (cs(C) ? C : 2500) &&
                          (ds(E.callbackAnimation),
                          re
                            ? re.progress(1)
                            : ds(r, me === "reverse" ? 1 : !ne, 1)))
                      : L && o && !it && o(E);
                }
                if (Rr) {
                  var ot = x ? (U / x.duration()) * (x._caScrollDist || 0) : U;
                  vn(ot + (I._isFlipped ? 1 : 0)), Rr(ot);
                }
                Br && Br((-U / x.duration()) * (x._caScrollDist || 0));
              }
            }),
            (E.enable = function (N, W) {
              E.enabled ||
                ((E.enabled = !0),
                He(P, "resize", gs),
                D || He(P, "scroll", Or),
                V && He(n, "refreshInit", V),
                N !== !1 && ((E.progress = $ = 0), (ye = be = de = Y())),
                W !== !1 && E.refresh());
            }),
            (E.getTween = function (N) {
              return N && G ? G.tween : re;
            }),
            (E.setPositions = function (N, W, H, U) {
              if (x) {
                var We = x.scrollTrigger,
                  ne = x.duration(),
                  Le = We.end - We.start;
                (N = We.start + (Le * N) / ne), (W = We.start + (Le * W) / ne);
              }
              E.refresh(
                !1,
                !1,
                {
                  start: Sl(N, H && !!E._startClamp),
                  end: Sl(W, H && !!E._endClamp),
                },
                U
              ),
                E.update();
            }),
            (E.adjustPinSpacing = function (N) {
              if ($e && N) {
                var W = $e.indexOf(T.d) + 1;
                ($e[W] = parseFloat($e[W]) + N + Fe),
                  ($e[1] = parseFloat($e[1]) + N + Fe),
                  Lr($e);
              }
            }),
            (E.disable = function (N, W) {
              if (
                E.enabled &&
                (N !== !1 && E.revert(!0, !0),
                (E.enabled = E.isActive = !1),
                W || (re && re.pause()),
                (Jt = 0),
                oe && (oe.uncache = 1),
                V && Ge(n, "refreshInit", V),
                Qt && (Qt.pause(), G.tween && G.tween.kill() && (G.tween = 0)),
                !D)
              ) {
                for (var H = Z.length; H--; )
                  if (Z[H].scroller === P && Z[H] !== E) return;
                Ge(P, "resize", gs), D || Ge(P, "scroll", Or);
              }
            }),
            (E.kill = function (N, W) {
              E.disable(N, W), re && !W && re.kill(), c && delete Ea[c];
              var H = Z.indexOf(E);
              H >= 0 && Z.splice(H, 1),
                H === pt && an > 0 && pt--,
                (H = 0),
                Z.forEach(function (U) {
                  return U.scroller === E.scroller && (H = 1);
                }),
                H || mt || (E.scroll.rec = 0),
                r &&
                  ((r.scrollTrigger = null),
                  N && r.revert({ kill: !1 }),
                  W || r.kill()),
                ve &&
                  [ve, Ye, I, Re].forEach(function (U) {
                    return U.parentNode && U.parentNode.removeChild(U);
                  }),
                vs === E && (vs = 0),
                p &&
                  (oe && (oe.uncache = 1),
                  (H = 0),
                  Z.forEach(function (U) {
                    return U.pin === p && H++;
                  }),
                  H || (oe.spacer = 0)),
                i.onKill && i.onKill(E);
            }),
            Z.push(E),
            E.enable(!1, !1),
            xi && xi(E),
            r && r.add && !he)
          ) {
            var le = E.update;
            (E.update = function () {
              (E.update = le), Q.cache++, j || te || E.refresh();
            }),
              X.delayedCall(0.01, E.update),
              (he = 0.01),
              (j = te = 0);
          } else E.refresh();
          p && Fd();
        }),
        (n.register = function (i) {
          return (
            Mr ||
              ((X = i || Cl()),
              Ml() && window.document && n.enable(),
              (Mr = os)),
            Mr
          );
        }),
        (n.defaults = function (i) {
          if (i) for (var r in i) en[r] = i[r];
          return en;
        }),
        (n.disable = function (i, r) {
          (os = 0),
            Z.forEach(function (o) {
              return o[r ? "kill" : "disable"](i);
            }),
            Ge(J, "wheel", Or),
            Ge(ge, "scroll", Or),
            clearInterval(qs),
            Ge(ge, "touchcancel", ai),
            Ge(ce, "touchstart", ai),
            Qs(Ge, ge, "pointerdown,touchstart,mousedown", Tl),
            Qs(Ge, ge, "pointerup,touchend,mouseup", El),
            Vs.kill(),
            Ks(Ge);
          for (var s = 0; s < Q.length; s += 3)
            Js(Ge, Q[s], Q[s + 1]), Js(Ge, Q[s], Q[s + 2]);
        }),
        (n.enable = function () {
          if (
            ((J = window),
            (ge = document),
            (Ot = ge.documentElement),
            (ce = ge.body),
            X &&
              ((ss = X.utils.toArray),
              (ns = X.utils.clamp),
              (ha = X.core.context || ai),
              (fa = X.core.suppressOverwrites || ai),
              (ma = J.history.scrollRestoration || "auto"),
              (Pa = J.pageYOffset || 0),
              X.core.globals("ScrollTrigger", n),
              ce))
          ) {
            (os = 1),
              (Pr = document.createElement("div")),
              (Pr.style.height = "100vh"),
              (Pr.style.position = "absolute"),
              Yl(),
              Ld(),
              Oe.register(X),
              (n.isTouch = Oe.isTouch),
              (Ri =
                Oe.isTouch &&
                /(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent)),
              (pa = Oe.isTouch === 1),
              He(J, "wheel", Or),
              (da = [J, ge, Ot, ce]),
              X.matchMedia
                ? ((n.matchMedia = function (l) {
                    var d = X.matchMedia(),
                      h;
                    for (h in l) d.add(h, l[h]);
                    return d;
                  }),
                  X.addEventListener("matchMediaInit", function () {
                    return Ca();
                  }),
                  X.addEventListener("matchMediaRevert", function () {
                    return $l();
                  }),
                  X.addEventListener("matchMedia", function () {
                    nr(0, 1), rr("matchMedia");
                  }),
                  X.matchMedia().add("(orientation: portrait)", function () {
                    return Ma(), Ma;
                  }))
                : console.warn("Requires GSAP 3.11.0 or later"),
              Ma(),
              He(ge, "scroll", Or);
            var i = ce.hasAttribute("style"),
              r = ce.style,
              s = r.borderTopStyle,
              o = X.core.Animation.prototype,
              a,
              c;
            for (
              o.revert ||
                Object.defineProperty(o, "revert", {
                  value: function () {
                    return this.time(-0.01, !0);
                  },
                }),
                r.borderTopStyle = "solid",
                a = gi(ce),
                Be.m = Math.round(a.top + Be.sc()) || 0,
                ft.m = Math.round(a.left + ft.sc()) || 0,
                s
                  ? (r.borderTopStyle = s)
                  : r.removeProperty("border-top-style"),
                i ||
                  (ce.setAttribute("style", ""), ce.removeAttribute("style")),
                qs = setInterval(zl, 250),
                X.delayedCall(0.5, function () {
                  return (js = 0);
                }),
                He(ge, "touchcancel", ai),
                He(ce, "touchstart", ai),
                Qs(He, ge, "pointerdown,touchstart,mousedown", Tl),
                Qs(He, ge, "pointerup,touchend,mouseup", El),
                ua = X.utils.checkPrefix("transform"),
                on.push(ua),
                Mr = rt(),
                Vs = X.delayedCall(0.2, nr).pause(),
                Cr = [
                  ge,
                  "visibilitychange",
                  function () {
                    var l = J.innerWidth,
                      d = J.innerHeight;
                    ge.hidden
                      ? ((gl = l), (vl = d))
                      : (gl !== l || vl !== d) && gs();
                  },
                  ge,
                  "DOMContentLoaded",
                  nr,
                  J,
                  "load",
                  nr,
                  J,
                  "resize",
                  gs,
                ],
                Ks(He),
                Z.forEach(function (l) {
                  return l.enable(0, 1);
                }),
                c = 0;
              c < Q.length;
              c += 3
            )
              Js(Ge, Q[c], Q[c + 1]), Js(Ge, Q[c], Q[c + 2]);
          }
        }),
        (n.config = function (i) {
          "limitCallbacks" in i && (_a = !!i.limitCallbacks);
          var r = i.syncInterval;
          (r && clearInterval(qs)) || ((qs = r) && setInterval(zl, r)),
            "ignoreMobileResize" in i &&
              (pa = n.isTouch === 1 && i.ignoreMobileResize),
            "autoRefreshEvents" in i &&
              (Ks(Ge) || Ks(He, i.autoRefreshEvents || "none"),
              (wl = (i.autoRefreshEvents + "").indexOf("resize") === -1));
        }),
        (n.scrollerProxy = function (i, r) {
          var s = bt(i),
            o = Q.indexOf(s),
            a = Qi(s);
          ~o && Q.splice(o, a ? 6 : 2),
            r && (a ? ni.unshift(J, r, ce, r, Ot, r) : ni.unshift(s, r));
        }),
        (n.clearMatchMedia = function (i) {
          Z.forEach(function (r) {
            return r._ctx && r._ctx.query === i && r._ctx.kill(!0, !0);
          });
        }),
        (n.isInViewport = function (i, r, s) {
          var o = (Lt(i) ? bt(i) : i).getBoundingClientRect(),
            a = o[s ? er : tr] * r || 0;
          return s
            ? o.right - a > 0 && o.left + a < J.innerWidth
            : o.bottom - a > 0 && o.top + a < J.innerHeight;
        }),
        (n.positionInViewport = function (i, r, s) {
          Lt(i) && (i = bt(i));
          var o = i.getBoundingClientRect(),
            a = o[s ? er : tr],
            c =
              r == null
                ? a / 2
                : r in tn
                ? tn[r] * a
                : ~r.indexOf("%")
                ? (parseFloat(r) * a) / 100
                : parseFloat(r) || 0;
          return s ? (o.left + c) / J.innerWidth : (o.top + c) / J.innerHeight;
        }),
        (n.killAll = function (i) {
          if (
            (Z.slice(0).forEach(function (s) {
              return s.vars.id !== "ScrollSmoother" && s.kill();
            }),
            i !== !0)
          ) {
            var r = ir.killAll || [];
            (ir = {}),
              r.forEach(function (s) {
                return s();
              });
          }
        }),
        n
      );
    })();
  (ee.version = "3.13.0"),
    (ee.saveStyles = function (n) {
      return n
        ? ss(n).forEach(function (e) {
            if (e && e.style) {
              var t = Dt.indexOf(e);
              t >= 0 && Dt.splice(t, 5),
                Dt.push(
                  e,
                  e.style.cssText,
                  e.getBBox && e.getAttribute("transform"),
                  X.core.getCache(e),
                  ha()
                );
            }
          })
        : Dt;
    }),
    (ee.revert = function (n, e) {
      return Ca(!n, e);
    }),
    (ee.create = function (n, e) {
      return new ee(n, e);
    }),
    (ee.refresh = function (n) {
      return n ? gs(!0) : (Mr || ee.register()) && nr(!0);
    }),
    (ee.update = function (n) {
      return ++Q.cache && vi(n === !0 ? 2 : 0);
    }),
    (ee.clearScrollMemory = Bl),
    (ee.maxScroll = function (n, e) {
      return oi(n, e ? ft : Be);
    }),
    (ee.getScrollFunc = function (n, e) {
      return zi(bt(n), e ? ft : Be);
    }),
    (ee.getById = function (n) {
      return Ea[n];
    }),
    (ee.getAll = function () {
      return Z.filter(function (n) {
        return n.vars.id !== "ScrollSmoother";
      });
    }),
    (ee.isScrolling = function () {
      return !!Ht;
    }),
    (ee.snapDirectional = Ta),
    (ee.addEventListener = function (n, e) {
      var t = ir[n] || (ir[n] = []);
      ~t.indexOf(e) || t.push(e);
    }),
    (ee.removeEventListener = function (n, e) {
      var t = ir[n],
        i = t && t.indexOf(e);
      i >= 0 && t.splice(i, 1);
    }),
    (ee.batch = function (n, e) {
      var t = [],
        i = {},
        r = e.interval || 0.016,
        s = e.batchMax || 1e9,
        o = function (l, d) {
          var h = [],
            m = [],
            p = X.delayedCall(r, function () {
              d(h, m), (h = []), (m = []);
            }).pause();
          return function (f) {
            h.length || p.restart(!0),
              h.push(f.trigger),
              m.push(f),
              s <= h.length && p.progress(1);
          };
        },
        a;
      for (a in e)
        i[a] =
          a.substr(0, 2) === "on" && st(e[a]) && a !== "onRefreshInit"
            ? o(a, e[a])
            : e[a];
      return (
        st(s) &&
          ((s = s()),
          He(ee, "refresh", function () {
            return (s = e.batchMax());
          })),
        ss(n).forEach(function (c) {
          var l = {};
          for (a in i) l[a] = i[a];
          (l.trigger = c), t.push(ee.create(l));
        }),
        t
      );
    });
  var ql = function (e, t, i, r) {
      return (
        t > r ? e(r) : t < 0 && e(0),
        i > r ? (r - t) / (i - t) : i < 0 ? t / (t - i) : 1
      );
    },
    Oa = function n(e, t) {
      t === !0
        ? e.style.removeProperty("touch-action")
        : (e.style.touchAction =
            t === !0
              ? "auto"
              : t
              ? "pan-" + t + (Oe.isTouch ? " pinch-zoom" : "")
              : "none"),
        e === Ot && n(ce, t);
    },
    un = { auto: 1, scroll: 1 },
    Gd = function (e) {
      var t = e.event,
        i = e.target,
        r = e.axis,
        s = (t.changedTouches ? t.changedTouches[0] : t).target,
        o = s._gsap || X.core.getCache(s),
        a = rt(),
        c;
      if (!o._isScrollT || a - o._isScrollT > 2e3) {
        for (
          ;
          s &&
          s !== ce &&
          ((s.scrollHeight <= s.clientHeight &&
            s.scrollWidth <= s.clientWidth) ||
            !(un[(c = Vt(s)).overflowY] || un[c.overflowX]));

        )
          s = s.parentNode;
        (o._isScroll =
          s &&
          s !== i &&
          !Qi(s) &&
          (un[(c = Vt(s)).overflowY] || un[c.overflowX])),
          (o._isScrollT = a);
      }
      (o._isScroll || r === "x") && (t.stopPropagation(), (t._gsapAllow = !0));
    },
    Wl = function (e, t, i, r) {
      return Oe.create({
        target: e,
        capture: !0,
        debounce: !1,
        lockAxis: !0,
        type: t,
        onWheel: (r = r && Gd),
        onPress: r,
        onDrag: r,
        onScroll: r,
        onEnable: function () {
          return i && He(ge, Oe.eventTypes[0], jl, !1, !0);
        },
        onDisable: function () {
          return Ge(ge, Oe.eventTypes[0], jl, !0);
        },
      });
    },
    Vd = /(input|label|select|textarea)/i,
    Ul,
    jl = function (e) {
      var t = Vd.test(e.target.tagName);
      (t || Ul) && ((e._gsapAllow = !0), (Ul = t));
    },
    qd = function (e) {
      Ji(e) || (e = {}),
        (e.preventDefault = e.isNormalizer = e.allowClicks = !0),
        e.type || (e.type = "wheel,touch"),
        (e.debounce = !!e.debounce),
        (e.id = e.id || "normalizer");
      var t = e,
        i = t.normalizeScrollX,
        r = t.momentum,
        s = t.allowNestedScroll,
        o = t.onRelease,
        a,
        c,
        l = bt(e.target) || Ot,
        d = X.core.globals().ScrollSmoother,
        h = d && d.get(),
        m =
          Ri &&
          ((e.content && bt(e.content)) ||
            (h && e.content !== !1 && !h.smooth() && h.content())),
        p = zi(l, Be),
        f = zi(l, ft),
        u = 1,
        g =
          (Oe.isTouch && J.visualViewport
            ? J.visualViewport.scale * J.visualViewport.width
            : J.outerWidth) / J.innerWidth,
        w = 0,
        v = st(r)
          ? function () {
              return r(a);
            }
          : function () {
              return r || 2.8;
            },
        _,
        y,
        b = Wl(l, e.type, !0, s),
        M = function () {
          return (y = !1);
        },
        x = ai,
        C = ai,
        S = function () {
          (c = oi(l, Be)),
            (C = ns(Ri ? 1 : 0, c)),
            i && (x = ns(0, oi(l, ft))),
            (_ = sr);
        },
        T = function () {
          (m._gsap.y = ls(parseFloat(m._gsap.y) + p.offset) + "px"),
            (m.style.transform =
              "matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, " +
              parseFloat(m._gsap.y) +
              ", 0, 1)"),
            (p.offset = p.cacheID = 0);
        },
        L = function () {
          if (y) {
            requestAnimationFrame(M);
            var k = ls(a.deltaY / 2),
              F = C(p.v - k);
            if (m && F !== p.v + p.offset) {
              p.offset = F - p.v;
              var E = ls((parseFloat(m && m._gsap.y) || 0) - p.offset);
              (m.style.transform =
                "matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, " +
                E +
                ", 0, 1)"),
                (m._gsap.y = E + "px"),
                (p.cacheID = Q.cache),
                vi();
            }
            return !0;
          }
          p.offset && T(), (y = !0);
        },
        P,
        O,
        D,
        z,
        R = function () {
          S(),
            P.isActive() &&
              P.vars.scrollY > c &&
              (p() > c ? P.progress(1) && p(c) : P.resetTo("scrollY", c));
        };
      return (
        m && X.set(m, { y: "+=0" }),
        (e.ignoreCheck = function (A) {
          return (
            (Ri && A.type === "touchmove" && L()) ||
            (u > 1.05 && A.type !== "touchstart") ||
            a.isGesturing ||
            (A.touches && A.touches.length > 1)
          );
        }),
        (e.onPress = function () {
          y = !1;
          var A = u;
          (u = ls(((J.visualViewport && J.visualViewport.scale) || 1) / g)),
            P.pause(),
            A !== u && Oa(l, u > 1.01 ? !0 : i ? !1 : "x"),
            (O = f()),
            (D = p()),
            S(),
            (_ = sr);
        }),
        (e.onRelease = e.onGestureStart =
          function (A, k) {
            if ((p.offset && T(), !k)) z.restart(!0);
            else {
              Q.cache++;
              var F = v(),
                E,
                V;
              i &&
                ((E = f()),
                (V = E + (F * 0.05 * -A.velocityX) / 0.227),
                (F *= ql(f, E, V, oi(l, ft))),
                (P.vars.scrollX = x(V))),
                (E = p()),
                (V = E + (F * 0.05 * -A.velocityY) / 0.227),
                (F *= ql(p, E, V, oi(l, Be))),
                (P.vars.scrollY = C(V)),
                P.invalidate().duration(F).play(0.01),
                ((Ri && P.vars.scrollY >= c) || E >= c - 1) &&
                  X.to({}, { onUpdate: R, duration: F });
            }
            o && o(A);
          }),
        (e.onWheel = function () {
          P._ts && P.pause(), rt() - w > 1e3 && ((_ = 0), (w = rt()));
        }),
        (e.onChange = function (A, k, F, E, V) {
          if (
            (sr !== _ && S(),
            k && i && f(x(E[2] === k ? O + (A.startX - A.x) : f() + k - E[1])),
            F)
          ) {
            p.offset && T();
            var ae = V[2] === F,
              Ce = ae ? D + A.startY - A.y : p() + F - V[1],
              de = C(Ce);
            ae && Ce !== de && (D += de - Ce), p(de);
          }
          (F || k) && vi();
        }),
        (e.onEnable = function () {
          Oa(l, i ? !1 : "x"),
            ee.addEventListener("refresh", R),
            He(J, "resize", R),
            p.smooth &&
              ((p.target.style.scrollBehavior = "auto"),
              (p.smooth = f.smooth = !1)),
            b.enable();
        }),
        (e.onDisable = function () {
          Oa(l, !0),
            Ge(J, "resize", R),
            ee.removeEventListener("refresh", R),
            b.kill();
        }),
        (e.lockAxis = e.lockAxis !== !1),
        (a = new Oe(e)),
        (a.iOS = Ri),
        Ri && !p() && p(1),
        Ri && X.ticker.add(ai),
        (z = a._dc),
        (P = X.to(a, {
          ease: "power4",
          paused: !0,
          inherit: !1,
          scrollX: i ? "+=0.1" : "+=0",
          scrollY: "+=0.1",
          modifiers: {
            scrollY: Gl(p, p(), function () {
              return P.pause();
            }),
          },
          onUpdate: vi,
          onComplete: z.vars.onComplete,
        })),
        a
      );
    };
  (ee.sort = function (n) {
    if (st(n)) return Z.sort(n);
    var e = J.pageYOffset || 0;
    return (
      ee.getAll().forEach(function (t) {
        return (t._sortY = t.trigger
          ? e + t.trigger.getBoundingClientRect().top
          : t.start + J.innerHeight);
      }),
      Z.sort(
        n ||
          function (t, i) {
            return (
              (t.vars.refreshPriority || 0) * -1e6 +
              (t.vars.containerAnimation ? 1e6 : t._sortY) -
              ((i.vars.containerAnimation ? 1e6 : i._sortY) +
                (i.vars.refreshPriority || 0) * -1e6)
            );
          }
      )
    );
  }),
    (ee.observe = function (n) {
      return new Oe(n);
    }),
    (ee.normalizeScroll = function (n) {
      if (typeof n > "u") return ht;
      if (n === !0 && ht) return ht.enable();
      if (n === !1) {
        ht && ht.kill(), (ht = n);
        return;
      }
      var e = n instanceof Oe ? n : qd(n);
      return (
        ht && ht.target === e.target && ht.kill(), Qi(e.target) && (ht = e), e
      );
    }),
    (ee.core = {
      _getVelocityProp: ca,
      _inputObserver: Wl,
      _scrollers: Q,
      _proxies: ni,
      bridge: {
        ss: function () {
          Ht || rr("scrollStart"), (Ht = rt());
        },
        ref: function () {
          return it;
        },
      },
    }),
    Cl() && X.registerPlugin(ee),
    Oi.registerPlugin(ee);
  function Wd() {
    function n(e, t) {
      const i = typeof e;
      return typeof t != "string" || t.trim() === ""
        ? e
        : t === "true" && i === "boolean"
        ? !0
        : t === "false" && i === "boolean"
        ? !1
        : isNaN(t) && i === "string"
        ? t
        : !isNaN(t) && i === "number"
        ? +t
        : e;
    }
    document
      .querySelectorAll("[tr-marquee-element='component']")
      .forEach((e) => {
        let t = e.querySelectorAll("[tr-marquee-element='panel']"),
          i = e.querySelectorAll("[tr-marquee-element='triggerhover']"),
          r = e.querySelectorAll("[tr-marquee-element='triggerclick']"),
          s = n(100, e.getAttribute("tr-marquee-speed")),
          o = n(!1, e.getAttribute("tr-marquee-vertical")),
          a = n(!1, e.getAttribute("tr-marquee-reverse")),
          c = n(!1, e.getAttribute("tr-marquee-scrolldirection")),
          l = n(!1, e.getAttribute("tr-marquee-scrollscrub")),
          d = -100,
          h = 1,
          m = !1;
        a && (d = 100);
        let p = Oi.timeline({
          repeat: -1,
          onReverseComplete: () => p.progress(1),
        });
        o
          ? ((s = t[0].offsetHeight / s),
            p.fromTo(
              t,
              { yPercent: 0 },
              { yPercent: d, ease: "none", duration: s }
            ))
          : ((s = t[0].offsetWidth / s),
            p.fromTo(
              t,
              { xPercent: 0 },
              { xPercent: d, ease: "none", duration: s }
            ));
        let f = { value: 1 };
        ee.create({
          trigger: "body",
          start: "top top",
          end: "bottom bottom",
          onUpdate: (g) => {
            if (
              !m &&
              (c &&
                h !== g.direction &&
                ((h = g.direction), p.timeScale(g.direction)),
              l)
            ) {
              let w = g.getVelocity() * 0.006;
              (w = Oi.utils.clamp(-60, 60, w)),
                Oi.timeline({ onUpdate: () => p.timeScale(f.value) }).fromTo(
                  f,
                  { value: w },
                  { value: h, duration: 0.5 }
                );
            }
          },
        });
        function u(g) {
          m = g;
          let w = { value: 1 },
            v = Oi.timeline({ onUpdate: () => p.timeScale(w.value) });
          g
            ? (v.fromTo(w, { value: h }, { value: 0, duration: 0.5 }),
              r.forEach((_) => _.classList.add("is-paused")))
            : (v.fromTo(w, { value: 0 }, { value: h, duration: 0.5 }),
              r.forEach((_) => _.classList.remove("is-paused")));
        }
        window.matchMedia("(pointer: fine)").matches &&
          i.forEach((g) => {
            g.addEventListener("mouseenter", () => u(!0)),
              g.addEventListener("mouseleave", () => u(!1));
          }),
          r.forEach((g) => {
            g.addEventListener("click", function () {
              this.classList.contains("is-paused") ? u(!1) : u(!0);
            });
          });
      });
  }
  function Ud() {
    const n = {
      menuLinks: document.querySelectorAll("[data-link-name]"),
      menuContainer: document.querySelector("[data-menu-container]"),
      menuCloseBtns: document.querySelectorAll("[data-menu-close]"),
      menuItems: document.querySelectorAll("[data-menu-item]"),
    };
    if (!n.menuLinks || !n.menuContainer || !n.menuCloseBtns || !n.menuItems) {
      console.error("Required navigation menu elements not found.");
      return;
    }
    function e(i) {
      const r = i.getAttribute("data-link-name"),
        s = document.querySelector(`[data-menu-item="${r}"]`);
      s
        ? (n.menuContainer.classList.contains("is--active") ||
            n.menuContainer.classList.add("is--active"),
          s.classList.add("is--active"))
        : console.error(`Menu item with data-menu-item="${r}" not found.`);
    }
    function t() {
      n.menuContainer.classList.remove("is--active"),
        n.menuItems.forEach((i) => {
          i.classList.remove("is--active");
        });
    }
    n.menuLinks.forEach((i) => {
      i.addEventListener("click", () => {
        const r = i.getAttribute("data-link-name"),
          s = document.querySelector(`[data-menu-item="${r}"]`);
        s
          ? s.classList.contains("is--active")
            ? t()
            : e(i)
          : console.error(`Menu item with data-menu-item="${r}" not found.`);
      });
    }),
      n.menuCloseBtns.forEach((i) => {
        i.addEventListener("click", () => {
          t();
        });
      });
  }
  function jd() {
    gsap.registerPlugin(MotionPathPlugin),
      gsap.to("#science-data-dot", {
        duration: 10,
        repeat: -1,
        repeatDelay: 1,
        yoyo: !0,
        ease: "power1.inOut",
        motionPath: {
          path: "#science-data-graph",
          align: "#science-data-graph",
          autoRotate: !0,
          alignOrigin: [0.5, 0.5],
        },
      });
  }
  function Kd() {
    const n = document.querySelectorAll(".marquee_track");
    n.length !== 0 &&
      n.forEach((e) => {
        const t = gsap
          .timeline({ repeat: -1, paused: !0 })
          .fromTo(
            e,
            { xPercent: 0 },
            { xPercent: -50, duration: 24, ease: "none" }
          );
        t.play();
        function i(r, s) {
          gsap.to(t, { timeScale: r, duration: s });
        }
        e.addEventListener("mouseenter", () => i(0, 1.2)),
          e.addEventListener("mouseleave", () => i(1, 1.2));
      });
  }
  function Zd() {
    const n = document.querySelectorAll('[data-btn="treatment-route-btn"]'),
      e = document.querySelectorAll('[data-modal="treatment-route-close"]'),
      t = document.querySelector('[data-modal="treatment-route-modal"]'),
      i = document.querySelector('[data-modal="treatment-route-overlay"]'),
      r = document.querySelector('[data-modal="treatment-route-card"]'),
      s = document.querySelector('[data-modal="treatment-route-header"]'),
      o = document.querySelectorAll('[data-modal="treatment-route-link"]'),
      a = {
        overlay: {
          initialOpacity: 0,
          finalOpacity: 1,
          duration: 0.5,
          ease: "expo.out",
        },
        card: {
          initialOpacity: 0,
          finalOpacity: 1,
          initialScale: 0.8,
          finalScale: 1,
          initialY: 100,
          finalY: 0,
          duration: 0.7,
          delay: 0.05,
          ease: "expo.out",
        },
        closeBtn: {
          initialOpacity: 0,
          finalOpacity: 1,
          initialY: 20,
          finalY: 0,
          duration: 0.7,
          delay: 0.1,
          ease: "expo.out",
        },
        header: {
          initialOpacity: 0,
          finalOpacity: 1,
          initialY: 100,
          finalY: 0,
          duration: 0.7,
          delay: 0.15,
          ease: "expo.out",
        },
        links: {
          initialOpacity: 0,
          finalOpacity: 1,
          initialY: 100,
          finalY: 0,
          duration: 0.7,
          stagger: 0.1,
          delay: 0.2,
          ease: "expo.out",
        },
        closeAnimation: { duration: 0.5, delay: 0.1, ease: "expo.out" },
      };
    if (t && i && r && s && o.length) {
      const c = () => {
        gsap.set(i, { opacity: a.overlay.initialOpacity }),
          gsap.set(r, {
            opacity: a.card.initialOpacity,
            scale: a.card.initialScale,
            y: a.card.initialY,
          }),
          gsap.set(e, {
            opacity: a.closeBtn.initialOpacity,
            y: a.closeBtn.initialY,
          }),
          gsap.set(s, {
            opacity: a.header.initialOpacity,
            y: a.header.initialY,
          }),
          gsap.set(o, { opacity: a.links.initialOpacity, y: a.links.initialY });
      };
      n.forEach((l) => {
        l.addEventListener("click", () => {
          t.classList.contains("is--open") ||
            (t.classList.add("is--open"),
            c(),
            gsap.to(i, {
              opacity: a.overlay.finalOpacity,
              duration: a.overlay.duration,
              ease: a.overlay.ease,
            }),
            gsap.to(r, {
              opacity: a.card.finalOpacity,
              scale: a.card.finalScale,
              y: a.card.finalY,
              duration: a.card.duration,
              delay: a.card.delay,
              ease: a.card.ease,
            }),
            gsap.to(e, {
              opacity: a.closeBtn.finalOpacity,
              y: a.closeBtn.finalY,
              duration: a.closeBtn.duration,
              delay: a.closeBtn.delay,
              ease: a.closeBtn.ease,
            }),
            gsap.to(s, {
              opacity: a.header.finalOpacity,
              y: a.header.finalY,
              duration: a.header.duration,
              delay: a.header.delay,
              ease: a.header.ease,
            }),
            gsap.to(o, {
              opacity: a.links.finalOpacity,
              y: a.links.finalY,
              duration: a.links.duration,
              stagger: a.links.stagger,
              delay: a.links.delay,
              ease: a.links.ease,
            }));
        });
      }),
        e.forEach((l) => {
          l.addEventListener("click", () => {
            gsap.to(r, {
              opacity: a.card.initialOpacity,
              scale: a.card.initialScale,
              y: a.card.initialY,
              duration: a.closeAnimation.duration,
              ease: a.closeAnimation.ease,
            }),
              gsap.to(i, {
                opacity: a.overlay.initialOpacity,
                duration: a.closeAnimation.duration,
                delay: a.closeAnimation.delay,
                ease: a.closeAnimation.ease,
                onComplete: () => {
                  t.classList.remove("is--open"), c();
                },
              });
          });
        }),
        c();
    } else console.error("One or more elements not found");
  }
  function Qd() {
    dc(), fc(), Cd(), Wd(), Ud(), jd(), Kd(), Zd();
  }
  function Jd() {
    console.log("Home page animations initialized.");
  }
  function Kl(n) {
    return (
      n !== null &&
      typeof n == "object" &&
      "constructor" in n &&
      n.constructor === Object
    );
  }
  function La(n, e) {
    n === void 0 && (n = {}), e === void 0 && (e = {});
    const t = ["__proto__", "constructor", "prototype"];
    Object.keys(e)
      .filter((i) => t.indexOf(i) < 0)
      .forEach((i) => {
        typeof n[i] > "u"
          ? (n[i] = e[i])
          : Kl(e[i]) &&
            Kl(n[i]) &&
            Object.keys(e[i]).length > 0 &&
            La(n[i], e[i]);
      });
  }
  const Zl = {
    body: {},
    addEventListener() {},
    removeEventListener() {},
    activeElement: { blur() {}, nodeName: "" },
    querySelector() {
      return null;
    },
    querySelectorAll() {
      return [];
    },
    getElementById() {
      return null;
    },
    createEvent() {
      return { initEvent() {} };
    },
    createElement() {
      return {
        children: [],
        childNodes: [],
        style: {},
        setAttribute() {},
        getElementsByTagName() {
          return [];
        },
      };
    },
    createElementNS() {
      return {};
    },
    importNode() {
      return null;
    },
    location: {
      hash: "",
      host: "",
      hostname: "",
      href: "",
      origin: "",
      pathname: "",
      protocol: "",
      search: "",
    },
  };
  function Ve() {
    const n = typeof document < "u" ? document : {};
    return La(n, Zl), n;
  }
  const eu = {
    document: Zl,
    navigator: { userAgent: "" },
    location: {
      hash: "",
      host: "",
      hostname: "",
      href: "",
      origin: "",
      pathname: "",
      protocol: "",
      search: "",
    },
    history: { replaceState() {}, pushState() {}, go() {}, back() {} },
    CustomEvent: function () {
      return this;
    },
    addEventListener() {},
    removeEventListener() {},
    getComputedStyle() {
      return {
        getPropertyValue() {
          return "";
        },
      };
    },
    Image() {},
    Date() {},
    screen: {},
    setTimeout() {},
    clearTimeout() {},
    matchMedia() {
      return {};
    },
    requestAnimationFrame(n) {
      return typeof setTimeout > "u" ? (n(), null) : setTimeout(n, 0);
    },
    cancelAnimationFrame(n) {
      typeof setTimeout > "u" || clearTimeout(n);
    },
  };
  function we() {
    const n = typeof window < "u" ? window : {};
    return La(n, eu), n;
  }
  function $i(n) {
    return (
      n === void 0 && (n = ""),
      n
        .trim()
        .split(" ")
        .filter((e) => !!e.trim())
    );
  }
  function tu(n) {
    const e = n;
    Object.keys(e).forEach((t) => {
      try {
        e[t] = null;
      } catch {}
      try {
        delete e[t];
      } catch {}
    });
  }
  function Dr(n, e) {
    return e === void 0 && (e = 0), setTimeout(n, e);
  }
  function qt() {
    return Date.now();
  }
  function iu(n) {
    const e = we();
    let t;
    return (
      e.getComputedStyle && (t = e.getComputedStyle(n, null)),
      !t && n.currentStyle && (t = n.currentStyle),
      t || (t = n.style),
      t
    );
  }
  function Da(n, e) {
    e === void 0 && (e = "x");
    const t = we();
    let i, r, s;
    const o = iu(n);
    return (
      t.WebKitCSSMatrix
        ? ((r = o.transform || o.webkitTransform),
          r.split(",").length > 6 &&
            (r = r
              .split(", ")
              .map((a) => a.replace(",", "."))
              .join(", ")),
          (s = new t.WebKitCSSMatrix(r === "none" ? "" : r)))
        : ((s =
            o.MozTransform ||
            o.OTransform ||
            o.MsTransform ||
            o.msTransform ||
            o.transform ||
            o
              .getPropertyValue("transform")
              .replace("translate(", "matrix(1, 0, 0, 1,")),
          (i = s.toString().split(","))),
      e === "x" &&
        (t.WebKitCSSMatrix
          ? (r = s.m41)
          : i.length === 16
          ? (r = parseFloat(i[12]))
          : (r = parseFloat(i[4]))),
      e === "y" &&
        (t.WebKitCSSMatrix
          ? (r = s.m42)
          : i.length === 16
          ? (r = parseFloat(i[13]))
          : (r = parseFloat(i[5]))),
      r || 0
    );
  }
  function _s(n) {
    return (
      typeof n == "object" &&
      n !== null &&
      n.constructor &&
      Object.prototype.toString.call(n).slice(8, -1) === "Object"
    );
  }
  function ru(n) {
    return typeof window < "u" && typeof window.HTMLElement < "u"
      ? n instanceof HTMLElement
      : n && (n.nodeType === 1 || n.nodeType === 11);
  }
  function It() {
    const n = Object(arguments.length <= 0 ? void 0 : arguments[0]),
      e = ["__proto__", "constructor", "prototype"];
    for (let t = 1; t < arguments.length; t += 1) {
      const i = t < 0 || arguments.length <= t ? void 0 : arguments[t];
      if (i != null && !ru(i)) {
        const r = Object.keys(Object(i)).filter((s) => e.indexOf(s) < 0);
        for (let s = 0, o = r.length; s < o; s += 1) {
          const a = r[s],
            c = Object.getOwnPropertyDescriptor(i, a);
          c !== void 0 &&
            c.enumerable &&
            (_s(n[a]) && _s(i[a])
              ? i[a].__swiper__
                ? (n[a] = i[a])
                : It(n[a], i[a])
              : !_s(n[a]) && _s(i[a])
              ? ((n[a] = {}), i[a].__swiper__ ? (n[a] = i[a]) : It(n[a], i[a]))
              : (n[a] = i[a]));
        }
      }
    }
    return n;
  }
  function ws(n, e, t) {
    n.style.setProperty(e, t);
  }
  function Ql(n) {
    let { swiper: e, targetPosition: t, side: i } = n;
    const r = we(),
      s = -e.translate;
    let o = null,
      a;
    const c = e.params.speed;
    (e.wrapperEl.style.scrollSnapType = "none"),
      r.cancelAnimationFrame(e.cssModeFrameID);
    const l = t > s ? "next" : "prev",
      d = (m, p) => (l === "next" && m >= p) || (l === "prev" && m <= p),
      h = () => {
        (a = new Date().getTime()), o === null && (o = a);
        const m = Math.max(Math.min((a - o) / c, 1), 0),
          p = 0.5 - Math.cos(m * Math.PI) / 2;
        let f = s + p * (t - s);
        if ((d(f, t) && (f = t), e.wrapperEl.scrollTo({ [i]: f }), d(f, t))) {
          (e.wrapperEl.style.overflow = "hidden"),
            (e.wrapperEl.style.scrollSnapType = ""),
            setTimeout(() => {
              (e.wrapperEl.style.overflow = ""),
                e.wrapperEl.scrollTo({ [i]: f });
            }),
            r.cancelAnimationFrame(e.cssModeFrameID);
          return;
        }
        e.cssModeFrameID = r.requestAnimationFrame(h);
      };
    h();
  }
  function ar(n) {
    return (
      n.querySelector(".swiper-slide-transform") ||
      (n.shadowRoot && n.shadowRoot.querySelector(".swiper-slide-transform")) ||
      n
    );
  }
  function Ke(n, e) {
    e === void 0 && (e = "");
    const t = we(),
      i = [...n.children];
    return (
      t.HTMLSlotElement &&
        n instanceof HTMLSlotElement &&
        i.push(...n.assignedElements()),
      e ? i.filter((r) => r.matches(e)) : i
    );
  }
  function su(n, e) {
    const t = [e];
    for (; t.length > 0; ) {
      const i = t.shift();
      if (n === i) return !0;
      t.push(
        ...i.children,
        ...(i.shadowRoot ? i.shadowRoot.children : []),
        ...(i.assignedElements ? i.assignedElements() : [])
      );
    }
  }
  function nu(n, e) {
    const t = we();
    let i = e.contains(n);
    return (
      !i &&
        t.HTMLSlotElement &&
        e instanceof HTMLSlotElement &&
        ((i = [...e.assignedElements()].includes(n)), i || (i = su(n, e))),
      i
    );
  }
  function fn(n) {
    try {
      console.warn(n);
      return;
    } catch {}
  }
  function zt(n, e) {
    e === void 0 && (e = []);
    const t = document.createElement(n);
    return t.classList.add(...(Array.isArray(e) ? e : $i(e))), t;
  }
  function pn(n) {
    const e = we(),
      t = Ve(),
      i = n.getBoundingClientRect(),
      r = t.body,
      s = n.clientTop || r.clientTop || 0,
      o = n.clientLeft || r.clientLeft || 0,
      a = n === e ? e.scrollY : n.scrollTop,
      c = n === e ? e.scrollX : n.scrollLeft;
    return { top: i.top + a - s, left: i.left + c - o };
  }
  function au(n, e) {
    const t = [];
    for (; n.previousElementSibling; ) {
      const i = n.previousElementSibling;
      e ? i.matches(e) && t.push(i) : t.push(i), (n = i);
    }
    return t;
  }
  function ou(n, e) {
    const t = [];
    for (; n.nextElementSibling; ) {
      const i = n.nextElementSibling;
      e ? i.matches(e) && t.push(i) : t.push(i), (n = i);
    }
    return t;
  }
  function Bi(n, e) {
    return we().getComputedStyle(n, null).getPropertyValue(e);
  }
  function ys(n) {
    let e = n,
      t;
    if (e) {
      for (t = 0; (e = e.previousSibling) !== null; )
        e.nodeType === 1 && (t += 1);
      return t;
    }
  }
  function or(n, e) {
    const t = [];
    let i = n.parentElement;
    for (; i; )
      e ? i.matches(e) && t.push(i) : t.push(i), (i = i.parentElement);
    return t;
  }
  function bs(n, e) {
    function t(i) {
      i.target === n &&
        (e.call(n, i), n.removeEventListener("transitionend", t));
    }
    e && n.addEventListener("transitionend", t);
  }
  function Ia(n, e, t) {
    const i = we();
    return (
      n[e === "width" ? "offsetWidth" : "offsetHeight"] +
      parseFloat(
        i
          .getComputedStyle(n, null)
          .getPropertyValue(e === "width" ? "margin-right" : "margin-top")
      ) +
      parseFloat(
        i
          .getComputedStyle(n, null)
          .getPropertyValue(e === "width" ? "margin-left" : "margin-bottom")
      )
    );
  }
  function ie(n) {
    return (Array.isArray(n) ? n : [n]).filter((e) => !!e);
  }
  function hn(n) {
    return (e) =>
      Math.abs(e) > 0 &&
      n.browser &&
      n.browser.need3dFix &&
      Math.abs(e) % 90 === 0
        ? e + 0.001
        : e;
  }
  function _i(n, e) {
    e === void 0 && (e = ""),
      typeof trustedTypes < "u"
        ? (n.innerHTML = trustedTypes
            .createPolicy("html", { createHTML: (t) => t })
            .createHTML(e))
        : (n.innerHTML = e);
  }
  let za;
  function lu() {
    const n = we(),
      e = Ve();
    return {
      smoothScroll:
        e.documentElement &&
        e.documentElement.style &&
        "scrollBehavior" in e.documentElement.style,
      touch: !!(
        "ontouchstart" in n ||
        (n.DocumentTouch && e instanceof n.DocumentTouch)
      ),
    };
  }
  function Jl() {
    return za || (za = lu()), za;
  }
  let Ra;
  function cu(n) {
    let { userAgent: e } = n === void 0 ? {} : n;
    const t = Jl(),
      i = we(),
      r = i.navigator.platform,
      s = e || i.navigator.userAgent,
      o = { ios: !1, android: !1 },
      a = i.screen.width,
      c = i.screen.height,
      l = s.match(/(Android);?[\s\/]+([\d.]+)?/);
    let d = s.match(/(iPad).*OS\s([\d_]+)/);
    const h = s.match(/(iPod)(.*OS\s([\d_]+))?/),
      m = !d && s.match(/(iPhone\sOS|iOS)\s([\d_]+)/),
      p = r === "Win32";
    let f = r === "MacIntel";
    const u = [
      "1024x1366",
      "1366x1024",
      "834x1194",
      "1194x834",
      "834x1112",
      "1112x834",
      "768x1024",
      "1024x768",
      "820x1180",
      "1180x820",
      "810x1080",
      "1080x810",
    ];
    return (
      !d &&
        f &&
        t.touch &&
        u.indexOf(`${a}x${c}`) >= 0 &&
        ((d = s.match(/(Version)\/([\d.]+)/)),
        d || (d = [0, 1, "13_0_0"]),
        (f = !1)),
      l && !p && ((o.os = "android"), (o.android = !0)),
      (d || m || h) && ((o.os = "ios"), (o.ios = !0)),
      o
    );
  }
  function ec(n) {
    return n === void 0 && (n = {}), Ra || (Ra = cu(n)), Ra;
  }
  let $a;
  function du() {
    const n = we(),
      e = ec();
    let t = !1;
    function i() {
      const a = n.navigator.userAgent.toLowerCase();
      return (
        a.indexOf("safari") >= 0 &&
        a.indexOf("chrome") < 0 &&
        a.indexOf("android") < 0
      );
    }
    if (i()) {
      const a = String(n.navigator.userAgent);
      if (a.includes("Version/")) {
        const [c, l] = a
          .split("Version/")[1]
          .split(" ")[0]
          .split(".")
          .map((d) => Number(d));
        t = c < 16 || (c === 16 && l < 2);
      }
    }
    const r = /(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i.test(
        n.navigator.userAgent
      ),
      s = i(),
      o = s || (r && e.ios);
    return {
      isSafari: t || s,
      needPerspectiveFix: t,
      need3dFix: o,
      isWebView: r,
    };
  }
  function tc() {
    return $a || ($a = du()), $a;
  }
  function uu(n) {
    let { swiper: e, on: t, emit: i } = n;
    const r = we();
    let s = null,
      o = null;
    const a = () => {
        !e || e.destroyed || !e.initialized || (i("beforeResize"), i("resize"));
      },
      c = () => {
        !e ||
          e.destroyed ||
          !e.initialized ||
          ((s = new ResizeObserver((h) => {
            o = r.requestAnimationFrame(() => {
              const { width: m, height: p } = e;
              let f = m,
                u = p;
              h.forEach((g) => {
                let { contentBoxSize: w, contentRect: v, target: _ } = g;
                (_ && _ !== e.el) ||
                  ((f = v ? v.width : (w[0] || w).inlineSize),
                  (u = v ? v.height : (w[0] || w).blockSize));
              }),
                (f !== m || u !== p) && a();
            });
          })),
          s.observe(e.el));
      },
      l = () => {
        o && r.cancelAnimationFrame(o),
          s && s.unobserve && e.el && (s.unobserve(e.el), (s = null));
      },
      d = () => {
        !e || e.destroyed || !e.initialized || i("orientationchange");
      };
    t("init", () => {
      if (e.params.resizeObserver && typeof r.ResizeObserver < "u") {
        c();
        return;
      }
      r.addEventListener("resize", a),
        r.addEventListener("orientationchange", d);
    }),
      t("destroy", () => {
        l(),
          r.removeEventListener("resize", a),
          r.removeEventListener("orientationchange", d);
      });
  }
  function fu(n) {
    let { swiper: e, extendParams: t, on: i, emit: r } = n;
    const s = [],
      o = we(),
      a = function (d, h) {
        h === void 0 && (h = {});
        const m = o.MutationObserver || o.WebkitMutationObserver,
          p = new m((f) => {
            if (e.__preventObserver__) return;
            if (f.length === 1) {
              r("observerUpdate", f[0]);
              return;
            }
            const u = function () {
              r("observerUpdate", f[0]);
            };
            o.requestAnimationFrame
              ? o.requestAnimationFrame(u)
              : o.setTimeout(u, 0);
          });
        p.observe(d, {
          attributes: typeof h.attributes > "u" ? !0 : h.attributes,
          childList:
            e.isElement || (typeof h.childList > "u" ? !0 : h).childList,
          characterData: typeof h.characterData > "u" ? !0 : h.characterData,
        }),
          s.push(p);
      },
      c = () => {
        if (e.params.observer) {
          if (e.params.observeParents) {
            const d = or(e.hostEl);
            for (let h = 0; h < d.length; h += 1) a(d[h]);
          }
          a(e.hostEl, { childList: e.params.observeSlideChildren }),
            a(e.wrapperEl, { attributes: !1 });
        }
      },
      l = () => {
        s.forEach((d) => {
          d.disconnect();
        }),
          s.splice(0, s.length);
      };
    t({ observer: !1, observeParents: !1, observeSlideChildren: !1 }),
      i("init", c),
      i("destroy", l);
  }
  var pu = {
    on(n, e, t) {
      const i = this;
      if (!i.eventsListeners || i.destroyed || typeof e != "function") return i;
      const r = t ? "unshift" : "push";
      return (
        n.split(" ").forEach((s) => {
          i.eventsListeners[s] || (i.eventsListeners[s] = []),
            i.eventsListeners[s][r](e);
        }),
        i
      );
    },
    once(n, e, t) {
      const i = this;
      if (!i.eventsListeners || i.destroyed || typeof e != "function") return i;
      function r() {
        i.off(n, r), r.__emitterProxy && delete r.__emitterProxy;
        for (var s = arguments.length, o = new Array(s), a = 0; a < s; a++)
          o[a] = arguments[a];
        e.apply(i, o);
      }
      return (r.__emitterProxy = e), i.on(n, r, t);
    },
    onAny(n, e) {
      const t = this;
      if (!t.eventsListeners || t.destroyed || typeof n != "function") return t;
      const i = e ? "unshift" : "push";
      return (
        t.eventsAnyListeners.indexOf(n) < 0 && t.eventsAnyListeners[i](n), t
      );
    },
    offAny(n) {
      const e = this;
      if (!e.eventsListeners || e.destroyed || !e.eventsAnyListeners) return e;
      const t = e.eventsAnyListeners.indexOf(n);
      return t >= 0 && e.eventsAnyListeners.splice(t, 1), e;
    },
    off(n, e) {
      const t = this;
      return (
        !t.eventsListeners ||
          t.destroyed ||
          !t.eventsListeners ||
          n.split(" ").forEach((i) => {
            typeof e > "u"
              ? (t.eventsListeners[i] = [])
              : t.eventsListeners[i] &&
                t.eventsListeners[i].forEach((r, s) => {
                  (r === e || (r.__emitterProxy && r.__emitterProxy === e)) &&
                    t.eventsListeners[i].splice(s, 1);
                });
          }),
        t
      );
    },
    emit() {
      const n = this;
      if (!n.eventsListeners || n.destroyed || !n.eventsListeners) return n;
      let e, t, i;
      for (var r = arguments.length, s = new Array(r), o = 0; o < r; o++)
        s[o] = arguments[o];
      return (
        typeof s[0] == "string" || Array.isArray(s[0])
          ? ((e = s[0]), (t = s.slice(1, s.length)), (i = n))
          : ((e = s[0].events), (t = s[0].data), (i = s[0].context || n)),
        t.unshift(i),
        (Array.isArray(e) ? e : e.split(" ")).forEach((c) => {
          n.eventsAnyListeners &&
            n.eventsAnyListeners.length &&
            n.eventsAnyListeners.forEach((l) => {
              l.apply(i, [c, ...t]);
            }),
            n.eventsListeners &&
              n.eventsListeners[c] &&
              n.eventsListeners[c].forEach((l) => {
                l.apply(i, t);
              });
        }),
        n
      );
    },
  };
  function hu() {
    const n = this;
    let e, t;
    const i = n.el;
    typeof n.params.width < "u" && n.params.width !== null
      ? (e = n.params.width)
      : (e = i.clientWidth),
      typeof n.params.height < "u" && n.params.height !== null
        ? (t = n.params.height)
        : (t = i.clientHeight),
      !((e === 0 && n.isHorizontal()) || (t === 0 && n.isVertical())) &&
        ((e =
          e -
          parseInt(Bi(i, "padding-left") || 0, 10) -
          parseInt(Bi(i, "padding-right") || 0, 10)),
        (t =
          t -
          parseInt(Bi(i, "padding-top") || 0, 10) -
          parseInt(Bi(i, "padding-bottom") || 0, 10)),
        Number.isNaN(e) && (e = 0),
        Number.isNaN(t) && (t = 0),
        Object.assign(n, {
          width: e,
          height: t,
          size: n.isHorizontal() ? e : t,
        }));
  }
  function mu() {
    const n = this;
    function e(T, L) {
      return parseFloat(T.getPropertyValue(n.getDirectionLabel(L)) || 0);
    }
    const t = n.params,
      { wrapperEl: i, slidesEl: r, size: s, rtlTranslate: o, wrongRTL: a } = n,
      c = n.virtual && t.virtual.enabled,
      l = c ? n.virtual.slides.length : n.slides.length,
      d = Ke(r, `.${n.params.slideClass}, swiper-slide`),
      h = c ? n.virtual.slides.length : d.length;
    let m = [];
    const p = [],
      f = [];
    let u = t.slidesOffsetBefore;
    typeof u == "function" && (u = t.slidesOffsetBefore.call(n));
    let g = t.slidesOffsetAfter;
    typeof g == "function" && (g = t.slidesOffsetAfter.call(n));
    const w = n.snapGrid.length,
      v = n.slidesGrid.length;
    let _ = t.spaceBetween,
      y = -u,
      b = 0,
      M = 0;
    if (typeof s > "u") return;
    typeof _ == "string" && _.indexOf("%") >= 0
      ? (_ = (parseFloat(_.replace("%", "")) / 100) * s)
      : typeof _ == "string" && (_ = parseFloat(_)),
      (n.virtualSize = -_),
      d.forEach((T) => {
        o ? (T.style.marginLeft = "") : (T.style.marginRight = ""),
          (T.style.marginBottom = ""),
          (T.style.marginTop = "");
      }),
      t.centeredSlides &&
        t.cssMode &&
        (ws(i, "--swiper-centered-offset-before", ""),
        ws(i, "--swiper-centered-offset-after", ""));
    const x = t.grid && t.grid.rows > 1 && n.grid;
    x ? n.grid.initSlides(d) : n.grid && n.grid.unsetSlides();
    let C;
    const S =
      t.slidesPerView === "auto" &&
      t.breakpoints &&
      Object.keys(t.breakpoints).filter(
        (T) => typeof t.breakpoints[T].slidesPerView < "u"
      ).length > 0;
    for (let T = 0; T < h; T += 1) {
      C = 0;
      let L;
      if (
        (d[T] && (L = d[T]),
        x && n.grid.updateSlide(T, L, d),
        !(d[T] && Bi(L, "display") === "none"))
      ) {
        if (t.slidesPerView === "auto") {
          S && (d[T].style[n.getDirectionLabel("width")] = "");
          const P = getComputedStyle(L),
            O = L.style.transform,
            D = L.style.webkitTransform;
          if (
            (O && (L.style.transform = "none"),
            D && (L.style.webkitTransform = "none"),
            t.roundLengths)
          )
            C = n.isHorizontal() ? Ia(L, "width") : Ia(L, "height");
          else {
            const z = e(P, "width"),
              R = e(P, "padding-left"),
              A = e(P, "padding-right"),
              k = e(P, "margin-left"),
              F = e(P, "margin-right"),
              E = P.getPropertyValue("box-sizing");
            if (E && E === "border-box") C = z + k + F;
            else {
              const { clientWidth: V, offsetWidth: ae } = L;
              C = z + R + A + k + F + (ae - V);
            }
          }
          O && (L.style.transform = O),
            D && (L.style.webkitTransform = D),
            t.roundLengths && (C = Math.floor(C));
        } else
          (C = (s - (t.slidesPerView - 1) * _) / t.slidesPerView),
            t.roundLengths && (C = Math.floor(C)),
            d[T] && (d[T].style[n.getDirectionLabel("width")] = `${C}px`);
        d[T] && (d[T].swiperSlideSize = C),
          f.push(C),
          t.centeredSlides
            ? ((y = y + C / 2 + b / 2 + _),
              b === 0 && T !== 0 && (y = y - s / 2 - _),
              T === 0 && (y = y - s / 2 - _),
              Math.abs(y) < 1 / 1e3 && (y = 0),
              t.roundLengths && (y = Math.floor(y)),
              M % t.slidesPerGroup === 0 && m.push(y),
              p.push(y))
            : (t.roundLengths && (y = Math.floor(y)),
              (M - Math.min(n.params.slidesPerGroupSkip, M)) %
                n.params.slidesPerGroup ===
                0 && m.push(y),
              p.push(y),
              (y = y + C + _)),
          (n.virtualSize += C + _),
          (b = C),
          (M += 1);
      }
    }
    if (
      ((n.virtualSize = Math.max(n.virtualSize, s) + g),
      o &&
        a &&
        (t.effect === "slide" || t.effect === "coverflow") &&
        (i.style.width = `${n.virtualSize + _}px`),
      t.setWrapperSize &&
        (i.style[n.getDirectionLabel("width")] = `${n.virtualSize + _}px`),
      x && n.grid.updateWrapperSize(C, m),
      !t.centeredSlides)
    ) {
      const T = [];
      for (let L = 0; L < m.length; L += 1) {
        let P = m[L];
        t.roundLengths && (P = Math.floor(P)),
          m[L] <= n.virtualSize - s && T.push(P);
      }
      (m = T),
        Math.floor(n.virtualSize - s) - Math.floor(m[m.length - 1]) > 1 &&
          m.push(n.virtualSize - s);
    }
    if (c && t.loop) {
      const T = f[0] + _;
      if (t.slidesPerGroup > 1) {
        const L = Math.ceil(
            (n.virtual.slidesBefore + n.virtual.slidesAfter) / t.slidesPerGroup
          ),
          P = T * t.slidesPerGroup;
        for (let O = 0; O < L; O += 1) m.push(m[m.length - 1] + P);
      }
      for (
        let L = 0;
        L < n.virtual.slidesBefore + n.virtual.slidesAfter;
        L += 1
      )
        t.slidesPerGroup === 1 && m.push(m[m.length - 1] + T),
          p.push(p[p.length - 1] + T),
          (n.virtualSize += T);
    }
    if ((m.length === 0 && (m = [0]), _ !== 0)) {
      const T =
        n.isHorizontal() && o
          ? "marginLeft"
          : n.getDirectionLabel("marginRight");
      d.filter((L, P) =>
        !t.cssMode || t.loop ? !0 : P !== d.length - 1
      ).forEach((L) => {
        L.style[T] = `${_}px`;
      });
    }
    if (t.centeredSlides && t.centeredSlidesBounds) {
      let T = 0;
      f.forEach((P) => {
        T += P + (_ || 0);
      }),
        (T -= _);
      const L = T > s ? T - s : 0;
      m = m.map((P) => (P <= 0 ? -u : P > L ? L + g : P));
    }
    if (t.centerInsufficientSlides) {
      let T = 0;
      f.forEach((P) => {
        T += P + (_ || 0);
      }),
        (T -= _);
      const L = (t.slidesOffsetBefore || 0) + (t.slidesOffsetAfter || 0);
      if (T + L < s) {
        const P = (s - T - L) / 2;
        m.forEach((O, D) => {
          m[D] = O - P;
        }),
          p.forEach((O, D) => {
            p[D] = O + P;
          });
      }
    }
    if (
      (Object.assign(n, {
        slides: d,
        snapGrid: m,
        slidesGrid: p,
        slidesSizesGrid: f,
      }),
      t.centeredSlides && t.cssMode && !t.centeredSlidesBounds)
    ) {
      ws(i, "--swiper-centered-offset-before", `${-m[0]}px`),
        ws(
          i,
          "--swiper-centered-offset-after",
          `${n.size / 2 - f[f.length - 1] / 2}px`
        );
      const T = -n.snapGrid[0],
        L = -n.slidesGrid[0];
      (n.snapGrid = n.snapGrid.map((P) => P + T)),
        (n.slidesGrid = n.slidesGrid.map((P) => P + L));
    }
    if (
      (h !== l && n.emit("slidesLengthChange"),
      m.length !== w &&
        (n.params.watchOverflow && n.checkOverflow(),
        n.emit("snapGridLengthChange")),
      p.length !== v && n.emit("slidesGridLengthChange"),
      t.watchSlidesProgress && n.updateSlidesOffset(),
      n.emit("slidesUpdated"),
      !c && !t.cssMode && (t.effect === "slide" || t.effect === "fade"))
    ) {
      const T = `${t.containerModifierClass}backface-hidden`,
        L = n.el.classList.contains(T);
      h <= t.maxBackfaceHiddenSlides
        ? L || n.el.classList.add(T)
        : L && n.el.classList.remove(T);
    }
  }
  function gu(n) {
    const e = this,
      t = [],
      i = e.virtual && e.params.virtual.enabled;
    let r = 0,
      s;
    typeof n == "number"
      ? e.setTransition(n)
      : n === !0 && e.setTransition(e.params.speed);
    const o = (a) => (i ? e.slides[e.getSlideIndexByData(a)] : e.slides[a]);
    if (e.params.slidesPerView !== "auto" && e.params.slidesPerView > 1)
      if (e.params.centeredSlides)
        (e.visibleSlides || []).forEach((a) => {
          t.push(a);
        });
      else
        for (s = 0; s < Math.ceil(e.params.slidesPerView); s += 1) {
          const a = e.activeIndex + s;
          if (a > e.slides.length && !i) break;
          t.push(o(a));
        }
    else t.push(o(e.activeIndex));
    for (s = 0; s < t.length; s += 1)
      if (typeof t[s] < "u") {
        const a = t[s].offsetHeight;
        r = a > r ? a : r;
      }
    (r || r === 0) && (e.wrapperEl.style.height = `${r}px`);
  }
  function vu() {
    const n = this,
      e = n.slides,
      t = n.isElement
        ? n.isHorizontal()
          ? n.wrapperEl.offsetLeft
          : n.wrapperEl.offsetTop
        : 0;
    for (let i = 0; i < e.length; i += 1)
      e[i].swiperSlideOffset =
        (n.isHorizontal() ? e[i].offsetLeft : e[i].offsetTop) -
        t -
        n.cssOverflowAdjustment();
  }
  const ic = (n, e, t) => {
    e && !n.classList.contains(t)
      ? n.classList.add(t)
      : !e && n.classList.contains(t) && n.classList.remove(t);
  };
  function _u(n) {
    n === void 0 && (n = (this && this.translate) || 0);
    const e = this,
      t = e.params,
      { slides: i, rtlTranslate: r, snapGrid: s } = e;
    if (i.length === 0) return;
    typeof i[0].swiperSlideOffset > "u" && e.updateSlidesOffset();
    let o = -n;
    r && (o = n), (e.visibleSlidesIndexes = []), (e.visibleSlides = []);
    let a = t.spaceBetween;
    typeof a == "string" && a.indexOf("%") >= 0
      ? (a = (parseFloat(a.replace("%", "")) / 100) * e.size)
      : typeof a == "string" && (a = parseFloat(a));
    for (let c = 0; c < i.length; c += 1) {
      const l = i[c];
      let d = l.swiperSlideOffset;
      t.cssMode && t.centeredSlides && (d -= i[0].swiperSlideOffset);
      const h =
          (o + (t.centeredSlides ? e.minTranslate() : 0) - d) /
          (l.swiperSlideSize + a),
        m =
          (o - s[0] + (t.centeredSlides ? e.minTranslate() : 0) - d) /
          (l.swiperSlideSize + a),
        p = -(o - d),
        f = p + e.slidesSizesGrid[c],
        u = p >= 0 && p <= e.size - e.slidesSizesGrid[c],
        g =
          (p >= 0 && p < e.size - 1) ||
          (f > 1 && f <= e.size) ||
          (p <= 0 && f >= e.size);
      g && (e.visibleSlides.push(l), e.visibleSlidesIndexes.push(c)),
        ic(l, g, t.slideVisibleClass),
        ic(l, u, t.slideFullyVisibleClass),
        (l.progress = r ? -h : h),
        (l.originalProgress = r ? -m : m);
    }
  }
  function wu(n) {
    const e = this;
    if (typeof n > "u") {
      const d = e.rtlTranslate ? -1 : 1;
      n = (e && e.translate && e.translate * d) || 0;
    }
    const t = e.params,
      i = e.maxTranslate() - e.minTranslate();
    let { progress: r, isBeginning: s, isEnd: o, progressLoop: a } = e;
    const c = s,
      l = o;
    if (i === 0) (r = 0), (s = !0), (o = !0);
    else {
      r = (n - e.minTranslate()) / i;
      const d = Math.abs(n - e.minTranslate()) < 1,
        h = Math.abs(n - e.maxTranslate()) < 1;
      (s = d || r <= 0), (o = h || r >= 1), d && (r = 0), h && (r = 1);
    }
    if (t.loop) {
      const d = e.getSlideIndexByData(0),
        h = e.getSlideIndexByData(e.slides.length - 1),
        m = e.slidesGrid[d],
        p = e.slidesGrid[h],
        f = e.slidesGrid[e.slidesGrid.length - 1],
        u = Math.abs(n);
      u >= m ? (a = (u - m) / f) : (a = (u + f - p) / f), a > 1 && (a -= 1);
    }
    Object.assign(e, {
      progress: r,
      progressLoop: a,
      isBeginning: s,
      isEnd: o,
    }),
      (t.watchSlidesProgress || (t.centeredSlides && t.autoHeight)) &&
        e.updateSlidesProgress(n),
      s && !c && e.emit("reachBeginning toEdge"),
      o && !l && e.emit("reachEnd toEdge"),
      ((c && !s) || (l && !o)) && e.emit("fromEdge"),
      e.emit("progress", r);
  }
  const Ba = (n, e, t) => {
    e && !n.classList.contains(t)
      ? n.classList.add(t)
      : !e && n.classList.contains(t) && n.classList.remove(t);
  };
  function yu() {
    const n = this,
      { slides: e, params: t, slidesEl: i, activeIndex: r } = n,
      s = n.virtual && t.virtual.enabled,
      o = n.grid && t.grid && t.grid.rows > 1,
      a = (h) => Ke(i, `.${t.slideClass}${h}, swiper-slide${h}`)[0];
    let c, l, d;
    if (s)
      if (t.loop) {
        let h = r - n.virtual.slidesBefore;
        h < 0 && (h = n.virtual.slides.length + h),
          h >= n.virtual.slides.length && (h -= n.virtual.slides.length),
          (c = a(`[data-swiper-slide-index="${h}"]`));
      } else c = a(`[data-swiper-slide-index="${r}"]`);
    else
      o
        ? ((c = e.find((h) => h.column === r)),
          (d = e.find((h) => h.column === r + 1)),
          (l = e.find((h) => h.column === r - 1)))
        : (c = e[r]);
    c &&
      (o ||
        ((d = ou(c, `.${t.slideClass}, swiper-slide`)[0]),
        t.loop && !d && (d = e[0]),
        (l = au(c, `.${t.slideClass}, swiper-slide`)[0]),
        t.loop && !l === 0 && (l = e[e.length - 1]))),
      e.forEach((h) => {
        Ba(h, h === c, t.slideActiveClass),
          Ba(h, h === d, t.slideNextClass),
          Ba(h, h === l, t.slidePrevClass);
      }),
      n.emitSlidesClasses();
  }
  const mn = (n, e) => {
      if (!n || n.destroyed || !n.params) return;
      const t = () =>
          n.isElement ? "swiper-slide" : `.${n.params.slideClass}`,
        i = e.closest(t());
      if (i) {
        let r = i.querySelector(`.${n.params.lazyPreloaderClass}`);
        !r &&
          n.isElement &&
          (i.shadowRoot
            ? (r = i.shadowRoot.querySelector(
                `.${n.params.lazyPreloaderClass}`
              ))
            : requestAnimationFrame(() => {
                i.shadowRoot &&
                  ((r = i.shadowRoot.querySelector(
                    `.${n.params.lazyPreloaderClass}`
                  )),
                  r && r.remove());
              })),
          r && r.remove();
      }
    },
    Fa = (n, e) => {
      if (!n.slides[e]) return;
      const t = n.slides[e].querySelector('[loading="lazy"]');
      t && t.removeAttribute("loading");
    },
    Ya = (n) => {
      if (!n || n.destroyed || !n.params) return;
      let e = n.params.lazyPreloadPrevNext;
      const t = n.slides.length;
      if (!t || !e || e < 0) return;
      e = Math.min(e, t);
      const i =
          n.params.slidesPerView === "auto"
            ? n.slidesPerViewDynamic()
            : Math.ceil(n.params.slidesPerView),
        r = n.activeIndex;
      if (n.params.grid && n.params.grid.rows > 1) {
        const o = r,
          a = [o - e];
        a.push(...Array.from({ length: e }).map((c, l) => o + i + l)),
          n.slides.forEach((c, l) => {
            a.includes(c.column) && Fa(n, l);
          });
        return;
      }
      const s = r + i - 1;
      if (n.params.rewind || n.params.loop)
        for (let o = r - e; o <= s + e; o += 1) {
          const a = ((o % t) + t) % t;
          (a < r || a > s) && Fa(n, a);
        }
      else
        for (let o = Math.max(r - e, 0); o <= Math.min(s + e, t - 1); o += 1)
          o !== r && (o > s || o < r) && Fa(n, o);
    };
  function bu(n) {
    const { slidesGrid: e, params: t } = n,
      i = n.rtlTranslate ? n.translate : -n.translate;
    let r;
    for (let s = 0; s < e.length; s += 1)
      typeof e[s + 1] < "u"
        ? i >= e[s] && i < e[s + 1] - (e[s + 1] - e[s]) / 2
          ? (r = s)
          : i >= e[s] && i < e[s + 1] && (r = s + 1)
        : i >= e[s] && (r = s);
    return t.normalizeSlideIndex && (r < 0 || typeof r > "u") && (r = 0), r;
  }
  function xu(n) {
    const e = this,
      t = e.rtlTranslate ? e.translate : -e.translate,
      {
        snapGrid: i,
        params: r,
        activeIndex: s,
        realIndex: o,
        snapIndex: a,
      } = e;
    let c = n,
      l;
    const d = (p) => {
      let f = p - e.virtual.slidesBefore;
      return (
        f < 0 && (f = e.virtual.slides.length + f),
        f >= e.virtual.slides.length && (f -= e.virtual.slides.length),
        f
      );
    };
    if ((typeof c > "u" && (c = bu(e)), i.indexOf(t) >= 0)) l = i.indexOf(t);
    else {
      const p = Math.min(r.slidesPerGroupSkip, c);
      l = p + Math.floor((c - p) / r.slidesPerGroup);
    }
    if ((l >= i.length && (l = i.length - 1), c === s && !e.params.loop)) {
      l !== a && ((e.snapIndex = l), e.emit("snapIndexChange"));
      return;
    }
    if (c === s && e.params.loop && e.virtual && e.params.virtual.enabled) {
      e.realIndex = d(c);
      return;
    }
    const h = e.grid && r.grid && r.grid.rows > 1;
    let m;
    if (e.virtual && r.virtual.enabled && r.loop) m = d(c);
    else if (h) {
      const p = e.slides.find((u) => u.column === c);
      let f = parseInt(p.getAttribute("data-swiper-slide-index"), 10);
      Number.isNaN(f) && (f = Math.max(e.slides.indexOf(p), 0)),
        (m = Math.floor(f / r.grid.rows));
    } else if (e.slides[c]) {
      const p = e.slides[c].getAttribute("data-swiper-slide-index");
      p ? (m = parseInt(p, 10)) : (m = c);
    } else m = c;
    Object.assign(e, {
      previousSnapIndex: a,
      snapIndex: l,
      previousRealIndex: o,
      realIndex: m,
      previousIndex: s,
      activeIndex: c,
    }),
      e.initialized && Ya(e),
      e.emit("activeIndexChange"),
      e.emit("snapIndexChange"),
      (e.initialized || e.params.runCallbacksOnInit) &&
        (o !== m && e.emit("realIndexChange"), e.emit("slideChange"));
  }
  function Su(n, e) {
    const t = this,
      i = t.params;
    let r = n.closest(`.${i.slideClass}, swiper-slide`);
    !r &&
      t.isElement &&
      e &&
      e.length > 1 &&
      e.includes(n) &&
      [...e.slice(e.indexOf(n) + 1, e.length)].forEach((a) => {
        !r &&
          a.matches &&
          a.matches(`.${i.slideClass}, swiper-slide`) &&
          (r = a);
      });
    let s = !1,
      o;
    if (r) {
      for (let a = 0; a < t.slides.length; a += 1)
        if (t.slides[a] === r) {
          (s = !0), (o = a);
          break;
        }
    }
    if (r && s)
      (t.clickedSlide = r),
        t.virtual && t.params.virtual.enabled
          ? (t.clickedIndex = parseInt(
              r.getAttribute("data-swiper-slide-index"),
              10
            ))
          : (t.clickedIndex = o);
    else {
      (t.clickedSlide = void 0), (t.clickedIndex = void 0);
      return;
    }
    i.slideToClickedSlide &&
      t.clickedIndex !== void 0 &&
      t.clickedIndex !== t.activeIndex &&
      t.slideToClickedSlide();
  }
  var Tu = {
    updateSize: hu,
    updateSlides: mu,
    updateAutoHeight: gu,
    updateSlidesOffset: vu,
    updateSlidesProgress: _u,
    updateProgress: wu,
    updateSlidesClasses: yu,
    updateActiveIndex: xu,
    updateClickedSlide: Su,
  };
  function Eu(n) {
    n === void 0 && (n = this.isHorizontal() ? "x" : "y");
    const e = this,
      { params: t, rtlTranslate: i, translate: r, wrapperEl: s } = e;
    if (t.virtualTranslate) return i ? -r : r;
    if (t.cssMode) return r;
    let o = Da(s, n);
    return (o += e.cssOverflowAdjustment()), i && (o = -o), o || 0;
  }
  function Mu(n, e) {
    const t = this,
      { rtlTranslate: i, params: r, wrapperEl: s, progress: o } = t;
    let a = 0,
      c = 0;
    const l = 0;
    t.isHorizontal() ? (a = i ? -n : n) : (c = n),
      r.roundLengths && ((a = Math.floor(a)), (c = Math.floor(c))),
      (t.previousTranslate = t.translate),
      (t.translate = t.isHorizontal() ? a : c),
      r.cssMode
        ? (s[t.isHorizontal() ? "scrollLeft" : "scrollTop"] = t.isHorizontal()
            ? -a
            : -c)
        : r.virtualTranslate ||
          (t.isHorizontal()
            ? (a -= t.cssOverflowAdjustment())
            : (c -= t.cssOverflowAdjustment()),
          (s.style.transform = `translate3d(${a}px, ${c}px, ${l}px)`));
    let d;
    const h = t.maxTranslate() - t.minTranslate();
    h === 0 ? (d = 0) : (d = (n - t.minTranslate()) / h),
      d !== o && t.updateProgress(n),
      t.emit("setTranslate", t.translate, e);
  }
  function Cu() {
    return -this.snapGrid[0];
  }
  function Pu() {
    return -this.snapGrid[this.snapGrid.length - 1];
  }
  function Au(n, e, t, i, r) {
    n === void 0 && (n = 0),
      e === void 0 && (e = this.params.speed),
      t === void 0 && (t = !0),
      i === void 0 && (i = !0);
    const s = this,
      { params: o, wrapperEl: a } = s;
    if (s.animating && o.preventInteractionOnTransition) return !1;
    const c = s.minTranslate(),
      l = s.maxTranslate();
    let d;
    if (
      (i && n > c ? (d = c) : i && n < l ? (d = l) : (d = n),
      s.updateProgress(d),
      o.cssMode)
    ) {
      const h = s.isHorizontal();
      if (e === 0) a[h ? "scrollLeft" : "scrollTop"] = -d;
      else {
        if (!s.support.smoothScroll)
          return (
            Ql({ swiper: s, targetPosition: -d, side: h ? "left" : "top" }), !0
          );
        a.scrollTo({ [h ? "left" : "top"]: -d, behavior: "smooth" });
      }
      return !0;
    }
    return (
      e === 0
        ? (s.setTransition(0),
          s.setTranslate(d),
          t && (s.emit("beforeTransitionStart", e, r), s.emit("transitionEnd")))
        : (s.setTransition(e),
          s.setTranslate(d),
          t &&
            (s.emit("beforeTransitionStart", e, r), s.emit("transitionStart")),
          s.animating ||
            ((s.animating = !0),
            s.onTranslateToWrapperTransitionEnd ||
              (s.onTranslateToWrapperTransitionEnd = function (m) {
                !s ||
                  s.destroyed ||
                  (m.target === this &&
                    (s.wrapperEl.removeEventListener(
                      "transitionend",
                      s.onTranslateToWrapperTransitionEnd
                    ),
                    (s.onTranslateToWrapperTransitionEnd = null),
                    delete s.onTranslateToWrapperTransitionEnd,
                    (s.animating = !1),
                    t && s.emit("transitionEnd")));
              }),
            s.wrapperEl.addEventListener(
              "transitionend",
              s.onTranslateToWrapperTransitionEnd
            ))),
      !0
    );
  }
  var ku = {
    getTranslate: Eu,
    setTranslate: Mu,
    minTranslate: Cu,
    maxTranslate: Pu,
    translateTo: Au,
  };
  function Ou(n, e) {
    const t = this;
    t.params.cssMode ||
      ((t.wrapperEl.style.transitionDuration = `${n}ms`),
      (t.wrapperEl.style.transitionDelay = n === 0 ? "0ms" : "")),
      t.emit("setTransition", n, e);
  }
  function rc(n) {
    let { swiper: e, runCallbacks: t, direction: i, step: r } = n;
    const { activeIndex: s, previousIndex: o } = e;
    let a = i;
    a || (s > o ? (a = "next") : s < o ? (a = "prev") : (a = "reset")),
      e.emit(`transition${r}`),
      t && a === "reset"
        ? e.emit(`slideResetTransition${r}`)
        : t &&
          s !== o &&
          (e.emit(`slideChangeTransition${r}`),
          a === "next"
            ? e.emit(`slideNextTransition${r}`)
            : e.emit(`slidePrevTransition${r}`));
  }
  function Lu(n, e) {
    n === void 0 && (n = !0);
    const t = this,
      { params: i } = t;
    i.cssMode ||
      (i.autoHeight && t.updateAutoHeight(),
      rc({ swiper: t, runCallbacks: n, direction: e, step: "Start" }));
  }
  function Du(n, e) {
    n === void 0 && (n = !0);
    const t = this,
      { params: i } = t;
    (t.animating = !1),
      !i.cssMode &&
        (t.setTransition(0),
        rc({ swiper: t, runCallbacks: n, direction: e, step: "End" }));
  }
  var Iu = { setTransition: Ou, transitionStart: Lu, transitionEnd: Du };
  function zu(n, e, t, i, r) {
    n === void 0 && (n = 0),
      t === void 0 && (t = !0),
      typeof n == "string" && (n = parseInt(n, 10));
    const s = this;
    let o = n;
    o < 0 && (o = 0);
    const {
      params: a,
      snapGrid: c,
      slidesGrid: l,
      previousIndex: d,
      activeIndex: h,
      rtlTranslate: m,
      wrapperEl: p,
      enabled: f,
    } = s;
    if (
      (!f && !i && !r) ||
      s.destroyed ||
      (s.animating && a.preventInteractionOnTransition)
    )
      return !1;
    typeof e > "u" && (e = s.params.speed);
    const u = Math.min(s.params.slidesPerGroupSkip, o);
    let g = u + Math.floor((o - u) / s.params.slidesPerGroup);
    g >= c.length && (g = c.length - 1);
    const w = -c[g];
    if (a.normalizeSlideIndex)
      for (let x = 0; x < l.length; x += 1) {
        const C = -Math.floor(w * 100),
          S = Math.floor(l[x] * 100),
          T = Math.floor(l[x + 1] * 100);
        typeof l[x + 1] < "u"
          ? C >= S && C < T - (T - S) / 2
            ? (o = x)
            : C >= S && C < T && (o = x + 1)
          : C >= S && (o = x);
      }
    if (
      s.initialized &&
      o !== h &&
      ((!s.allowSlideNext &&
        (m
          ? w > s.translate && w > s.minTranslate()
          : w < s.translate && w < s.minTranslate())) ||
        (!s.allowSlidePrev &&
          w > s.translate &&
          w > s.maxTranslate() &&
          (h || 0) !== o))
    )
      return !1;
    o !== (d || 0) && t && s.emit("beforeSlideChangeStart"),
      s.updateProgress(w);
    let v;
    o > h ? (v = "next") : o < h ? (v = "prev") : (v = "reset");
    const _ = s.virtual && s.params.virtual.enabled;
    if (!(_ && r) && ((m && -w === s.translate) || (!m && w === s.translate)))
      return (
        s.updateActiveIndex(o),
        a.autoHeight && s.updateAutoHeight(),
        s.updateSlidesClasses(),
        a.effect !== "slide" && s.setTranslate(w),
        v !== "reset" && (s.transitionStart(t, v), s.transitionEnd(t, v)),
        !1
      );
    if (a.cssMode) {
      const x = s.isHorizontal(),
        C = m ? w : -w;
      if (e === 0)
        _ &&
          ((s.wrapperEl.style.scrollSnapType = "none"),
          (s._immediateVirtual = !0)),
          _ && !s._cssModeVirtualInitialSet && s.params.initialSlide > 0
            ? ((s._cssModeVirtualInitialSet = !0),
              requestAnimationFrame(() => {
                p[x ? "scrollLeft" : "scrollTop"] = C;
              }))
            : (p[x ? "scrollLeft" : "scrollTop"] = C),
          _ &&
            requestAnimationFrame(() => {
              (s.wrapperEl.style.scrollSnapType = ""),
                (s._immediateVirtual = !1);
            });
      else {
        if (!s.support.smoothScroll)
          return (
            Ql({ swiper: s, targetPosition: C, side: x ? "left" : "top" }), !0
          );
        p.scrollTo({ [x ? "left" : "top"]: C, behavior: "smooth" });
      }
      return !0;
    }
    const M = tc().isSafari;
    return (
      _ && !r && M && s.isElement && s.virtual.update(!1, !1, o),
      s.setTransition(e),
      s.setTranslate(w),
      s.updateActiveIndex(o),
      s.updateSlidesClasses(),
      s.emit("beforeTransitionStart", e, i),
      s.transitionStart(t, v),
      e === 0
        ? s.transitionEnd(t, v)
        : s.animating ||
          ((s.animating = !0),
          s.onSlideToWrapperTransitionEnd ||
            (s.onSlideToWrapperTransitionEnd = function (C) {
              !s ||
                s.destroyed ||
                (C.target === this &&
                  (s.wrapperEl.removeEventListener(
                    "transitionend",
                    s.onSlideToWrapperTransitionEnd
                  ),
                  (s.onSlideToWrapperTransitionEnd = null),
                  delete s.onSlideToWrapperTransitionEnd,
                  s.transitionEnd(t, v)));
            }),
          s.wrapperEl.addEventListener(
            "transitionend",
            s.onSlideToWrapperTransitionEnd
          )),
      !0
    );
  }
  function Ru(n, e, t, i) {
    n === void 0 && (n = 0),
      t === void 0 && (t = !0),
      typeof n == "string" && (n = parseInt(n, 10));
    const r = this;
    if (r.destroyed) return;
    typeof e > "u" && (e = r.params.speed);
    const s = r.grid && r.params.grid && r.params.grid.rows > 1;
    let o = n;
    if (r.params.loop)
      if (r.virtual && r.params.virtual.enabled) o = o + r.virtual.slidesBefore;
      else {
        let a;
        if (s) {
          const m = o * r.params.grid.rows;
          a = r.slides.find(
            (p) => p.getAttribute("data-swiper-slide-index") * 1 === m
          ).column;
        } else a = r.getSlideIndexByData(o);
        const c = s
            ? Math.ceil(r.slides.length / r.params.grid.rows)
            : r.slides.length,
          { centeredSlides: l } = r.params;
        let d = r.params.slidesPerView;
        d === "auto"
          ? (d = r.slidesPerViewDynamic())
          : ((d = Math.ceil(parseFloat(r.params.slidesPerView, 10))),
            l && d % 2 === 0 && (d = d + 1));
        let h = c - a < d;
        if (
          (l && (h = h || a < Math.ceil(d / 2)),
          i && l && r.params.slidesPerView !== "auto" && !s && (h = !1),
          h)
        ) {
          const m = l
            ? a < r.activeIndex
              ? "prev"
              : "next"
            : a - r.activeIndex - 1 < r.params.slidesPerView
            ? "next"
            : "prev";
          r.loopFix({
            direction: m,
            slideTo: !0,
            activeSlideIndex: m === "next" ? a + 1 : a - c + 1,
            slideRealIndex: m === "next" ? r.realIndex : void 0,
          });
        }
        if (s) {
          const m = o * r.params.grid.rows;
          o = r.slides.find(
            (p) => p.getAttribute("data-swiper-slide-index") * 1 === m
          ).column;
        } else o = r.getSlideIndexByData(o);
      }
    return (
      requestAnimationFrame(() => {
        r.slideTo(o, e, t, i);
      }),
      r
    );
  }
  function $u(n, e, t) {
    e === void 0 && (e = !0);
    const i = this,
      { enabled: r, params: s, animating: o } = i;
    if (!r || i.destroyed) return i;
    typeof n > "u" && (n = i.params.speed);
    let a = s.slidesPerGroup;
    s.slidesPerView === "auto" &&
      s.slidesPerGroup === 1 &&
      s.slidesPerGroupAuto &&
      (a = Math.max(i.slidesPerViewDynamic("current", !0), 1));
    const c = i.activeIndex < s.slidesPerGroupSkip ? 1 : a,
      l = i.virtual && s.virtual.enabled;
    if (s.loop) {
      if (o && !l && s.loopPreventsSliding) return !1;
      if (
        (i.loopFix({ direction: "next" }),
        (i._clientLeft = i.wrapperEl.clientLeft),
        i.activeIndex === i.slides.length - 1 && s.cssMode)
      )
        return (
          requestAnimationFrame(() => {
            i.slideTo(i.activeIndex + c, n, e, t);
          }),
          !0
        );
    }
    return s.rewind && i.isEnd
      ? i.slideTo(0, n, e, t)
      : i.slideTo(i.activeIndex + c, n, e, t);
  }
  function Bu(n, e, t) {
    e === void 0 && (e = !0);
    const i = this,
      {
        params: r,
        snapGrid: s,
        slidesGrid: o,
        rtlTranslate: a,
        enabled: c,
        animating: l,
      } = i;
    if (!c || i.destroyed) return i;
    typeof n > "u" && (n = i.params.speed);
    const d = i.virtual && r.virtual.enabled;
    if (r.loop) {
      if (l && !d && r.loopPreventsSliding) return !1;
      i.loopFix({ direction: "prev" }),
        (i._clientLeft = i.wrapperEl.clientLeft);
    }
    const h = a ? i.translate : -i.translate;
    function m(v) {
      return v < 0 ? -Math.floor(Math.abs(v)) : Math.floor(v);
    }
    const p = m(h),
      f = s.map((v) => m(v)),
      u = r.freeMode && r.freeMode.enabled;
    let g = s[f.indexOf(p) - 1];
    if (typeof g > "u" && (r.cssMode || u)) {
      let v;
      s.forEach((_, y) => {
        p >= _ && (v = y);
      }),
        typeof v < "u" && (g = u ? s[v] : s[v > 0 ? v - 1 : v]);
    }
    let w = 0;
    if (
      (typeof g < "u" &&
        ((w = o.indexOf(g)),
        w < 0 && (w = i.activeIndex - 1),
        r.slidesPerView === "auto" &&
          r.slidesPerGroup === 1 &&
          r.slidesPerGroupAuto &&
          ((w = w - i.slidesPerViewDynamic("previous", !0) + 1),
          (w = Math.max(w, 0)))),
      r.rewind && i.isBeginning)
    ) {
      const v =
        i.params.virtual && i.params.virtual.enabled && i.virtual
          ? i.virtual.slides.length - 1
          : i.slides.length - 1;
      return i.slideTo(v, n, e, t);
    } else if (r.loop && i.activeIndex === 0 && r.cssMode)
      return (
        requestAnimationFrame(() => {
          i.slideTo(w, n, e, t);
        }),
        !0
      );
    return i.slideTo(w, n, e, t);
  }
  function Fu(n, e, t) {
    e === void 0 && (e = !0);
    const i = this;
    if (!i.destroyed)
      return (
        typeof n > "u" && (n = i.params.speed),
        i.slideTo(i.activeIndex, n, e, t)
      );
  }
  function Yu(n, e, t, i) {
    e === void 0 && (e = !0), i === void 0 && (i = 0.5);
    const r = this;
    if (r.destroyed) return;
    typeof n > "u" && (n = r.params.speed);
    let s = r.activeIndex;
    const o = Math.min(r.params.slidesPerGroupSkip, s),
      a = o + Math.floor((s - o) / r.params.slidesPerGroup),
      c = r.rtlTranslate ? r.translate : -r.translate;
    if (c >= r.snapGrid[a]) {
      const l = r.snapGrid[a],
        d = r.snapGrid[a + 1];
      c - l > (d - l) * i && (s += r.params.slidesPerGroup);
    } else {
      const l = r.snapGrid[a - 1],
        d = r.snapGrid[a];
      c - l <= (d - l) * i && (s -= r.params.slidesPerGroup);
    }
    return (
      (s = Math.max(s, 0)),
      (s = Math.min(s, r.slidesGrid.length - 1)),
      r.slideTo(s, n, e, t)
    );
  }
  function Nu() {
    const n = this;
    if (n.destroyed) return;
    const { params: e, slidesEl: t } = n,
      i =
        e.slidesPerView === "auto" ? n.slidesPerViewDynamic() : e.slidesPerView;
    let r = n.getSlideIndexWhenGrid(n.clickedIndex),
      s;
    const o = n.isElement ? "swiper-slide" : `.${e.slideClass}`,
      a = n.grid && n.params.grid && n.params.grid.rows > 1;
    if (e.loop) {
      if (n.animating) return;
      (s = parseInt(
        n.clickedSlide.getAttribute("data-swiper-slide-index"),
        10
      )),
        e.centeredSlides
          ? n.slideToLoop(s)
          : r >
            (a
              ? (n.slides.length - i) / 2 - (n.params.grid.rows - 1)
              : n.slides.length - i)
          ? (n.loopFix(),
            (r = n.getSlideIndex(
              Ke(t, `${o}[data-swiper-slide-index="${s}"]`)[0]
            )),
            Dr(() => {
              n.slideTo(r);
            }))
          : n.slideTo(r);
    } else n.slideTo(r);
  }
  var Xu = {
    slideTo: zu,
    slideToLoop: Ru,
    slideNext: $u,
    slidePrev: Bu,
    slideReset: Fu,
    slideToClosest: Yu,
    slideToClickedSlide: Nu,
  };
  function Hu(n, e) {
    const t = this,
      { params: i, slidesEl: r } = t;
    if (!i.loop || (t.virtual && t.params.virtual.enabled)) return;
    const s = () => {
        Ke(r, `.${i.slideClass}, swiper-slide`).forEach((p, f) => {
          p.setAttribute("data-swiper-slide-index", f);
        });
      },
      o = () => {
        const m = Ke(r, `.${i.slideBlankClass}`);
        m.forEach((p) => {
          p.remove();
        }),
          m.length > 0 && (t.recalcSlides(), t.updateSlides());
      },
      a = t.grid && i.grid && i.grid.rows > 1;
    i.loopAddBlankSlides && (i.slidesPerGroup > 1 || a) && o();
    const c = i.slidesPerGroup * (a ? i.grid.rows : 1),
      l = t.slides.length % c !== 0,
      d = a && t.slides.length % i.grid.rows !== 0,
      h = (m) => {
        for (let p = 0; p < m; p += 1) {
          const f = t.isElement
            ? zt("swiper-slide", [i.slideBlankClass])
            : zt("div", [i.slideClass, i.slideBlankClass]);
          t.slidesEl.append(f);
        }
      };
    if (l) {
      if (i.loopAddBlankSlides) {
        const m = c - (t.slides.length % c);
        h(m), t.recalcSlides(), t.updateSlides();
      } else
        fn(
          "Swiper Loop Warning: The number of slides is not even to slidesPerGroup, loop mode may not function properly. You need to add more slides (or make duplicates, or empty slides)"
        );
      s();
    } else if (d) {
      if (i.loopAddBlankSlides) {
        const m = i.grid.rows - (t.slides.length % i.grid.rows);
        h(m), t.recalcSlides(), t.updateSlides();
      } else
        fn(
          "Swiper Loop Warning: The number of slides is not even to grid.rows, loop mode may not function properly. You need to add more slides (or make duplicates, or empty slides)"
        );
      s();
    } else s();
    t.loopFix({
      slideRealIndex: n,
      direction: i.centeredSlides ? void 0 : "next",
      initial: e,
    });
  }
  function Gu(n) {
    let {
      slideRealIndex: e,
      slideTo: t = !0,
      direction: i,
      setTranslate: r,
      activeSlideIndex: s,
      initial: o,
      byController: a,
      byMousewheel: c,
    } = n === void 0 ? {} : n;
    const l = this;
    if (!l.params.loop) return;
    l.emit("beforeLoopFix");
    const {
        slides: d,
        allowSlidePrev: h,
        allowSlideNext: m,
        slidesEl: p,
        params: f,
      } = l,
      { centeredSlides: u, initialSlide: g } = f;
    if (
      ((l.allowSlidePrev = !0),
      (l.allowSlideNext = !0),
      l.virtual && f.virtual.enabled)
    ) {
      t &&
        (!f.centeredSlides && l.snapIndex === 0
          ? l.slideTo(l.virtual.slides.length, 0, !1, !0)
          : f.centeredSlides && l.snapIndex < f.slidesPerView
          ? l.slideTo(l.virtual.slides.length + l.snapIndex, 0, !1, !0)
          : l.snapIndex === l.snapGrid.length - 1 &&
            l.slideTo(l.virtual.slidesBefore, 0, !1, !0)),
        (l.allowSlidePrev = h),
        (l.allowSlideNext = m),
        l.emit("loopFix");
      return;
    }
    let w = f.slidesPerView;
    w === "auto"
      ? (w = l.slidesPerViewDynamic())
      : ((w = Math.ceil(parseFloat(f.slidesPerView, 10))),
        u && w % 2 === 0 && (w = w + 1));
    const v = f.slidesPerGroupAuto ? w : f.slidesPerGroup;
    let _ = u ? Math.max(v, Math.ceil(w / 2)) : v;
    _ % v !== 0 && (_ += v - (_ % v)),
      (_ += f.loopAdditionalSlides),
      (l.loopedSlides = _);
    const y = l.grid && f.grid && f.grid.rows > 1;
    d.length < w + _ || (l.params.effect === "cards" && d.length < w + _ * 2)
      ? fn(
          "Swiper Loop Warning: The number of slides is not enough for loop mode, it will be disabled or not function properly. You need to add more slides (or make duplicates) or lower the values of slidesPerView and slidesPerGroup parameters"
        )
      : y &&
        f.grid.fill === "row" &&
        fn(
          "Swiper Loop Warning: Loop mode is not compatible with grid.fill = `row`"
        );
    const b = [],
      M = [],
      x = y ? Math.ceil(d.length / f.grid.rows) : d.length,
      C = o && x - g < w && !u;
    let S = C ? g : l.activeIndex;
    typeof s > "u"
      ? (s = l.getSlideIndex(
          d.find((R) => R.classList.contains(f.slideActiveClass))
        ))
      : (S = s);
    const T = i === "next" || !i,
      L = i === "prev" || !i;
    let P = 0,
      O = 0;
    const z = (y ? d[s].column : s) + (u && typeof r > "u" ? -w / 2 + 0.5 : 0);
    if (z < _) {
      P = Math.max(_ - z, v);
      for (let R = 0; R < _ - z; R += 1) {
        const A = R - Math.floor(R / x) * x;
        if (y) {
          const k = x - A - 1;
          for (let F = d.length - 1; F >= 0; F -= 1)
            d[F].column === k && b.push(F);
        } else b.push(x - A - 1);
      }
    } else if (z + w > x - _) {
      (O = Math.max(z - (x - _ * 2), v)), C && (O = Math.max(O, w - x + g + 1));
      for (let R = 0; R < O; R += 1) {
        const A = R - Math.floor(R / x) * x;
        y
          ? d.forEach((k, F) => {
              k.column === A && M.push(F);
            })
          : M.push(A);
      }
    }
    if (
      ((l.__preventObserver__ = !0),
      requestAnimationFrame(() => {
        l.__preventObserver__ = !1;
      }),
      l.params.effect === "cards" &&
        d.length < w + _ * 2 &&
        (M.includes(s) && M.splice(M.indexOf(s), 1),
        b.includes(s) && b.splice(b.indexOf(s), 1)),
      L &&
        b.forEach((R) => {
          (d[R].swiperLoopMoveDOM = !0),
            p.prepend(d[R]),
            (d[R].swiperLoopMoveDOM = !1);
        }),
      T &&
        M.forEach((R) => {
          (d[R].swiperLoopMoveDOM = !0),
            p.append(d[R]),
            (d[R].swiperLoopMoveDOM = !1);
        }),
      l.recalcSlides(),
      f.slidesPerView === "auto"
        ? l.updateSlides()
        : y &&
          ((b.length > 0 && L) || (M.length > 0 && T)) &&
          l.slides.forEach((R, A) => {
            l.grid.updateSlide(A, R, l.slides);
          }),
      f.watchSlidesProgress && l.updateSlidesOffset(),
      t)
    ) {
      if (b.length > 0 && L) {
        if (typeof e > "u") {
          const R = l.slidesGrid[S],
            k = l.slidesGrid[S + P] - R;
          c
            ? l.setTranslate(l.translate - k)
            : (l.slideTo(S + Math.ceil(P), 0, !1, !0),
              r &&
                ((l.touchEventsData.startTranslate =
                  l.touchEventsData.startTranslate - k),
                (l.touchEventsData.currentTranslate =
                  l.touchEventsData.currentTranslate - k)));
        } else if (r) {
          const R = y ? b.length / f.grid.rows : b.length;
          l.slideTo(l.activeIndex + R, 0, !1, !0),
            (l.touchEventsData.currentTranslate = l.translate);
        }
      } else if (M.length > 0 && T)
        if (typeof e > "u") {
          const R = l.slidesGrid[S],
            k = l.slidesGrid[S - O] - R;
          c
            ? l.setTranslate(l.translate - k)
            : (l.slideTo(S - O, 0, !1, !0),
              r &&
                ((l.touchEventsData.startTranslate =
                  l.touchEventsData.startTranslate - k),
                (l.touchEventsData.currentTranslate =
                  l.touchEventsData.currentTranslate - k)));
        } else {
          const R = y ? M.length / f.grid.rows : M.length;
          l.slideTo(l.activeIndex - R, 0, !1, !0);
        }
    }
    if (
      ((l.allowSlidePrev = h),
      (l.allowSlideNext = m),
      l.controller && l.controller.control && !a)
    ) {
      const R = {
        slideRealIndex: e,
        direction: i,
        setTranslate: r,
        activeSlideIndex: s,
        byController: !0,
      };
      Array.isArray(l.controller.control)
        ? l.controller.control.forEach((A) => {
            !A.destroyed &&
              A.params.loop &&
              A.loopFix({
                ...R,
                slideTo: A.params.slidesPerView === f.slidesPerView ? t : !1,
              });
          })
        : l.controller.control instanceof l.constructor &&
          l.controller.control.params.loop &&
          l.controller.control.loopFix({
            ...R,
            slideTo:
              l.controller.control.params.slidesPerView === f.slidesPerView
                ? t
                : !1,
          });
    }
    l.emit("loopFix");
  }
  function Vu() {
    const n = this,
      { params: e, slidesEl: t } = n;
    if (!e.loop || !t || (n.virtual && n.params.virtual.enabled)) return;
    n.recalcSlides();
    const i = [];
    n.slides.forEach((r) => {
      const s =
        typeof r.swiperSlideIndex > "u"
          ? r.getAttribute("data-swiper-slide-index") * 1
          : r.swiperSlideIndex;
      i[s] = r;
    }),
      n.slides.forEach((r) => {
        r.removeAttribute("data-swiper-slide-index");
      }),
      i.forEach((r) => {
        t.append(r);
      }),
      n.recalcSlides(),
      n.slideTo(n.realIndex, 0);
  }
  var qu = { loopCreate: Hu, loopFix: Gu, loopDestroy: Vu };
  function Wu(n) {
    const e = this;
    if (
      !e.params.simulateTouch ||
      (e.params.watchOverflow && e.isLocked) ||
      e.params.cssMode
    )
      return;
    const t = e.params.touchEventsTarget === "container" ? e.el : e.wrapperEl;
    e.isElement && (e.__preventObserver__ = !0),
      (t.style.cursor = "move"),
      (t.style.cursor = n ? "grabbing" : "grab"),
      e.isElement &&
        requestAnimationFrame(() => {
          e.__preventObserver__ = !1;
        });
  }
  function Uu() {
    const n = this;
    (n.params.watchOverflow && n.isLocked) ||
      n.params.cssMode ||
      (n.isElement && (n.__preventObserver__ = !0),
      (n[
        n.params.touchEventsTarget === "container" ? "el" : "wrapperEl"
      ].style.cursor = ""),
      n.isElement &&
        requestAnimationFrame(() => {
          n.__preventObserver__ = !1;
        }));
  }
  var ju = { setGrabCursor: Wu, unsetGrabCursor: Uu };
  function Ku(n, e) {
    e === void 0 && (e = this);
    function t(i) {
      if (!i || i === Ve() || i === we()) return null;
      i.assignedSlot && (i = i.assignedSlot);
      const r = i.closest(n);
      return !r && !i.getRootNode ? null : r || t(i.getRootNode().host);
    }
    return t(e);
  }
  function sc(n, e, t) {
    const i = we(),
      { params: r } = n,
      s = r.edgeSwipeDetection,
      o = r.edgeSwipeThreshold;
    return s && (t <= o || t >= i.innerWidth - o)
      ? s === "prevent"
        ? (e.preventDefault(), !0)
        : !1
      : !0;
  }
  function Zu(n) {
    const e = this,
      t = Ve();
    let i = n;
    i.originalEvent && (i = i.originalEvent);
    const r = e.touchEventsData;
    if (i.type === "pointerdown") {
      if (r.pointerId !== null && r.pointerId !== i.pointerId) return;
      r.pointerId = i.pointerId;
    } else i.type === "touchstart" && i.targetTouches.length === 1 && (r.touchId = i.targetTouches[0].identifier);
    if (i.type === "touchstart") {
      sc(e, i, i.targetTouches[0].pageX);
      return;
    }
    const { params: s, touches: o, enabled: a } = e;
    if (
      !a ||
      (!s.simulateTouch && i.pointerType === "mouse") ||
      (e.animating && s.preventInteractionOnTransition)
    )
      return;
    !e.animating && s.cssMode && s.loop && e.loopFix();
    let c = i.target;
    if (
      (s.touchEventsTarget === "wrapper" && !nu(c, e.wrapperEl)) ||
      ("which" in i && i.which === 3) ||
      ("button" in i && i.button > 0) ||
      (r.isTouched && r.isMoved)
    )
      return;
    const l = !!s.noSwipingClass && s.noSwipingClass !== "",
      d = i.composedPath ? i.composedPath() : i.path;
    l && i.target && i.target.shadowRoot && d && (c = d[0]);
    const h = s.noSwipingSelector
        ? s.noSwipingSelector
        : `.${s.noSwipingClass}`,
      m = !!(i.target && i.target.shadowRoot);
    if (s.noSwiping && (m ? Ku(h, c) : c.closest(h))) {
      e.allowClick = !0;
      return;
    }
    if (s.swipeHandler && !c.closest(s.swipeHandler)) return;
    (o.currentX = i.pageX), (o.currentY = i.pageY);
    const p = o.currentX,
      f = o.currentY;
    if (!sc(e, i, p)) return;
    Object.assign(r, {
      isTouched: !0,
      isMoved: !1,
      allowTouchCallbacks: !0,
      isScrolling: void 0,
      startMoving: void 0,
    }),
      (o.startX = p),
      (o.startY = f),
      (r.touchStartTime = qt()),
      (e.allowClick = !0),
      e.updateSize(),
      (e.swipeDirection = void 0),
      s.threshold > 0 && (r.allowThresholdMove = !1);
    let u = !0;
    c.matches(r.focusableElements) &&
      ((u = !1), c.nodeName === "SELECT" && (r.isTouched = !1)),
      t.activeElement &&
        t.activeElement.matches(r.focusableElements) &&
        t.activeElement !== c &&
        (i.pointerType === "mouse" ||
          (i.pointerType !== "mouse" && !c.matches(r.focusableElements))) &&
        t.activeElement.blur();
    const g = u && e.allowTouchMove && s.touchStartPreventDefault;
    (s.touchStartForcePreventDefault || g) &&
      !c.isContentEditable &&
      i.preventDefault(),
      s.freeMode &&
        s.freeMode.enabled &&
        e.freeMode &&
        e.animating &&
        !s.cssMode &&
        e.freeMode.onTouchStart(),
      e.emit("touchStart", i);
  }
  function Qu(n) {
    const e = Ve(),
      t = this,
      i = t.touchEventsData,
      { params: r, touches: s, rtlTranslate: o, enabled: a } = t;
    if (!a || (!r.simulateTouch && n.pointerType === "mouse")) return;
    let c = n;
    if (
      (c.originalEvent && (c = c.originalEvent),
      c.type === "pointermove" &&
        (i.touchId !== null || c.pointerId !== i.pointerId))
    )
      return;
    let l;
    if (c.type === "touchmove") {
      if (
        ((l = [...c.changedTouches].find((b) => b.identifier === i.touchId)),
        !l || l.identifier !== i.touchId)
      )
        return;
    } else l = c;
    if (!i.isTouched) {
      i.startMoving && i.isScrolling && t.emit("touchMoveOpposite", c);
      return;
    }
    const d = l.pageX,
      h = l.pageY;
    if (c.preventedByNestedSwiper) {
      (s.startX = d), (s.startY = h);
      return;
    }
    if (!t.allowTouchMove) {
      c.target.matches(i.focusableElements) || (t.allowClick = !1),
        i.isTouched &&
          (Object.assign(s, { startX: d, startY: h, currentX: d, currentY: h }),
          (i.touchStartTime = qt()));
      return;
    }
    if (r.touchReleaseOnEdges && !r.loop)
      if (t.isVertical()) {
        if (
          (h < s.startY && t.translate <= t.maxTranslate()) ||
          (h > s.startY && t.translate >= t.minTranslate())
        ) {
          (i.isTouched = !1), (i.isMoved = !1);
          return;
        }
      } else {
        if (
          o &&
          ((d > s.startX && -t.translate <= t.maxTranslate()) ||
            (d < s.startX && -t.translate >= t.minTranslate()))
        )
          return;
        if (
          !o &&
          ((d < s.startX && t.translate <= t.maxTranslate()) ||
            (d > s.startX && t.translate >= t.minTranslate()))
        )
          return;
      }
    if (
      (e.activeElement &&
        e.activeElement.matches(i.focusableElements) &&
        e.activeElement !== c.target &&
        c.pointerType !== "mouse" &&
        e.activeElement.blur(),
      e.activeElement &&
        c.target === e.activeElement &&
        c.target.matches(i.focusableElements))
    ) {
      (i.isMoved = !0), (t.allowClick = !1);
      return;
    }
    i.allowTouchCallbacks && t.emit("touchMove", c),
      (s.previousX = s.currentX),
      (s.previousY = s.currentY),
      (s.currentX = d),
      (s.currentY = h);
    const m = s.currentX - s.startX,
      p = s.currentY - s.startY;
    if (t.params.threshold && Math.sqrt(m ** 2 + p ** 2) < t.params.threshold)
      return;
    if (typeof i.isScrolling > "u") {
      let b;
      (t.isHorizontal() && s.currentY === s.startY) ||
      (t.isVertical() && s.currentX === s.startX)
        ? (i.isScrolling = !1)
        : m * m + p * p >= 25 &&
          ((b = (Math.atan2(Math.abs(p), Math.abs(m)) * 180) / Math.PI),
          (i.isScrolling = t.isHorizontal()
            ? b > r.touchAngle
            : 90 - b > r.touchAngle));
    }
    if (
      (i.isScrolling && t.emit("touchMoveOpposite", c),
      typeof i.startMoving > "u" &&
        (s.currentX !== s.startX || s.currentY !== s.startY) &&
        (i.startMoving = !0),
      i.isScrolling ||
        (c.type === "touchmove" && i.preventTouchMoveFromPointerMove))
    ) {
      i.isTouched = !1;
      return;
    }
    if (!i.startMoving) return;
    (t.allowClick = !1),
      !r.cssMode && c.cancelable && c.preventDefault(),
      r.touchMoveStopPropagation && !r.nested && c.stopPropagation();
    let f = t.isHorizontal() ? m : p,
      u = t.isHorizontal()
        ? s.currentX - s.previousX
        : s.currentY - s.previousY;
    r.oneWayMovement &&
      ((f = Math.abs(f) * (o ? 1 : -1)), (u = Math.abs(u) * (o ? 1 : -1))),
      (s.diff = f),
      (f *= r.touchRatio),
      o && ((f = -f), (u = -u));
    const g = t.touchesDirection;
    (t.swipeDirection = f > 0 ? "prev" : "next"),
      (t.touchesDirection = u > 0 ? "prev" : "next");
    const w = t.params.loop && !r.cssMode,
      v =
        (t.touchesDirection === "next" && t.allowSlideNext) ||
        (t.touchesDirection === "prev" && t.allowSlidePrev);
    if (!i.isMoved) {
      if (
        (w && v && t.loopFix({ direction: t.swipeDirection }),
        (i.startTranslate = t.getTranslate()),
        t.setTransition(0),
        t.animating)
      ) {
        const b = new window.CustomEvent("transitionend", {
          bubbles: !0,
          cancelable: !0,
          detail: { bySwiperTouchMove: !0 },
        });
        t.wrapperEl.dispatchEvent(b);
      }
      (i.allowMomentumBounce = !1),
        r.grabCursor &&
          (t.allowSlideNext === !0 || t.allowSlidePrev === !0) &&
          t.setGrabCursor(!0),
        t.emit("sliderFirstMove", c);
    }
    if (
      (new Date().getTime(),
      r._loopSwapReset !== !1 &&
        i.isMoved &&
        i.allowThresholdMove &&
        g !== t.touchesDirection &&
        w &&
        v &&
        Math.abs(f) >= 1)
    ) {
      Object.assign(s, {
        startX: d,
        startY: h,
        currentX: d,
        currentY: h,
        startTranslate: i.currentTranslate,
      }),
        (i.loopSwapReset = !0),
        (i.startTranslate = i.currentTranslate);
      return;
    }
    t.emit("sliderMove", c),
      (i.isMoved = !0),
      (i.currentTranslate = f + i.startTranslate);
    let _ = !0,
      y = r.resistanceRatio;
    if (
      (r.touchReleaseOnEdges && (y = 0),
      f > 0
        ? (w &&
            v &&
            i.allowThresholdMove &&
            i.currentTranslate >
              (r.centeredSlides
                ? t.minTranslate() -
                  t.slidesSizesGrid[t.activeIndex + 1] -
                  (r.slidesPerView !== "auto" &&
                  t.slides.length - r.slidesPerView >= 2
                    ? t.slidesSizesGrid[t.activeIndex + 1] +
                      t.params.spaceBetween
                    : 0) -
                  t.params.spaceBetween
                : t.minTranslate()) &&
            t.loopFix({
              direction: "prev",
              setTranslate: !0,
              activeSlideIndex: 0,
            }),
          i.currentTranslate > t.minTranslate() &&
            ((_ = !1),
            r.resistance &&
              (i.currentTranslate =
                t.minTranslate() -
                1 +
                (-t.minTranslate() + i.startTranslate + f) ** y)))
        : f < 0 &&
          (w &&
            v &&
            i.allowThresholdMove &&
            i.currentTranslate <
              (r.centeredSlides
                ? t.maxTranslate() +
                  t.slidesSizesGrid[t.slidesSizesGrid.length - 1] +
                  t.params.spaceBetween +
                  (r.slidesPerView !== "auto" &&
                  t.slides.length - r.slidesPerView >= 2
                    ? t.slidesSizesGrid[t.slidesSizesGrid.length - 1] +
                      t.params.spaceBetween
                    : 0)
                : t.maxTranslate()) &&
            t.loopFix({
              direction: "next",
              setTranslate: !0,
              activeSlideIndex:
                t.slides.length -
                (r.slidesPerView === "auto"
                  ? t.slidesPerViewDynamic()
                  : Math.ceil(parseFloat(r.slidesPerView, 10))),
            }),
          i.currentTranslate < t.maxTranslate() &&
            ((_ = !1),
            r.resistance &&
              (i.currentTranslate =
                t.maxTranslate() +
                1 -
                (t.maxTranslate() - i.startTranslate - f) ** y))),
      _ && (c.preventedByNestedSwiper = !0),
      !t.allowSlideNext &&
        t.swipeDirection === "next" &&
        i.currentTranslate < i.startTranslate &&
        (i.currentTranslate = i.startTranslate),
      !t.allowSlidePrev &&
        t.swipeDirection === "prev" &&
        i.currentTranslate > i.startTranslate &&
        (i.currentTranslate = i.startTranslate),
      !t.allowSlidePrev &&
        !t.allowSlideNext &&
        (i.currentTranslate = i.startTranslate),
      r.threshold > 0)
    )
      if (Math.abs(f) > r.threshold || i.allowThresholdMove) {
        if (!i.allowThresholdMove) {
          (i.allowThresholdMove = !0),
            (s.startX = s.currentX),
            (s.startY = s.currentY),
            (i.currentTranslate = i.startTranslate),
            (s.diff = t.isHorizontal()
              ? s.currentX - s.startX
              : s.currentY - s.startY);
          return;
        }
      } else {
        i.currentTranslate = i.startTranslate;
        return;
      }
    !r.followFinger ||
      r.cssMode ||
      (((r.freeMode && r.freeMode.enabled && t.freeMode) ||
        r.watchSlidesProgress) &&
        (t.updateActiveIndex(), t.updateSlidesClasses()),
      r.freeMode &&
        r.freeMode.enabled &&
        t.freeMode &&
        t.freeMode.onTouchMove(),
      t.updateProgress(i.currentTranslate),
      t.setTranslate(i.currentTranslate));
  }
  function Ju(n) {
    const e = this,
      t = e.touchEventsData;
    let i = n;
    i.originalEvent && (i = i.originalEvent);
    let r;
    if (i.type === "touchend" || i.type === "touchcancel") {
      if (
        ((r = [...i.changedTouches].find((b) => b.identifier === t.touchId)),
        !r || r.identifier !== t.touchId)
      )
        return;
    } else {
      if (t.touchId !== null || i.pointerId !== t.pointerId) return;
      r = i;
    }
    if (
      ["pointercancel", "pointerout", "pointerleave", "contextmenu"].includes(
        i.type
      ) &&
      !(
        ["pointercancel", "contextmenu"].includes(i.type) &&
        (e.browser.isSafari || e.browser.isWebView)
      )
    )
      return;
    (t.pointerId = null), (t.touchId = null);
    const {
      params: o,
      touches: a,
      rtlTranslate: c,
      slidesGrid: l,
      enabled: d,
    } = e;
    if (!d || (!o.simulateTouch && i.pointerType === "mouse")) return;
    if (
      (t.allowTouchCallbacks && e.emit("touchEnd", i),
      (t.allowTouchCallbacks = !1),
      !t.isTouched)
    ) {
      t.isMoved && o.grabCursor && e.setGrabCursor(!1),
        (t.isMoved = !1),
        (t.startMoving = !1);
      return;
    }
    o.grabCursor &&
      t.isMoved &&
      t.isTouched &&
      (e.allowSlideNext === !0 || e.allowSlidePrev === !0) &&
      e.setGrabCursor(!1);
    const h = qt(),
      m = h - t.touchStartTime;
    if (e.allowClick) {
      const b = i.path || (i.composedPath && i.composedPath());
      e.updateClickedSlide((b && b[0]) || i.target, b),
        e.emit("tap click", i),
        m < 300 &&
          h - t.lastClickTime < 300 &&
          e.emit("doubleTap doubleClick", i);
    }
    if (
      ((t.lastClickTime = qt()),
      Dr(() => {
        e.destroyed || (e.allowClick = !0);
      }),
      !t.isTouched ||
        !t.isMoved ||
        !e.swipeDirection ||
        (a.diff === 0 && !t.loopSwapReset) ||
        (t.currentTranslate === t.startTranslate && !t.loopSwapReset))
    ) {
      (t.isTouched = !1), (t.isMoved = !1), (t.startMoving = !1);
      return;
    }
    (t.isTouched = !1), (t.isMoved = !1), (t.startMoving = !1);
    let p;
    if (
      (o.followFinger
        ? (p = c ? e.translate : -e.translate)
        : (p = -t.currentTranslate),
      o.cssMode)
    )
      return;
    if (o.freeMode && o.freeMode.enabled) {
      e.freeMode.onTouchEnd({ currentPos: p });
      return;
    }
    const f = p >= -e.maxTranslate() && !e.params.loop;
    let u = 0,
      g = e.slidesSizesGrid[0];
    for (
      let b = 0;
      b < l.length;
      b += b < o.slidesPerGroupSkip ? 1 : o.slidesPerGroup
    ) {
      const M = b < o.slidesPerGroupSkip - 1 ? 1 : o.slidesPerGroup;
      typeof l[b + M] < "u"
        ? (f || (p >= l[b] && p < l[b + M])) && ((u = b), (g = l[b + M] - l[b]))
        : (f || p >= l[b]) &&
          ((u = b), (g = l[l.length - 1] - l[l.length - 2]));
    }
    let w = null,
      v = null;
    o.rewind &&
      (e.isBeginning
        ? (v =
            o.virtual && o.virtual.enabled && e.virtual
              ? e.virtual.slides.length - 1
              : e.slides.length - 1)
        : e.isEnd && (w = 0));
    const _ = (p - l[u]) / g,
      y = u < o.slidesPerGroupSkip - 1 ? 1 : o.slidesPerGroup;
    if (m > o.longSwipesMs) {
      if (!o.longSwipes) {
        e.slideTo(e.activeIndex);
        return;
      }
      e.swipeDirection === "next" &&
        (_ >= o.longSwipesRatio
          ? e.slideTo(o.rewind && e.isEnd ? w : u + y)
          : e.slideTo(u)),
        e.swipeDirection === "prev" &&
          (_ > 1 - o.longSwipesRatio
            ? e.slideTo(u + y)
            : v !== null && _ < 0 && Math.abs(_) > o.longSwipesRatio
            ? e.slideTo(v)
            : e.slideTo(u));
    } else {
      if (!o.shortSwipes) {
        e.slideTo(e.activeIndex);
        return;
      }
      e.navigation &&
      (i.target === e.navigation.nextEl || i.target === e.navigation.prevEl)
        ? i.target === e.navigation.nextEl
          ? e.slideTo(u + y)
          : e.slideTo(u)
        : (e.swipeDirection === "next" && e.slideTo(w !== null ? w : u + y),
          e.swipeDirection === "prev" && e.slideTo(v !== null ? v : u));
    }
  }
  function nc() {
    const n = this,
      { params: e, el: t } = n;
    if (t && t.offsetWidth === 0) return;
    e.breakpoints && n.setBreakpoint();
    const { allowSlideNext: i, allowSlidePrev: r, snapGrid: s } = n,
      o = n.virtual && n.params.virtual.enabled;
    (n.allowSlideNext = !0),
      (n.allowSlidePrev = !0),
      n.updateSize(),
      n.updateSlides(),
      n.updateSlidesClasses();
    const a = o && e.loop;
    (e.slidesPerView === "auto" || e.slidesPerView > 1) &&
    n.isEnd &&
    !n.isBeginning &&
    !n.params.centeredSlides &&
    !a
      ? n.slideTo(n.slides.length - 1, 0, !1, !0)
      : n.params.loop && !o
      ? n.slideToLoop(n.realIndex, 0, !1, !0)
      : n.slideTo(n.activeIndex, 0, !1, !0),
      n.autoplay &&
        n.autoplay.running &&
        n.autoplay.paused &&
        (clearTimeout(n.autoplay.resizeTimeout),
        (n.autoplay.resizeTimeout = setTimeout(() => {
          n.autoplay &&
            n.autoplay.running &&
            n.autoplay.paused &&
            n.autoplay.resume();
        }, 500))),
      (n.allowSlidePrev = r),
      (n.allowSlideNext = i),
      n.params.watchOverflow && s !== n.snapGrid && n.checkOverflow();
  }
  function ef(n) {
    const e = this;
    e.enabled &&
      (e.allowClick ||
        (e.params.preventClicks && n.preventDefault(),
        e.params.preventClicksPropagation &&
          e.animating &&
          (n.stopPropagation(), n.stopImmediatePropagation())));
  }
  function tf() {
    const n = this,
      { wrapperEl: e, rtlTranslate: t, enabled: i } = n;
    if (!i) return;
    (n.previousTranslate = n.translate),
      n.isHorizontal()
        ? (n.translate = -e.scrollLeft)
        : (n.translate = -e.scrollTop),
      n.translate === 0 && (n.translate = 0),
      n.updateActiveIndex(),
      n.updateSlidesClasses();
    let r;
    const s = n.maxTranslate() - n.minTranslate();
    s === 0 ? (r = 0) : (r = (n.translate - n.minTranslate()) / s),
      r !== n.progress && n.updateProgress(t ? -n.translate : n.translate),
      n.emit("setTranslate", n.translate, !1);
  }
  function rf(n) {
    const e = this;
    mn(e, n.target),
      !(
        e.params.cssMode ||
        (e.params.slidesPerView !== "auto" && !e.params.autoHeight)
      ) && e.update();
  }
  function sf() {
    const n = this;
    n.documentTouchHandlerProceeded ||
      ((n.documentTouchHandlerProceeded = !0),
      n.params.touchReleaseOnEdges && (n.el.style.touchAction = "auto"));
  }
  const ac = (n, e) => {
    const t = Ve(),
      { params: i, el: r, wrapperEl: s, device: o } = n,
      a = !!i.nested,
      c = e === "on" ? "addEventListener" : "removeEventListener",
      l = e;
    !r ||
      typeof r == "string" ||
      (t[c]("touchstart", n.onDocumentTouchStart, { passive: !1, capture: a }),
      r[c]("touchstart", n.onTouchStart, { passive: !1 }),
      r[c]("pointerdown", n.onTouchStart, { passive: !1 }),
      t[c]("touchmove", n.onTouchMove, { passive: !1, capture: a }),
      t[c]("pointermove", n.onTouchMove, { passive: !1, capture: a }),
      t[c]("touchend", n.onTouchEnd, { passive: !0 }),
      t[c]("pointerup", n.onTouchEnd, { passive: !0 }),
      t[c]("pointercancel", n.onTouchEnd, { passive: !0 }),
      t[c]("touchcancel", n.onTouchEnd, { passive: !0 }),
      t[c]("pointerout", n.onTouchEnd, { passive: !0 }),
      t[c]("pointerleave", n.onTouchEnd, { passive: !0 }),
      t[c]("contextmenu", n.onTouchEnd, { passive: !0 }),
      (i.preventClicks || i.preventClicksPropagation) &&
        r[c]("click", n.onClick, !0),
      i.cssMode && s[c]("scroll", n.onScroll),
      i.updateOnWindowResize
        ? n[l](
            o.ios || o.android
              ? "resize orientationchange observerUpdate"
              : "resize observerUpdate",
            nc,
            !0
          )
        : n[l]("observerUpdate", nc, !0),
      r[c]("load", n.onLoad, { capture: !0 }));
  };
  function nf() {
    const n = this,
      { params: e } = n;
    (n.onTouchStart = Zu.bind(n)),
      (n.onTouchMove = Qu.bind(n)),
      (n.onTouchEnd = Ju.bind(n)),
      (n.onDocumentTouchStart = sf.bind(n)),
      e.cssMode && (n.onScroll = tf.bind(n)),
      (n.onClick = ef.bind(n)),
      (n.onLoad = rf.bind(n)),
      ac(n, "on");
  }
  function af() {
    ac(this, "off");
  }
  var of = { attachEvents: nf, detachEvents: af };
  const oc = (n, e) => n.grid && e.grid && e.grid.rows > 1;
  function lf() {
    const n = this,
      { realIndex: e, initialized: t, params: i, el: r } = n,
      s = i.breakpoints;
    if (!s || (s && Object.keys(s).length === 0)) return;
    const o = Ve(),
      a =
        i.breakpointsBase === "window" || !i.breakpointsBase
          ? i.breakpointsBase
          : "container",
      c =
        ["window", "container"].includes(i.breakpointsBase) ||
        !i.breakpointsBase
          ? n.el
          : o.querySelector(i.breakpointsBase),
      l = n.getBreakpoint(s, a, c);
    if (!l || n.currentBreakpoint === l) return;
    const h = (l in s ? s[l] : void 0) || n.originalParams,
      m = oc(n, i),
      p = oc(n, h),
      f = n.params.grabCursor,
      u = h.grabCursor,
      g = i.enabled;
    m && !p
      ? (r.classList.remove(
          `${i.containerModifierClass}grid`,
          `${i.containerModifierClass}grid-column`
        ),
        n.emitContainerClasses())
      : !m &&
        p &&
        (r.classList.add(`${i.containerModifierClass}grid`),
        ((h.grid.fill && h.grid.fill === "column") ||
          (!h.grid.fill && i.grid.fill === "column")) &&
          r.classList.add(`${i.containerModifierClass}grid-column`),
        n.emitContainerClasses()),
      f && !u ? n.unsetGrabCursor() : !f && u && n.setGrabCursor(),
      ["navigation", "pagination", "scrollbar"].forEach((M) => {
        if (typeof h[M] > "u") return;
        const x = i[M] && i[M].enabled,
          C = h[M] && h[M].enabled;
        x && !C && n[M].disable(), !x && C && n[M].enable();
      });
    const w = h.direction && h.direction !== i.direction,
      v = i.loop && (h.slidesPerView !== i.slidesPerView || w),
      _ = i.loop;
    w && t && n.changeDirection(), It(n.params, h);
    const y = n.params.enabled,
      b = n.params.loop;
    Object.assign(n, {
      allowTouchMove: n.params.allowTouchMove,
      allowSlideNext: n.params.allowSlideNext,
      allowSlidePrev: n.params.allowSlidePrev,
    }),
      g && !y ? n.disable() : !g && y && n.enable(),
      (n.currentBreakpoint = l),
      n.emit("_beforeBreakpoint", h),
      t &&
        (v
          ? (n.loopDestroy(), n.loopCreate(e), n.updateSlides())
          : !_ && b
          ? (n.loopCreate(e), n.updateSlides())
          : _ && !b && n.loopDestroy()),
      n.emit("breakpoint", h);
  }
  function cf(n, e, t) {
    if ((e === void 0 && (e = "window"), !n || (e === "container" && !t)))
      return;
    let i = !1;
    const r = we(),
      s = e === "window" ? r.innerHeight : t.clientHeight,
      o = Object.keys(n).map((a) => {
        if (typeof a == "string" && a.indexOf("@") === 0) {
          const c = parseFloat(a.substr(1));
          return { value: s * c, point: a };
        }
        return { value: a, point: a };
      });
    o.sort((a, c) => parseInt(a.value, 10) - parseInt(c.value, 10));
    for (let a = 0; a < o.length; a += 1) {
      const { point: c, value: l } = o[a];
      e === "window"
        ? r.matchMedia(`(min-width: ${l}px)`).matches && (i = c)
        : l <= t.clientWidth && (i = c);
    }
    return i || "max";
  }
  var df = { setBreakpoint: lf, getBreakpoint: cf };
  function uf(n, e) {
    const t = [];
    return (
      n.forEach((i) => {
        typeof i == "object"
          ? Object.keys(i).forEach((r) => {
              i[r] && t.push(e + r);
            })
          : typeof i == "string" && t.push(e + i);
      }),
      t
    );
  }
  function ff() {
    const n = this,
      { classNames: e, params: t, rtl: i, el: r, device: s } = n,
      o = uf(
        [
          "initialized",
          t.direction,
          { "free-mode": n.params.freeMode && t.freeMode.enabled },
          { autoheight: t.autoHeight },
          { rtl: i },
          { grid: t.grid && t.grid.rows > 1 },
          {
            "grid-column":
              t.grid && t.grid.rows > 1 && t.grid.fill === "column",
          },
          { android: s.android },
          { ios: s.ios },
          { "css-mode": t.cssMode },
          { centered: t.cssMode && t.centeredSlides },
          { "watch-progress": t.watchSlidesProgress },
        ],
        t.containerModifierClass
      );
    e.push(...o), r.classList.add(...e), n.emitContainerClasses();
  }
  function pf() {
    const n = this,
      { el: e, classNames: t } = n;
    !e ||
      typeof e == "string" ||
      (e.classList.remove(...t), n.emitContainerClasses());
  }
  var hf = { addClasses: ff, removeClasses: pf };
  function mf() {
    const n = this,
      { isLocked: e, params: t } = n,
      { slidesOffsetBefore: i } = t;
    if (i) {
      const r = n.slides.length - 1,
        s = n.slidesGrid[r] + n.slidesSizesGrid[r] + i * 2;
      n.isLocked = n.size > s;
    } else n.isLocked = n.snapGrid.length === 1;
    t.allowSlideNext === !0 && (n.allowSlideNext = !n.isLocked),
      t.allowSlidePrev === !0 && (n.allowSlidePrev = !n.isLocked),
      e && e !== n.isLocked && (n.isEnd = !1),
      e !== n.isLocked && n.emit(n.isLocked ? "lock" : "unlock");
  }
  var gf = { checkOverflow: mf },
    lc = {
      init: !0,
      direction: "horizontal",
      oneWayMovement: !1,
      swiperElementNodeName: "SWIPER-CONTAINER",
      touchEventsTarget: "wrapper",
      initialSlide: 0,
      speed: 300,
      cssMode: !1,
      updateOnWindowResize: !0,
      resizeObserver: !0,
      nested: !1,
      createElements: !1,
      eventsPrefix: "swiper",
      enabled: !0,
      focusableElements:
        "input, select, option, textarea, button, video, label",
      width: null,
      height: null,
      preventInteractionOnTransition: !1,
      userAgent: null,
      url: null,
      edgeSwipeDetection: !1,
      edgeSwipeThreshold: 20,
      autoHeight: !1,
      setWrapperSize: !1,
      virtualTranslate: !1,
      effect: "slide",
      breakpoints: void 0,
      breakpointsBase: "window",
      spaceBetween: 0,
      slidesPerView: 1,
      slidesPerGroup: 1,
      slidesPerGroupSkip: 0,
      slidesPerGroupAuto: !1,
      centeredSlides: !1,
      centeredSlidesBounds: !1,
      slidesOffsetBefore: 0,
      slidesOffsetAfter: 0,
      normalizeSlideIndex: !0,
      centerInsufficientSlides: !1,
      watchOverflow: !0,
      roundLengths: !1,
      touchRatio: 1,
      touchAngle: 45,
      simulateTouch: !0,
      shortSwipes: !0,
      longSwipes: !0,
      longSwipesRatio: 0.5,
      longSwipesMs: 300,
      followFinger: !0,
      allowTouchMove: !0,
      threshold: 5,
      touchMoveStopPropagation: !1,
      touchStartPreventDefault: !0,
      touchStartForcePreventDefault: !1,
      touchReleaseOnEdges: !1,
      uniqueNavElements: !0,
      resistance: !0,
      resistanceRatio: 0.85,
      watchSlidesProgress: !1,
      grabCursor: !1,
      preventClicks: !0,
      preventClicksPropagation: !0,
      slideToClickedSlide: !1,
      loop: !1,
      loopAddBlankSlides: !0,
      loopAdditionalSlides: 0,
      loopPreventsSliding: !0,
      rewind: !1,
      allowSlidePrev: !0,
      allowSlideNext: !0,
      swipeHandler: null,
      noSwiping: !0,
      noSwipingClass: "swiper-no-swiping",
      noSwipingSelector: null,
      passiveListeners: !0,
      maxBackfaceHiddenSlides: 10,
      containerModifierClass: "swiper-",
      slideClass: "swiper-slide",
      slideBlankClass: "swiper-slide-blank",
      slideActiveClass: "swiper-slide-active",
      slideVisibleClass: "swiper-slide-visible",
      slideFullyVisibleClass: "swiper-slide-fully-visible",
      slideNextClass: "swiper-slide-next",
      slidePrevClass: "swiper-slide-prev",
      wrapperClass: "swiper-wrapper",
      lazyPreloaderClass: "swiper-lazy-preloader",
      lazyPreloadPrevNext: 0,
      runCallbacksOnInit: !0,
      _emitClasses: !1,
    };
  function vf(n, e) {
    return function (i) {
      i === void 0 && (i = {});
      const r = Object.keys(i)[0],
        s = i[r];
      if (typeof s != "object" || s === null) {
        It(e, i);
        return;
      }
      if (
        (n[r] === !0 && (n[r] = { enabled: !0 }),
        r === "navigation" &&
          n[r] &&
          n[r].enabled &&
          !n[r].prevEl &&
          !n[r].nextEl &&
          (n[r].auto = !0),
        ["pagination", "scrollbar"].indexOf(r) >= 0 &&
          n[r] &&
          n[r].enabled &&
          !n[r].el &&
          (n[r].auto = !0),
        !(r in n && "enabled" in s))
      ) {
        It(e, i);
        return;
      }
      typeof n[r] == "object" && !("enabled" in n[r]) && (n[r].enabled = !0),
        n[r] || (n[r] = { enabled: !1 }),
        It(e, i);
    };
  }
  const Na = {
      eventsEmitter: pu,
      update: Tu,
      translate: ku,
      transition: Iu,
      slide: Xu,
      loop: qu,
      grabCursor: ju,
      events: of,
      breakpoints: df,
      checkOverflow: gf,
      classes: hf,
    },
    Xa = {};
  class xt {
    constructor() {
      let e, t;
      for (var i = arguments.length, r = new Array(i), s = 0; s < i; s++)
        r[s] = arguments[s];
      r.length === 1 &&
      r[0].constructor &&
      Object.prototype.toString.call(r[0]).slice(8, -1) === "Object"
        ? (t = r[0])
        : ([e, t] = r),
        t || (t = {}),
        (t = It({}, t)),
        e && !t.el && (t.el = e);
      const o = Ve();
      if (
        t.el &&
        typeof t.el == "string" &&
        o.querySelectorAll(t.el).length > 1
      ) {
        const d = [];
        return (
          o.querySelectorAll(t.el).forEach((h) => {
            const m = It({}, t, { el: h });
            d.push(new xt(m));
          }),
          d
        );
      }
      const a = this;
      (a.__swiper__ = !0),
        (a.support = Jl()),
        (a.device = ec({ userAgent: t.userAgent })),
        (a.browser = tc()),
        (a.eventsListeners = {}),
        (a.eventsAnyListeners = []),
        (a.modules = [...a.__modules__]),
        t.modules && Array.isArray(t.modules) && a.modules.push(...t.modules);
      const c = {};
      a.modules.forEach((d) => {
        d({
          params: t,
          swiper: a,
          extendParams: vf(t, c),
          on: a.on.bind(a),
          once: a.once.bind(a),
          off: a.off.bind(a),
          emit: a.emit.bind(a),
        });
      });
      const l = It({}, lc, c);
      return (
        (a.params = It({}, l, Xa, t)),
        (a.originalParams = It({}, a.params)),
        (a.passedParams = It({}, t)),
        a.params &&
          a.params.on &&
          Object.keys(a.params.on).forEach((d) => {
            a.on(d, a.params.on[d]);
          }),
        a.params && a.params.onAny && a.onAny(a.params.onAny),
        Object.assign(a, {
          enabled: a.params.enabled,
          el: e,
          classNames: [],
          slides: [],
          slidesGrid: [],
          snapGrid: [],
          slidesSizesGrid: [],
          isHorizontal() {
            return a.params.direction === "horizontal";
          },
          isVertical() {
            return a.params.direction === "vertical";
          },
          activeIndex: 0,
          realIndex: 0,
          isBeginning: !0,
          isEnd: !1,
          translate: 0,
          previousTranslate: 0,
          progress: 0,
          velocity: 0,
          animating: !1,
          cssOverflowAdjustment() {
            return Math.trunc(this.translate / 2 ** 23) * 2 ** 23;
          },
          allowSlideNext: a.params.allowSlideNext,
          allowSlidePrev: a.params.allowSlidePrev,
          touchEventsData: {
            isTouched: void 0,
            isMoved: void 0,
            allowTouchCallbacks: void 0,
            touchStartTime: void 0,
            isScrolling: void 0,
            currentTranslate: void 0,
            startTranslate: void 0,
            allowThresholdMove: void 0,
            focusableElements: a.params.focusableElements,
            lastClickTime: 0,
            clickTimeout: void 0,
            velocities: [],
            allowMomentumBounce: void 0,
            startMoving: void 0,
            pointerId: null,
            touchId: null,
          },
          allowClick: !0,
          allowTouchMove: a.params.allowTouchMove,
          touches: { startX: 0, startY: 0, currentX: 0, currentY: 0, diff: 0 },
          imagesToLoad: [],
          imagesLoaded: 0,
        }),
        a.emit("_swiper"),
        a.params.init && a.init(),
        a
      );
    }
    getDirectionLabel(e) {
      return this.isHorizontal()
        ? e
        : {
            width: "height",
            "margin-top": "margin-left",
            "margin-bottom ": "margin-right",
            "margin-left": "margin-top",
            "margin-right": "margin-bottom",
            "padding-left": "padding-top",
            "padding-right": "padding-bottom",
            marginRight: "marginBottom",
          }[e];
    }
    getSlideIndex(e) {
      const { slidesEl: t, params: i } = this,
        r = Ke(t, `.${i.slideClass}, swiper-slide`),
        s = ys(r[0]);
      return ys(e) - s;
    }
    getSlideIndexByData(e) {
      return this.getSlideIndex(
        this.slides.find(
          (t) => t.getAttribute("data-swiper-slide-index") * 1 === e
        )
      );
    }
    getSlideIndexWhenGrid(e) {
      return (
        this.grid &&
          this.params.grid &&
          this.params.grid.rows > 1 &&
          (this.params.grid.fill === "column"
            ? (e = Math.floor(e / this.params.grid.rows))
            : this.params.grid.fill === "row" &&
              (e = e % Math.ceil(this.slides.length / this.params.grid.rows))),
        e
      );
    }
    recalcSlides() {
      const e = this,
        { slidesEl: t, params: i } = e;
      e.slides = Ke(t, `.${i.slideClass}, swiper-slide`);
    }
    enable() {
      const e = this;
      e.enabled ||
        ((e.enabled = !0),
        e.params.grabCursor && e.setGrabCursor(),
        e.emit("enable"));
    }
    disable() {
      const e = this;
      e.enabled &&
        ((e.enabled = !1),
        e.params.grabCursor && e.unsetGrabCursor(),
        e.emit("disable"));
    }
    setProgress(e, t) {
      const i = this;
      e = Math.min(Math.max(e, 0), 1);
      const r = i.minTranslate(),
        o = (i.maxTranslate() - r) * e + r;
      i.translateTo(o, typeof t > "u" ? 0 : t),
        i.updateActiveIndex(),
        i.updateSlidesClasses();
    }
    emitContainerClasses() {
      const e = this;
      if (!e.params._emitClasses || !e.el) return;
      const t = e.el.className
        .split(" ")
        .filter(
          (i) =>
            i.indexOf("swiper") === 0 ||
            i.indexOf(e.params.containerModifierClass) === 0
        );
      e.emit("_containerClasses", t.join(" "));
    }
    getSlideClasses(e) {
      const t = this;
      return t.destroyed
        ? ""
        : e.className
            .split(" ")
            .filter(
              (i) =>
                i.indexOf("swiper-slide") === 0 ||
                i.indexOf(t.params.slideClass) === 0
            )
            .join(" ");
    }
    emitSlidesClasses() {
      const e = this;
      if (!e.params._emitClasses || !e.el) return;
      const t = [];
      e.slides.forEach((i) => {
        const r = e.getSlideClasses(i);
        t.push({ slideEl: i, classNames: r }), e.emit("_slideClass", i, r);
      }),
        e.emit("_slideClasses", t);
    }
    slidesPerViewDynamic(e, t) {
      e === void 0 && (e = "current"), t === void 0 && (t = !1);
      const i = this,
        {
          params: r,
          slides: s,
          slidesGrid: o,
          slidesSizesGrid: a,
          size: c,
          activeIndex: l,
        } = i;
      let d = 1;
      if (typeof r.slidesPerView == "number") return r.slidesPerView;
      if (r.centeredSlides) {
        let h = s[l] ? Math.ceil(s[l].swiperSlideSize) : 0,
          m;
        for (let p = l + 1; p < s.length; p += 1)
          s[p] &&
            !m &&
            ((h += Math.ceil(s[p].swiperSlideSize)),
            (d += 1),
            h > c && (m = !0));
        for (let p = l - 1; p >= 0; p -= 1)
          s[p] &&
            !m &&
            ((h += s[p].swiperSlideSize), (d += 1), h > c && (m = !0));
      } else if (e === "current")
        for (let h = l + 1; h < s.length; h += 1)
          (t ? o[h] + a[h] - o[l] < c : o[h] - o[l] < c) && (d += 1);
      else for (let h = l - 1; h >= 0; h -= 1) o[l] - o[h] < c && (d += 1);
      return d;
    }
    update() {
      const e = this;
      if (!e || e.destroyed) return;
      const { snapGrid: t, params: i } = e;
      i.breakpoints && e.setBreakpoint(),
        [...e.el.querySelectorAll('[loading="lazy"]')].forEach((o) => {
          o.complete && mn(e, o);
        }),
        e.updateSize(),
        e.updateSlides(),
        e.updateProgress(),
        e.updateSlidesClasses();
      function r() {
        const o = e.rtlTranslate ? e.translate * -1 : e.translate,
          a = Math.min(Math.max(o, e.maxTranslate()), e.minTranslate());
        e.setTranslate(a), e.updateActiveIndex(), e.updateSlidesClasses();
      }
      let s;
      if (i.freeMode && i.freeMode.enabled && !i.cssMode)
        r(), i.autoHeight && e.updateAutoHeight();
      else {
        if (
          (i.slidesPerView === "auto" || i.slidesPerView > 1) &&
          e.isEnd &&
          !i.centeredSlides
        ) {
          const o =
            e.virtual && i.virtual.enabled ? e.virtual.slides : e.slides;
          s = e.slideTo(o.length - 1, 0, !1, !0);
        } else s = e.slideTo(e.activeIndex, 0, !1, !0);
        s || r();
      }
      i.watchOverflow && t !== e.snapGrid && e.checkOverflow(),
        e.emit("update");
    }
    changeDirection(e, t) {
      t === void 0 && (t = !0);
      const i = this,
        r = i.params.direction;
      return (
        e || (e = r === "horizontal" ? "vertical" : "horizontal"),
        e === r ||
          (e !== "horizontal" && e !== "vertical") ||
          (i.el.classList.remove(`${i.params.containerModifierClass}${r}`),
          i.el.classList.add(`${i.params.containerModifierClass}${e}`),
          i.emitContainerClasses(),
          (i.params.direction = e),
          i.slides.forEach((s) => {
            e === "vertical" ? (s.style.width = "") : (s.style.height = "");
          }),
          i.emit("changeDirection"),
          t && i.update()),
        i
      );
    }
    changeLanguageDirection(e) {
      const t = this;
      (t.rtl && e === "rtl") ||
        (!t.rtl && e === "ltr") ||
        ((t.rtl = e === "rtl"),
        (t.rtlTranslate = t.params.direction === "horizontal" && t.rtl),
        t.rtl
          ? (t.el.classList.add(`${t.params.containerModifierClass}rtl`),
            (t.el.dir = "rtl"))
          : (t.el.classList.remove(`${t.params.containerModifierClass}rtl`),
            (t.el.dir = "ltr")),
        t.update());
    }
    mount(e) {
      const t = this;
      if (t.mounted) return !0;
      let i = e || t.params.el;
      if ((typeof i == "string" && (i = document.querySelector(i)), !i))
        return !1;
      (i.swiper = t),
        i.parentNode &&
          i.parentNode.host &&
          i.parentNode.host.nodeName ===
            t.params.swiperElementNodeName.toUpperCase() &&
          (t.isElement = !0);
      const r = () =>
        `.${(t.params.wrapperClass || "").trim().split(" ").join(".")}`;
      let o =
        i && i.shadowRoot && i.shadowRoot.querySelector
          ? i.shadowRoot.querySelector(r())
          : Ke(i, r())[0];
      return (
        !o &&
          t.params.createElements &&
          ((o = zt("div", t.params.wrapperClass)),
          i.append(o),
          Ke(i, `.${t.params.slideClass}`).forEach((a) => {
            o.append(a);
          })),
        Object.assign(t, {
          el: i,
          wrapperEl: o,
          slidesEl:
            t.isElement && !i.parentNode.host.slideSlots
              ? i.parentNode.host
              : o,
          hostEl: t.isElement ? i.parentNode.host : i,
          mounted: !0,
          rtl: i.dir.toLowerCase() === "rtl" || Bi(i, "direction") === "rtl",
          rtlTranslate:
            t.params.direction === "horizontal" &&
            (i.dir.toLowerCase() === "rtl" || Bi(i, "direction") === "rtl"),
          wrongRTL: Bi(o, "display") === "-webkit-box",
        }),
        !0
      );
    }
    init(e) {
      const t = this;
      if (t.initialized || t.mount(e) === !1) return t;
      t.emit("beforeInit"),
        t.params.breakpoints && t.setBreakpoint(),
        t.addClasses(),
        t.updateSize(),
        t.updateSlides(),
        t.params.watchOverflow && t.checkOverflow(),
        t.params.grabCursor && t.enabled && t.setGrabCursor(),
        t.params.loop && t.virtual && t.params.virtual.enabled
          ? t.slideTo(
              t.params.initialSlide + t.virtual.slidesBefore,
              0,
              t.params.runCallbacksOnInit,
              !1,
              !0
            )
          : t.slideTo(
              t.params.initialSlide,
              0,
              t.params.runCallbacksOnInit,
              !1,
              !0
            ),
        t.params.loop && t.loopCreate(void 0, !0),
        t.attachEvents();
      const r = [...t.el.querySelectorAll('[loading="lazy"]')];
      return (
        t.isElement && r.push(...t.hostEl.querySelectorAll('[loading="lazy"]')),
        r.forEach((s) => {
          s.complete
            ? mn(t, s)
            : s.addEventListener("load", (o) => {
                mn(t, o.target);
              });
        }),
        Ya(t),
        (t.initialized = !0),
        Ya(t),
        t.emit("init"),
        t.emit("afterInit"),
        t
      );
    }
    destroy(e, t) {
      e === void 0 && (e = !0), t === void 0 && (t = !0);
      const i = this,
        { params: r, el: s, wrapperEl: o, slides: a } = i;
      return (
        typeof i.params > "u" ||
          i.destroyed ||
          (i.emit("beforeDestroy"),
          (i.initialized = !1),
          i.detachEvents(),
          r.loop && i.loopDestroy(),
          t &&
            (i.removeClasses(),
            s && typeof s != "string" && s.removeAttribute("style"),
            o && o.removeAttribute("style"),
            a &&
              a.length &&
              a.forEach((c) => {
                c.classList.remove(
                  r.slideVisibleClass,
                  r.slideFullyVisibleClass,
                  r.slideActiveClass,
                  r.slideNextClass,
                  r.slidePrevClass
                ),
                  c.removeAttribute("style"),
                  c.removeAttribute("data-swiper-slide-index");
              })),
          i.emit("destroy"),
          Object.keys(i.eventsListeners).forEach((c) => {
            i.off(c);
          }),
          e !== !1 &&
            (i.el && typeof i.el != "string" && (i.el.swiper = null), tu(i)),
          (i.destroyed = !0)),
        null
      );
    }
    static extendDefaults(e) {
      It(Xa, e);
    }
    static get extendedDefaults() {
      return Xa;
    }
    static get defaults() {
      return lc;
    }
    static installModule(e) {
      xt.prototype.__modules__ || (xt.prototype.__modules__ = []);
      const t = xt.prototype.__modules__;
      typeof e == "function" && t.indexOf(e) < 0 && t.push(e);
    }
    static use(e) {
      return Array.isArray(e)
        ? (e.forEach((t) => xt.installModule(t)), xt)
        : (xt.installModule(e), xt);
    }
  }
  Object.keys(Na).forEach((n) => {
    Object.keys(Na[n]).forEach((e) => {
      xt.prototype[e] = Na[n][e];
    });
  }),
    xt.use([uu, fu]);
  function _f(n) {
    let { swiper: e, extendParams: t, on: i, emit: r } = n;
    t({
      virtual: {
        enabled: !1,
        slides: [],
        cache: !0,
        renderSlide: null,
        renderExternal: null,
        renderExternalUpdate: !0,
        addSlidesBefore: 0,
        addSlidesAfter: 0,
      },
    });
    let s;
    const o = Ve();
    e.virtual = {
      cache: {},
      from: void 0,
      to: void 0,
      slides: [],
      offset: 0,
      slidesGrid: [],
    };
    const a = o.createElement("div");
    function c(f, u) {
      const g = e.params.virtual;
      if (g.cache && e.virtual.cache[u]) return e.virtual.cache[u];
      let w;
      return (
        g.renderSlide
          ? ((w = g.renderSlide.call(e, f, u)),
            typeof w == "string" && (_i(a, w), (w = a.children[0])))
          : e.isElement
          ? (w = zt("swiper-slide"))
          : (w = zt("div", e.params.slideClass)),
        w.setAttribute("data-swiper-slide-index", u),
        g.renderSlide || _i(w, f),
        g.cache && (e.virtual.cache[u] = w),
        w
      );
    }
    function l(f, u, g) {
      const {
        slidesPerView: w,
        slidesPerGroup: v,
        centeredSlides: _,
        loop: y,
        initialSlide: b,
      } = e.params;
      if (u && !y && b > 0) return;
      const { addSlidesBefore: M, addSlidesAfter: x } = e.params.virtual,
        { from: C, to: S, slides: T, slidesGrid: L, offset: P } = e.virtual;
      e.params.cssMode || e.updateActiveIndex();
      const O = typeof g > "u" ? e.activeIndex || 0 : g;
      let D;
      e.rtlTranslate ? (D = "right") : (D = e.isHorizontal() ? "left" : "top");
      let z, R;
      _
        ? ((z = Math.floor(w / 2) + v + x), (R = Math.floor(w / 2) + v + M))
        : ((z = w + (v - 1) + x), (R = (y ? w : v) + M));
      let A = O - R,
        k = O + z;
      y || ((A = Math.max(A, 0)), (k = Math.min(k, T.length - 1)));
      let F = (e.slidesGrid[A] || 0) - (e.slidesGrid[0] || 0);
      y && O >= R
        ? ((A -= R), _ || (F += e.slidesGrid[0]))
        : y && O < R && ((A = -R), _ && (F += e.slidesGrid[0])),
        Object.assign(e.virtual, {
          from: A,
          to: k,
          offset: F,
          slidesGrid: e.slidesGrid,
          slidesBefore: R,
          slidesAfter: z,
        });
      function E() {
        e.updateSlides(),
          e.updateProgress(),
          e.updateSlidesClasses(),
          r("virtualUpdate");
      }
      if (C === A && S === k && !f) {
        e.slidesGrid !== L &&
          F !== P &&
          e.slides.forEach(($) => {
            $.style[D] = `${F - Math.abs(e.cssOverflowAdjustment())}px`;
          }),
          e.updateProgress(),
          r("virtualUpdate");
        return;
      }
      if (e.params.virtual.renderExternal) {
        e.params.virtual.renderExternal.call(e, {
          offset: F,
          from: A,
          to: k,
          slides: (function () {
            const Y = [];
            for (let G = A; G <= k; G += 1) Y.push(T[G]);
            return Y;
          })(),
        }),
          e.params.virtual.renderExternalUpdate ? E() : r("virtualUpdate");
        return;
      }
      const V = [],
        ae = [],
        Ce = ($) => {
          let Y = $;
          return (
            $ < 0 ? (Y = T.length + $) : Y >= T.length && (Y = Y - T.length), Y
          );
        };
      if (f)
        e.slides
          .filter(($) => $.matches(`.${e.params.slideClass}, swiper-slide`))
          .forEach(($) => {
            $.remove();
          });
      else
        for (let $ = C; $ <= S; $ += 1)
          if ($ < A || $ > k) {
            const Y = Ce($);
            e.slides
              .filter((G) =>
                G.matches(
                  `.${e.params.slideClass}[data-swiper-slide-index="${Y}"], swiper-slide[data-swiper-slide-index="${Y}"]`
                )
              )
              .forEach((G) => {
                G.remove();
              });
          }
      const de = y ? -T.length : 0,
        B = y ? T.length * 2 : T.length;
      for (let $ = de; $ < B; $ += 1)
        if ($ >= A && $ <= k) {
          const Y = Ce($);
          typeof S > "u" || f
            ? ae.push(Y)
            : ($ > S && ae.push(Y), $ < C && V.push(Y));
        }
      if (
        (ae.forEach(($) => {
          e.slidesEl.append(c(T[$], $));
        }),
        y)
      )
        for (let $ = V.length - 1; $ >= 0; $ -= 1) {
          const Y = V[$];
          e.slidesEl.prepend(c(T[Y], Y));
        }
      else
        V.sort(($, Y) => Y - $),
          V.forEach(($) => {
            e.slidesEl.prepend(c(T[$], $));
          });
      Ke(e.slidesEl, ".swiper-slide, swiper-slide").forEach(($) => {
        $.style[D] = `${F - Math.abs(e.cssOverflowAdjustment())}px`;
      }),
        E();
    }
    function d(f) {
      if (typeof f == "object" && "length" in f)
        for (let u = 0; u < f.length; u += 1)
          f[u] && e.virtual.slides.push(f[u]);
      else e.virtual.slides.push(f);
      l(!0);
    }
    function h(f) {
      const u = e.activeIndex;
      let g = u + 1,
        w = 1;
      if (Array.isArray(f)) {
        for (let v = 0; v < f.length; v += 1)
          f[v] && e.virtual.slides.unshift(f[v]);
        (g = u + f.length), (w = f.length);
      } else e.virtual.slides.unshift(f);
      if (e.params.virtual.cache) {
        const v = e.virtual.cache,
          _ = {};
        Object.keys(v).forEach((y) => {
          const b = v[y],
            M = b.getAttribute("data-swiper-slide-index");
          M && b.setAttribute("data-swiper-slide-index", parseInt(M, 10) + w),
            (_[parseInt(y, 10) + w] = b);
        }),
          (e.virtual.cache = _);
      }
      l(!0), e.slideTo(g, 0);
    }
    function m(f) {
      if (typeof f > "u" || f === null) return;
      let u = e.activeIndex;
      if (Array.isArray(f))
        for (let g = f.length - 1; g >= 0; g -= 1)
          e.params.virtual.cache &&
            (delete e.virtual.cache[f[g]],
            Object.keys(e.virtual.cache).forEach((w) => {
              w > f &&
                ((e.virtual.cache[w - 1] = e.virtual.cache[w]),
                e.virtual.cache[w - 1].setAttribute(
                  "data-swiper-slide-index",
                  w - 1
                ),
                delete e.virtual.cache[w]);
            })),
            e.virtual.slides.splice(f[g], 1),
            f[g] < u && (u -= 1),
            (u = Math.max(u, 0));
      else
        e.params.virtual.cache &&
          (delete e.virtual.cache[f],
          Object.keys(e.virtual.cache).forEach((g) => {
            g > f &&
              ((e.virtual.cache[g - 1] = e.virtual.cache[g]),
              e.virtual.cache[g - 1].setAttribute(
                "data-swiper-slide-index",
                g - 1
              ),
              delete e.virtual.cache[g]);
          })),
          e.virtual.slides.splice(f, 1),
          f < u && (u -= 1),
          (u = Math.max(u, 0));
      l(!0), e.slideTo(u, 0);
    }
    function p() {
      (e.virtual.slides = []),
        e.params.virtual.cache && (e.virtual.cache = {}),
        l(!0),
        e.slideTo(0, 0);
    }
    i("beforeInit", () => {
      if (!e.params.virtual.enabled) return;
      let f;
      if (typeof e.passedParams.virtual.slides > "u") {
        const u = [...e.slidesEl.children].filter((g) =>
          g.matches(`.${e.params.slideClass}, swiper-slide`)
        );
        u &&
          u.length &&
          ((e.virtual.slides = [...u]),
          (f = !0),
          u.forEach((g, w) => {
            g.setAttribute("data-swiper-slide-index", w),
              (e.virtual.cache[w] = g),
              g.remove();
          }));
      }
      f || (e.virtual.slides = e.params.virtual.slides),
        e.classNames.push(`${e.params.containerModifierClass}virtual`),
        (e.params.watchSlidesProgress = !0),
        (e.originalParams.watchSlidesProgress = !0),
        l(!1, !0);
    }),
      i("setTranslate", () => {
        e.params.virtual.enabled &&
          (e.params.cssMode && !e._immediateVirtual
            ? (clearTimeout(s),
              (s = setTimeout(() => {
                l();
              }, 100)))
            : l());
      }),
      i("init update resize", () => {
        e.params.virtual.enabled &&
          e.params.cssMode &&
          ws(e.wrapperEl, "--swiper-virtual-size", `${e.virtualSize}px`);
      }),
      Object.assign(e.virtual, {
        appendSlide: d,
        prependSlide: h,
        removeSlide: m,
        removeAllSlides: p,
        update: l,
      });
  }
  function wf(n) {
    let { swiper: e, extendParams: t, on: i, emit: r } = n;
    const s = Ve(),
      o = we();
    (e.keyboard = { enabled: !1 }),
      t({ keyboard: { enabled: !1, onlyInViewport: !0, pageUpDown: !0 } });
    function a(d) {
      if (!e.enabled) return;
      const { rtlTranslate: h } = e;
      let m = d;
      m.originalEvent && (m = m.originalEvent);
      const p = m.keyCode || m.charCode,
        f = e.params.keyboard.pageUpDown,
        u = f && p === 33,
        g = f && p === 34,
        w = p === 37,
        v = p === 39,
        _ = p === 38,
        y = p === 40;
      if (
        (!e.allowSlideNext &&
          ((e.isHorizontal() && v) || (e.isVertical() && y) || g)) ||
        (!e.allowSlidePrev &&
          ((e.isHorizontal() && w) || (e.isVertical() && _) || u))
      )
        return !1;
      if (
        !(m.shiftKey || m.altKey || m.ctrlKey || m.metaKey) &&
        !(
          s.activeElement &&
          (s.activeElement.isContentEditable ||
            (s.activeElement.nodeName &&
              (s.activeElement.nodeName.toLowerCase() === "input" ||
                s.activeElement.nodeName.toLowerCase() === "textarea")))
        )
      ) {
        if (e.params.keyboard.onlyInViewport && (u || g || w || v || _ || y)) {
          let b = !1;
          if (
            or(e.el, `.${e.params.slideClass}, swiper-slide`).length > 0 &&
            or(e.el, `.${e.params.slideActiveClass}`).length === 0
          )
            return;
          const M = e.el,
            x = M.clientWidth,
            C = M.clientHeight,
            S = o.innerWidth,
            T = o.innerHeight,
            L = pn(M);
          h && (L.left -= M.scrollLeft);
          const P = [
            [L.left, L.top],
            [L.left + x, L.top],
            [L.left, L.top + C],
            [L.left + x, L.top + C],
          ];
          for (let O = 0; O < P.length; O += 1) {
            const D = P[O];
            if (D[0] >= 0 && D[0] <= S && D[1] >= 0 && D[1] <= T) {
              if (D[0] === 0 && D[1] === 0) continue;
              b = !0;
            }
          }
          if (!b) return;
        }
        e.isHorizontal()
          ? ((u || g || w || v) &&
              (m.preventDefault ? m.preventDefault() : (m.returnValue = !1)),
            (((g || v) && !h) || ((u || w) && h)) && e.slideNext(),
            (((u || w) && !h) || ((g || v) && h)) && e.slidePrev())
          : ((u || g || _ || y) &&
              (m.preventDefault ? m.preventDefault() : (m.returnValue = !1)),
            (g || y) && e.slideNext(),
            (u || _) && e.slidePrev()),
          r("keyPress", p);
      }
    }
    function c() {
      e.keyboard.enabled ||
        (s.addEventListener("keydown", a), (e.keyboard.enabled = !0));
    }
    function l() {
      e.keyboard.enabled &&
        (s.removeEventListener("keydown", a), (e.keyboard.enabled = !1));
    }
    i("init", () => {
      e.params.keyboard.enabled && c();
    }),
      i("destroy", () => {
        e.keyboard.enabled && l();
      }),
      Object.assign(e.keyboard, { enable: c, disable: l });
  }
  function yf(n) {
    let { swiper: e, extendParams: t, on: i, emit: r } = n;
    const s = we();
    t({
      mousewheel: {
        enabled: !1,
        releaseOnEdges: !1,
        invert: !1,
        forceToAxis: !1,
        sensitivity: 1,
        eventsTarget: "container",
        thresholdDelta: null,
        thresholdTime: null,
        noMousewheelClass: "swiper-no-mousewheel",
      },
    }),
      (e.mousewheel = { enabled: !1 });
    let o,
      a = qt(),
      c;
    const l = [];
    function d(_) {
      let x = 0,
        C = 0,
        S = 0,
        T = 0;
      return (
        "detail" in _ && (C = _.detail),
        "wheelDelta" in _ && (C = -_.wheelDelta / 120),
        "wheelDeltaY" in _ && (C = -_.wheelDeltaY / 120),
        "wheelDeltaX" in _ && (x = -_.wheelDeltaX / 120),
        "axis" in _ && _.axis === _.HORIZONTAL_AXIS && ((x = C), (C = 0)),
        (S = x * 10),
        (T = C * 10),
        "deltaY" in _ && (T = _.deltaY),
        "deltaX" in _ && (S = _.deltaX),
        _.shiftKey && !S && ((S = T), (T = 0)),
        (S || T) &&
          _.deltaMode &&
          (_.deltaMode === 1
            ? ((S *= 40), (T *= 40))
            : ((S *= 800), (T *= 800))),
        S && !x && (x = S < 1 ? -1 : 1),
        T && !C && (C = T < 1 ? -1 : 1),
        { spinX: x, spinY: C, pixelX: S, pixelY: T }
      );
    }
    function h() {
      e.enabled && (e.mouseEntered = !0);
    }
    function m() {
      e.enabled && (e.mouseEntered = !1);
    }
    function p(_) {
      return (e.params.mousewheel.thresholdDelta &&
        _.delta < e.params.mousewheel.thresholdDelta) ||
        (e.params.mousewheel.thresholdTime &&
          qt() - a < e.params.mousewheel.thresholdTime)
        ? !1
        : _.delta >= 6 && qt() - a < 60
        ? !0
        : (_.direction < 0
            ? (!e.isEnd || e.params.loop) &&
              !e.animating &&
              (e.slideNext(), r("scroll", _.raw))
            : (!e.isBeginning || e.params.loop) &&
              !e.animating &&
              (e.slidePrev(), r("scroll", _.raw)),
          (a = new s.Date().getTime()),
          !1);
    }
    function f(_) {
      const y = e.params.mousewheel;
      if (_.direction < 0) {
        if (e.isEnd && !e.params.loop && y.releaseOnEdges) return !0;
      } else if (e.isBeginning && !e.params.loop && y.releaseOnEdges) return !0;
      return !1;
    }
    function u(_) {
      let y = _,
        b = !0;
      if (
        !e.enabled ||
        _.target.closest(`.${e.params.mousewheel.noMousewheelClass}`)
      )
        return;
      const M = e.params.mousewheel;
      e.params.cssMode && y.preventDefault();
      let x = e.el;
      e.params.mousewheel.eventsTarget !== "container" &&
        (x = document.querySelector(e.params.mousewheel.eventsTarget));
      const C = x && x.contains(y.target);
      if (!e.mouseEntered && !C && !M.releaseOnEdges) return !0;
      y.originalEvent && (y = y.originalEvent);
      let S = 0;
      const T = e.rtlTranslate ? -1 : 1,
        L = d(y);
      if (M.forceToAxis)
        if (e.isHorizontal())
          if (Math.abs(L.pixelX) > Math.abs(L.pixelY)) S = -L.pixelX * T;
          else return !0;
        else if (Math.abs(L.pixelY) > Math.abs(L.pixelX)) S = -L.pixelY;
        else return !0;
      else
        S = Math.abs(L.pixelX) > Math.abs(L.pixelY) ? -L.pixelX * T : -L.pixelY;
      if (S === 0) return !0;
      M.invert && (S = -S);
      let P = e.getTranslate() + S * M.sensitivity;
      if (
        (P >= e.minTranslate() && (P = e.minTranslate()),
        P <= e.maxTranslate() && (P = e.maxTranslate()),
        (b = e.params.loop
          ? !0
          : !(P === e.minTranslate() || P === e.maxTranslate())),
        b && e.params.nested && y.stopPropagation(),
        !e.params.freeMode || !e.params.freeMode.enabled)
      ) {
        const O = {
          time: qt(),
          delta: Math.abs(S),
          direction: Math.sign(S),
          raw: _,
        };
        l.length >= 2 && l.shift();
        const D = l.length ? l[l.length - 1] : void 0;
        if (
          (l.push(O),
          D
            ? (O.direction !== D.direction ||
                O.delta > D.delta ||
                O.time > D.time + 150) &&
              p(O)
            : p(O),
          f(O))
        )
          return !0;
      } else {
        const O = { time: qt(), delta: Math.abs(S), direction: Math.sign(S) },
          D =
            c &&
            O.time < c.time + 500 &&
            O.delta <= c.delta &&
            O.direction === c.direction;
        if (!D) {
          c = void 0;
          let z = e.getTranslate() + S * M.sensitivity;
          const R = e.isBeginning,
            A = e.isEnd;
          if (
            (z >= e.minTranslate() && (z = e.minTranslate()),
            z <= e.maxTranslate() && (z = e.maxTranslate()),
            e.setTransition(0),
            e.setTranslate(z),
            e.updateProgress(),
            e.updateActiveIndex(),
            e.updateSlidesClasses(),
            ((!R && e.isBeginning) || (!A && e.isEnd)) &&
              e.updateSlidesClasses(),
            e.params.loop &&
              e.loopFix({
                direction: O.direction < 0 ? "next" : "prev",
                byMousewheel: !0,
              }),
            e.params.freeMode.sticky)
          ) {
            clearTimeout(o), (o = void 0), l.length >= 15 && l.shift();
            const k = l.length ? l[l.length - 1] : void 0,
              F = l[0];
            if (
              (l.push(O),
              k && (O.delta > k.delta || O.direction !== k.direction))
            )
              l.splice(0);
            else if (
              l.length >= 15 &&
              O.time - F.time < 500 &&
              F.delta - O.delta >= 1 &&
              O.delta <= 6
            ) {
              const E = S > 0 ? 0.8 : 0.2;
              (c = O),
                l.splice(0),
                (o = Dr(() => {
                  e.destroyed ||
                    !e.params ||
                    e.slideToClosest(e.params.speed, !0, void 0, E);
                }, 0));
            }
            o ||
              (o = Dr(() => {
                if (e.destroyed || !e.params) return;
                const E = 0.5;
                (c = O),
                  l.splice(0),
                  e.slideToClosest(e.params.speed, !0, void 0, E);
              }, 500));
          }
          if (
            (D || r("scroll", y),
            e.params.autoplay &&
              e.params.autoplay.disableOnInteraction &&
              e.autoplay.stop(),
            M.releaseOnEdges &&
              (z === e.minTranslate() || z === e.maxTranslate()))
          )
            return !0;
        }
      }
      return y.preventDefault ? y.preventDefault() : (y.returnValue = !1), !1;
    }
    function g(_) {
      let y = e.el;
      e.params.mousewheel.eventsTarget !== "container" &&
        (y = document.querySelector(e.params.mousewheel.eventsTarget)),
        y[_]("mouseenter", h),
        y[_]("mouseleave", m),
        y[_]("wheel", u);
    }
    function w() {
      return e.params.cssMode
        ? (e.wrapperEl.removeEventListener("wheel", u), !0)
        : e.mousewheel.enabled
        ? !1
        : (g("addEventListener"), (e.mousewheel.enabled = !0), !0);
    }
    function v() {
      return e.params.cssMode
        ? (e.wrapperEl.addEventListener(event, u), !0)
        : e.mousewheel.enabled
        ? (g("removeEventListener"), (e.mousewheel.enabled = !1), !0)
        : !1;
    }
    i("init", () => {
      !e.params.mousewheel.enabled && e.params.cssMode && v(),
        e.params.mousewheel.enabled && w();
    }),
      i("destroy", () => {
        e.params.cssMode && w(), e.mousewheel.enabled && v();
      }),
      Object.assign(e.mousewheel, { enable: w, disable: v });
  }
  function Ha(n, e, t, i) {
    return (
      n.params.createElements &&
        Object.keys(i).forEach((r) => {
          if (!t[r] && t.auto === !0) {
            let s = Ke(n.el, `.${i[r]}`)[0];
            s || ((s = zt("div", i[r])), (s.className = i[r]), n.el.append(s)),
              (t[r] = s),
              (e[r] = s);
          }
        }),
      t
    );
  }
  function bf(n) {
    let { swiper: e, extendParams: t, on: i, emit: r } = n;
    t({
      navigation: {
        nextEl: null,
        prevEl: null,
        hideOnClick: !1,
        disabledClass: "swiper-button-disabled",
        hiddenClass: "swiper-button-hidden",
        lockClass: "swiper-button-lock",
        navigationDisabledClass: "swiper-navigation-disabled",
      },
    }),
      (e.navigation = { nextEl: null, prevEl: null });
    function s(f) {
      let u;
      return f &&
        typeof f == "string" &&
        e.isElement &&
        ((u = e.el.querySelector(f) || e.hostEl.querySelector(f)), u)
        ? u
        : (f &&
            (typeof f == "string" && (u = [...document.querySelectorAll(f)]),
            e.params.uniqueNavElements &&
            typeof f == "string" &&
            u &&
            u.length > 1 &&
            e.el.querySelectorAll(f).length === 1
              ? (u = e.el.querySelector(f))
              : u && u.length === 1 && (u = u[0])),
          f && !u ? f : u);
    }
    function o(f, u) {
      const g = e.params.navigation;
      (f = ie(f)),
        f.forEach((w) => {
          w &&
            (w.classList[u ? "add" : "remove"](...g.disabledClass.split(" ")),
            w.tagName === "BUTTON" && (w.disabled = u),
            e.params.watchOverflow &&
              e.enabled &&
              w.classList[e.isLocked ? "add" : "remove"](g.lockClass));
        });
    }
    function a() {
      const { nextEl: f, prevEl: u } = e.navigation;
      if (e.params.loop) {
        o(u, !1), o(f, !1);
        return;
      }
      o(u, e.isBeginning && !e.params.rewind),
        o(f, e.isEnd && !e.params.rewind);
    }
    function c(f) {
      f.preventDefault(),
        !(e.isBeginning && !e.params.loop && !e.params.rewind) &&
          (e.slidePrev(), r("navigationPrev"));
    }
    function l(f) {
      f.preventDefault(),
        !(e.isEnd && !e.params.loop && !e.params.rewind) &&
          (e.slideNext(), r("navigationNext"));
    }
    function d() {
      const f = e.params.navigation;
      if (
        ((e.params.navigation = Ha(
          e,
          e.originalParams.navigation,
          e.params.navigation,
          { nextEl: "swiper-button-next", prevEl: "swiper-button-prev" }
        )),
        !(f.nextEl || f.prevEl))
      )
        return;
      let u = s(f.nextEl),
        g = s(f.prevEl);
      Object.assign(e.navigation, { nextEl: u, prevEl: g }),
        (u = ie(u)),
        (g = ie(g));
      const w = (v, _) => {
        v && v.addEventListener("click", _ === "next" ? l : c),
          !e.enabled && v && v.classList.add(...f.lockClass.split(" "));
      };
      u.forEach((v) => w(v, "next")), g.forEach((v) => w(v, "prev"));
    }
    function h() {
      let { nextEl: f, prevEl: u } = e.navigation;
      (f = ie(f)), (u = ie(u));
      const g = (w, v) => {
        w.removeEventListener("click", v === "next" ? l : c),
          w.classList.remove(...e.params.navigation.disabledClass.split(" "));
      };
      f.forEach((w) => g(w, "next")), u.forEach((w) => g(w, "prev"));
    }
    i("init", () => {
      e.params.navigation.enabled === !1 ? p() : (d(), a());
    }),
      i("toEdge fromEdge lock unlock", () => {
        a();
      }),
      i("destroy", () => {
        h();
      }),
      i("enable disable", () => {
        let { nextEl: f, prevEl: u } = e.navigation;
        if (((f = ie(f)), (u = ie(u)), e.enabled)) {
          a();
          return;
        }
        [...f, ...u]
          .filter((g) => !!g)
          .forEach((g) => g.classList.add(e.params.navigation.lockClass));
      }),
      i("click", (f, u) => {
        let { nextEl: g, prevEl: w } = e.navigation;
        (g = ie(g)), (w = ie(w));
        const v = u.target;
        let _ = w.includes(v) || g.includes(v);
        if (e.isElement && !_) {
          const y = u.path || (u.composedPath && u.composedPath());
          y && (_ = y.find((b) => g.includes(b) || w.includes(b)));
        }
        if (e.params.navigation.hideOnClick && !_) {
          if (
            e.pagination &&
            e.params.pagination &&
            e.params.pagination.clickable &&
            (e.pagination.el === v || e.pagination.el.contains(v))
          )
            return;
          let y;
          g.length
            ? (y = g[0].classList.contains(e.params.navigation.hiddenClass))
            : w.length &&
              (y = w[0].classList.contains(e.params.navigation.hiddenClass)),
            r(y === !0 ? "navigationShow" : "navigationHide"),
            [...g, ...w]
              .filter((b) => !!b)
              .forEach((b) =>
                b.classList.toggle(e.params.navigation.hiddenClass)
              );
        }
      });
    const m = () => {
        e.el.classList.remove(
          ...e.params.navigation.navigationDisabledClass.split(" ")
        ),
          d(),
          a();
      },
      p = () => {
        e.el.classList.add(
          ...e.params.navigation.navigationDisabledClass.split(" ")
        ),
          h();
      };
    Object.assign(e.navigation, {
      enable: m,
      disable: p,
      update: a,
      init: d,
      destroy: h,
    });
  }
  function wi(n) {
    return (
      n === void 0 && (n = ""),
      `.${n
        .trim()
        .replace(/([\.:!+\/()[\]])/g, "\\$1")
        .replace(/ /g, ".")}`
    );
  }
  function xf(n) {
    let { swiper: e, extendParams: t, on: i, emit: r } = n;
    const s = "swiper-pagination";
    t({
      pagination: {
        el: null,
        bulletElement: "span",
        clickable: !1,
        hideOnClick: !1,
        renderBullet: null,
        renderProgressbar: null,
        renderFraction: null,
        renderCustom: null,
        progressbarOpposite: !1,
        type: "bullets",
        dynamicBullets: !1,
        dynamicMainBullets: 1,
        formatFractionCurrent: (v) => v,
        formatFractionTotal: (v) => v,
        bulletClass: `${s}-bullet`,
        bulletActiveClass: `${s}-bullet-active`,
        modifierClass: `${s}-`,
        currentClass: `${s}-current`,
        totalClass: `${s}-total`,
        hiddenClass: `${s}-hidden`,
        progressbarFillClass: `${s}-progressbar-fill`,
        progressbarOppositeClass: `${s}-progressbar-opposite`,
        clickableClass: `${s}-clickable`,
        lockClass: `${s}-lock`,
        horizontalClass: `${s}-horizontal`,
        verticalClass: `${s}-vertical`,
        paginationDisabledClass: `${s}-disabled`,
      },
    }),
      (e.pagination = { el: null, bullets: [] });
    let o,
      a = 0;
    function c() {
      return (
        !e.params.pagination.el ||
        !e.pagination.el ||
        (Array.isArray(e.pagination.el) && e.pagination.el.length === 0)
      );
    }
    function l(v, _) {
      const { bulletActiveClass: y } = e.params.pagination;
      v &&
        ((v = v[`${_ === "prev" ? "previous" : "next"}ElementSibling`]),
        v &&
          (v.classList.add(`${y}-${_}`),
          (v = v[`${_ === "prev" ? "previous" : "next"}ElementSibling`]),
          v && v.classList.add(`${y}-${_}-${_}`)));
    }
    function d(v, _, y) {
      if (((v = v % y), (_ = _ % y), _ === v + 1)) return "next";
      if (_ === v - 1) return "previous";
    }
    function h(v) {
      const _ = v.target.closest(wi(e.params.pagination.bulletClass));
      if (!_) return;
      v.preventDefault();
      const y = ys(_) * e.params.slidesPerGroup;
      if (e.params.loop) {
        if (e.realIndex === y) return;
        const b = d(e.realIndex, y, e.slides.length);
        b === "next"
          ? e.slideNext()
          : b === "previous"
          ? e.slidePrev()
          : e.slideToLoop(y);
      } else e.slideTo(y);
    }
    function m() {
      const v = e.rtl,
        _ = e.params.pagination;
      if (c()) return;
      let y = e.pagination.el;
      y = ie(y);
      let b, M;
      const x =
          e.virtual && e.params.virtual.enabled
            ? e.virtual.slides.length
            : e.slides.length,
        C = e.params.loop
          ? Math.ceil(x / e.params.slidesPerGroup)
          : e.snapGrid.length;
      if (
        (e.params.loop
          ? ((M = e.previousRealIndex || 0),
            (b =
              e.params.slidesPerGroup > 1
                ? Math.floor(e.realIndex / e.params.slidesPerGroup)
                : e.realIndex))
          : typeof e.snapIndex < "u"
          ? ((b = e.snapIndex), (M = e.previousSnapIndex))
          : ((M = e.previousIndex || 0), (b = e.activeIndex || 0)),
        _.type === "bullets" &&
          e.pagination.bullets &&
          e.pagination.bullets.length > 0)
      ) {
        const S = e.pagination.bullets;
        let T, L, P;
        if (
          (_.dynamicBullets &&
            ((o = Ia(S[0], e.isHorizontal() ? "width" : "height")),
            y.forEach((O) => {
              O.style[e.isHorizontal() ? "width" : "height"] = `${
                o * (_.dynamicMainBullets + 4)
              }px`;
            }),
            _.dynamicMainBullets > 1 &&
              M !== void 0 &&
              ((a += b - (M || 0)),
              a > _.dynamicMainBullets - 1
                ? (a = _.dynamicMainBullets - 1)
                : a < 0 && (a = 0)),
            (T = Math.max(b - a, 0)),
            (L = T + (Math.min(S.length, _.dynamicMainBullets) - 1)),
            (P = (L + T) / 2)),
          S.forEach((O) => {
            const D = [
              ...[
                "",
                "-next",
                "-next-next",
                "-prev",
                "-prev-prev",
                "-main",
              ].map((z) => `${_.bulletActiveClass}${z}`),
            ]
              .map((z) =>
                typeof z == "string" && z.includes(" ") ? z.split(" ") : z
              )
              .flat();
            O.classList.remove(...D);
          }),
          y.length > 1)
        )
          S.forEach((O) => {
            const D = ys(O);
            D === b
              ? O.classList.add(..._.bulletActiveClass.split(" "))
              : e.isElement && O.setAttribute("part", "bullet"),
              _.dynamicBullets &&
                (D >= T &&
                  D <= L &&
                  O.classList.add(...`${_.bulletActiveClass}-main`.split(" ")),
                D === T && l(O, "prev"),
                D === L && l(O, "next"));
          });
        else {
          const O = S[b];
          if (
            (O && O.classList.add(..._.bulletActiveClass.split(" ")),
            e.isElement &&
              S.forEach((D, z) => {
                D.setAttribute("part", z === b ? "bullet-active" : "bullet");
              }),
            _.dynamicBullets)
          ) {
            const D = S[T],
              z = S[L];
            for (let R = T; R <= L; R += 1)
              S[R] &&
                S[R].classList.add(...`${_.bulletActiveClass}-main`.split(" "));
            l(D, "prev"), l(z, "next");
          }
        }
        if (_.dynamicBullets) {
          const O = Math.min(S.length, _.dynamicMainBullets + 4),
            D = (o * O - o) / 2 - P * o,
            z = v ? "right" : "left";
          S.forEach((R) => {
            R.style[e.isHorizontal() ? z : "top"] = `${D}px`;
          });
        }
      }
      y.forEach((S, T) => {
        if (
          (_.type === "fraction" &&
            (S.querySelectorAll(wi(_.currentClass)).forEach((L) => {
              L.textContent = _.formatFractionCurrent(b + 1);
            }),
            S.querySelectorAll(wi(_.totalClass)).forEach((L) => {
              L.textContent = _.formatFractionTotal(C);
            })),
          _.type === "progressbar")
        ) {
          let L;
          _.progressbarOpposite
            ? (L = e.isHorizontal() ? "vertical" : "horizontal")
            : (L = e.isHorizontal() ? "horizontal" : "vertical");
          const P = (b + 1) / C;
          let O = 1,
            D = 1;
          L === "horizontal" ? (O = P) : (D = P),
            S.querySelectorAll(wi(_.progressbarFillClass)).forEach((z) => {
              (z.style.transform = `translate3d(0,0,0) scaleX(${O}) scaleY(${D})`),
                (z.style.transitionDuration = `${e.params.speed}ms`);
            });
        }
        _.type === "custom" && _.renderCustom
          ? (_i(S, _.renderCustom(e, b + 1, C)),
            T === 0 && r("paginationRender", S))
          : (T === 0 && r("paginationRender", S), r("paginationUpdate", S)),
          e.params.watchOverflow &&
            e.enabled &&
            S.classList[e.isLocked ? "add" : "remove"](_.lockClass);
      });
    }
    function p() {
      const v = e.params.pagination;
      if (c()) return;
      const _ =
        e.virtual && e.params.virtual.enabled
          ? e.virtual.slides.length
          : e.grid && e.params.grid.rows > 1
          ? e.slides.length / Math.ceil(e.params.grid.rows)
          : e.slides.length;
      let y = e.pagination.el;
      y = ie(y);
      let b = "";
      if (v.type === "bullets") {
        let M = e.params.loop
          ? Math.ceil(_ / e.params.slidesPerGroup)
          : e.snapGrid.length;
        e.params.freeMode && e.params.freeMode.enabled && M > _ && (M = _);
        for (let x = 0; x < M; x += 1)
          v.renderBullet
            ? (b += v.renderBullet.call(e, x, v.bulletClass))
            : (b += `<${v.bulletElement} ${
                e.isElement ? 'part="bullet"' : ""
              } class="${v.bulletClass}"></${v.bulletElement}>`);
      }
      v.type === "fraction" &&
        (v.renderFraction
          ? (b = v.renderFraction.call(e, v.currentClass, v.totalClass))
          : (b = `<span class="${v.currentClass}"></span> / <span class="${v.totalClass}"></span>`)),
        v.type === "progressbar" &&
          (v.renderProgressbar
            ? (b = v.renderProgressbar.call(e, v.progressbarFillClass))
            : (b = `<span class="${v.progressbarFillClass}"></span>`)),
        (e.pagination.bullets = []),
        y.forEach((M) => {
          v.type !== "custom" && _i(M, b || ""),
            v.type === "bullets" &&
              e.pagination.bullets.push(
                ...M.querySelectorAll(wi(v.bulletClass))
              );
        }),
        v.type !== "custom" && r("paginationRender", y[0]);
    }
    function f() {
      e.params.pagination = Ha(
        e,
        e.originalParams.pagination,
        e.params.pagination,
        { el: "swiper-pagination" }
      );
      const v = e.params.pagination;
      if (!v.el) return;
      let _;
      typeof v.el == "string" && e.isElement && (_ = e.el.querySelector(v.el)),
        !_ &&
          typeof v.el == "string" &&
          (_ = [...document.querySelectorAll(v.el)]),
        _ || (_ = v.el),
        !(!_ || _.length === 0) &&
          (e.params.uniqueNavElements &&
            typeof v.el == "string" &&
            Array.isArray(_) &&
            _.length > 1 &&
            ((_ = [...e.el.querySelectorAll(v.el)]),
            _.length > 1 && (_ = _.find((y) => or(y, ".swiper")[0] === e.el))),
          Array.isArray(_) && _.length === 1 && (_ = _[0]),
          Object.assign(e.pagination, { el: _ }),
          (_ = ie(_)),
          _.forEach((y) => {
            v.type === "bullets" &&
              v.clickable &&
              y.classList.add(...(v.clickableClass || "").split(" ")),
              y.classList.add(v.modifierClass + v.type),
              y.classList.add(
                e.isHorizontal() ? v.horizontalClass : v.verticalClass
              ),
              v.type === "bullets" &&
                v.dynamicBullets &&
                (y.classList.add(`${v.modifierClass}${v.type}-dynamic`),
                (a = 0),
                v.dynamicMainBullets < 1 && (v.dynamicMainBullets = 1)),
              v.type === "progressbar" &&
                v.progressbarOpposite &&
                y.classList.add(v.progressbarOppositeClass),
              v.clickable && y.addEventListener("click", h),
              e.enabled || y.classList.add(v.lockClass);
          }));
    }
    function u() {
      const v = e.params.pagination;
      if (c()) return;
      let _ = e.pagination.el;
      _ &&
        ((_ = ie(_)),
        _.forEach((y) => {
          y.classList.remove(v.hiddenClass),
            y.classList.remove(v.modifierClass + v.type),
            y.classList.remove(
              e.isHorizontal() ? v.horizontalClass : v.verticalClass
            ),
            v.clickable &&
              (y.classList.remove(...(v.clickableClass || "").split(" ")),
              y.removeEventListener("click", h));
        })),
        e.pagination.bullets &&
          e.pagination.bullets.forEach((y) =>
            y.classList.remove(...v.bulletActiveClass.split(" "))
          );
    }
    i("changeDirection", () => {
      if (!e.pagination || !e.pagination.el) return;
      const v = e.params.pagination;
      let { el: _ } = e.pagination;
      (_ = ie(_)),
        _.forEach((y) => {
          y.classList.remove(v.horizontalClass, v.verticalClass),
            y.classList.add(
              e.isHorizontal() ? v.horizontalClass : v.verticalClass
            );
        });
    }),
      i("init", () => {
        e.params.pagination.enabled === !1 ? w() : (f(), p(), m());
      }),
      i("activeIndexChange", () => {
        typeof e.snapIndex > "u" && m();
      }),
      i("snapIndexChange", () => {
        m();
      }),
      i("snapGridLengthChange", () => {
        p(), m();
      }),
      i("destroy", () => {
        u();
      }),
      i("enable disable", () => {
        let { el: v } = e.pagination;
        v &&
          ((v = ie(v)),
          v.forEach((_) =>
            _.classList[e.enabled ? "remove" : "add"](
              e.params.pagination.lockClass
            )
          ));
      }),
      i("lock unlock", () => {
        m();
      }),
      i("click", (v, _) => {
        const y = _.target,
          b = ie(e.pagination.el);
        if (
          e.params.pagination.el &&
          e.params.pagination.hideOnClick &&
          b &&
          b.length > 0 &&
          !y.classList.contains(e.params.pagination.bulletClass)
        ) {
          if (
            e.navigation &&
            ((e.navigation.nextEl && y === e.navigation.nextEl) ||
              (e.navigation.prevEl && y === e.navigation.prevEl))
          )
            return;
          const M = b[0].classList.contains(e.params.pagination.hiddenClass);
          r(M === !0 ? "paginationShow" : "paginationHide"),
            b.forEach((x) =>
              x.classList.toggle(e.params.pagination.hiddenClass)
            );
        }
      });
    const g = () => {
        e.el.classList.remove(e.params.pagination.paginationDisabledClass);
        let { el: v } = e.pagination;
        v &&
          ((v = ie(v)),
          v.forEach((_) =>
            _.classList.remove(e.params.pagination.paginationDisabledClass)
          )),
          f(),
          p(),
          m();
      },
      w = () => {
        e.el.classList.add(e.params.pagination.paginationDisabledClass);
        let { el: v } = e.pagination;
        v &&
          ((v = ie(v)),
          v.forEach((_) =>
            _.classList.add(e.params.pagination.paginationDisabledClass)
          )),
          u();
      };
    Object.assign(e.pagination, {
      enable: g,
      disable: w,
      render: p,
      update: m,
      init: f,
      destroy: u,
    });
  }
  function Sf(n) {
    let { swiper: e, extendParams: t, on: i, emit: r } = n;
    const s = Ve();
    let o = !1,
      a = null,
      c = null,
      l,
      d,
      h,
      m;
    t({
      scrollbar: {
        el: null,
        dragSize: "auto",
        hide: !1,
        draggable: !1,
        snapOnRelease: !0,
        lockClass: "swiper-scrollbar-lock",
        dragClass: "swiper-scrollbar-drag",
        scrollbarDisabledClass: "swiper-scrollbar-disabled",
        horizontalClass: "swiper-scrollbar-horizontal",
        verticalClass: "swiper-scrollbar-vertical",
      },
    }),
      (e.scrollbar = { el: null, dragEl: null });
    function p() {
      if (!e.params.scrollbar.el || !e.scrollbar.el) return;
      const { scrollbar: P, rtlTranslate: O } = e,
        { dragEl: D, el: z } = P,
        R = e.params.scrollbar,
        A = e.params.loop ? e.progressLoop : e.progress;
      let k = d,
        F = (h - d) * A;
      O
        ? ((F = -F), F > 0 ? ((k = d - F), (F = 0)) : -F + d > h && (k = h + F))
        : F < 0
        ? ((k = d + F), (F = 0))
        : F + d > h && (k = h - F),
        e.isHorizontal()
          ? ((D.style.transform = `translate3d(${F}px, 0, 0)`),
            (D.style.width = `${k}px`))
          : ((D.style.transform = `translate3d(0px, ${F}px, 0)`),
            (D.style.height = `${k}px`)),
        R.hide &&
          (clearTimeout(a),
          (z.style.opacity = 1),
          (a = setTimeout(() => {
            (z.style.opacity = 0), (z.style.transitionDuration = "400ms");
          }, 1e3)));
    }
    function f(P) {
      !e.params.scrollbar.el ||
        !e.scrollbar.el ||
        (e.scrollbar.dragEl.style.transitionDuration = `${P}ms`);
    }
    function u() {
      if (!e.params.scrollbar.el || !e.scrollbar.el) return;
      const { scrollbar: P } = e,
        { dragEl: O, el: D } = P;
      (O.style.width = ""),
        (O.style.height = ""),
        (h = e.isHorizontal() ? D.offsetWidth : D.offsetHeight),
        (m =
          e.size /
          (e.virtualSize +
            e.params.slidesOffsetBefore -
            (e.params.centeredSlides ? e.snapGrid[0] : 0))),
        e.params.scrollbar.dragSize === "auto"
          ? (d = h * m)
          : (d = parseInt(e.params.scrollbar.dragSize, 10)),
        e.isHorizontal()
          ? (O.style.width = `${d}px`)
          : (O.style.height = `${d}px`),
        m >= 1 ? (D.style.display = "none") : (D.style.display = ""),
        e.params.scrollbar.hide && (D.style.opacity = 0),
        e.params.watchOverflow &&
          e.enabled &&
          P.el.classList[e.isLocked ? "add" : "remove"](
            e.params.scrollbar.lockClass
          );
    }
    function g(P) {
      return e.isHorizontal() ? P.clientX : P.clientY;
    }
    function w(P) {
      const { scrollbar: O, rtlTranslate: D } = e,
        { el: z } = O;
      let R;
      (R =
        (g(P) -
          pn(z)[e.isHorizontal() ? "left" : "top"] -
          (l !== null ? l : d / 2)) /
        (h - d)),
        (R = Math.max(Math.min(R, 1), 0)),
        D && (R = 1 - R);
      const A = e.minTranslate() + (e.maxTranslate() - e.minTranslate()) * R;
      e.updateProgress(A),
        e.setTranslate(A),
        e.updateActiveIndex(),
        e.updateSlidesClasses();
    }
    function v(P) {
      const O = e.params.scrollbar,
        { scrollbar: D, wrapperEl: z } = e,
        { el: R, dragEl: A } = D;
      (o = !0),
        (l =
          P.target === A
            ? g(P) -
              P.target.getBoundingClientRect()[
                e.isHorizontal() ? "left" : "top"
              ]
            : null),
        P.preventDefault(),
        P.stopPropagation(),
        (z.style.transitionDuration = "100ms"),
        (A.style.transitionDuration = "100ms"),
        w(P),
        clearTimeout(c),
        (R.style.transitionDuration = "0ms"),
        O.hide && (R.style.opacity = 1),
        e.params.cssMode && (e.wrapperEl.style["scroll-snap-type"] = "none"),
        r("scrollbarDragStart", P);
    }
    function _(P) {
      const { scrollbar: O, wrapperEl: D } = e,
        { el: z, dragEl: R } = O;
      o &&
        (P.preventDefault && P.cancelable
          ? P.preventDefault()
          : (P.returnValue = !1),
        w(P),
        (D.style.transitionDuration = "0ms"),
        (z.style.transitionDuration = "0ms"),
        (R.style.transitionDuration = "0ms"),
        r("scrollbarDragMove", P));
    }
    function y(P) {
      const O = e.params.scrollbar,
        { scrollbar: D, wrapperEl: z } = e,
        { el: R } = D;
      o &&
        ((o = !1),
        e.params.cssMode &&
          ((e.wrapperEl.style["scroll-snap-type"] = ""),
          (z.style.transitionDuration = "")),
        O.hide &&
          (clearTimeout(c),
          (c = Dr(() => {
            (R.style.opacity = 0), (R.style.transitionDuration = "400ms");
          }, 1e3))),
        r("scrollbarDragEnd", P),
        O.snapOnRelease && e.slideToClosest());
    }
    function b(P) {
      const { scrollbar: O, params: D } = e,
        z = O.el;
      if (!z) return;
      const R = z,
        A = D.passiveListeners ? { passive: !1, capture: !1 } : !1,
        k = D.passiveListeners ? { passive: !0, capture: !1 } : !1;
      if (!R) return;
      const F = P === "on" ? "addEventListener" : "removeEventListener";
      R[F]("pointerdown", v, A),
        s[F]("pointermove", _, A),
        s[F]("pointerup", y, k);
    }
    function M() {
      !e.params.scrollbar.el || !e.scrollbar.el || b("on");
    }
    function x() {
      !e.params.scrollbar.el || !e.scrollbar.el || b("off");
    }
    function C() {
      const { scrollbar: P, el: O } = e;
      e.params.scrollbar = Ha(
        e,
        e.originalParams.scrollbar,
        e.params.scrollbar,
        { el: "swiper-scrollbar" }
      );
      const D = e.params.scrollbar;
      if (!D.el) return;
      let z;
      if (
        (typeof D.el == "string" &&
          e.isElement &&
          (z = e.el.querySelector(D.el)),
        !z && typeof D.el == "string")
      ) {
        if (((z = s.querySelectorAll(D.el)), !z.length)) return;
      } else z || (z = D.el);
      e.params.uniqueNavElements &&
        typeof D.el == "string" &&
        z.length > 1 &&
        O.querySelectorAll(D.el).length === 1 &&
        (z = O.querySelector(D.el)),
        z.length > 0 && (z = z[0]),
        z.classList.add(e.isHorizontal() ? D.horizontalClass : D.verticalClass);
      let R;
      z &&
        ((R = z.querySelector(wi(e.params.scrollbar.dragClass))),
        R || ((R = zt("div", e.params.scrollbar.dragClass)), z.append(R))),
        Object.assign(P, { el: z, dragEl: R }),
        D.draggable && M(),
        z &&
          z.classList[e.enabled ? "remove" : "add"](
            ...$i(e.params.scrollbar.lockClass)
          );
    }
    function S() {
      const P = e.params.scrollbar,
        O = e.scrollbar.el;
      O &&
        O.classList.remove(
          ...$i(e.isHorizontal() ? P.horizontalClass : P.verticalClass)
        ),
        x();
    }
    i("changeDirection", () => {
      if (!e.scrollbar || !e.scrollbar.el) return;
      const P = e.params.scrollbar;
      let { el: O } = e.scrollbar;
      (O = ie(O)),
        O.forEach((D) => {
          D.classList.remove(P.horizontalClass, P.verticalClass),
            D.classList.add(
              e.isHorizontal() ? P.horizontalClass : P.verticalClass
            );
        });
    }),
      i("init", () => {
        e.params.scrollbar.enabled === !1 ? L() : (C(), u(), p());
      }),
      i("update resize observerUpdate lock unlock changeDirection", () => {
        u();
      }),
      i("setTranslate", () => {
        p();
      }),
      i("setTransition", (P, O) => {
        f(O);
      }),
      i("enable disable", () => {
        const { el: P } = e.scrollbar;
        P &&
          P.classList[e.enabled ? "remove" : "add"](
            ...$i(e.params.scrollbar.lockClass)
          );
      }),
      i("destroy", () => {
        S();
      });
    const T = () => {
        e.el.classList.remove(...$i(e.params.scrollbar.scrollbarDisabledClass)),
          e.scrollbar.el &&
            e.scrollbar.el.classList.remove(
              ...$i(e.params.scrollbar.scrollbarDisabledClass)
            ),
          C(),
          u(),
          p();
      },
      L = () => {
        e.el.classList.add(...$i(e.params.scrollbar.scrollbarDisabledClass)),
          e.scrollbar.el &&
            e.scrollbar.el.classList.add(
              ...$i(e.params.scrollbar.scrollbarDisabledClass)
            ),
          S();
      };
    Object.assign(e.scrollbar, {
      enable: T,
      disable: L,
      updateSize: u,
      setTranslate: p,
      init: C,
      destroy: S,
    });
  }
  function Tf(n) {
    let { swiper: e, extendParams: t, on: i } = n;
    t({ parallax: { enabled: !1 } });
    const r =
        "[data-swiper-parallax], [data-swiper-parallax-x], [data-swiper-parallax-y], [data-swiper-parallax-opacity], [data-swiper-parallax-scale]",
      s = (c, l) => {
        const { rtl: d } = e,
          h = d ? -1 : 1,
          m = c.getAttribute("data-swiper-parallax") || "0";
        let p = c.getAttribute("data-swiper-parallax-x"),
          f = c.getAttribute("data-swiper-parallax-y");
        const u = c.getAttribute("data-swiper-parallax-scale"),
          g = c.getAttribute("data-swiper-parallax-opacity"),
          w = c.getAttribute("data-swiper-parallax-rotate");
        if (
          (p || f
            ? ((p = p || "0"), (f = f || "0"))
            : e.isHorizontal()
            ? ((p = m), (f = "0"))
            : ((f = m), (p = "0")),
          p.indexOf("%") >= 0
            ? (p = `${parseInt(p, 10) * l * h}%`)
            : (p = `${p * l * h}px`),
          f.indexOf("%") >= 0
            ? (f = `${parseInt(f, 10) * l}%`)
            : (f = `${f * l}px`),
          typeof g < "u" && g !== null)
        ) {
          const _ = g - (g - 1) * (1 - Math.abs(l));
          c.style.opacity = _;
        }
        let v = `translate3d(${p}, ${f}, 0px)`;
        if (typeof u < "u" && u !== null) {
          const _ = u - (u - 1) * (1 - Math.abs(l));
          v += ` scale(${_})`;
        }
        if (w && typeof w < "u" && w !== null) {
          const _ = w * l * -1;
          v += ` rotate(${_}deg)`;
        }
        c.style.transform = v;
      },
      o = () => {
        const { el: c, slides: l, progress: d, snapGrid: h, isElement: m } = e,
          p = Ke(c, r);
        e.isElement && p.push(...Ke(e.hostEl, r)),
          p.forEach((f) => {
            s(f, d);
          }),
          l.forEach((f, u) => {
            let g = f.progress;
            e.params.slidesPerGroup > 1 &&
              e.params.slidesPerView !== "auto" &&
              (g += Math.ceil(u / 2) - d * (h.length - 1)),
              (g = Math.min(Math.max(g, -1), 1)),
              f
                .querySelectorAll(`${r}, [data-swiper-parallax-rotate]`)
                .forEach((w) => {
                  s(w, g);
                });
          });
      },
      a = function (c) {
        c === void 0 && (c = e.params.speed);
        const { el: l, hostEl: d } = e,
          h = [...l.querySelectorAll(r)];
        e.isElement && h.push(...d.querySelectorAll(r)),
          h.forEach((m) => {
            let p =
              parseInt(m.getAttribute("data-swiper-parallax-duration"), 10) ||
              c;
            c === 0 && (p = 0), (m.style.transitionDuration = `${p}ms`);
          });
      };
    i("beforeInit", () => {
      e.params.parallax.enabled &&
        ((e.params.watchSlidesProgress = !0),
        (e.originalParams.watchSlidesProgress = !0));
    }),
      i("init", () => {
        e.params.parallax.enabled && o();
      }),
      i("setTranslate", () => {
        e.params.parallax.enabled && o();
      }),
      i("setTransition", (c, l) => {
        e.params.parallax.enabled && a(l);
      });
  }
  function Ef(n) {
    let { swiper: e, extendParams: t, on: i, emit: r } = n;
    const s = we();
    t({
      zoom: {
        enabled: !1,
        limitToOriginalSize: !1,
        maxRatio: 3,
        minRatio: 1,
        panOnMouseMove: !1,
        toggle: !0,
        containerClass: "swiper-zoom-container",
        zoomedSlideClass: "swiper-slide-zoomed",
      },
    }),
      (e.zoom = { enabled: !1 });
    let o = 1,
      a = !1,
      c = !1,
      l = { x: 0, y: 0 };
    const d = -3;
    let h, m;
    const p = [],
      f = {
        originX: 0,
        originY: 0,
        slideEl: void 0,
        slideWidth: void 0,
        slideHeight: void 0,
        imageEl: void 0,
        imageWrapEl: void 0,
        maxRatio: 3,
      },
      u = {
        isTouched: void 0,
        isMoved: void 0,
        currentX: void 0,
        currentY: void 0,
        minX: void 0,
        minY: void 0,
        maxX: void 0,
        maxY: void 0,
        width: void 0,
        height: void 0,
        startX: void 0,
        startY: void 0,
        touchesStart: {},
        touchesCurrent: {},
      },
      g = {
        x: void 0,
        y: void 0,
        prevPositionX: void 0,
        prevPositionY: void 0,
        prevTime: void 0,
      };
    let w = 1;
    Object.defineProperty(e.zoom, "scale", {
      get() {
        return w;
      },
      set(B) {
        if (w !== B) {
          const $ = f.imageEl,
            Y = f.slideEl;
          r("zoomChange", B, $, Y);
        }
        w = B;
      },
    });
    function v() {
      if (p.length < 2) return 1;
      const B = p[0].pageX,
        $ = p[0].pageY,
        Y = p[1].pageX,
        G = p[1].pageY;
      return Math.sqrt((Y - B) ** 2 + (G - $) ** 2);
    }
    function _() {
      const B = e.params.zoom,
        $ = f.imageWrapEl.getAttribute("data-swiper-zoom") || B.maxRatio;
      if (B.limitToOriginalSize && f.imageEl && f.imageEl.naturalWidth) {
        const Y = f.imageEl.naturalWidth / f.imageEl.offsetWidth;
        return Math.min(Y, $);
      }
      return $;
    }
    function y() {
      if (p.length < 2) return { x: null, y: null };
      const B = f.imageEl.getBoundingClientRect();
      return [
        (p[0].pageX + (p[1].pageX - p[0].pageX) / 2 - B.x - s.scrollX) / o,
        (p[0].pageY + (p[1].pageY - p[0].pageY) / 2 - B.y - s.scrollY) / o,
      ];
    }
    function b() {
      return e.isElement ? "swiper-slide" : `.${e.params.slideClass}`;
    }
    function M(B) {
      const $ = b();
      return !!(
        B.target.matches($) ||
        e.slides.filter((Y) => Y.contains(B.target)).length > 0
      );
    }
    function x(B) {
      const $ = `.${e.params.zoom.containerClass}`;
      return !!(
        B.target.matches($) ||
        [...e.hostEl.querySelectorAll($)].filter((Y) => Y.contains(B.target))
          .length > 0
      );
    }
    function C(B) {
      if ((B.pointerType === "mouse" && p.splice(0, p.length), !M(B))) return;
      const $ = e.params.zoom;
      if (((h = !1), (m = !1), p.push(B), !(p.length < 2))) {
        if (((h = !0), (f.scaleStart = v()), !f.slideEl)) {
          (f.slideEl = B.target.closest(
            `.${e.params.slideClass}, swiper-slide`
          )),
            f.slideEl || (f.slideEl = e.slides[e.activeIndex]);
          let Y = f.slideEl.querySelector(`.${$.containerClass}`);
          if (
            (Y &&
              (Y = Y.querySelectorAll(
                "picture, img, svg, canvas, .swiper-zoom-target"
              )[0]),
            (f.imageEl = Y),
            Y
              ? (f.imageWrapEl = or(f.imageEl, `.${$.containerClass}`)[0])
              : (f.imageWrapEl = void 0),
            !f.imageWrapEl)
          ) {
            f.imageEl = void 0;
            return;
          }
          f.maxRatio = _();
        }
        if (f.imageEl) {
          const [Y, G] = y();
          (f.originX = Y),
            (f.originY = G),
            (f.imageEl.style.transitionDuration = "0ms");
        }
        a = !0;
      }
    }
    function S(B) {
      if (!M(B)) return;
      const $ = e.params.zoom,
        Y = e.zoom,
        G = p.findIndex((oe) => oe.pointerId === B.pointerId);
      G >= 0 && (p[G] = B),
        !(p.length < 2) &&
          ((m = !0),
          (f.scaleMove = v()),
          f.imageEl &&
            ((Y.scale = (f.scaleMove / f.scaleStart) * o),
            Y.scale > f.maxRatio &&
              (Y.scale = f.maxRatio - 1 + (Y.scale - f.maxRatio + 1) ** 0.5),
            Y.scale < $.minRatio &&
              (Y.scale = $.minRatio + 1 - ($.minRatio - Y.scale + 1) ** 0.5),
            (f.imageEl.style.transform = `translate3d(0,0,0) scale(${Y.scale})`)));
    }
    function T(B) {
      if (!M(B) || (B.pointerType === "mouse" && B.type === "pointerout"))
        return;
      const $ = e.params.zoom,
        Y = e.zoom,
        G = p.findIndex((oe) => oe.pointerId === B.pointerId);
      G >= 0 && p.splice(G, 1),
        !(!h || !m) &&
          ((h = !1),
          (m = !1),
          f.imageEl &&
            ((Y.scale = Math.max(Math.min(Y.scale, f.maxRatio), $.minRatio)),
            (f.imageEl.style.transitionDuration = `${e.params.speed}ms`),
            (f.imageEl.style.transform = `translate3d(0,0,0) scale(${Y.scale})`),
            (o = Y.scale),
            (a = !1),
            Y.scale > 1 && f.slideEl
              ? f.slideEl.classList.add(`${$.zoomedSlideClass}`)
              : Y.scale <= 1 &&
                f.slideEl &&
                f.slideEl.classList.remove(`${$.zoomedSlideClass}`),
            Y.scale === 1 &&
              ((f.originX = 0), (f.originY = 0), (f.slideEl = void 0))));
    }
    let L;
    function P() {
      e.touchEventsData.preventTouchMoveFromPointerMove = !1;
    }
    function O() {
      clearTimeout(L),
        (e.touchEventsData.preventTouchMoveFromPointerMove = !0),
        (L = setTimeout(() => {
          e.destroyed || P();
        }));
    }
    function D(B) {
      const $ = e.device;
      if (!f.imageEl || u.isTouched) return;
      $.android && B.cancelable && B.preventDefault(), (u.isTouched = !0);
      const Y = p.length > 0 ? p[0] : B;
      (u.touchesStart.x = Y.pageX), (u.touchesStart.y = Y.pageY);
    }
    function z(B) {
      const Y = B.pointerType === "mouse" && e.params.zoom.panOnMouseMove;
      if (!M(B) || !x(B)) return;
      const G = e.zoom;
      if (!f.imageEl) return;
      if (!u.isTouched || !f.slideEl) {
        Y && k(B);
        return;
      }
      if (Y) {
        k(B);
        return;
      }
      u.isMoved ||
        ((u.width = f.imageEl.offsetWidth || f.imageEl.clientWidth),
        (u.height = f.imageEl.offsetHeight || f.imageEl.clientHeight),
        (u.startX = Da(f.imageWrapEl, "x") || 0),
        (u.startY = Da(f.imageWrapEl, "y") || 0),
        (f.slideWidth = f.slideEl.offsetWidth),
        (f.slideHeight = f.slideEl.offsetHeight),
        (f.imageWrapEl.style.transitionDuration = "0ms"));
      const oe = u.width * G.scale,
        Ze = u.height * G.scale;
      if (
        ((u.minX = Math.min(f.slideWidth / 2 - oe / 2, 0)),
        (u.maxX = -u.minX),
        (u.minY = Math.min(f.slideHeight / 2 - Ze / 2, 0)),
        (u.maxY = -u.minY),
        (u.touchesCurrent.x = p.length > 0 ? p[0].pageX : B.pageX),
        (u.touchesCurrent.y = p.length > 0 ? p[0].pageY : B.pageY),
        Math.max(
          Math.abs(u.touchesCurrent.x - u.touchesStart.x),
          Math.abs(u.touchesCurrent.y - u.touchesStart.y)
        ) > 5 && (e.allowClick = !1),
        !u.isMoved && !a)
      ) {
        if (
          e.isHorizontal() &&
          ((Math.floor(u.minX) === Math.floor(u.startX) &&
            u.touchesCurrent.x < u.touchesStart.x) ||
            (Math.floor(u.maxX) === Math.floor(u.startX) &&
              u.touchesCurrent.x > u.touchesStart.x))
        ) {
          (u.isTouched = !1), P();
          return;
        }
        if (
          !e.isHorizontal() &&
          ((Math.floor(u.minY) === Math.floor(u.startY) &&
            u.touchesCurrent.y < u.touchesStart.y) ||
            (Math.floor(u.maxY) === Math.floor(u.startY) &&
              u.touchesCurrent.y > u.touchesStart.y))
        ) {
          (u.isTouched = !1), P();
          return;
        }
      }
      B.cancelable && B.preventDefault(),
        B.stopPropagation(),
        O(),
        (u.isMoved = !0);
      const be = (G.scale - o) / (f.maxRatio - e.params.zoom.minRatio),
        { originX: j, originY: te } = f;
      (u.currentX =
        u.touchesCurrent.x -
        u.touchesStart.x +
        u.startX +
        be * (u.width - j * 2)),
        (u.currentY =
          u.touchesCurrent.y -
          u.touchesStart.y +
          u.startY +
          be * (u.height - te * 2)),
        u.currentX < u.minX &&
          (u.currentX = u.minX + 1 - (u.minX - u.currentX + 1) ** 0.8),
        u.currentX > u.maxX &&
          (u.currentX = u.maxX - 1 + (u.currentX - u.maxX + 1) ** 0.8),
        u.currentY < u.minY &&
          (u.currentY = u.minY + 1 - (u.minY - u.currentY + 1) ** 0.8),
        u.currentY > u.maxY &&
          (u.currentY = u.maxY - 1 + (u.currentY - u.maxY + 1) ** 0.8),
        g.prevPositionX || (g.prevPositionX = u.touchesCurrent.x),
        g.prevPositionY || (g.prevPositionY = u.touchesCurrent.y),
        g.prevTime || (g.prevTime = Date.now()),
        (g.x =
          (u.touchesCurrent.x - g.prevPositionX) /
          (Date.now() - g.prevTime) /
          2),
        (g.y =
          (u.touchesCurrent.y - g.prevPositionY) /
          (Date.now() - g.prevTime) /
          2),
        Math.abs(u.touchesCurrent.x - g.prevPositionX) < 2 && (g.x = 0),
        Math.abs(u.touchesCurrent.y - g.prevPositionY) < 2 && (g.y = 0),
        (g.prevPositionX = u.touchesCurrent.x),
        (g.prevPositionY = u.touchesCurrent.y),
        (g.prevTime = Date.now()),
        (f.imageWrapEl.style.transform = `translate3d(${u.currentX}px, ${u.currentY}px,0)`);
    }
    function R() {
      const B = e.zoom;
      if (((p.length = 0), !f.imageEl)) return;
      if (!u.isTouched || !u.isMoved) {
        (u.isTouched = !1), (u.isMoved = !1);
        return;
      }
      (u.isTouched = !1), (u.isMoved = !1);
      let $ = 300,
        Y = 300;
      const G = g.x * $,
        oe = u.currentX + G,
        Ze = g.y * Y,
        ye = u.currentY + Ze;
      g.x !== 0 && ($ = Math.abs((oe - u.currentX) / g.x)),
        g.y !== 0 && (Y = Math.abs((ye - u.currentY) / g.y));
      const be = Math.max($, Y);
      (u.currentX = oe), (u.currentY = ye);
      const j = u.width * B.scale,
        te = u.height * B.scale;
      (u.minX = Math.min(f.slideWidth / 2 - j / 2, 0)),
        (u.maxX = -u.minX),
        (u.minY = Math.min(f.slideHeight / 2 - te / 2, 0)),
        (u.maxY = -u.minY),
        (u.currentX = Math.max(Math.min(u.currentX, u.maxX), u.minX)),
        (u.currentY = Math.max(Math.min(u.currentY, u.maxY), u.minY)),
        (f.imageWrapEl.style.transitionDuration = `${be}ms`),
        (f.imageWrapEl.style.transform = `translate3d(${u.currentX}px, ${u.currentY}px,0)`);
    }
    function A() {
      const B = e.zoom;
      f.slideEl &&
        e.activeIndex !== e.slides.indexOf(f.slideEl) &&
        (f.imageEl &&
          (f.imageEl.style.transform = "translate3d(0,0,0) scale(1)"),
        f.imageWrapEl && (f.imageWrapEl.style.transform = "translate3d(0,0,0)"),
        f.slideEl.classList.remove(`${e.params.zoom.zoomedSlideClass}`),
        (B.scale = 1),
        (o = 1),
        (f.slideEl = void 0),
        (f.imageEl = void 0),
        (f.imageWrapEl = void 0),
        (f.originX = 0),
        (f.originY = 0));
    }
    function k(B) {
      if (o <= 1 || !f.imageWrapEl || !M(B) || !x(B)) return;
      const $ = s.getComputedStyle(f.imageWrapEl).transform,
        Y = new s.DOMMatrix($);
      if (!c) {
        (c = !0),
          (l.x = B.clientX),
          (l.y = B.clientY),
          (u.startX = Y.e),
          (u.startY = Y.f),
          (u.width = f.imageEl.offsetWidth || f.imageEl.clientWidth),
          (u.height = f.imageEl.offsetHeight || f.imageEl.clientHeight),
          (f.slideWidth = f.slideEl.offsetWidth),
          (f.slideHeight = f.slideEl.offsetHeight);
        return;
      }
      const G = (B.clientX - l.x) * d,
        oe = (B.clientY - l.y) * d,
        Ze = u.width * o,
        ye = u.height * o,
        be = f.slideWidth,
        j = f.slideHeight,
        te = Math.min(be / 2 - Ze / 2, 0),
        ve = -te,
        Ye = Math.min(j / 2 - ye / 2, 0),
        I = -Ye,
        Re = Math.max(Math.min(u.startX + G, ve), te),
        nt = Math.max(Math.min(u.startY + oe, I), Ye);
      (f.imageWrapEl.style.transitionDuration = "0ms"),
        (f.imageWrapEl.style.transform = `translate3d(${Re}px, ${nt}px, 0)`),
        (l.x = B.clientX),
        (l.y = B.clientY),
        (u.startX = Re),
        (u.startY = nt),
        (u.currentX = Re),
        (u.currentY = nt);
    }
    function F(B) {
      const $ = e.zoom,
        Y = e.params.zoom;
      if (!f.slideEl) {
        B &&
          B.target &&
          (f.slideEl = B.target.closest(
            `.${e.params.slideClass}, swiper-slide`
          )),
          f.slideEl ||
            (e.params.virtual && e.params.virtual.enabled && e.virtual
              ? (f.slideEl = Ke(e.slidesEl, `.${e.params.slideActiveClass}`)[0])
              : (f.slideEl = e.slides[e.activeIndex]));
        let qe = f.slideEl.querySelector(`.${Y.containerClass}`);
        qe &&
          (qe = qe.querySelectorAll(
            "picture, img, svg, canvas, .swiper-zoom-target"
          )[0]),
          (f.imageEl = qe),
          qe
            ? (f.imageWrapEl = or(f.imageEl, `.${Y.containerClass}`)[0])
            : (f.imageWrapEl = void 0);
      }
      if (!f.imageEl || !f.imageWrapEl) return;
      e.params.cssMode &&
        ((e.wrapperEl.style.overflow = "hidden"),
        (e.wrapperEl.style.touchAction = "none")),
        f.slideEl.classList.add(`${Y.zoomedSlideClass}`);
      let G, oe, Ze, ye, be, j, te, ve, Ye, I, Re, nt, Rt, he, $t, Wt, Kt, Pe;
      typeof u.touchesStart.x > "u" && B
        ? ((G = B.pageX), (oe = B.pageY))
        : ((G = u.touchesStart.x), (oe = u.touchesStart.y));
      const Ut = o,
        ue = typeof B == "number" ? B : null;
      o === 1 &&
        ue &&
        ((G = void 0),
        (oe = void 0),
        (u.touchesStart.x = void 0),
        (u.touchesStart.y = void 0));
      const St = _();
      ($.scale = ue || St),
        (o = ue || St),
        B && !(o === 1 && ue)
          ? ((Kt = f.slideEl.offsetWidth),
            (Pe = f.slideEl.offsetHeight),
            (Ze = pn(f.slideEl).left + s.scrollX),
            (ye = pn(f.slideEl).top + s.scrollY),
            (be = Ze + Kt / 2 - G),
            (j = ye + Pe / 2 - oe),
            (Ye = f.imageEl.offsetWidth || f.imageEl.clientWidth),
            (I = f.imageEl.offsetHeight || f.imageEl.clientHeight),
            (Re = Ye * $.scale),
            (nt = I * $.scale),
            (Rt = Math.min(Kt / 2 - Re / 2, 0)),
            (he = Math.min(Pe / 2 - nt / 2, 0)),
            ($t = -Rt),
            (Wt = -he),
            Ut > 0 &&
            ue &&
            typeof u.currentX == "number" &&
            typeof u.currentY == "number"
              ? ((te = (u.currentX * $.scale) / Ut),
                (ve = (u.currentY * $.scale) / Ut))
              : ((te = be * $.scale), (ve = j * $.scale)),
            te < Rt && (te = Rt),
            te > $t && (te = $t),
            ve < he && (ve = he),
            ve > Wt && (ve = Wt))
          : ((te = 0), (ve = 0)),
        ue && $.scale === 1 && ((f.originX = 0), (f.originY = 0)),
        (u.currentX = te),
        (u.currentY = ve),
        (f.imageWrapEl.style.transitionDuration = "300ms"),
        (f.imageWrapEl.style.transform = `translate3d(${te}px, ${ve}px,0)`),
        (f.imageEl.style.transitionDuration = "300ms"),
        (f.imageEl.style.transform = `translate3d(0,0,0) scale(${$.scale})`);
    }
    function E() {
      const B = e.zoom,
        $ = e.params.zoom;
      if (!f.slideEl) {
        e.params.virtual && e.params.virtual.enabled && e.virtual
          ? (f.slideEl = Ke(e.slidesEl, `.${e.params.slideActiveClass}`)[0])
          : (f.slideEl = e.slides[e.activeIndex]);
        let Y = f.slideEl.querySelector(`.${$.containerClass}`);
        Y &&
          (Y = Y.querySelectorAll(
            "picture, img, svg, canvas, .swiper-zoom-target"
          )[0]),
          (f.imageEl = Y),
          Y
            ? (f.imageWrapEl = or(f.imageEl, `.${$.containerClass}`)[0])
            : (f.imageWrapEl = void 0);
      }
      !f.imageEl ||
        !f.imageWrapEl ||
        (e.params.cssMode &&
          ((e.wrapperEl.style.overflow = ""),
          (e.wrapperEl.style.touchAction = "")),
        (B.scale = 1),
        (o = 1),
        (u.currentX = void 0),
        (u.currentY = void 0),
        (u.touchesStart.x = void 0),
        (u.touchesStart.y = void 0),
        (f.imageWrapEl.style.transitionDuration = "300ms"),
        (f.imageWrapEl.style.transform = "translate3d(0,0,0)"),
        (f.imageEl.style.transitionDuration = "300ms"),
        (f.imageEl.style.transform = "translate3d(0,0,0) scale(1)"),
        f.slideEl.classList.remove(`${$.zoomedSlideClass}`),
        (f.slideEl = void 0),
        (f.originX = 0),
        (f.originY = 0),
        e.params.zoom.panOnMouseMove &&
          ((l = { x: 0, y: 0 }),
          c && ((c = !1), (u.startX = 0), (u.startY = 0))));
    }
    function V(B) {
      const $ = e.zoom;
      $.scale && $.scale !== 1 ? E() : F(B);
    }
    function ae() {
      const B = e.params.passiveListeners ? { passive: !0, capture: !1 } : !1,
        $ = e.params.passiveListeners ? { passive: !1, capture: !0 } : !0;
      return { passiveListener: B, activeListenerWithCapture: $ };
    }
    function Ce() {
      const B = e.zoom;
      if (B.enabled) return;
      B.enabled = !0;
      const { passiveListener: $, activeListenerWithCapture: Y } = ae();
      e.wrapperEl.addEventListener("pointerdown", C, $),
        e.wrapperEl.addEventListener("pointermove", S, Y),
        ["pointerup", "pointercancel", "pointerout"].forEach((G) => {
          e.wrapperEl.addEventListener(G, T, $);
        }),
        e.wrapperEl.addEventListener("pointermove", z, Y);
    }
    function de() {
      const B = e.zoom;
      if (!B.enabled) return;
      B.enabled = !1;
      const { passiveListener: $, activeListenerWithCapture: Y } = ae();
      e.wrapperEl.removeEventListener("pointerdown", C, $),
        e.wrapperEl.removeEventListener("pointermove", S, Y),
        ["pointerup", "pointercancel", "pointerout"].forEach((G) => {
          e.wrapperEl.removeEventListener(G, T, $);
        }),
        e.wrapperEl.removeEventListener("pointermove", z, Y);
    }
    i("init", () => {
      e.params.zoom.enabled && Ce();
    }),
      i("destroy", () => {
        de();
      }),
      i("touchStart", (B, $) => {
        e.zoom.enabled && D($);
      }),
      i("touchEnd", (B, $) => {
        e.zoom.enabled && R();
      }),
      i("doubleTap", (B, $) => {
        !e.animating &&
          e.params.zoom.enabled &&
          e.zoom.enabled &&
          e.params.zoom.toggle &&
          V($);
      }),
      i("transitionEnd", () => {
        e.zoom.enabled && e.params.zoom.enabled && A();
      }),
      i("slideChange", () => {
        e.zoom.enabled && e.params.zoom.enabled && e.params.cssMode && A();
      }),
      Object.assign(e.zoom, {
        enable: Ce,
        disable: de,
        in: F,
        out: E,
        toggle: V,
      });
  }
  function Mf(n) {
    let { swiper: e, extendParams: t, on: i } = n;
    t({ controller: { control: void 0, inverse: !1, by: "slide" } }),
      (e.controller = { control: void 0 });
    function r(l, d) {
      const h = (function () {
        let u, g, w;
        return (v, _) => {
          for (g = -1, u = v.length; u - g > 1; )
            (w = (u + g) >> 1), v[w] <= _ ? (g = w) : (u = w);
          return u;
        };
      })();
      (this.x = l), (this.y = d), (this.lastIndex = l.length - 1);
      let m, p;
      return (
        (this.interpolate = function (u) {
          return u
            ? ((p = h(this.x, u)),
              (m = p - 1),
              ((u - this.x[m]) * (this.y[p] - this.y[m])) /
                (this.x[p] - this.x[m]) +
                this.y[m])
            : 0;
        }),
        this
      );
    }
    function s(l) {
      e.controller.spline = e.params.loop
        ? new r(e.slidesGrid, l.slidesGrid)
        : new r(e.snapGrid, l.snapGrid);
    }
    function o(l, d) {
      const h = e.controller.control;
      let m, p;
      const f = e.constructor;
      function u(g) {
        if (g.destroyed) return;
        const w = e.rtlTranslate ? -e.translate : e.translate;
        e.params.controller.by === "slide" &&
          (s(g), (p = -e.controller.spline.interpolate(-w))),
          (!p || e.params.controller.by === "container") &&
            ((m =
              (g.maxTranslate() - g.minTranslate()) /
              (e.maxTranslate() - e.minTranslate())),
            (Number.isNaN(m) || !Number.isFinite(m)) && (m = 1),
            (p = (w - e.minTranslate()) * m + g.minTranslate())),
          e.params.controller.inverse && (p = g.maxTranslate() - p),
          g.updateProgress(p),
          g.setTranslate(p, e),
          g.updateActiveIndex(),
          g.updateSlidesClasses();
      }
      if (Array.isArray(h))
        for (let g = 0; g < h.length; g += 1)
          h[g] !== d && h[g] instanceof f && u(h[g]);
      else h instanceof f && d !== h && u(h);
    }
    function a(l, d) {
      const h = e.constructor,
        m = e.controller.control;
      let p;
      function f(u) {
        u.destroyed ||
          (u.setTransition(l, e),
          l !== 0 &&
            (u.transitionStart(),
            u.params.autoHeight &&
              Dr(() => {
                u.updateAutoHeight();
              }),
            bs(u.wrapperEl, () => {
              m && u.transitionEnd();
            })));
      }
      if (Array.isArray(m))
        for (p = 0; p < m.length; p += 1)
          m[p] !== d && m[p] instanceof h && f(m[p]);
      else m instanceof h && d !== m && f(m);
    }
    function c() {
      e.controller.control &&
        e.controller.spline &&
        ((e.controller.spline = void 0), delete e.controller.spline);
    }
    i("beforeInit", () => {
      if (
        typeof window < "u" &&
        (typeof e.params.controller.control == "string" ||
          e.params.controller.control instanceof HTMLElement)
      ) {
        (typeof e.params.controller.control == "string"
          ? [...document.querySelectorAll(e.params.controller.control)]
          : [e.params.controller.control]
        ).forEach((d) => {
          if (
            (e.controller.control || (e.controller.control = []), d && d.swiper)
          )
            e.controller.control.push(d.swiper);
          else if (d) {
            const h = `${e.params.eventsPrefix}init`,
              m = (p) => {
                e.controller.control.push(p.detail[0]),
                  e.update(),
                  d.removeEventListener(h, m);
              };
            d.addEventListener(h, m);
          }
        });
        return;
      }
      e.controller.control = e.params.controller.control;
    }),
      i("update", () => {
        c();
      }),
      i("resize", () => {
        c();
      }),
      i("observerUpdate", () => {
        c();
      }),
      i("setTranslate", (l, d, h) => {
        !e.controller.control ||
          e.controller.control.destroyed ||
          e.controller.setTranslate(d, h);
      }),
      i("setTransition", (l, d, h) => {
        !e.controller.control ||
          e.controller.control.destroyed ||
          e.controller.setTransition(d, h);
      }),
      Object.assign(e.controller, { setTranslate: o, setTransition: a });
  }
  function Cf(n) {
    let { swiper: e, extendParams: t, on: i } = n;
    t({
      a11y: {
        enabled: !0,
        notificationClass: "swiper-notification",
        prevSlideMessage: "Previous slide",
        nextSlideMessage: "Next slide",
        firstSlideMessage: "This is the first slide",
        lastSlideMessage: "This is the last slide",
        paginationBulletMessage: "Go to slide {{index}}",
        slideLabelMessage: "{{index}} / {{slidesLength}}",
        containerMessage: null,
        containerRoleDescriptionMessage: null,
        containerRole: null,
        itemRoleDescriptionMessage: null,
        slideRole: "group",
        id: null,
        scrollOnFocus: !0,
      },
    }),
      (e.a11y = { clicked: !1 });
    let r = null,
      s,
      o,
      a = new Date().getTime();
    function c(A) {
      const k = r;
      k.length !== 0 && _i(k, A);
    }
    function l(A) {
      const k = () => Math.round(16 * Math.random()).toString(16);
      return "x".repeat(A).replace(/x/g, k);
    }
    function d(A) {
      (A = ie(A)),
        A.forEach((k) => {
          k.setAttribute("tabIndex", "0");
        });
    }
    function h(A) {
      (A = ie(A)),
        A.forEach((k) => {
          k.setAttribute("tabIndex", "-1");
        });
    }
    function m(A, k) {
      (A = ie(A)),
        A.forEach((F) => {
          F.setAttribute("role", k);
        });
    }
    function p(A, k) {
      (A = ie(A)),
        A.forEach((F) => {
          F.setAttribute("aria-roledescription", k);
        });
    }
    function f(A, k) {
      (A = ie(A)),
        A.forEach((F) => {
          F.setAttribute("aria-controls", k);
        });
    }
    function u(A, k) {
      (A = ie(A)),
        A.forEach((F) => {
          F.setAttribute("aria-label", k);
        });
    }
    function g(A, k) {
      (A = ie(A)),
        A.forEach((F) => {
          F.setAttribute("id", k);
        });
    }
    function w(A, k) {
      (A = ie(A)),
        A.forEach((F) => {
          F.setAttribute("aria-live", k);
        });
    }
    function v(A) {
      (A = ie(A)),
        A.forEach((k) => {
          k.setAttribute("aria-disabled", !0);
        });
    }
    function _(A) {
      (A = ie(A)),
        A.forEach((k) => {
          k.setAttribute("aria-disabled", !1);
        });
    }
    function y(A) {
      if (A.keyCode !== 13 && A.keyCode !== 32) return;
      const k = e.params.a11y,
        F = A.target;
      if (
        !(
          e.pagination &&
          e.pagination.el &&
          (F === e.pagination.el || e.pagination.el.contains(A.target)) &&
          !A.target.matches(wi(e.params.pagination.bulletClass))
        )
      ) {
        if (e.navigation && e.navigation.prevEl && e.navigation.nextEl) {
          const E = ie(e.navigation.prevEl);
          ie(e.navigation.nextEl).includes(F) &&
            ((e.isEnd && !e.params.loop) || e.slideNext(),
            e.isEnd ? c(k.lastSlideMessage) : c(k.nextSlideMessage)),
            E.includes(F) &&
              ((e.isBeginning && !e.params.loop) || e.slidePrev(),
              e.isBeginning ? c(k.firstSlideMessage) : c(k.prevSlideMessage));
        }
        e.pagination &&
          F.matches(wi(e.params.pagination.bulletClass)) &&
          F.click();
      }
    }
    function b() {
      if (e.params.loop || e.params.rewind || !e.navigation) return;
      const { nextEl: A, prevEl: k } = e.navigation;
      k && (e.isBeginning ? (v(k), h(k)) : (_(k), d(k))),
        A && (e.isEnd ? (v(A), h(A)) : (_(A), d(A)));
    }
    function M() {
      return (
        e.pagination && e.pagination.bullets && e.pagination.bullets.length
      );
    }
    function x() {
      return M() && e.params.pagination.clickable;
    }
    function C() {
      const A = e.params.a11y;
      M() &&
        e.pagination.bullets.forEach((k) => {
          e.params.pagination.clickable &&
            (d(k),
            e.params.pagination.renderBullet ||
              (m(k, "button"),
              u(
                k,
                A.paginationBulletMessage.replace(/\{\{index\}\}/, ys(k) + 1)
              ))),
            k.matches(wi(e.params.pagination.bulletActiveClass))
              ? k.setAttribute("aria-current", "true")
              : k.removeAttribute("aria-current");
        });
    }
    const S = (A, k, F) => {
        d(A),
          A.tagName !== "BUTTON" &&
            (m(A, "button"), A.addEventListener("keydown", y)),
          u(A, F),
          f(A, k);
      },
      T = (A) => {
        o && o !== A.target && !o.contains(A.target) && (s = !0),
          (e.a11y.clicked = !0);
      },
      L = () => {
        (s = !1),
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              e.destroyed || (e.a11y.clicked = !1);
            });
          });
      },
      P = (A) => {
        a = new Date().getTime();
      },
      O = (A) => {
        if (
          e.a11y.clicked ||
          !e.params.a11y.scrollOnFocus ||
          new Date().getTime() - a < 100
        )
          return;
        const k = A.target.closest(`.${e.params.slideClass}, swiper-slide`);
        if (!k || !e.slides.includes(k)) return;
        o = k;
        const F = e.slides.indexOf(k) === e.activeIndex,
          E =
            e.params.watchSlidesProgress &&
            e.visibleSlides &&
            e.visibleSlides.includes(k);
        F ||
          E ||
          (A.sourceCapabilities && A.sourceCapabilities.firesTouchEvents) ||
          (e.isHorizontal() ? (e.el.scrollLeft = 0) : (e.el.scrollTop = 0),
          requestAnimationFrame(() => {
            s ||
              (e.params.loop
                ? e.slideToLoop(
                    e.getSlideIndexWhenGrid(
                      parseInt(k.getAttribute("data-swiper-slide-index"))
                    ),
                    0
                  )
                : e.slideTo(e.getSlideIndexWhenGrid(e.slides.indexOf(k)), 0),
              (s = !1));
          }));
      },
      D = () => {
        const A = e.params.a11y;
        A.itemRoleDescriptionMessage &&
          p(e.slides, A.itemRoleDescriptionMessage),
          A.slideRole && m(e.slides, A.slideRole);
        const k = e.slides.length;
        A.slideLabelMessage &&
          e.slides.forEach((F, E) => {
            const V = e.params.loop
                ? parseInt(F.getAttribute("data-swiper-slide-index"), 10)
                : E,
              ae = A.slideLabelMessage
                .replace(/\{\{index\}\}/, V + 1)
                .replace(/\{\{slidesLength\}\}/, k);
            u(F, ae);
          });
      },
      z = () => {
        const A = e.params.a11y;
        e.el.append(r);
        const k = e.el;
        A.containerRoleDescriptionMessage &&
          p(k, A.containerRoleDescriptionMessage),
          A.containerMessage && u(k, A.containerMessage),
          A.containerRole && m(k, A.containerRole);
        const F = e.wrapperEl,
          E = A.id || F.getAttribute("id") || `swiper-wrapper-${l(16)}`,
          V = e.params.autoplay && e.params.autoplay.enabled ? "off" : "polite";
        g(F, E), w(F, V), D();
        let { nextEl: ae, prevEl: Ce } = e.navigation ? e.navigation : {};
        (ae = ie(ae)),
          (Ce = ie(Ce)),
          ae && ae.forEach((B) => S(B, E, A.nextSlideMessage)),
          Ce && Ce.forEach((B) => S(B, E, A.prevSlideMessage)),
          x() &&
            ie(e.pagination.el).forEach(($) => {
              $.addEventListener("keydown", y);
            }),
          Ve().addEventListener("visibilitychange", P),
          e.el.addEventListener("focus", O, !0),
          e.el.addEventListener("focus", O, !0),
          e.el.addEventListener("pointerdown", T, !0),
          e.el.addEventListener("pointerup", L, !0);
      };
    function R() {
      r && r.remove();
      let { nextEl: A, prevEl: k } = e.navigation ? e.navigation : {};
      (A = ie(A)),
        (k = ie(k)),
        A && A.forEach((E) => E.removeEventListener("keydown", y)),
        k && k.forEach((E) => E.removeEventListener("keydown", y)),
        x() &&
          ie(e.pagination.el).forEach((V) => {
            V.removeEventListener("keydown", y);
          }),
        Ve().removeEventListener("visibilitychange", P),
        e.el &&
          typeof e.el != "string" &&
          (e.el.removeEventListener("focus", O, !0),
          e.el.removeEventListener("pointerdown", T, !0),
          e.el.removeEventListener("pointerup", L, !0));
    }
    i("beforeInit", () => {
      (r = zt("span", e.params.a11y.notificationClass)),
        r.setAttribute("aria-live", "assertive"),
        r.setAttribute("aria-atomic", "true");
    }),
      i("afterInit", () => {
        e.params.a11y.enabled && z();
      }),
      i(
        "slidesLengthChange snapGridLengthChange slidesGridLengthChange",
        () => {
          e.params.a11y.enabled && D();
        }
      ),
      i("fromEdge toEdge afterInit lock unlock", () => {
        e.params.a11y.enabled && b();
      }),
      i("paginationUpdate", () => {
        e.params.a11y.enabled && C();
      }),
      i("destroy", () => {
        e.params.a11y.enabled && R();
      });
  }
  function Pf(n) {
    let { swiper: e, extendParams: t, on: i } = n;
    t({
      history: {
        enabled: !1,
        root: "",
        replaceState: !1,
        key: "slides",
        keepQuery: !1,
      },
    });
    let r = !1,
      s = {};
    const o = (p) =>
        p
          .toString()
          .replace(/\s+/g, "-")
          .replace(/[^\w-]+/g, "")
          .replace(/--+/g, "-")
          .replace(/^-+/, "")
          .replace(/-+$/, ""),
      a = (p) => {
        const f = we();
        let u;
        p ? (u = new URL(p)) : (u = f.location);
        const g = u.pathname
            .slice(1)
            .split("/")
            .filter((y) => y !== ""),
          w = g.length,
          v = g[w - 2],
          _ = g[w - 1];
        return { key: v, value: _ };
      },
      c = (p, f) => {
        const u = we();
        if (!r || !e.params.history.enabled) return;
        let g;
        e.params.url ? (g = new URL(e.params.url)) : (g = u.location);
        const w =
          e.virtual && e.params.virtual.enabled
            ? e.slidesEl.querySelector(`[data-swiper-slide-index="${f}"]`)
            : e.slides[f];
        let v = o(w.getAttribute("data-history"));
        if (e.params.history.root.length > 0) {
          let y = e.params.history.root;
          y[y.length - 1] === "/" && (y = y.slice(0, y.length - 1)),
            (v = `${y}/${p ? `${p}/` : ""}${v}`);
        } else g.pathname.includes(p) || (v = `${p ? `${p}/` : ""}${v}`);
        e.params.history.keepQuery && (v += g.search);
        const _ = u.history.state;
        (_ && _.value === v) ||
          (e.params.history.replaceState
            ? u.history.replaceState({ value: v }, null, v)
            : u.history.pushState({ value: v }, null, v));
      },
      l = (p, f, u) => {
        if (f)
          for (let g = 0, w = e.slides.length; g < w; g += 1) {
            const v = e.slides[g];
            if (o(v.getAttribute("data-history")) === f) {
              const y = e.getSlideIndex(v);
              e.slideTo(y, p, u);
            }
          }
        else e.slideTo(0, p, u);
      },
      d = () => {
        (s = a(e.params.url)), l(e.params.speed, s.value, !1);
      },
      h = () => {
        const p = we();
        if (e.params.history) {
          if (!p.history || !p.history.pushState) {
            (e.params.history.enabled = !1),
              (e.params.hashNavigation.enabled = !0);
            return;
          }
          if (((r = !0), (s = a(e.params.url)), !s.key && !s.value)) {
            e.params.history.replaceState || p.addEventListener("popstate", d);
            return;
          }
          l(0, s.value, e.params.runCallbacksOnInit),
            e.params.history.replaceState || p.addEventListener("popstate", d);
        }
      },
      m = () => {
        const p = we();
        e.params.history.replaceState || p.removeEventListener("popstate", d);
      };
    i("init", () => {
      e.params.history.enabled && h();
    }),
      i("destroy", () => {
        e.params.history.enabled && m();
      }),
      i("transitionEnd _freeModeNoMomentumRelease", () => {
        r && c(e.params.history.key, e.activeIndex);
      }),
      i("slideChange", () => {
        r && e.params.cssMode && c(e.params.history.key, e.activeIndex);
      });
  }
  function Af(n) {
    let { swiper: e, extendParams: t, emit: i, on: r } = n,
      s = !1;
    const o = Ve(),
      a = we();
    t({
      hashNavigation: {
        enabled: !1,
        replaceState: !1,
        watchState: !1,
        getSlideIndex(m, p) {
          if (e.virtual && e.params.virtual.enabled) {
            const f = e.slides.find((g) => g.getAttribute("data-hash") === p);
            return f
              ? parseInt(f.getAttribute("data-swiper-slide-index"), 10)
              : 0;
          }
          return e.getSlideIndex(
            Ke(
              e.slidesEl,
              `.${e.params.slideClass}[data-hash="${p}"], swiper-slide[data-hash="${p}"]`
            )[0]
          );
        },
      },
    });
    const c = () => {
        i("hashChange");
        const m = o.location.hash.replace("#", ""),
          p =
            e.virtual && e.params.virtual.enabled
              ? e.slidesEl.querySelector(
                  `[data-swiper-slide-index="${e.activeIndex}"]`
                )
              : e.slides[e.activeIndex],
          f = p ? p.getAttribute("data-hash") : "";
        if (m !== f) {
          const u = e.params.hashNavigation.getSlideIndex(e, m);
          if (typeof u > "u" || Number.isNaN(u)) return;
          e.slideTo(u);
        }
      },
      l = () => {
        if (!s || !e.params.hashNavigation.enabled) return;
        const m =
            e.virtual && e.params.virtual.enabled
              ? e.slidesEl.querySelector(
                  `[data-swiper-slide-index="${e.activeIndex}"]`
                )
              : e.slides[e.activeIndex],
          p = m
            ? m.getAttribute("data-hash") || m.getAttribute("data-history")
            : "";
        e.params.hashNavigation.replaceState &&
        a.history &&
        a.history.replaceState
          ? (a.history.replaceState(null, null, `#${p}` || ""), i("hashSet"))
          : ((o.location.hash = p || ""), i("hashSet"));
      },
      d = () => {
        if (
          !e.params.hashNavigation.enabled ||
          (e.params.history && e.params.history.enabled)
        )
          return;
        s = !0;
        const m = o.location.hash.replace("#", "");
        if (m) {
          const f = e.params.hashNavigation.getSlideIndex(e, m);
          e.slideTo(f || 0, 0, e.params.runCallbacksOnInit, !0);
        }
        e.params.hashNavigation.watchState &&
          a.addEventListener("hashchange", c);
      },
      h = () => {
        e.params.hashNavigation.watchState &&
          a.removeEventListener("hashchange", c);
      };
    r("init", () => {
      e.params.hashNavigation.enabled && d();
    }),
      r("destroy", () => {
        e.params.hashNavigation.enabled && h();
      }),
      r("transitionEnd _freeModeNoMomentumRelease", () => {
        s && l();
      }),
      r("slideChange", () => {
        s && e.params.cssMode && l();
      });
  }
  function kf(n) {
    let { swiper: e, extendParams: t, on: i, emit: r, params: s } = n;
    (e.autoplay = { running: !1, paused: !1, timeLeft: 0 }),
      t({
        autoplay: {
          enabled: !1,
          delay: 3e3,
          waitForTransition: !0,
          disableOnInteraction: !1,
          stopOnLastSlide: !1,
          reverseDirection: !1,
          pauseOnMouseEnter: !1,
        },
      });
    let o,
      a,
      c = s && s.autoplay ? s.autoplay.delay : 3e3,
      l = s && s.autoplay ? s.autoplay.delay : 3e3,
      d,
      h = new Date().getTime(),
      m,
      p,
      f,
      u,
      g,
      w,
      v;
    function _(k) {
      !e ||
        e.destroyed ||
        !e.wrapperEl ||
        (k.target === e.wrapperEl &&
          (e.wrapperEl.removeEventListener("transitionend", _),
          !(v || (k.detail && k.detail.bySwiperTouchMove)) && T()));
    }
    const y = () => {
        if (e.destroyed || !e.autoplay.running) return;
        e.autoplay.paused ? (m = !0) : m && ((l = d), (m = !1));
        const k = e.autoplay.paused ? d : h + l - new Date().getTime();
        (e.autoplay.timeLeft = k),
          r("autoplayTimeLeft", k, k / c),
          (a = requestAnimationFrame(() => {
            y();
          }));
      },
      b = () => {
        let k;
        return (
          e.virtual && e.params.virtual.enabled
            ? (k = e.slides.find((E) =>
                E.classList.contains("swiper-slide-active")
              ))
            : (k = e.slides[e.activeIndex]),
          k ? parseInt(k.getAttribute("data-swiper-autoplay"), 10) : void 0
        );
      },
      M = (k) => {
        if (e.destroyed || !e.autoplay.running) return;
        cancelAnimationFrame(a), y();
        let F = typeof k > "u" ? e.params.autoplay.delay : k;
        (c = e.params.autoplay.delay), (l = e.params.autoplay.delay);
        const E = b();
        !Number.isNaN(E) &&
          E > 0 &&
          typeof k > "u" &&
          ((F = E), (c = E), (l = E)),
          (d = F);
        const V = e.params.speed,
          ae = () => {
            !e ||
              e.destroyed ||
              (e.params.autoplay.reverseDirection
                ? !e.isBeginning || e.params.loop || e.params.rewind
                  ? (e.slidePrev(V, !0, !0), r("autoplay"))
                  : e.params.autoplay.stopOnLastSlide ||
                    (e.slideTo(e.slides.length - 1, V, !0, !0), r("autoplay"))
                : !e.isEnd || e.params.loop || e.params.rewind
                ? (e.slideNext(V, !0, !0), r("autoplay"))
                : e.params.autoplay.stopOnLastSlide ||
                  (e.slideTo(0, V, !0, !0), r("autoplay")),
              e.params.cssMode &&
                ((h = new Date().getTime()),
                requestAnimationFrame(() => {
                  M();
                })));
          };
        return (
          F > 0
            ? (clearTimeout(o),
              (o = setTimeout(() => {
                ae();
              }, F)))
            : requestAnimationFrame(() => {
                ae();
              }),
          F
        );
      },
      x = () => {
        (h = new Date().getTime()),
          (e.autoplay.running = !0),
          M(),
          r("autoplayStart");
      },
      C = () => {
        (e.autoplay.running = !1),
          clearTimeout(o),
          cancelAnimationFrame(a),
          r("autoplayStop");
      },
      S = (k, F) => {
        if (e.destroyed || !e.autoplay.running) return;
        clearTimeout(o), k || (w = !0);
        const E = () => {
          r("autoplayPause"),
            e.params.autoplay.waitForTransition
              ? e.wrapperEl.addEventListener("transitionend", _)
              : T();
        };
        if (((e.autoplay.paused = !0), F)) {
          g && (d = e.params.autoplay.delay), (g = !1), E();
          return;
        }
        (d = (d || e.params.autoplay.delay) - (new Date().getTime() - h)),
          !(e.isEnd && d < 0 && !e.params.loop) && (d < 0 && (d = 0), E());
      },
      T = () => {
        (e.isEnd && d < 0 && !e.params.loop) ||
          e.destroyed ||
          !e.autoplay.running ||
          ((h = new Date().getTime()),
          w ? ((w = !1), M(d)) : M(),
          (e.autoplay.paused = !1),
          r("autoplayResume"));
      },
      L = () => {
        if (e.destroyed || !e.autoplay.running) return;
        const k = Ve();
        k.visibilityState === "hidden" && ((w = !0), S(!0)),
          k.visibilityState === "visible" && T();
      },
      P = (k) => {
        k.pointerType === "mouse" &&
          ((w = !0), (v = !0), !(e.animating || e.autoplay.paused) && S(!0));
      },
      O = (k) => {
        k.pointerType === "mouse" && ((v = !1), e.autoplay.paused && T());
      },
      D = () => {
        e.params.autoplay.pauseOnMouseEnter &&
          (e.el.addEventListener("pointerenter", P),
          e.el.addEventListener("pointerleave", O));
      },
      z = () => {
        e.el &&
          typeof e.el != "string" &&
          (e.el.removeEventListener("pointerenter", P),
          e.el.removeEventListener("pointerleave", O));
      },
      R = () => {
        Ve().addEventListener("visibilitychange", L);
      },
      A = () => {
        Ve().removeEventListener("visibilitychange", L);
      };
    i("init", () => {
      e.params.autoplay.enabled && (D(), R(), x());
    }),
      i("destroy", () => {
        z(), A(), e.autoplay.running && C();
      }),
      i("_freeModeStaticRelease", () => {
        (f || w) && T();
      }),
      i("_freeModeNoMomentumRelease", () => {
        e.params.autoplay.disableOnInteraction ? C() : S(!0, !0);
      }),
      i("beforeTransitionStart", (k, F, E) => {
        e.destroyed ||
          !e.autoplay.running ||
          (E || !e.params.autoplay.disableOnInteraction ? S(!0, !0) : C());
      }),
      i("sliderFirstMove", () => {
        if (!(e.destroyed || !e.autoplay.running)) {
          if (e.params.autoplay.disableOnInteraction) {
            C();
            return;
          }
          (p = !0),
            (f = !1),
            (w = !1),
            (u = setTimeout(() => {
              (w = !0), (f = !0), S(!0);
            }, 200));
        }
      }),
      i("touchEnd", () => {
        if (!(e.destroyed || !e.autoplay.running || !p)) {
          if (
            (clearTimeout(u),
            clearTimeout(o),
            e.params.autoplay.disableOnInteraction)
          ) {
            (f = !1), (p = !1);
            return;
          }
          f && e.params.cssMode && T(), (f = !1), (p = !1);
        }
      }),
      i("slideChange", () => {
        e.destroyed || !e.autoplay.running || (g = !0);
      }),
      Object.assign(e.autoplay, { start: x, stop: C, pause: S, resume: T });
  }
  function Of(n) {
    let { swiper: e, extendParams: t, on: i } = n;
    t({
      thumbs: {
        swiper: null,
        multipleActiveThumbs: !0,
        autoScrollOffset: 0,
        slideThumbActiveClass: "swiper-slide-thumb-active",
        thumbsContainerClass: "swiper-thumbs",
      },
    });
    let r = !1,
      s = !1;
    e.thumbs = { swiper: null };
    function o() {
      const l = e.thumbs.swiper;
      if (!l || l.destroyed) return;
      const d = l.clickedIndex,
        h = l.clickedSlide;
      if (
        (h && h.classList.contains(e.params.thumbs.slideThumbActiveClass)) ||
        typeof d > "u" ||
        d === null
      )
        return;
      let m;
      l.params.loop
        ? (m = parseInt(
            l.clickedSlide.getAttribute("data-swiper-slide-index"),
            10
          ))
        : (m = d),
        e.params.loop ? e.slideToLoop(m) : e.slideTo(m);
    }
    function a() {
      const { thumbs: l } = e.params;
      if (r) return !1;
      r = !0;
      const d = e.constructor;
      if (l.swiper instanceof d) {
        if (l.swiper.destroyed) return (r = !1), !1;
        (e.thumbs.swiper = l.swiper),
          Object.assign(e.thumbs.swiper.originalParams, {
            watchSlidesProgress: !0,
            slideToClickedSlide: !1,
          }),
          Object.assign(e.thumbs.swiper.params, {
            watchSlidesProgress: !0,
            slideToClickedSlide: !1,
          }),
          e.thumbs.swiper.update();
      } else if (_s(l.swiper)) {
        const h = Object.assign({}, l.swiper);
        Object.assign(h, { watchSlidesProgress: !0, slideToClickedSlide: !1 }),
          (e.thumbs.swiper = new d(h)),
          (s = !0);
      }
      return (
        e.thumbs.swiper.el.classList.add(e.params.thumbs.thumbsContainerClass),
        e.thumbs.swiper.on("tap", o),
        !0
      );
    }
    function c(l) {
      const d = e.thumbs.swiper;
      if (!d || d.destroyed) return;
      const h =
        d.params.slidesPerView === "auto"
          ? d.slidesPerViewDynamic()
          : d.params.slidesPerView;
      let m = 1;
      const p = e.params.thumbs.slideThumbActiveClass;
      if (
        (e.params.slidesPerView > 1 &&
          !e.params.centeredSlides &&
          (m = e.params.slidesPerView),
        e.params.thumbs.multipleActiveThumbs || (m = 1),
        (m = Math.floor(m)),
        d.slides.forEach((g) => g.classList.remove(p)),
        d.params.loop || (d.params.virtual && d.params.virtual.enabled))
      )
        for (let g = 0; g < m; g += 1)
          Ke(
            d.slidesEl,
            `[data-swiper-slide-index="${e.realIndex + g}"]`
          ).forEach((w) => {
            w.classList.add(p);
          });
      else
        for (let g = 0; g < m; g += 1)
          d.slides[e.realIndex + g] &&
            d.slides[e.realIndex + g].classList.add(p);
      const f = e.params.thumbs.autoScrollOffset,
        u = f && !d.params.loop;
      if (e.realIndex !== d.realIndex || u) {
        const g = d.activeIndex;
        let w, v;
        if (d.params.loop) {
          const _ = d.slides.find(
            (y) =>
              y.getAttribute("data-swiper-slide-index") === `${e.realIndex}`
          );
          (w = d.slides.indexOf(_)),
            (v = e.activeIndex > e.previousIndex ? "next" : "prev");
        } else (w = e.realIndex), (v = w > e.previousIndex ? "next" : "prev");
        u && (w += v === "next" ? f : -1 * f),
          d.visibleSlidesIndexes &&
            d.visibleSlidesIndexes.indexOf(w) < 0 &&
            (d.params.centeredSlides
              ? w > g
                ? (w = w - Math.floor(h / 2) + 1)
                : (w = w + Math.floor(h / 2) - 1)
              : w > g && d.params.slidesPerGroup,
            d.slideTo(w, l ? 0 : void 0));
      }
    }
    i("beforeInit", () => {
      const { thumbs: l } = e.params;
      if (!(!l || !l.swiper))
        if (typeof l.swiper == "string" || l.swiper instanceof HTMLElement) {
          const d = Ve(),
            h = () => {
              const p =
                typeof l.swiper == "string"
                  ? d.querySelector(l.swiper)
                  : l.swiper;
              if (p && p.swiper) (l.swiper = p.swiper), a(), c(!0);
              else if (p) {
                const f = `${e.params.eventsPrefix}init`,
                  u = (g) => {
                    (l.swiper = g.detail[0]),
                      p.removeEventListener(f, u),
                      a(),
                      c(!0),
                      l.swiper.update(),
                      e.update();
                  };
                p.addEventListener(f, u);
              }
              return p;
            },
            m = () => {
              if (e.destroyed) return;
              h() || requestAnimationFrame(m);
            };
          requestAnimationFrame(m);
        } else a(), c(!0);
    }),
      i("slideChange update resize observerUpdate", () => {
        c();
      }),
      i("setTransition", (l, d) => {
        const h = e.thumbs.swiper;
        !h || h.destroyed || h.setTransition(d);
      }),
      i("beforeDestroy", () => {
        const l = e.thumbs.swiper;
        !l || l.destroyed || (s && l.destroy());
      }),
      Object.assign(e.thumbs, { init: a, update: c });
  }
  function Lf(n) {
    let { swiper: e, extendParams: t, emit: i, once: r } = n;
    t({
      freeMode: {
        enabled: !1,
        momentum: !0,
        momentumRatio: 1,
        momentumBounce: !0,
        momentumBounceRatio: 1,
        momentumVelocityRatio: 1,
        sticky: !1,
        minimumVelocity: 0.02,
      },
    });
    function s() {
      if (e.params.cssMode) return;
      const c = e.getTranslate();
      e.setTranslate(c),
        e.setTransition(0),
        (e.touchEventsData.velocities.length = 0),
        e.freeMode.onTouchEnd({
          currentPos: e.rtl ? e.translate : -e.translate,
        });
    }
    function o() {
      if (e.params.cssMode) return;
      const { touchEventsData: c, touches: l } = e;
      c.velocities.length === 0 &&
        c.velocities.push({
          position: l[e.isHorizontal() ? "startX" : "startY"],
          time: c.touchStartTime,
        }),
        c.velocities.push({
          position: l[e.isHorizontal() ? "currentX" : "currentY"],
          time: qt(),
        });
    }
    function a(c) {
      let { currentPos: l } = c;
      if (e.params.cssMode) return;
      const {
          params: d,
          wrapperEl: h,
          rtlTranslate: m,
          snapGrid: p,
          touchEventsData: f,
        } = e,
        g = qt() - f.touchStartTime;
      if (l < -e.minTranslate()) {
        e.slideTo(e.activeIndex);
        return;
      }
      if (l > -e.maxTranslate()) {
        e.slides.length < p.length
          ? e.slideTo(p.length - 1)
          : e.slideTo(e.slides.length - 1);
        return;
      }
      if (d.freeMode.momentum) {
        if (f.velocities.length > 1) {
          const C = f.velocities.pop(),
            S = f.velocities.pop(),
            T = C.position - S.position,
            L = C.time - S.time;
          (e.velocity = T / L),
            (e.velocity /= 2),
            Math.abs(e.velocity) < d.freeMode.minimumVelocity &&
              (e.velocity = 0),
            (L > 150 || qt() - C.time > 300) && (e.velocity = 0);
        } else e.velocity = 0;
        (e.velocity *= d.freeMode.momentumVelocityRatio),
          (f.velocities.length = 0);
        let w = 1e3 * d.freeMode.momentumRatio;
        const v = e.velocity * w;
        let _ = e.translate + v;
        m && (_ = -_);
        let y = !1,
          b;
        const M = Math.abs(e.velocity) * 20 * d.freeMode.momentumBounceRatio;
        let x;
        if (_ < e.maxTranslate())
          d.freeMode.momentumBounce
            ? (_ + e.maxTranslate() < -M && (_ = e.maxTranslate() - M),
              (b = e.maxTranslate()),
              (y = !0),
              (f.allowMomentumBounce = !0))
            : (_ = e.maxTranslate()),
            d.loop && d.centeredSlides && (x = !0);
        else if (_ > e.minTranslate())
          d.freeMode.momentumBounce
            ? (_ - e.minTranslate() > M && (_ = e.minTranslate() + M),
              (b = e.minTranslate()),
              (y = !0),
              (f.allowMomentumBounce = !0))
            : (_ = e.minTranslate()),
            d.loop && d.centeredSlides && (x = !0);
        else if (d.freeMode.sticky) {
          let C;
          for (let S = 0; S < p.length; S += 1)
            if (p[S] > -_) {
              C = S;
              break;
            }
          Math.abs(p[C] - _) < Math.abs(p[C - 1] - _) ||
          e.swipeDirection === "next"
            ? (_ = p[C])
            : (_ = p[C - 1]),
            (_ = -_);
        }
        if (
          (x &&
            r("transitionEnd", () => {
              e.loopFix();
            }),
          e.velocity !== 0)
        ) {
          if (
            (m
              ? (w = Math.abs((-_ - e.translate) / e.velocity))
              : (w = Math.abs((_ - e.translate) / e.velocity)),
            d.freeMode.sticky)
          ) {
            const C = Math.abs((m ? -_ : _) - e.translate),
              S = e.slidesSizesGrid[e.activeIndex];
            C < S
              ? (w = d.speed)
              : C < 2 * S
              ? (w = d.speed * 1.5)
              : (w = d.speed * 2.5);
          }
        } else if (d.freeMode.sticky) {
          e.slideToClosest();
          return;
        }
        d.freeMode.momentumBounce && y
          ? (e.updateProgress(b),
            e.setTransition(w),
            e.setTranslate(_),
            e.transitionStart(!0, e.swipeDirection),
            (e.animating = !0),
            bs(h, () => {
              !e ||
                e.destroyed ||
                !f.allowMomentumBounce ||
                (i("momentumBounce"),
                e.setTransition(d.speed),
                setTimeout(() => {
                  e.setTranslate(b),
                    bs(h, () => {
                      !e || e.destroyed || e.transitionEnd();
                    });
                }, 0));
            }))
          : e.velocity
          ? (i("_freeModeNoMomentumRelease"),
            e.updateProgress(_),
            e.setTransition(w),
            e.setTranslate(_),
            e.transitionStart(!0, e.swipeDirection),
            e.animating ||
              ((e.animating = !0),
              bs(h, () => {
                !e || e.destroyed || e.transitionEnd();
              })))
          : e.updateProgress(_),
          e.updateActiveIndex(),
          e.updateSlidesClasses();
      } else if (d.freeMode.sticky) {
        e.slideToClosest();
        return;
      } else d.freeMode && i("_freeModeNoMomentumRelease");
      (!d.freeMode.momentum || g >= d.longSwipesMs) &&
        (i("_freeModeStaticRelease"),
        e.updateProgress(),
        e.updateActiveIndex(),
        e.updateSlidesClasses());
    }
    Object.assign(e, {
      freeMode: { onTouchStart: s, onTouchMove: o, onTouchEnd: a },
    });
  }
  function Df(n) {
    let { swiper: e, extendParams: t, on: i } = n;
    t({ grid: { rows: 1, fill: "column" } });
    let r, s, o, a;
    const c = () => {
        let u = e.params.spaceBetween;
        return (
          typeof u == "string" && u.indexOf("%") >= 0
            ? (u = (parseFloat(u.replace("%", "")) / 100) * e.size)
            : typeof u == "string" && (u = parseFloat(u)),
          u
        );
      },
      l = (u) => {
        const { slidesPerView: g } = e.params,
          { rows: w, fill: v } = e.params.grid,
          _ =
            e.virtual && e.params.virtual.enabled
              ? e.virtual.slides.length
              : u.length;
        (o = Math.floor(_ / w)),
          Math.floor(_ / w) === _ / w ? (r = _) : (r = Math.ceil(_ / w) * w),
          g !== "auto" && v === "row" && (r = Math.max(r, g * w)),
          (s = r / w);
      },
      d = () => {
        e.slides &&
          e.slides.forEach((u) => {
            u.swiperSlideGridSet &&
              ((u.style.height = ""),
              (u.style[e.getDirectionLabel("margin-top")] = ""));
          });
      },
      h = (u, g, w) => {
        const { slidesPerGroup: v } = e.params,
          _ = c(),
          { rows: y, fill: b } = e.params.grid,
          M =
            e.virtual && e.params.virtual.enabled
              ? e.virtual.slides.length
              : w.length;
        let x, C, S;
        if (b === "row" && v > 1) {
          const T = Math.floor(u / (v * y)),
            L = u - y * v * T,
            P = T === 0 ? v : Math.min(Math.ceil((M - T * y * v) / y), v);
          (S = Math.floor(L / P)),
            (C = L - S * P + T * v),
            (x = C + (S * r) / y),
            (g.style.order = x);
        } else
          b === "column"
            ? ((C = Math.floor(u / y)),
              (S = u - C * y),
              (C > o || (C === o && S === y - 1)) &&
                ((S += 1), S >= y && ((S = 0), (C += 1))))
            : ((S = Math.floor(u / s)), (C = u - S * s));
        (g.row = S),
          (g.column = C),
          (g.style.height = `calc((100% - ${(y - 1) * _}px) / ${y})`),
          (g.style[e.getDirectionLabel("margin-top")] =
            S !== 0 ? _ && `${_}px` : ""),
          (g.swiperSlideGridSet = !0);
      },
      m = (u, g) => {
        const { centeredSlides: w, roundLengths: v } = e.params,
          _ = c(),
          { rows: y } = e.params.grid;
        if (
          ((e.virtualSize = (u + _) * r),
          (e.virtualSize = Math.ceil(e.virtualSize / y) - _),
          e.params.cssMode ||
            (e.wrapperEl.style[e.getDirectionLabel("width")] = `${
              e.virtualSize + _
            }px`),
          w)
        ) {
          const b = [];
          for (let M = 0; M < g.length; M += 1) {
            let x = g[M];
            v && (x = Math.floor(x)), g[M] < e.virtualSize + g[0] && b.push(x);
          }
          g.splice(0, g.length), g.push(...b);
        }
      },
      p = () => {
        a = e.params.grid && e.params.grid.rows > 1;
      },
      f = () => {
        const { params: u, el: g } = e,
          w = u.grid && u.grid.rows > 1;
        a && !w
          ? (g.classList.remove(
              `${u.containerModifierClass}grid`,
              `${u.containerModifierClass}grid-column`
            ),
            (o = 1),
            e.emitContainerClasses())
          : !a &&
            w &&
            (g.classList.add(`${u.containerModifierClass}grid`),
            u.grid.fill === "column" &&
              g.classList.add(`${u.containerModifierClass}grid-column`),
            e.emitContainerClasses()),
          (a = w);
      };
    i("init", p),
      i("update", f),
      (e.grid = {
        initSlides: l,
        unsetSlides: d,
        updateSlide: h,
        updateWrapperSize: m,
      });
  }
  function If(n) {
    const e = this,
      { params: t, slidesEl: i } = e;
    t.loop && e.loopDestroy();
    const r = (s) => {
      if (typeof s == "string") {
        const o = document.createElement("div");
        _i(o, s), i.append(o.children[0]), _i(o, "");
      } else i.append(s);
    };
    if (typeof n == "object" && "length" in n)
      for (let s = 0; s < n.length; s += 1) n[s] && r(n[s]);
    else r(n);
    e.recalcSlides(),
      t.loop && e.loopCreate(),
      (!t.observer || e.isElement) && e.update();
  }
  function zf(n) {
    const e = this,
      { params: t, activeIndex: i, slidesEl: r } = e;
    t.loop && e.loopDestroy();
    let s = i + 1;
    const o = (a) => {
      if (typeof a == "string") {
        const c = document.createElement("div");
        _i(c, a), r.prepend(c.children[0]), _i(c, "");
      } else r.prepend(a);
    };
    if (typeof n == "object" && "length" in n) {
      for (let a = 0; a < n.length; a += 1) n[a] && o(n[a]);
      s = i + n.length;
    } else o(n);
    e.recalcSlides(),
      t.loop && e.loopCreate(),
      (!t.observer || e.isElement) && e.update(),
      e.slideTo(s, 0, !1);
  }
  function Rf(n, e) {
    const t = this,
      { params: i, activeIndex: r, slidesEl: s } = t;
    let o = r;
    i.loop && ((o -= t.loopedSlides), t.loopDestroy(), t.recalcSlides());
    const a = t.slides.length;
    if (n <= 0) {
      t.prependSlide(e);
      return;
    }
    if (n >= a) {
      t.appendSlide(e);
      return;
    }
    let c = o > n ? o + 1 : o;
    const l = [];
    for (let d = a - 1; d >= n; d -= 1) {
      const h = t.slides[d];
      h.remove(), l.unshift(h);
    }
    if (typeof e == "object" && "length" in e) {
      for (let d = 0; d < e.length; d += 1) e[d] && s.append(e[d]);
      c = o > n ? o + e.length : o;
    } else s.append(e);
    for (let d = 0; d < l.length; d += 1) s.append(l[d]);
    t.recalcSlides(),
      i.loop && t.loopCreate(),
      (!i.observer || t.isElement) && t.update(),
      i.loop ? t.slideTo(c + t.loopedSlides, 0, !1) : t.slideTo(c, 0, !1);
  }
  function $f(n) {
    const e = this,
      { params: t, activeIndex: i } = e;
    let r = i;
    t.loop && ((r -= e.loopedSlides), e.loopDestroy());
    let s = r,
      o;
    if (typeof n == "object" && "length" in n) {
      for (let a = 0; a < n.length; a += 1)
        (o = n[a]), e.slides[o] && e.slides[o].remove(), o < s && (s -= 1);
      s = Math.max(s, 0);
    } else (o = n), e.slides[o] && e.slides[o].remove(), o < s && (s -= 1), (s = Math.max(s, 0));
    e.recalcSlides(),
      t.loop && e.loopCreate(),
      (!t.observer || e.isElement) && e.update(),
      t.loop ? e.slideTo(s + e.loopedSlides, 0, !1) : e.slideTo(s, 0, !1);
  }
  function Bf() {
    const n = this,
      e = [];
    for (let t = 0; t < n.slides.length; t += 1) e.push(t);
    n.removeSlide(e);
  }
  function Ff(n) {
    let { swiper: e } = n;
    Object.assign(e, {
      appendSlide: If.bind(e),
      prependSlide: zf.bind(e),
      addSlide: Rf.bind(e),
      removeSlide: $f.bind(e),
      removeAllSlides: Bf.bind(e),
    });
  }
  function Ir(n) {
    const {
      effect: e,
      swiper: t,
      on: i,
      setTranslate: r,
      setTransition: s,
      overwriteParams: o,
      perspective: a,
      recreateShadows: c,
      getEffectParams: l,
    } = n;
    i("beforeInit", () => {
      if (t.params.effect !== e) return;
      t.classNames.push(`${t.params.containerModifierClass}${e}`),
        a && a() && t.classNames.push(`${t.params.containerModifierClass}3d`);
      const h = o ? o() : {};
      Object.assign(t.params, h), Object.assign(t.originalParams, h);
    }),
      i("setTranslate _virtualUpdated", () => {
        t.params.effect === e && r();
      }),
      i("setTransition", (h, m) => {
        t.params.effect === e && s(m);
      }),
      i("transitionEnd", () => {
        if (t.params.effect === e && c) {
          if (!l || !l().slideShadows) return;
          t.slides.forEach((h) => {
            h.querySelectorAll(
              ".swiper-slide-shadow-top, .swiper-slide-shadow-right, .swiper-slide-shadow-bottom, .swiper-slide-shadow-left"
            ).forEach((m) => m.remove());
          }),
            c();
        }
      });
    let d;
    i("virtualUpdate", () => {
      t.params.effect === e &&
        (t.slides.length || (d = !0),
        requestAnimationFrame(() => {
          d && t.slides && t.slides.length && (r(), (d = !1));
        }));
    });
  }
  function xs(n, e) {
    const t = ar(e);
    return (
      t !== e &&
        ((t.style.backfaceVisibility = "hidden"),
        (t.style["-webkit-backface-visibility"] = "hidden")),
      t
    );
  }
  function gn(n) {
    let { swiper: e, duration: t, transformElements: i, allSlides: r } = n;
    const { activeIndex: s } = e,
      o = (a) =>
        a.parentElement
          ? a.parentElement
          : e.slides.find((l) => l.shadowRoot && l.shadowRoot === a.parentNode);
    if (e.params.virtualTranslate && t !== 0) {
      let a = !1,
        c;
      r
        ? (c = i)
        : (c = i.filter((l) => {
            const d = l.classList.contains("swiper-slide-transform") ? o(l) : l;
            return e.getSlideIndex(d) === s;
          })),
        c.forEach((l) => {
          bs(l, () => {
            if (a || !e || e.destroyed) return;
            (a = !0), (e.animating = !1);
            const d = new window.CustomEvent("transitionend", {
              bubbles: !0,
              cancelable: !0,
            });
            e.wrapperEl.dispatchEvent(d);
          });
        });
    }
  }
  function Yf(n) {
    let { swiper: e, extendParams: t, on: i } = n;
    t({ fadeEffect: { crossFade: !1 } }),
      Ir({
        effect: "fade",
        swiper: e,
        on: i,
        setTranslate: () => {
          const { slides: o } = e,
            a = e.params.fadeEffect;
          for (let c = 0; c < o.length; c += 1) {
            const l = e.slides[c];
            let h = -l.swiperSlideOffset;
            e.params.virtualTranslate || (h -= e.translate);
            let m = 0;
            e.isHorizontal() || ((m = h), (h = 0));
            const p = e.params.fadeEffect.crossFade
                ? Math.max(1 - Math.abs(l.progress), 0)
                : 1 + Math.min(Math.max(l.progress, -1), 0),
              f = xs(a, l);
            (f.style.opacity = p),
              (f.style.transform = `translate3d(${h}px, ${m}px, 0px)`);
          }
        },
        setTransition: (o) => {
          const a = e.slides.map((c) => ar(c));
          a.forEach((c) => {
            c.style.transitionDuration = `${o}ms`;
          }),
            gn({ swiper: e, duration: o, transformElements: a, allSlides: !0 });
        },
        overwriteParams: () => ({
          slidesPerView: 1,
          slidesPerGroup: 1,
          watchSlidesProgress: !0,
          spaceBetween: 0,
          virtualTranslate: !e.params.cssMode,
        }),
      });
  }
  function Nf(n) {
    let { swiper: e, extendParams: t, on: i } = n;
    t({
      cubeEffect: {
        slideShadows: !0,
        shadow: !0,
        shadowOffset: 20,
        shadowScale: 0.94,
      },
    });
    const r = (c, l, d) => {
      let h = d
          ? c.querySelector(".swiper-slide-shadow-left")
          : c.querySelector(".swiper-slide-shadow-top"),
        m = d
          ? c.querySelector(".swiper-slide-shadow-right")
          : c.querySelector(".swiper-slide-shadow-bottom");
      h ||
        ((h = zt(
          "div",
          `swiper-slide-shadow-cube swiper-slide-shadow-${
            d ? "left" : "top"
          }`.split(" ")
        )),
        c.append(h)),
        m ||
          ((m = zt(
            "div",
            `swiper-slide-shadow-cube swiper-slide-shadow-${
              d ? "right" : "bottom"
            }`.split(" ")
          )),
          c.append(m)),
        h && (h.style.opacity = Math.max(-l, 0)),
        m && (m.style.opacity = Math.max(l, 0));
    };
    Ir({
      effect: "cube",
      swiper: e,
      on: i,
      setTranslate: () => {
        const {
            el: c,
            wrapperEl: l,
            slides: d,
            width: h,
            height: m,
            rtlTranslate: p,
            size: f,
            browser: u,
          } = e,
          g = hn(e),
          w = e.params.cubeEffect,
          v = e.isHorizontal(),
          _ = e.virtual && e.params.virtual.enabled;
        let y = 0,
          b;
        w.shadow &&
          (v
            ? ((b = e.wrapperEl.querySelector(".swiper-cube-shadow")),
              b ||
                ((b = zt("div", "swiper-cube-shadow")), e.wrapperEl.append(b)),
              (b.style.height = `${h}px`))
            : ((b = c.querySelector(".swiper-cube-shadow")),
              b || ((b = zt("div", "swiper-cube-shadow")), c.append(b))));
        for (let x = 0; x < d.length; x += 1) {
          const C = d[x];
          let S = x;
          _ && (S = parseInt(C.getAttribute("data-swiper-slide-index"), 10));
          let T = S * 90,
            L = Math.floor(T / 360);
          p && ((T = -T), (L = Math.floor(-T / 360)));
          const P = Math.max(Math.min(C.progress, 1), -1);
          let O = 0,
            D = 0,
            z = 0;
          S % 4 === 0
            ? ((O = -L * 4 * f), (z = 0))
            : (S - 1) % 4 === 0
            ? ((O = 0), (z = -L * 4 * f))
            : (S - 2) % 4 === 0
            ? ((O = f + L * 4 * f), (z = f))
            : (S - 3) % 4 === 0 && ((O = -f), (z = 3 * f + f * 4 * L)),
            p && (O = -O),
            v || ((D = O), (O = 0));
          const R = `rotateX(${g(v ? 0 : -T)}deg) rotateY(${g(
            v ? T : 0
          )}deg) translate3d(${O}px, ${D}px, ${z}px)`;
          P <= 1 &&
            P > -1 &&
            ((y = S * 90 + P * 90), p && (y = -S * 90 - P * 90)),
            (C.style.transform = R),
            w.slideShadows && r(C, P, v);
        }
        if (
          ((l.style.transformOrigin = `50% 50% -${f / 2}px`),
          (l.style["-webkit-transform-origin"] = `50% 50% -${f / 2}px`),
          w.shadow)
        )
          if (v)
            b.style.transform = `translate3d(0px, ${
              h / 2 + w.shadowOffset
            }px, ${-h / 2}px) rotateX(89.99deg) rotateZ(0deg) scale(${
              w.shadowScale
            })`;
          else {
            const x = Math.abs(y) - Math.floor(Math.abs(y) / 90) * 90,
              C =
                1.5 -
                (Math.sin((x * 2 * Math.PI) / 360) / 2 +
                  Math.cos((x * 2 * Math.PI) / 360) / 2),
              S = w.shadowScale,
              T = w.shadowScale / C,
              L = w.shadowOffset;
            b.style.transform = `scale3d(${S}, 1, ${T}) translate3d(0px, ${
              m / 2 + L
            }px, ${-m / 2 / T}px) rotateX(-89.99deg)`;
          }
        const M =
          (u.isSafari || u.isWebView) && u.needPerspectiveFix ? -f / 2 : 0;
        (l.style.transform = `translate3d(0px,0,${M}px) rotateX(${g(
          e.isHorizontal() ? 0 : y
        )}deg) rotateY(${g(e.isHorizontal() ? -y : 0)}deg)`),
          l.style.setProperty("--swiper-cube-translate-z", `${M}px`);
      },
      setTransition: (c) => {
        const { el: l, slides: d } = e;
        if (
          (d.forEach((h) => {
            (h.style.transitionDuration = `${c}ms`),
              h
                .querySelectorAll(
                  ".swiper-slide-shadow-top, .swiper-slide-shadow-right, .swiper-slide-shadow-bottom, .swiper-slide-shadow-left"
                )
                .forEach((m) => {
                  m.style.transitionDuration = `${c}ms`;
                });
          }),
          e.params.cubeEffect.shadow && !e.isHorizontal())
        ) {
          const h = l.querySelector(".swiper-cube-shadow");
          h && (h.style.transitionDuration = `${c}ms`);
        }
      },
      recreateShadows: () => {
        const c = e.isHorizontal();
        e.slides.forEach((l) => {
          const d = Math.max(Math.min(l.progress, 1), -1);
          r(l, d, c);
        });
      },
      getEffectParams: () => e.params.cubeEffect,
      perspective: () => !0,
      overwriteParams: () => ({
        slidesPerView: 1,
        slidesPerGroup: 1,
        watchSlidesProgress: !0,
        resistanceRatio: 0,
        spaceBetween: 0,
        centeredSlides: !1,
        virtualTranslate: !0,
      }),
    });
  }
  function zr(n, e, t) {
    const i = `swiper-slide-shadow${t ? `-${t}` : ""}${
        n ? ` swiper-slide-shadow-${n}` : ""
      }`,
      r = ar(e);
    let s = r.querySelector(`.${i.split(" ").join(".")}`);
    return s || ((s = zt("div", i.split(" "))), r.append(s)), s;
  }
  function Xf(n) {
    let { swiper: e, extendParams: t, on: i } = n;
    t({ flipEffect: { slideShadows: !0, limitRotation: !0 } });
    const r = (c, l) => {
      let d = e.isHorizontal()
          ? c.querySelector(".swiper-slide-shadow-left")
          : c.querySelector(".swiper-slide-shadow-top"),
        h = e.isHorizontal()
          ? c.querySelector(".swiper-slide-shadow-right")
          : c.querySelector(".swiper-slide-shadow-bottom");
      d || (d = zr("flip", c, e.isHorizontal() ? "left" : "top")),
        h || (h = zr("flip", c, e.isHorizontal() ? "right" : "bottom")),
        d && (d.style.opacity = Math.max(-l, 0)),
        h && (h.style.opacity = Math.max(l, 0));
    };
    Ir({
      effect: "flip",
      swiper: e,
      on: i,
      setTranslate: () => {
        const { slides: c, rtlTranslate: l } = e,
          d = e.params.flipEffect,
          h = hn(e);
        for (let m = 0; m < c.length; m += 1) {
          const p = c[m];
          let f = p.progress;
          e.params.flipEffect.limitRotation &&
            (f = Math.max(Math.min(p.progress, 1), -1));
          const u = p.swiperSlideOffset;
          let w = -180 * f,
            v = 0,
            _ = e.params.cssMode ? -u - e.translate : -u,
            y = 0;
          e.isHorizontal()
            ? l && (w = -w)
            : ((y = _), (_ = 0), (v = -w), (w = 0)),
            (p.style.zIndex = -Math.abs(Math.round(f)) + c.length),
            d.slideShadows && r(p, f);
          const b = `translate3d(${_}px, ${y}px, 0px) rotateX(${h(
              v
            )}deg) rotateY(${h(w)}deg)`,
            M = xs(d, p);
          M.style.transform = b;
        }
      },
      setTransition: (c) => {
        const l = e.slides.map((d) => ar(d));
        l.forEach((d) => {
          (d.style.transitionDuration = `${c}ms`),
            d
              .querySelectorAll(
                ".swiper-slide-shadow-top, .swiper-slide-shadow-right, .swiper-slide-shadow-bottom, .swiper-slide-shadow-left"
              )
              .forEach((h) => {
                h.style.transitionDuration = `${c}ms`;
              });
        }),
          gn({ swiper: e, duration: c, transformElements: l });
      },
      recreateShadows: () => {
        e.params.flipEffect,
          e.slides.forEach((c) => {
            let l = c.progress;
            e.params.flipEffect.limitRotation &&
              (l = Math.max(Math.min(c.progress, 1), -1)),
              r(c, l);
          });
      },
      getEffectParams: () => e.params.flipEffect,
      perspective: () => !0,
      overwriteParams: () => ({
        slidesPerView: 1,
        slidesPerGroup: 1,
        watchSlidesProgress: !0,
        spaceBetween: 0,
        virtualTranslate: !e.params.cssMode,
      }),
    });
  }
  function Hf(n) {
    let { swiper: e, extendParams: t, on: i } = n;
    t({
      coverflowEffect: {
        rotate: 50,
        stretch: 0,
        depth: 100,
        scale: 1,
        modifier: 1,
        slideShadows: !0,
      },
    }),
      Ir({
        effect: "coverflow",
        swiper: e,
        on: i,
        setTranslate: () => {
          const { width: o, height: a, slides: c, slidesSizesGrid: l } = e,
            d = e.params.coverflowEffect,
            h = e.isHorizontal(),
            m = e.translate,
            p = h ? -m + o / 2 : -m + a / 2,
            f = h ? d.rotate : -d.rotate,
            u = d.depth,
            g = hn(e);
          for (let w = 0, v = c.length; w < v; w += 1) {
            const _ = c[w],
              y = l[w],
              b = _.swiperSlideOffset,
              M = (p - b - y / 2) / y,
              x =
                typeof d.modifier == "function"
                  ? d.modifier(M)
                  : M * d.modifier;
            let C = h ? f * x : 0,
              S = h ? 0 : f * x,
              T = -u * Math.abs(x),
              L = d.stretch;
            typeof L == "string" &&
              L.indexOf("%") !== -1 &&
              (L = (parseFloat(d.stretch) / 100) * y);
            let P = h ? 0 : L * x,
              O = h ? L * x : 0,
              D = 1 - (1 - d.scale) * Math.abs(x);
            Math.abs(O) < 0.001 && (O = 0),
              Math.abs(P) < 0.001 && (P = 0),
              Math.abs(T) < 0.001 && (T = 0),
              Math.abs(C) < 0.001 && (C = 0),
              Math.abs(S) < 0.001 && (S = 0),
              Math.abs(D) < 0.001 && (D = 0);
            const z = `translate3d(${O}px,${P}px,${T}px)  rotateX(${g(
                S
              )}deg) rotateY(${g(C)}deg) scale(${D})`,
              R = xs(d, _);
            if (
              ((R.style.transform = z),
              (_.style.zIndex = -Math.abs(Math.round(x)) + 1),
              d.slideShadows)
            ) {
              let A = h
                  ? _.querySelector(".swiper-slide-shadow-left")
                  : _.querySelector(".swiper-slide-shadow-top"),
                k = h
                  ? _.querySelector(".swiper-slide-shadow-right")
                  : _.querySelector(".swiper-slide-shadow-bottom");
              A || (A = zr("coverflow", _, h ? "left" : "top")),
                k || (k = zr("coverflow", _, h ? "right" : "bottom")),
                A && (A.style.opacity = x > 0 ? x : 0),
                k && (k.style.opacity = -x > 0 ? -x : 0);
            }
          }
        },
        setTransition: (o) => {
          e.slides
            .map((c) => ar(c))
            .forEach((c) => {
              (c.style.transitionDuration = `${o}ms`),
                c
                  .querySelectorAll(
                    ".swiper-slide-shadow-top, .swiper-slide-shadow-right, .swiper-slide-shadow-bottom, .swiper-slide-shadow-left"
                  )
                  .forEach((l) => {
                    l.style.transitionDuration = `${o}ms`;
                  });
            });
        },
        perspective: () => !0,
        overwriteParams: () => ({ watchSlidesProgress: !0 }),
      });
  }
  function Gf(n) {
    let { swiper: e, extendParams: t, on: i } = n;
    t({
      creativeEffect: {
        limitProgress: 1,
        shadowPerProgress: !1,
        progressMultiplier: 1,
        perspective: !0,
        prev: { translate: [0, 0, 0], rotate: [0, 0, 0], opacity: 1, scale: 1 },
        next: { translate: [0, 0, 0], rotate: [0, 0, 0], opacity: 1, scale: 1 },
      },
    });
    const r = (a) => (typeof a == "string" ? a : `${a}px`);
    Ir({
      effect: "creative",
      swiper: e,
      on: i,
      setTranslate: () => {
        const { slides: a, wrapperEl: c, slidesSizesGrid: l } = e,
          d = e.params.creativeEffect,
          { progressMultiplier: h } = d,
          m = e.params.centeredSlides,
          p = hn(e);
        if (m) {
          const f = l[0] / 2 - e.params.slidesOffsetBefore || 0;
          c.style.transform = `translateX(calc(50% - ${f}px))`;
        }
        for (let f = 0; f < a.length; f += 1) {
          const u = a[f],
            g = u.progress,
            w = Math.min(
              Math.max(u.progress, -d.limitProgress),
              d.limitProgress
            );
          let v = w;
          m ||
            (v = Math.min(
              Math.max(u.originalProgress, -d.limitProgress),
              d.limitProgress
            ));
          const _ = u.swiperSlideOffset,
            y = [e.params.cssMode ? -_ - e.translate : -_, 0, 0],
            b = [0, 0, 0];
          let M = !1;
          e.isHorizontal() || ((y[1] = y[0]), (y[0] = 0));
          let x = {
            translate: [0, 0, 0],
            rotate: [0, 0, 0],
            scale: 1,
            opacity: 1,
          };
          w < 0 ? ((x = d.next), (M = !0)) : w > 0 && ((x = d.prev), (M = !0)),
            y.forEach((D, z) => {
              y[z] = `calc(${D}px + (${r(x.translate[z])} * ${Math.abs(
                w * h
              )}))`;
            }),
            b.forEach((D, z) => {
              let R = x.rotate[z] * Math.abs(w * h);
              b[z] = R;
            }),
            (u.style.zIndex = -Math.abs(Math.round(g)) + a.length);
          const C = y.join(", "),
            S = `rotateX(${p(b[0])}deg) rotateY(${p(b[1])}deg) rotateZ(${p(
              b[2]
            )}deg)`,
            T =
              v < 0
                ? `scale(${1 + (1 - x.scale) * v * h})`
                : `scale(${1 - (1 - x.scale) * v * h})`,
            L =
              v < 0 ? 1 + (1 - x.opacity) * v * h : 1 - (1 - x.opacity) * v * h,
            P = `translate3d(${C}) ${S} ${T}`;
          if ((M && x.shadow) || !M) {
            let D = u.querySelector(".swiper-slide-shadow");
            if ((!D && x.shadow && (D = zr("creative", u)), D)) {
              const z = d.shadowPerProgress ? w * (1 / d.limitProgress) : w;
              D.style.opacity = Math.min(Math.max(Math.abs(z), 0), 1);
            }
          }
          const O = xs(d, u);
          (O.style.transform = P),
            (O.style.opacity = L),
            x.origin && (O.style.transformOrigin = x.origin);
        }
      },
      setTransition: (a) => {
        const c = e.slides.map((l) => ar(l));
        c.forEach((l) => {
          (l.style.transitionDuration = `${a}ms`),
            l.querySelectorAll(".swiper-slide-shadow").forEach((d) => {
              d.style.transitionDuration = `${a}ms`;
            });
        }),
          gn({ swiper: e, duration: a, transformElements: c, allSlides: !0 });
      },
      perspective: () => e.params.creativeEffect.perspective,
      overwriteParams: () => ({
        watchSlidesProgress: !0,
        virtualTranslate: !e.params.cssMode,
      }),
    });
  }
  function Vf(n) {
    let { swiper: e, extendParams: t, on: i } = n;
    t({
      cardsEffect: {
        slideShadows: !0,
        rotate: !0,
        perSlideRotate: 2,
        perSlideOffset: 8,
      },
    }),
      Ir({
        effect: "cards",
        swiper: e,
        on: i,
        setTranslate: () => {
          const { slides: o, activeIndex: a, rtlTranslate: c } = e,
            l = e.params.cardsEffect,
            { startTranslate: d, isTouched: h } = e.touchEventsData,
            m = c ? -e.translate : e.translate;
          for (let p = 0; p < o.length; p += 1) {
            const f = o[p],
              u = f.progress,
              g = Math.min(Math.max(u, -4), 4);
            let w = f.swiperSlideOffset;
            e.params.centeredSlides &&
              !e.params.cssMode &&
              (e.wrapperEl.style.transform = `translateX(${e.minTranslate()}px)`),
              e.params.centeredSlides &&
                e.params.cssMode &&
                (w -= o[0].swiperSlideOffset);
            let v = e.params.cssMode ? -w - e.translate : -w,
              _ = 0;
            const y = -100 * Math.abs(g);
            let b = 1,
              M = -l.perSlideRotate * g,
              x = l.perSlideOffset - Math.abs(g) * 0.75;
            const C =
                e.virtual && e.params.virtual.enabled ? e.virtual.from + p : p,
              S =
                (C === a || C === a - 1) &&
                g > 0 &&
                g < 1 &&
                (h || e.params.cssMode) &&
                m < d,
              T =
                (C === a || C === a + 1) &&
                g < 0 &&
                g > -1 &&
                (h || e.params.cssMode) &&
                m > d;
            if (S || T) {
              const D = (1 - Math.abs((Math.abs(g) - 0.5) / 0.5)) ** 0.5;
              (M += -28 * g * D),
                (b += -0.5 * D),
                (x += 96 * D),
                (_ = `${-25 * D * Math.abs(g)}%`);
            }
            if (
              (g < 0
                ? (v = `calc(${v}px ${c ? "-" : "+"} (${x * Math.abs(g)}%))`)
                : g > 0
                ? (v = `calc(${v}px ${c ? "-" : "+"} (-${x * Math.abs(g)}%))`)
                : (v = `${v}px`),
              !e.isHorizontal())
            ) {
              const D = _;
              (_ = v), (v = D);
            }
            const L = g < 0 ? `${1 + (1 - b) * g}` : `${1 - (1 - b) * g}`,
              P = `
        translate3d(${v}, ${_}, ${y}px)
        rotateZ(${l.rotate ? (c ? -M : M) : 0}deg)
        scale(${L})
      `;
            if (l.slideShadows) {
              let D = f.querySelector(".swiper-slide-shadow");
              D || (D = zr("cards", f)),
                D &&
                  (D.style.opacity = Math.min(
                    Math.max((Math.abs(g) - 0.5) / 0.5, 0),
                    1
                  ));
            }
            f.style.zIndex = -Math.abs(Math.round(u)) + o.length;
            const O = xs(l, f);
            O.style.transform = P;
          }
        },
        setTransition: (o) => {
          const a = e.slides.map((c) => ar(c));
          a.forEach((c) => {
            (c.style.transitionDuration = `${o}ms`),
              c.querySelectorAll(".swiper-slide-shadow").forEach((l) => {
                l.style.transitionDuration = `${o}ms`;
              });
          }),
            gn({ swiper: e, duration: o, transformElements: a });
        },
        perspective: () => !0,
        overwriteParams: () => ({
          _loopSwapReset: !1,
          watchSlidesProgress: !0,
          loopAdditionalSlides: e.params.cardsEffect.rotate ? 3 : 2,
          centeredSlides: !0,
          virtualTranslate: !e.params.cssMode,
        }),
      });
  }
  const qf = [
    _f,
    wf,
    yf,
    bf,
    xf,
    Sf,
    Tf,
    Ef,
    Mf,
    Cf,
    Pf,
    Af,
    kf,
    Of,
    Lf,
    Df,
    Ff,
    Yf,
    Nf,
    Xf,
    Hf,
    Gf,
    Vf,
  ];
  xt.use(qf);
  function Wf() {
    document.querySelectorAll(".swiper-container").forEach((e) => {
      const t = e.getAttribute("data-swiper-family"),
        i = t
          ? document.querySelector(
              `[data-swiper-button="next"][data-swiper-family="${t}"]`
            )
          : e.querySelector('[data-swiper-button="next"]'),
        r = t
          ? document.querySelector(
              `[data-swiper-button="prev"][data-swiper-family="${t}"]`
            )
          : e.querySelector('[data-swiper-button="prev"]'),
        s = Uf(e),
        a = jf(
          {
            slidesPerView: 3.5,
            spaceBetween: 20,
            speed: 600,
            loop: !0,
            grabCursor: !0,
            navigation: { nextEl: i, prevEl: r },
            breakpoints: {
              320: { slidesPerView: 1.2, spaceBetween: 20 },
              480: { slidesPerView: 2.2, spaceBetween: 20 },
              640: { slidesPerView: 3, spaceBetween: 20 },
            },
          },
          s
        );
      new xt(e, a);
    });
  }
  function Uf(n) {
    const e = {},
      t = n.getAttribute("data-swiper-slides"),
      i = n.getAttribute("data-swiper-space"),
      r = n.getAttribute("data-swiper-speed"),
      s = n.getAttribute("data-swiper-loop"),
      o = n.getAttribute("data-swiper-grab"),
      a = n.getAttribute("data-swiper-autoplay"),
      c = n.getAttribute("data-swiper-autoplay-delay");
    t && (e.slidesPerView = parseFloat(t)),
      i && (e.spaceBetween = parseInt(i)),
      r && (e.speed = parseInt(r)),
      s !== null && (e.loop = s !== "false"),
      o !== null && (e.grabCursor = o !== "false"),
      a !== null &&
        a !== "false" &&
        (e.autoplay = {
          delay: c ? parseInt(c) : 3e3,
          disableOnInteraction: !1,
        });
    const l = n.getAttribute("data-swiper-slides-mobile"),
      d = n.getAttribute("data-swiper-slides-tablet"),
      h = n.getAttribute("data-swiper-slides-desktop");
    return (
      (l || d || h) &&
        ((e.breakpoints = {}),
        l &&
          (e.breakpoints[320] = {
            slidesPerView: parseFloat(l),
            spaceBetween: parseInt(
              n.getAttribute("data-swiper-space-mobile") || i || 20
            ),
          }),
        d &&
          (e.breakpoints[480] = {
            slidesPerView: parseFloat(d),
            spaceBetween: parseInt(
              n.getAttribute("data-swiper-space-tablet") || i || 20
            ),
          }),
        h &&
          (e.breakpoints[640] = {
            slidesPerView: parseFloat(h),
            spaceBetween: parseInt(
              n.getAttribute("data-swiper-space-desktop") || i || 20
            ),
          })),
      e
    );
  }
  function jf(n, e) {
    const t = { ...n };
    return (
      Object.keys(e).forEach((i) => {
        i === "breakpoints" && e.breakpoints
          ? (t.breakpoints = { ...n.breakpoints, ...e.breakpoints })
          : (t[i] = e[i]);
      }),
      t
    );
  }
  function Kf() {
    const n = document.querySelectorAll("[counterup]");
    n.length > 0 &&
      n.forEach((e, t) => {
        let i = "countup" + t;
        e.setAttribute("id", i);
        let r = +e.textContent,
          s = +e.getAttribute("final-number"),
          o = 0,
          a = +e.getAttribute("count-duration"),
          c = new CountUp(i, r, s, o, a);
        ScrollTrigger.create({
          trigger: e,
          start: "top bottom",
          end: "bottom 20%",
          onLeaveBack: () => c.reset(),
          onEnterBack: () => c.start(),
        }),
          ScrollTrigger.create({
            trigger: e,
            start: "top 80%",
            end: "bottom top",
            onEnter: () => c.start(),
            onLeave: () => c.reset(),
          });
      });
  }
  function Zf() {
    const n = document.querySelectorAll("[component-time]");
    if (n.length > 0) {
      const e = () => {
        let i = new Date()
          .toLocaleTimeString("en-US", {
            hour: "numeric",
            minute: "2-digit",
            hour12: !0,
          })
          .toLowerCase()
          .split(":");
        n.forEach((r) => {
          r.innerHTML = `${i[0]}<span class="blink">:</span>${i[1]}`;
        });
      };
      e(), setInterval(e, 6e4);
    }
  }
  function Qf() {
    Jd(), Wf(), Kf(), Zf();
  }
  function Jf() {
    console.log("About page animations initialized.");
  }
  function ep() {
    Jf();
  }
  function tp() {
    document.querySelectorAll(".product_svg").forEach(function (e) {
      const t = e.textContent,
        r = new DOMParser().parseFromString(t, "image/svg+xml").documentElement;
      e.insertAdjacentElement("afterend", r);
    });
  }
  function ip() {
    document.querySelectorAll(".swiper.is--ingredients").forEach((e) => {
      const t = e.getAttribute("data-swiper-family"),
        i = t
          ? document.querySelector(
              `[data-swiper-button="next"][data-swiper-family="${t}"]`
            )
          : document.querySelector(".swiper-btn.is-right"),
        r = t
          ? document.querySelector(
              `[data-swiper-button="prev"][data-swiper-family="${t}"]`
            )
          : document.querySelector(".swiper-btn.is-left"),
        s = rp(e),
        a = sp(
          {
            slidesPerView: 3.3,
            spaceBetween: 20,
            grabCursor: !0,
            loop: !0,
            keyboard: !0,
            navigation: { nextEl: i, prevEl: r },
            breakpoints: {
              320: { slidesPerView: 1.2, spaceBetween: 15 },
              480: { slidesPerView: 1.5, spaceBetween: 15 },
              768: { slidesPerView: 2.2, spaceBetween: 15 },
              1024: { slidesPerView: 2.5, spaceBetween: 20 },
              1440: { slidesPerView: 3.3, spaceBetween: 20 },
            },
          },
          s
        );
      new xt(e, a);
    });
  }
  function rp(n) {
    const e = {},
      t = n.getAttribute("data-swiper-slides"),
      i = n.getAttribute("data-swiper-space"),
      r = n.getAttribute("data-swiper-speed"),
      s = n.getAttribute("data-swiper-loop"),
      o = n.getAttribute("data-swiper-grab"),
      a = n.getAttribute("data-swiper-keyboard"),
      c = n.getAttribute("data-swiper-autoplay"),
      l = n.getAttribute("data-swiper-autoplay-delay");
    t && (e.slidesPerView = parseFloat(t)),
      i && (e.spaceBetween = parseInt(i)),
      r && (e.speed = parseInt(r)),
      s !== null && (e.loop = s !== "false"),
      o !== null && (e.grabCursor = o !== "false"),
      a !== null && (e.keyboard = a !== "false"),
      c !== null &&
        c !== "false" &&
        (e.autoplay = {
          delay: l ? parseInt(l) : 3e3,
          disableOnInteraction: !1,
        });
    const d = n.getAttribute("data-swiper-slides-320"),
      h = n.getAttribute("data-swiper-slides-480"),
      m = n.getAttribute("data-swiper-slides-768"),
      p = n.getAttribute("data-swiper-slides-1024"),
      f = n.getAttribute("data-swiper-slides-1440");
    return (
      (d || h || m || p || f) &&
        ((e.breakpoints = {}),
        d &&
          (e.breakpoints[320] = {
            slidesPerView: parseFloat(d),
            spaceBetween: parseInt(
              n.getAttribute("data-swiper-space-320") || i || 15
            ),
          }),
        h &&
          (e.breakpoints[480] = {
            slidesPerView: parseFloat(h),
            spaceBetween: parseInt(
              n.getAttribute("data-swiper-space-480") || i || 15
            ),
          }),
        m &&
          (e.breakpoints[768] = {
            slidesPerView: parseFloat(m),
            spaceBetween: parseInt(
              n.getAttribute("data-swiper-space-768") || i || 15
            ),
          }),
        p &&
          (e.breakpoints[1024] = {
            slidesPerView: parseFloat(p),
            spaceBetween: parseInt(
              n.getAttribute("data-swiper-space-1024") || i || 20
            ),
          }),
        f &&
          (e.breakpoints[1440] = {
            slidesPerView: parseFloat(f),
            spaceBetween: parseInt(
              n.getAttribute("data-swiper-space-1440") || i || 20
            ),
          })),
      e
    );
  }
  function sp(n, e) {
    const t = { ...n };
    return (
      Object.keys(e).forEach((i) => {
        i === "breakpoints" && e.breakpoints
          ? (t.breakpoints = { ...n.breakpoints, ...e.breakpoints })
          : (t[i] = e[i]);
      }),
      t
    );
  }
  function np() {
    gsap.registerPlugin(ScrollTrigger);
    const n = document.querySelector('[data-section="product-sticky-main"]'),
      e = document.querySelector('[data-section="product-hero"]'),
      t = document.querySelector('[data-section="product-sticky-trigger"]');
    ScrollTrigger.create({
      trigger: e,
      start: "bottom top",
      end: "bottom top",
      onEnter: () => gsap.to(n, { y: "0%", duration: 0.6, ease: "expo.out" }),
      onLeaveBack: () =>
        gsap.to(n, { y: "105%", duration: 0.6, ease: "expo.out" }),
    }),
      ScrollTrigger.create({
        trigger: t,
        start: "top bottom",
        onEnter: () =>
          gsap.to(n, { y: "105%", duration: 0.6, ease: "expo.out" }),
        onLeaveBack: () =>
          gsap.to(n, { y: "0%", duration: 0.6, ease: "expo.out" }),
      });
  }
  function ap() {
    tp(), ip(), np();
  }
  function op() {
    const n = document.querySelector("[data-page-name]");
    if (!n) {
      console.warn("No data-page-name attribute found on the page wrapper.");
      return;
    }
    const e = n.getAttribute("data-page-name");
    Qd();
    const i = { home: Qf, about: ep, treatment: ap }[e];
    i ? i() : console.warn(`No specific animations found for page: ${e}`);
  }
  document.addEventListener("DOMContentLoaded", () => {
    op();
  }),
    console.log("Hello, Vite!");
});
