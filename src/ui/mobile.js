// Sessio 63: puhelinversio (käyttäjä: peli pyörii hyvin kännyllä, vaatisi
// vain joystick-ohjauksen ja GUI:n säätöä). Sama peli ja sama osoite:
// kosketusnäytöllä mobiilitila kytkeytyy itsestään (?mobile=1 pakottaa,
// ?mobile=0 estää).
//
// Ohjaimet syöttävät saman tilan kuin näppäimistö ja hiiri (player/input.js),
// joten pelilogiikkaa ei ole kahdesti:
//  - vasen puoli: joystick syntyy peukalon kohdalle (analoginen suunta;
//    reunaan asti = juoksu, kuten Shift);
//  - oikea puoli: pyyhkäisy kääntää katsetta;
//  - toimintonapit: Lyö (hiiren 1, pidettävissä: iskusarjat ja jousi),
//    Käytä (hiiren 2: torju, syö, aseta, rakennusvalikko), Poimi (E),
//    Hyppy (välilyönti), Kyykky (C);
//  - yläreuna: Tauko, Reppu (Tab), Kartta (M), Opas (T), Heitä (Q),
//    Toinen käsi (F);
//  - pikapalkin paikkaa napauttamalla valitaan esine;
//  - repussa, kartalla ja rakennusvalikossa Sulje-nappi (Esc).
// Valikkojen näppäinkäsittelijät saavat oikeat keydown/keyup-tapahtumat.

const params = new URLSearchParams(location.search);
export const MOBILE = params.get('mobile') === '1'
  || (params.get('mobile') !== '0' && window.matchMedia('(hover: none) and (pointer: coarse)').matches);

// Näppäinvihjeet kosketusnappien nimiksi (toimintokehotteet ym.).
const HINTS = [
  [/\[Hiiri 1\]/g, '[Lyö]'], [/\[Hiiri 2\]/g, '[Käytä]'], [/\[E\]/g, '[Poimi]'],
  [/\[Tab\]/g, '[Reppu]'], [/\[F\] \/ /g, ''], [/\[F\]/g, '[Käsi]'], [/\[Välilyönti\]/g, '[Hyppy]'],
  [/\[R\]/g, '[Käännä]'], [/\[X\]/g, '[Pura]'], [/\[M\]/g, '[Kartta]'], [/\[Q\]/g, '[Heitä]'],
];
export function mobileText(s) {
  if (!MOBILE || !s) return s;
  for (const [re, to] of HINTS) s = s.replace(re, to);
  return s;
}

function key(code, down) {
  window.dispatchEvent(new KeyboardEvent(down ? 'keydown' : 'keyup', { code, key: code, bubbles: true }));
}
function tapKey(code) {
  key(code, true);
  setTimeout(() => key(code, false), 60);
}

const ICON = {
  pause: '<svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg>',
  bag: '<svg viewBox="0 0 24 24"><path d="M6 8h12l-1 12H7zM9 8V6a3 3 0 0 1 6 0v2"/></svg>',
  map: '<svg viewBox="0 0 24 24"><path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14"/></svg>',
  guide: '<svg viewBox="0 0 24 24"><path d="M12 7v1M12 11v6"/><circle cx="12" cy="12" r="9"/></svg>',
  throw: '<svg viewBox="0 0 24 24"><path d="M5 19L19 5M19 5h-7M19 5v7"/></svg>',
  hand: '<svg viewBox="0 0 24 24"><path d="M8 13V6a1.5 1.5 0 0 1 3 0v6M11 11V4.5a1.5 1.5 0 0 1 3 0V11M14 11V6a1.5 1.5 0 0 1 3 0v8a6 6 0 0 1-6 6h-1a5 5 0 0 1-4-2l-3-4a1.5 1.5 0 0 1 2.3-2L8 14"/></svg>',
  close: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',
};

