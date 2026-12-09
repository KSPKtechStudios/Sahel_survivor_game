// Näppäimistö ja hiiri. Hiiri lukitaan (pointer lock) pelatessa.
// Sessio 63: kosketustila (puhelin, ui/mobile.js). Kosketusohjaimet syöttävät
// saman tilan kuin näppäimistö ja hiiri (näppäimet, painikkeet, katseen
// liike), joten pelilogiikka ei erota niitä. Hiiren lukitusta ei puhelimessa
// ole, joten lock()/unlock() jäljittelevät sitä (sama pointerlockchange-
// tapahtuma, johon pelin tilasiirtymät nojaavat). Joystick antaa lisäksi
// analogisen suunnan (axisX/axisY), jolloin pieni kallistus kävelee hitaasti.
export class Input {
  constructor(canvas, { touch = false } = {}) {
    this.touch = touch;
    this._fakeLock = false;
    this.axisX = 0;
    this.axisY = 0;
    this.axisActive = false;
    this.canvas = canvas;
    this.keys = new Set();
    this.pressed = new Set(); // tällä ruudulla painetut
    this.mouseDX = 0;
    this.mouseDY = 0;
    this.buttons = new Set();
    this.clicked = new Set();
    this.wheel = 0;
    this.locked = false;
    this.enabled = true; // pois päältä, kun valikko/reppu on auki
    this.sensitivity = 0.0022;
    this.invertY = false;

    window.addEventListener('keydown', (e) => {
      if (e.code === 'Tab' || (this.locked && (e.code === 'Space' || e.code.startsWith('Arrow')))) e.preventDefault();
      // Selaimen pikanäppäimet (Ctrl+D, Ctrl+S…) pois pelatessa; Ctrl on kyykky.
      // (Ctrl+W/T/N ei voi estää; siksi peli kysyy ennen sivulta poistumista.)
      if (this.locked && (e.ctrlKey || e.metaKey)) e.preventDefault();
      if (!e.repeat) this.pressed.add(e.code);
      this.keys.add(e.code);
    });
    window.addEventListener('keyup', (e) => this.keys.delete(e.code));
    window.addEventListener('blur', () => { this.keys.clear(); this.buttons.clear(); });

    document.addEventListener('mousemove', (e) => {
      if (!this.locked || this.touch) return;
      // Suodata selainten satunnaiset valtavat hypyt.
      if (Math.abs(e.movementX) > 400 || Math.abs(e.movementY) > 400) return;
      this.mouseDX += e.movementX;
      this.mouseDY += e.movementY;
    });
    document.addEventListener('mousedown', (e) => {
      // Kosketustilassa napautuksista syntyvät hiiritapahtumat eivät ole iskuja.
      if (!this.locked || this.touch) return;
      this.buttons.add(e.button);
      this.clicked.add(e.button);
    });
    document.addEventListener('mouseup', (e) => this.buttons.delete(e.button));
    document.addEventListener('contextmenu', (e) => { if (this.locked) e.preventDefault(); });
    document.addEventListener(
      'wheel',
      (e) => { if (this.locked) this.wheel += Math.sign(e.deltaY); },
      { passive: true },
    );
    document.addEventListener('pointerlockchange', () => {
      this.locked = this.touch ? this._fakeLock : document.pointerLockElement === this.canvas;
      if (!this.locked) { this.keys.clear(); this.buttons.clear(); }
    });
  }

  lock() {
    if (this.touch) {
      if (!this._fakeLock) { this._fakeLock = true; document.dispatchEvent(new Event('pointerlockchange')); }
      return;
    }
    try {
      const p = this.canvas.requestPointerLock();
      if (p && p.catch) p.catch(() => {});
    } catch {
      /* pointerlockerror-tapahtuma hoitaa virheen */
    }
  }

  unlock() {
    if (this.touch) {
      if (this._fakeLock) { this._fakeLock = false; document.dispatchEvent(new Event('pointerlockchange')); }
      return;
    }
    if (document.pointerLockElement) document.exitPointerLock();
  }

  // Kosketusohjaimille (ui/mobile.js): hiiren painike 0 (lyö) tai 2 (torju/käytä).
  setButton(b, down) {
    if (down) {
      if (!this.locked) return;
      this.buttons.add(b);
      this.clicked.add(b);
    } else this.buttons.delete(b);
  }

  // Katseen liike kosketuksesta (kuvapisteinä, kuten hiiren liike).
  look(dx, dy) {
    if (!this.locked) return;
    this.mouseDX += dx;
    this.mouseDY += dy;
  }

  down(code) {
    return this.enabled && this.keys.has(code);
  }

  // Lopuksi joka ruudulla: nollaa kertaluonteiset tapahtumat.
  endFrame() {
    this.pressed.clear();
    this.clicked.clear();
    this.mouseDX = 0;
    this.mouseDY = 0;
    this.wheel = 0;
  }
}