export class MobileControls {
  constructor(input) {
    this.input = input;
    this.state = 'boot';
    document.body.classList.add('mobile');
    const root = this.root = document.createElement('div');
    root.id = 'touch';
    root.innerHTML = `
      <div class="t-zone t-move"></div>
      <div class="t-zone t-look"></div>
      <div class="t-stick"><div class="t-knob"></div></div>
      <div class="t-top">
        <button class="t-sm" data-tap="Escape" data-act="pause" aria-label="Tauko">${ICON.pause}</button>
        <button class="t-sm" data-tap="Tab" aria-label="Reppu">${ICON.bag}</button>
        <button class="t-sm" data-tap="KeyM" aria-label="Kartta">${ICON.map}</button>
        <button class="t-sm" data-tap="KeyT" aria-label="Opas">${ICON.guide}</button>
        <button class="t-sm" data-tap="KeyQ" aria-label="Heitä">${ICON.throw}</button>
        <button class="t-sm" data-tap="KeyF" aria-label="Toinen käsi">${ICON.hand}</button>
      </div>
      <div class="t-btns">
        <button class="t-b t-attack" data-mouse="0"><span>Lyö</span></button>
        <button class="t-b t-use" data-mouse="2"><span>Käytä</span><small>torju</small></button>
        <button class="t-b t-pick" data-hold="KeyE"><span>Poimi</span></button>
        <button class="t-b t-jump" data-hold="Space"><span>Hyppy</span></button>
        <button class="t-b t-crouch" data-tap="KeyC"><span>Kyykky</span></button>
      </div>
      <button class="t-close" data-tap="Escape">${ICON.close}<span>Sulje</span></button>
      <div class="t-rotate"><div>Käännä puhelin vaakatasoon</div></div>`;
    document.body.appendChild(root);
    this.stick = root.querySelector('.t-stick');
    this.knob = root.querySelector('.t-knob');
    this.move = null;   // { id, x0, y0 }
    this.lookId = null;
    this.lookX = 0;
    this.lookY = 0;

    const zoneMove = root.querySelector('.t-move');
    const zoneLook = root.querySelector('.t-look');
    zoneMove.addEventListener('pointerdown', (e) => this._moveStart(e));
    zoneLook.addEventListener('pointerdown', (e) => this._lookStart(e));
    window.addEventListener('pointermove', (e) => this._pointerMove(e), { passive: false });
    window.addEventListener('pointerup', (e) => this._pointerEnd(e));
    window.addEventListener('pointercancel', (e) => this._pointerEnd(e));
    // Selain ei saa vierittää, zoomata eikä tuottaa hiiritapahtumia ohjaimista.
    root.addEventListener('touchstart', (e) => { if (e.target.closest('#touch')) e.preventDefault(); }, { passive: false });
    root.addEventListener('contextmenu', (e) => e.preventDefault());

    for (const b of root.querySelectorAll('button')) {
      b.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        b.setPointerCapture?.(e.pointerId);
        b.classList.add('on');
        if (b.dataset.act === 'pause') { this.input.unlock(); return; }
        if (b.dataset.tap) tapKey(b.dataset.tap);
        if (b.dataset.hold) key(b.dataset.hold, true);
        if (b.dataset.mouse) this.input.setButton(+b.dataset.mouse, true);
      });
      const up = () => {
        if (!b.classList.contains('on')) return;
        b.classList.remove('on');
        if (b.dataset.hold) key(b.dataset.hold, false);
        if (b.dataset.mouse) this.input.setButton(+b.dataset.mouse, false);
      };
      b.addEventListener('pointerup', up);
      b.addEventListener('pointercancel', up);
      b.addEventListener('lostpointercapture', up);
    }

    // Tekstit kosketusnäytölle.
    const hint = document.querySelector('#death .hint');
    if (hint) hint.textContent = 'Napauta näyttöä herätäksesi';
    const sens = document.querySelector('#set-sens')?.parentElement?.querySelector('span');
    if (sens) sens.textContent = 'Katseen herkkyys';

    // HUD:n mittakaava näytön mukaan (HUD on suunniteltu n. 1280 × 720:lle).
    const fit = () => {
      const k = Math.max(0.45, Math.min(1, window.innerWidth / 1280, window.innerHeight / 720));
      document.documentElement.style.setProperty('--hud-zoom', k.toFixed(3));
      document.documentElement.style.setProperty('--touch-k', Math.max(0.75, Math.min(1.25, window.innerHeight / 400)).toFixed(3));
    };
    fit();
    window.addEventListener('resize', fit);
    window.addEventListener('orientationchange', () => setTimeout(fit, 300));

    // Koko näyttö ja vaakatasolukitus ensimmäisestä kosketuksesta (Android;
    // iPhone ei salli, jolloin selaimen palkit jäävät).
    const full = () => {
      const el = document.documentElement;
      if (document.fullscreenElement || !el.requestFullscreen) return;
      el.requestFullscreen({ navigationUI: 'hide' }).then(() => screen.orientation?.lock?.('landscape').catch(() => {})).catch(() => {});
    };
    document.addEventListener('pointerdown', full, { capture: true });
  }

  // Tila main.js:stä: ohjaimet näkyvät vain pelatessa; Sulje-nappi repussa,
  // kartalla ja rakennusvalikossa.
  setState(state) {
    if (state === this.state) return;
    this.state = state;
    this.root.dataset.state = state;
    if (state !== 'playing') this._release();
  }

  _release() {
    this.move = null;
    this.lookId = null;
    this.stick.classList.remove('on');
    this._setAxis(0, 0);
    for (const b of this.root.querySelectorAll('button.on')) b.dispatchEvent(new Event('lostpointercapture'));
  }

  // Kosketusalueet peittävät ruudun: pikapalkin paikka ja kuolinruutu
  // käsitellään täällä (HUD on alueiden alla).
  _hudTap(e) {
    // HUD:ssa on pointer-events: none, joten osuma lasketaan paikkojen rajoista.
    const death = document.getElementById('death');
    if (death && !death.classList.contains('hidden')) { tapKey('Space'); return true; }
    const hotbar = document.getElementById('hotbar');
    const slots = hotbar ? hotbar.children : [];
    for (let i = 0; i < slots.length && i < 9; i++) {
      const r = slots[i].getBoundingClientRect();
      if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) {
        tapKey(`Digit${i + 1}`);
        return true;
      }
    }
    return false;
  }

  _moveStart(e) {
    if (this.state !== 'playing' || this.move) return;
    e.preventDefault();
    if (this._hudTap(e)) return;
    this.move = { id: e.pointerId, x0: e.clientX, y0: e.clientY };
    const k = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--touch-k')) || 1;
    this.R = 58 * k;
    this.stick.style.left = `${e.clientX}px`;
    this.stick.style.top = `${e.clientY}px`;
    this.stick.classList.add('on');
    this.knob.style.transform = 'translate(-50%, -50%)';
  }

  _lookStart(e) {
    if (this.state !== 'playing' || this.lookId !== null) return;
    e.preventDefault();
    if (this._hudTap(e)) return;
    this.lookId = e.pointerId;
    this.lookX = e.clientX;
    this.lookY = e.clientY;
  }

  _pointerMove(e) {
    if (this.move && e.pointerId === this.move.id) {
      e.preventDefault();
      let dx = e.clientX - this.move.x0, dy = e.clientY - this.move.y0;
      const d = Math.hypot(dx, dy), R = this.R;
      // Peukalo karkaa: alusta seuraa (joystick liukuu sormen mukana).
      if (d > R * 1.4) {
        const pull = (d - R * 1.4) / d;
        this.move.x0 += dx * pull; this.move.y0 += dy * pull;
        this.stick.style.left = `${this.move.x0}px`;
        this.stick.style.top = `${this.move.y0}px`;
        dx = e.clientX - this.move.x0; dy = e.clientY - this.move.y0;
      }
      const m = Math.min(1, Math.hypot(dx, dy) / R);
      const a = Math.atan2(dy, dx);
      const kx = Math.cos(a) * m, ky = Math.sin(a) * m;
      this.knob.style.transform = `translate(calc(-50% + ${kx * R}px), calc(-50% + ${ky * R}px))`;
      // Kuollut alue pienille liikkeille.
      const mm = m < 0.12 ? 0 : (m - 0.12) / 0.88;
      this._setAxis(Math.cos(a) * mm, -Math.sin(a) * mm, m > 0.96);
    } else if (this.lookId !== null && e.pointerId === this.lookId) {
      e.preventDefault();
      const dx = e.clientX - this.lookX, dy = e.clientY - this.lookY;
      this.lookX = e.clientX; this.lookY = e.clientY;
      // Pyyhkäisy näytön leveyden yli ≈ puoli kierrosta (herkkyysasetus kertoo lisäksi).
      this.input.look(dx * 1.7, dy * 1.7);
    }
  }

  _pointerEnd(e) {
    if (this.move && e.pointerId === this.move.id) {
      this.move = null;
      this.stick.classList.remove('on');
      this._setAxis(0, 0);
    }
    if (e.pointerId === this.lookId) this.lookId = null;
  }

  // Analoginen suunta pelaajalle; näppäimet veneille ym. (kynnys), juoksu reunassa.
  _setAxis(x, y, run = false) {
    const I = this.input;
    I.axisX = x; I.axisY = y;
    I.axisActive = x !== 0 || y !== 0;
    const set = (code, on) => (on ? I.keys.add(code) : I.keys.delete(code));
    set('KeyW', y > 0.35); set('KeyS', y < -0.35); set('KeyD', x > 0.35); set('KeyA', x < -0.35);
    set('ShiftLeft', run && I.axisActive);
  }
}
