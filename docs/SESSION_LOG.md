# Sessioloki

Uusin merkintä ylimpänä.

## 2026-12-09 (sessio 63)
**Tehtiin**
- Käyttäjä: puhelimelle sopiva versio (pyörii hyvin kännyllä), joystick-ohjaus ja GUI:n säätö.
- Ratkaisu: puhelintila samassa pelissä (`ui/mobile.js`, `mobile.css`), ei erillistä kopiota. `Input`: kosketustila, hiiren lukituksen jäljitelmä, analoginen suunta; `player.js` käyttää sitä.
- Testattu puhelimen emuloinnilla (Playwright 844 × 390, kosketus; scratchpad `mobtest.mjs`, `mobdbg.mjs`): intro napautuksella, valikko, maailman luonti napautuksilla, joystick (liike ≈ 7 m), katse, Lyö pohjassa, pikapalkki, reppu ja Sulje, tauko ja Jatka, kartta ja Sulje. Kuvat: `m_*.png`.
- Korjattu testin aikana: Maailmat-paneelin "Luo maailma" jäi ruudun alle (kaksi saraketta matalalla näytöllä), pikapalkin osuma (HUD ilman pointer-eventsiä → rajoista).
- Työympäristö vaihtui (uusi kontti); työ tehtiin samaan haaraan kuin PR #6 (avoinna), joten PR kattaa nyt suorituskyvyn ja puhelinversion.

**Kesken / tiedossa**
- Oikealla puhelimella ei testattu (ei laitetta pilvessä); koko näytön tila ja vaakalukitus toimivat vain Androidilla.
- Repun pikasiirto ja pinon jako, kartan sormiohjaus, rakennuksen R/X ja veneen purjenapit puuttuvat (TODO).

**Seuraavaksi**
- Käyttäjän kokemus puhelimella: nappien koko ja paikat, herkkyys, FPS.

## 2026-11-23 (sessio 62)
**Tehtiin**
- Käyttäjä: palataan selainpeliin, se ei käytännössä pyöri hyvälläkään koneella; LODeja ja renderöintioptimointeja.
- Haara aloitettiin uudelleen mainin päältä (PR #3 ja Godot-kokeilu, PR #5, yhdistetty). Godot-kansioon ei koskettu.
- Mittaus ennen muutoksia (scratchpad `perf.mjs`, `perf2.mjs`, `perf3.mjs`): piirtokutsut ja kolmiot neljässä biomissa, erittely mallityypeittäin ja varjoihin, JS-profiili (JS ei pullonkaula).
- Muutokset: näkymäkarsinta (`instancePool.js`, `world.cull`), sumun takaraja, `lodNear` sademetsäpuille, pikselitiheys ja MSAA (`post.setSamples`), canvas ilman antialiasia.
- Tulos: sademetsä 21,5 → 9,2 M kolmiota (kaksi ruutua), karsti 15,6 → 4,1 M, aavikko 4,6 → 1,4 M, savanni 2,5 → 1,25 M.
- Vertailukuva savannilla (main vs. optimoitu, `cmpshot.mjs`): sama sisältö, myös reunoilla. Sademetsän kuvaa ei saatu (kontin muisti loppui ohjelmistorenderöinnissä kummallakin versiolla).
- eslint puhdas.

**Kesken / tiedossa**
- Oikeaa FPS:ää ei voi mitata pilvessä (ohjelmistorenderöinti); käyttäjä mittaa omalla koneellaan.
- Sademetsä on yhä raskain (n. 4,6 M kolmiota ruudussa varjoineen).

**Seuraavaksi**
- Käyttäjän FPS-luvut. Sitten tarvittaessa maaston LOD, sademetsän kevyempi kaukomalli, varjojen rajaus tai jälkikäsittelyn keventäminen (TODO).

## 2026-11-02 (sessio 61)
**Tehtiin**
- Keskusteltiin pelimoottoriin siirrosta (Unity, Unreal, Godot). Käyttäjä: WebGL tulee vastaan, tavoite on Minecraft- ja Valheim-tyylinen avoimen maailman selviytymispeli Afrikassa ja melko hyvä grafiikka; valittiin kokeiluun Godot, aloitetaan perusmekaniikasta.
- Godot 4.7.2 toimii pilvessä: testit ilman näyttöä, kuvat Xvfb:llä (OpenGL llvmpipe ja Vulkan lavapipe, `apt install mesa-vulkan-drivers`).
- `godot/`: projekti, kohina, asetukset, pelaaja, koemaasto, pääscene, testit ja vertailuarvot alkuperäisestä JS:stä. 23/23 tarkistusta läpi; pelaajan reitti täsmälleen sama kuin JS:ssä 780 ruudun ajan.
- Löydökset: 32-bittinen `Vector3` erotti reitin (korjattu 64-bittisellä simulaatiolla); Godotin JSON-jäsennys heittää viimeisen bitin; JS-pelaaja pääsi koetasanteen päälle liukumalla seinää pitkin; kamera menee seinän läpi, kun seinän vieressä käännytään.
- Kuvat (scratchpad `shots/`, `shotsfp/`).

**Kesken / tiedossa**
- Käyttäjä pyysi aluksi, ettei GitHubiin kirjoiteta; myöhemmin hän salli pushauksen (ei saa sotkea selainpeliä: muutokset vain `godot/`- ja `docs/`-kansioissa). Haara pushattu, PR:ää ei avattu.
- Ei selaintestilinkkiä: Godot-versio ajetaan Godot-editorissa (ohje `godot/README.md`).

**Seuraavaksi**
- Käyttäjä kokeilee omalla koneellaan (F5). Sitten vaihe 2: oikea maasto (`terrain.js`) vertailutesteineen.

## 2026-11-02 (sessio 60, jatko 2)
**Tehtiin**
- Käyttäjän palaute:
  - logo kaipaa reunuksia;
  - gasellit näkyvät tarpeeksi;
  - kipinät oikean näköisiksi (soihtu ja nuotio);
  - kekäleitä nuotiosta;
  - iskulause pois;
  - klikkausruudut pois.
- `render/sparks.js` (uusi): kipinät viiruina; `campfire.js` kipinäsimulaatio ja kekäleet; `torchFlame.js` käyttää viiruja.
- Testisivulla (`firetest2`) kipinät ja kekäle; ensin kolmiot karsittiin (takapinta) ja varattu sana `half` esti kääntämisen; korjattu.
- Logo: reunus ja varjo SVG-suotimessa, fontti 900, reikiä vähemmän (`logotest`, 3 kierrosta).
- Klikkausruudut pois (`main.js`, `menu.js`, `index.html`), äänten avaus intron ohituksessa.
- eslint puhdas.

**Kesken / tiedossa**
- Kipinöiden tiheys ja kekäleiden väli ovat arvioita; käyttäjä arvioi.

**Seuraavaksi**
- Käyttäjän palaute; avoin kysymys oikeista äänitteistä itse peliin.

## 2026-11-02 (sessio 60, jatko)
**Tehtiin**
- Käyttäjän palaute:
  - pelkistetty tyyli toimii, mutta osittain rustiikkisempi;
  - maaksi multatekstuuri, jossa vain pari jalanjälkeä, ja pehmeät siirtymät;
  - tavoite Valheim-tyylinen, kotoisa ja lämmin valikko, jossa haluaa viettää aikaa;
  - kysy välillä.
- Kysyttiin vaihtoehdot. Käyttäjä valitsi kuluneen logon, Cinzel säilyy, tulikärpäset ja yöäänet, elämää horisontissa ja vaihtelevan sään; PR:t yhdistää käyttäjä. Lisäksi pyydettiin nuotiolle soihdun liekkifysiikat ja ehdotettiin internetiä äänimaailmaan.
- CLAUDE.md: pushaa aina, käyttäjä yhdistää PR:t, kysy välillä.
- Multamaa: Poly Havenin CC0-mullat (`assets/textures/camp`), sekoitus sävyttimessä maskin mukaan, viisi jalanjälkeä, ruohon pehmeä raja (`clearingFade`).
- Nuotio: soihdun tilavuusliekit (`campfire.js` `Tongue`), testattu erillisellä testisivulla (tyyni ja tuulinen), suurennettu, kun ensimmäinen oli liian ohut.
- Logo: SVG-suodin `#logo-worn`, neljä kokeiltua versiota (`logotest.mjs`).
- Valikon elämä `ui/menuLife.js`: linnut (näkyvät, V-muodostelma kuvassa), tulikärpäset (204 kpl, näkyvät yökuvassa), illan säävariantit. Gasellit eivät näy heinikon takia (näkyvyyslaskenta `herdcalc*.mjs`).
- Äänet: haettiin Freesoundista CC0-äänitteet (spektrogrammeilla valittu), tehtiin saumattomat silmukat ffmpeg- ja numpy-skriptillä (`mkloop.py`), tasattiin LUFS-mittauksella; `sfx.js` käyttää niitä, ja synteesi jää varalle. Selaintesti: kaikki kuusi latautuvat, silmukat soivat ja yöäänet ajastuvat.
- Kuvat (scratchpad): `g1_*`, `s3_*`, `life*_*`, `fire_*`. eslint puhdas.

**Kesken / tiedossa**
- Gasellilauma ei näy pääkuvassa (kysytty käyttäjältä).
- Ääniä ei voi kuunnella testiympäristössä; tasot on asetettu mittausten perusteella, ja käyttäjä arvioi ne.

**Seuraavaksi**
- Käyttäjän vastaukset (gasellit, äänitteet peliin) ja palaute.

## 2026-11-01 (sessio 60)
**Tehtiin**
- Käyttäjän palaute session 59 valikoista:
  - bugi: Pelaa → takaisin päävalikkoon, animaatio menee super nopeasti;
  - leirin maa voisi olla mutaista tai eri väristä;
  - kohtaus hyvä, mutta valikon elementit ja grafiikka eivät laadukkaita.
- Nopeusbugi: mitattiin ensin näennäiskellolla (60 kuvaa/s, scratchpad `speed2.mjs`), että pelisilmukka etenee pelaamisen jälkeen yhtä nopeasti. Vika oli kameran siirtymässä (katsepisteen liu'utus läheltä kauas). `main.js` `updateMenuCamera`: ajastettu siirtymä 2,6 s, smootherstep ja kvaternio. Mittaus (`camtest.mjs`): enintään 0,51° kuvaa kohti molempiin suuntiin, yhteensä noin 42°.
- Tallattu maa: `menuCamp.js` `trampledGround` (väri ja läpinäkyvyys, karheus ja normaalikartta) ja maastoa seuraava verkko. Ensimmäinen versio oli liian vaalea, ja jäljet näyttivät ∞-kuvioilta; korjattu tummemmaksi ja hankaumilla.
- Valikkoulkoasu uusittu: `menu.css` (keskiosa kokonaan), `index.html` (logo, `sheet`-paneelit, nappien selitteet pois), `menu.js` (liukusäätimen täyttö).
- Valikon nuotion valo liekin kohdalle (kekopuut näkyivät mustina).
- Kuvat (scratchpad `shot.mjs`, `shot2.mjs`; 1280 × 720): päävalikko, Maailmat, Asetukset, taukovalikko ja latausruutu. Ei virheitä konsolissa. eslint muutetuille tiedostoille puhdas.

**Kesken / tiedossa**
- Ulkoasu on oma tulkinta "laadukkaasta"; käyttäjä arvioi.
- Ohjelmistorenderöinnissä kuva on hidas, joten liikkeitä ei voinut katsoa; kameran siirtymä mitattiin numeroina.
- Taukovalikon tiivistetty ohjainkortti kuvattiin vasta ennen tiivistystä.

**Seuraavaksi**
- Käyttäjän palaute uudesta ulkoasusta, maasta ja kamerasta.

## 2026-11-01 (sessio 59, jatko)
**Tehtiin**
- Valikot kokonaan uusiksi käyttäjän vastausten mukaan (DESIGN.md).
- Nuotioleiri valikkomaailmaan (`ui/menuCamp.js`, `terrain.js` `MENU_CAMP`, `campProps`, `chunkGen.js`):
  - leiripaikka valittiin skriptillä (`s59/campfind.mjs`) ja kuvattiin (`s59/spotshot.mjs`);
  - kamerakuvat paneelin mukaan, ilta vaihtuu yöksi.
- Käyttäjän palaute kesken työn: nuotio huono ja harva, puu leirin viereen. Tehtiin uusi tuli (`render/campfire.js`) ja uusi nuotiomalli (`items.js` `makeCampfireBase`), ja ne otettiin käyttöön myös pelin nuotioissa ja soihtutelineissä (`structures.js`). Lisäksi akaasia leirin viereen.
- Uusi UI:
  - `index.html` (logo-malli, paneelit) ja `menu.css` kokonaan uusi;
  - `menu.js`: logo, Jatka-nappi, kamerakuva;
  - Cinzel-fontti ja `assets/ui/bogolan.png`.
- Äänet: `sfx.campfire` (rätinä ja sirkat).
- Testit, kaikki ilman virheitä:
  - `s59/campshot.mjs`, `s59/menushot.mjs` ja `s59/pauseshot2.mjs`: valikko, maailmat, asetukset, tekijät, yö, lataus ja tauko;
  - `s58/fireshot.mjs`: pelin nuotio ja soihtuteline;
  - savutesti `karstshot.mjs`.
- Lint: ei uusia virheitä (9 vanhaa globaalivirhettä).

**Kesken / tiedossa**
- Logon nimi on työnimi.
- Ääniä ei voi kuunnella testiympäristössä, joten ne arvioi käyttäjä.

**Seuraavaksi**
- Käyttäjän palaute valikoista, nuotiosta ja äänistä.

## 2026-11-01 (sessio 59)
**Tehtiin**
- Käyttäjä pyysi valikoiden täydellistä uudistusta (DESIGN.md, sessio 59) ja vastasi kysymyksiin. Työ on kesken.
- Korjattiin reunan vesipisarabugi (`post.js` `uSplash`-alustus). Varmistettu: valikossa `uSplashOn` = 0, eikä pisaroita näy.
- Testeille oma sisäänrakennettu palvelin (`scratchpad/serve.mjs`), koska erillinen http-server sammui toistuvasti.
- Ladattiin Cinzel-fontti (OFL) logoa varten.

**Kesken**
- Valikkouudistus: nuotioleiri (paikka x −2576, z 662 valikkomaailmassa), logo ja käsityötyylinen UI.

## 2026-10-30 (sessio 58, jatko 12)
**Tehtiin**
- Käyttäjä: torneja ja järviä ei juuri löydy; ne saavat olla paljon yleisempiä, ja järvet aina vuorten ympäröiminä.
- `terrain.js`:
  - tornien ruutu 170 m (406 tornia 144 km²:llä);
  - vuoristojärvet omassa 240 m:n ruudukossa ympäröintimittauksella (vähintään 38 järveä 64 km²:llä).
- Pelikuva `s58/lakeshot.mjs`: siemen 777, järvi (−560, 2210) rannalta; turkoosi vesi ja kallioseinämä takana, ei virheitä.

**Seuraavaksi**
- Käyttäjän palaute.

## 2026-10-30 (sessio 58, jatko 11)
**Tehtiin**
- Käyttäjä: kalkkikivitorneja ei näy vuoristossa; toive vuoristojärvistä laaksoihin.
- `terrain.js`:
  - tornien ruutu 300 m ja löysemmät ehdot (30 → 139 tornia 144 km²:llä, mitattu Nodella);
  - uusi `karstLake` (noin 30–40 järveä samalla alueella).
- `chunkGen.js`: turkoosi vesi. `karst.js`: tornin juuri syvemmälle.
- Pelikuva `s58/lakeshot.mjs`: järvi turkoosi, torni näkyy, ei virheitä.
- Testipalvelin sammui toistuvasti, ja uudelleenkäynnistykset veivät paljon aikaa (käyttäjä huomautti). Jatkossa palvelimen tila tarkistetaan ensin, eikä sitä käynnistetä silmukassa.

**Seuraavaksi**
- Käyttäjän palaute.

## 2026-10-29 (sessio 58, jatko 10)
**Tehtiin**
- Käyttäjä antoi tumbleweedille uuden mallin ja animaation (`tumbleweed_jumping.glb`, Sketchfab, ThymKruijt, CC-BY-4.0) ja pyysi nimeämään sen suomeksi: Arokierijä.
- `assets/models/nature/arokierija.glb`:
  - pakattu skriptillä `s54/pack_tw.mjs` (gltf-transform; scratchpad, ei repossa);
  - tekstuuri palettikuvaksi PIL:llä.
- `src/models/arokierija.js` (uusi):
  - lataus, kvantisoinnin purku ja solmun muunnos geometriaan;
  - skaalaus maakosketuksen säteestä (animaation alku);
  - sisäkuorten tummennus;
  - loikkakäyrä animaatiosta.
- `world/tumbleweeds.js`: uusi malli ja loikat; vanha risupallo varamalliksi ja sirpaleiksi.
- `interaction.js`: nimi "Arokierijä".
- Tekijät: `index.html` ja `assets/CREDITS.txt`.
- Testit:
  - `s58/twshot.mjs`: aavikolla; näkyy, vierii ja loikkii;
  - `s58/twclose.mjs`: lähikuva;
  - savutesti `karstshot.mjs`: ei virheitä;
  - lint puhdas.

**Kesken / tiedossa**
- Ensimmäisessä testissä malli ei näkynyt. Syy: meshopt-pakkaus siirtää sijaintien skaalan solmuun. Korjattu leipomalla solmun muunnos geometriaan.

**Seuraavaksi**
- Käyttäjän palaute arokierijästä ja jatkon 9 malleista.

## 2026-10-29 (sessio 58, jatko 9)
**Tehtiin**
- Käyttäjä: aurinko yhä liian häikäisevä; haamun malli ja tekstuurit realistisemmiksi; savipeikolle kunnon malli. Käyttäjä kertoi savipeikkojen tarinan (kirjattu DESIGN.md:hen).
- Aurinko (`sky.js`, `post.js`):
  - pieni kirkas kiekko, tiivis kehä, heikko laaja hehku;
  - linssiheijastus himmeämpi, rengas lähes pois;
  - bloomin yläraja 12 → 6.
  - Testattiin `s58/suntest.mjs`.
- Savipeikko: `src/models/clayGolem.js` (uusi). Osat torso, pää, kädet ja jalat. Valmiiksi laskettu `organic.bin`:iin, 3 muunnelmaa. Pintatekstuuri `addSurfaceDetail`; `mobs.js` kopioi nyt varjostinlaajennuksen kloonattuun materiaaliin.
- Haamu: `src/models/ghost.js` (uusi): huppu, hartiaviitta, kallo ja luiset kädet. `ghostCloak.js`: 512 px kangastekstuuri ja normaalikartta. `creatures.js` `makeHaamu` käyttää uusia osia; liitoskohdat ja API ennallaan.
- Esikatselu `shots/s58/golem.html` (git-ignoroitu).
- Pelitesti `s58/mobshot.mjs`: savipeikot ja haamu yöllä ja hämärässä savannilla, ei virheitä.
- Savutesti `s58/karstshot.mjs`: ei virheitä. Lint puhdas.

**Kesken / tiedossa**
- Ohjelmistorenderöinnissä yökuvat ovat hyvin tummia, joten yksityiskohdat arvioitiin esikatselusta.
- Haamun luut välähtävät osumasta; kangas välähtää nyt myös.

**Seuraavaksi**
- Käyttäjän palaute auringosta, savipeikosta ja haamusta (DESIGN-kysymykset: ruukunsirut ja helmet, kallo hupussa).

## 2026-10-29 (sessio 58, jatko 8)
**Tehtiin**
- Käyttäjän havainto (kuvat joelta ja latvuston alta):
  - avoimella paikalla valo on kunnossa, mutta lehvästöt pilaavat;
  - toive: aurinko saa kuultaa lehvästön välistä, mutta ei saa sokaista.
- Syy: lehtien läpikuultavuus ei huomioinut auringon varjoa, joten koko latvusto hehkui. Korjaus `materials.js` `addTranslucency`: kuultavuus kerrotaan auringon varjolla.
- Testattiin `s58/transtest.mjs` (oletusasetukset, varjot päällä, syvä sademetsä klo 16, aurinkoa kohti ja ylös): varjoiset lehdet ovat tummia, valaistut kuultavat, taivas näkyy, ei virheitä.

**Seuraavaksi**
- Käyttäjän palaute.

## 2026-10-29 (sessio 58, jatko 7)
**Tehtiin**
- Käyttäjä: jatkon 6 jälkeen valonsäteet katosivat kokonaan; niitä pitää olla, mutta ei överinä.
- `post.js`: sademetsässä säteet noin puolet alkuperäisestä, valokeilat lähes ennallaan; taivaan himmennys ja valotus jatkon 6 mukaiset.

**Seuraavaksi**
- Käyttäjän palaute säteiden määrästä.

## 2026-10-28 (sessio 58, jatko 6)
**Tehtiin**
- Käyttäjän kuva (sademetsä illalla, sateessa): valon määrä on yhä överi, ja ylös katsoessa taivasta ei erota valon seasta. Häikäisyyn tottuminen toimii.
- `post.js`: valonsäteet, taivaan himmennys latvuston alla, sironta, valokeilat, bloom ja automaattisen valotuksen taivaspaino (0,75 → 1,1); `sky.js`: auringon hehku.
- Testattiin `s58/glowtest.mjs`: sademetsä klo 17.4, katse aurinkoa kohti ja ylös, ennen ja jälkeen.

**Kesken / tiedossa**
- Ohjelmistorenderöinti ei ylivalota yhtä rajusti kuin näytönohjain, joten lopullinen arvio jää käyttäjälle.

**Seuraavaksi**
- Käyttäjän palaute valon määrästä ja jatkon 5 malleista.

## 2026-10-28 (sessio 58, jatko 4–5)
**Tehtiin**
- Käyttäjän kuvapalaute:
  - sademetsäpuun oksisto typerä ja harva;
  - kannot eivät näytä oikeilta;
  - "Muinainen juurakko" -nimi ja paljon paremmat mallit ja tekstuurit;
  - sammaloitunut runko paremmaksi;
  - mustat pikselit tiheikköpensaan vieressä;
  - usva pilven tasolla;
  - aurinkoon katsominen: ensin sokaisee, sitten silmä tottuu.
- Jatko 4 (commit 3f5a925):
  - silmän tottuminen aurinkoon (`post.js`);
  - pilven sisällä vain kevyt usva;
  - latvuston yläpuolella kirkkaampi ilma ja horisonttiusva (`environment.js` `canopy`, `main.js`);
  - nimenmuutos.
- Jatko 5:
  - juurakko ja sammaloitunut runko etäisyyskentästä (`models/sdfMesh.js`, `models/organic.js`), laskettu valmiiksi tiedostoon `assets/models/organic.bin` (`tools/organic/build.mjs`, meshoptimizer);
  - materiaali `solid_mossy`;
  - sademetsäpuut: oksisto "space colonization" -menetelmällä, alalatvuksista koottu latvus, pyöreät mutkittelevat pönkkäjuuret (`build_trees.py`);
  - muiden puulajien mallit tarkistettiin samoiksi.
- Testattiin:
  - esikatselusivut `shots/s58/props.html` ja `shots/s56/trees.html`;
  - aurinkotesti aavikolla (häikäisyarvo nousee 0 → 0,56 ja himmentää säteet);
  - savutesti ilman virheitä;
  - eslint.

**Kesken / tiedossa**
- Mustat pikselit:
  - merkkitesti (`s58/negfind.mjs`, `s58/negid.mjs`) löysi ilman korjausta 10–11 negatiivista fragmenttia ruudussa tiheikön lähellä;
  - sekoitus ei ollut syy;
  - korjaus `render/shaderSafety.js` rajaa värit nollaan, ja sen jälkeen 7 ruudussa löytyi 0;
  - testi on hidas (noin 5 minuuttia ruutua kohden), joten kaikkia kulmia ei ajettu loppuun.
- Työkalu `tools/organic` tarvitsee meshoptimizerin (`npm install` kansiossa).

**Seuraavaksi**
- Käyttäjän palaute puista, juurakoista ja rungoista sekä aurinko- ja usvamuutoksista.
- Käyttäjän vahvistus, että mustat pikselit ovat poissa.

## 2026-10-28 (sessio 58, jatko 3)
**Tehtiin**
- Käyttäjän idea: kevyt höyry tai pilviverho vuorten huippujen tuntumaan ("oho"-elämys, ei överiksi).
- `render/post.js`: verhovyöhyke (`uVeil`, `uVeilRect`, `uVeilDrift`, `tVeil`); `render/peakMist.js`: massiivikartta ja vyöhykkeen korkeus laakson pohjan mukaan; `main.js` kytkentä.
- Testattiin: `s58/misttest.mjs` (laelta kolmeen suuntaan, verho päällä ja pois), eslint, ei virheitä konsolissa.

**Kesken / tiedossa**
- Laaksosta ylös katsottuna verhoa ei saatu testikuvaan (latvusto peittää), toimivuus nähty laelta.

**Seuraavaksi**
- Käyttäjän palaute verhon määrästä.

## 2026-10-28 (sessio 58, jatko 2)
**Tehtiin**
- Käyttäjän pyynnöt:
  - vuoret erottumaan kaukaa usvaisina, kaukaisina hahmoina;
  - näköetäisyys säädettäväksi asetuksista niin, ettei fps putoa.
- `render/fogPatch.js`: korkeusriippuvainen sumu (`fogMist`); `main.js` päivittää usvan ylärajan ja jälkikäsittelyn korkeussumun pohjan laakson pohjaan.
- `render/farTerrain.js`: kaukaisten vuorten siluetit; `terrain.js` `sampleRelief`; asetus `farView` (`save.js`, `menu.js`, `index.html`).
- Testattiin: `s58/fartest2.mjs` (massiivin laelta kolmeen suuntaan siluetit päällä ja pois), eslint, ei virheitä konsolissa.

**Kesken / tiedossa**
- Siluettiruudut ovat omia piirtokutsujaan (noin 100). Jos ruudunpäivitys heikkenee, ne voi yhdistää isommiksi verkoiksi.
- Usvan ja taivaan raja horisontissa on suora viiva (ennallaan).

**Seuraavaksi**
- Käyttäjän palaute kaukaisista vuorista ja asetuksesta.

## 2026-10-28 (sessio 58, jatko)
**Tehtiin**
- Käyttäjän palaute (kuva sademetsästä):
  - roikkuvat liaanit olivat liian paksuja ja samanlaisia, tekstuurina puu;
  - jyrkänneportaat näyttivät kamalilta, eikä niille päässyt ylös;
  - generointi oli vain kahden tason vaihtelua;
  - pyydettiin kunnollista vuoristoa (Geminin ehdotus: thaimaalainen karsti);
  - tarkennus: tasainen viidakko on hyvä, ja karsti on viidakon sisäinen variantti;
  - tarkistettava, toimiiko kasvillisuus maaston kanssa.
- Liaanit: `treeAssets.js` (`vineSpecs`: `kind`, ohuemmat säteet, ilmajuuriverho), `vines.js` (`STYLE`: kierre, korkkiruuvi, litteä nauha, lehtimäärät), `tools/blender/vinetex.py` → `vine_stem_c/n.webp`, `kitMaterials.js` (`vineTex`, rungon liaani).
- Karsti: `terrain.js` (`escarpment()` uusiksi: `karstMaskAt`, `karstField`, `rampAt`; laaksonpohja tasaisempi; kalkkikiven väri kaikille karstin jyrkille rinteille; joen laakso massiivin läpi; putoukset karstiseinille; tornit laaksoihin).
- Pelaajan jyrkkyysraja: `player.js` (`MAX_CLIMB`).
- Kasvillisuus: `chunkGen.js` (puiden ja koristekasvien rinneraja karstissa).
- Kaatuvan puun osuma: `fallen.js` (`_hitFx`).
- Testattiin (scratchpad `s58/`):
  - `karstmap.mjs`/`.py` (kartta ylhäältä), `shots/s58/terrain3d.html` (3D-esikatselu, git-ignoroitu);
  - `vegcheck.mjs`: puut jyrkillä rinteillä 39 → 4, koristekasvit seinillä 1115 → 122, leijuvia 0;
  - `s57/rivcheck.mjs`: vedenpinnan hyppyjä yli 1 m 2–4 kpl (enintään 1,2 m);
  - `s57/fallcheck.mjs`, `fallwall.mjs`: 2–3 putousta, 0 vesiseinää;
  - pelikuvat: `karstshot2/3.mjs` (seinä, laki, rinne, ilmakuva), `s57/vineshot2.mjs` (liaanit), `fallshot58.mjs` (kaatuvan puun osuma).

**Kesken / tiedossa**
- Vesiputouksia on vähemmän kuin ennen (2–3 / maailma); kysytty käyttäjältä.
- Sademetsän usva peittää kaukaiset massiivit; voisi harkita usvan vähentämistä karstialueella, jos käyttäjä haluaa nähdä vuoret kauempaa.
- Olennot eivät noudata pelaajan jyrkkyysrajaa (eläimet voivat nousta seinää).

**Seuraavaksi**
- Käyttäjän palaute karstista, liaaneista ja osumaefektistä.

## 2026-10-28 (sessio 58)
**Tehtiin**
- Käyttäjän palaute (kuvat):
  - vanhat akasiat olivat parempia, ja ne halutaan sekaisin uusien kanssa;
  - viidakkopuiden rungon ympäri kiertävä liaani puuttui;
  - palmujen lehvät olivat liian harvoja;
  - lehdet kiilsivät muovisesti;
  - puut ja muinaiset juuret syntyivät kallion kielekkeille kaikissa biomeissa;
  - kallio oli tylsä "ruohoseinä", ja tilalle haluttiin karstikallio (kuva kalkkikivitornista: "ompas hieno").
- Akasiat: `models.js` (`MIXED_TREES`, `hi()` vanhoille varianteille).
- Liaani: `build_trees.py` (`trunk_surface`, `climbing_vine`, `build_climber`, materiaali `treeVine`), `kitMaterials.js`. Liaani näkyi ensin mustana; syy oli liian tumma materiaali eikä geometria (normaalit ja kiertosuunta tarkistettu).
- Palmut: `palms.js`. Mattapinta: `kitMaterials.js`, `materials.js`.
- Kielekkeet: `chunkGen.js` (`footRadius`, `footOk`).
- Karsti: uusi `models/karst.js` (`makeKarstTower`, `makeCliffRock`), `terrain.js` (tornit, kalkkikiven värit seinässä), `chunkGen.js` (torni- ja lohkarekierrokset), `objectTypes.js`, `world.js` (tornin törmäys), tekstuuri `limestone_col/nrm.jpg` (ambientCG Rock026).
- Testattiin (scratchpad `s56/`, `s58/`): puiden esikatselu (`shots/s56/trees.html`, git-ignoroitu), `karstcheck.mjs` (tornit siemenillä 777, 1, 42, 12345: 41–54 kpl), eslint, `py_compile`, pelin savutesti ja kuvat tornista ja jyrkänteestä (`karstshot.mjs`).

**Kesken / tiedossa**
- Kaatuvan puun osumaefekti (pölähdys ja partikkelit, kun puu kaatuu jonkin päälle) on vielä tekemättä.
- Jokien ja putousten tarkistukset (`s57/rivcheck.mjs`, `fallwall.mjs`) ja suorituskyky (`s56/perf.mjs`) ajamatta tämän session muutosten jälkeen.
- Käyttäjä kysyi, miksi työ jumitti: liaanin vian etsintä ja hitaat ohjelmistorenderöidyt kuvat veivät paljon aikaa. Jatkossa pushataan välillä, jotta käyttäjä pääsee testaamaan.

**Seuraavaksi**
- Kaatuvan puun osumaefekti (`game/fallen.js`, partikkelit).
- Käyttäjän palaute karstista, liaanista, palmuista ja akasioista.

## 2026-10-28 (sessio 57)
**Tehtiin**
- Käyttäjän palaute (kuvat sademetsästä):
  - kaatojälki pelkkää valkoista;
  - liaanit huonoja malleja;
  - latvuston läpi tulee liikaa valoa (korjattava ilman suurta fps-pudotusta);
  - viidakkoon kallioita, jyrkänteitä ja ehkä vesiputouksia (jokigenerointi ei saa hajota);
  - lisäksi savannin akasioiden lehvästöt liian harvoja.
- Lehtiatlas tiheämmäksi (`leafgen.py`: akasia, leveälehtiset, kapokki), korttien suunta osin vaakaan (`build_trees.py` `foliage(mode='mix')`).
- Latvukset leveämmiksi samalla korttimäärällä (`build_trees.py`: oksien pituus ja kulma). Mitattu: ylös katsoessa taivasta 38 % → 14 % (session 55 versio 23 %), kolmiot sademetsässä 6,5 M → 6,4 M.
- Kevyemmät mallit (`build_trees.py`): kaukomalli vain runko ja pääoksat; pienet oksat harvemmilla renkailla. Varjokopiot (`world.js`, `instancePool.js` `layer`, `environment.js`).
- Kaatojälki: `treeCut.js` (kansi, kiertosuunta, välirengas, UV), `kitMaterials.js` (`endGrain`, kuitujuovat lovessa), `build_trees.py` (renkaat kaatokohdan ympärillä).
- Liaanit: `vines.js` (uusi piirto), `treeAssets.js` (`vineSpecs`, `leafCell`).
- Jyrkänteet (`terrain.js` `escarpment`, `chunkGen.js` tiheysavain `cliff`, `objectTypes.js` lohkareet ja kivirouhe).
- Vesiputoukset: `terrain.js` (`fallInCell`, `applyFalls`, `fallsNear`), `render/waterfalls.js`, `sfx.js` (`waterfall`), `main.js`.
- Testattiin (scratchpad `s57/`):
  - `rivcheck.mjs`: jokien pinnan hypyt ennallaan;
  - `fallcheck.mjs` ja `fallwall.mjs`: 13–19 putousta siementä kohden, ei vesiseiniä;
  - `cover.mjs`: latvuston peitto;
  - `fallshot.mjs`: putoukset pelissä (sivulta, ylhäältä), ääni;
  - `vineshot.mjs`: liaanit;
  - `s56/perf.mjs`: kolmiot (savanni 1,07 M, metsäsavanni 1,23 M, sademetsä 6,4 M).

**Kesken / tiedossa**
- Ensimmäinen putouskuva alavirrasta jäi puiden taakse (kuvakulma, ei vika). Sivulta putous ja allas näkyvät hyvin.
- Jyrkänteiden kallio on ruskeaa; sammalta tai märkiä juovia voisi lisätä, jos käyttäjä haluaa.
- Pysäytyskoukku vertaa vanhaan `origin`-remoteen (KSPKtech/sahel, jäädytetty); kaikki on pushattu `studios`-remoteen.

**Seuraavaksi**
- Käyttäjän palaute: latvusto, liaanit, kaatojälki, jyrkänteet ja putoukset (määrä, myös vuoristoon?).

## 2026-10-27 (sessio 56)
**Tehtiin**
- Käyttäjän pyynnöt:
  - paranna kaikki esineet paitsi soihtu, nuija ja muut käyttäjän mallit;
  - puut Blenderillä realistisemmiksi ja tiheämmiksi;
  - kesken session: kannot ja juuret ovat liian kulmikkaita (kuvat: sademetsäpuun kolmiolevyt vs. oikea kanto).
- Puut (`tools/blender/`):
  - `leafgen.py` + `pack_leaves.py`: lehtiatlas Blenderissä mallinnetuista lehvistä;
  - `build_trees.py`: 7 lajia, 23 muunnelmaa, lähi- ja kaukomalli; latvukset `Tree.foliage`-korteista;
  - tyven juurilohkot rungon osana (`trunk_line(lobes=...)`, `build_trunk`, `lobe_angles`, `lobe_shape`); vanhat kolmiolevyt (`buttresses`) poistettu;
  - `prep_textures.py --bark`: kaarnatekstuurit, baobabin kaarna vaalennettu (`BARK_ADJ`).
- Peli:
  - `src/models/treeAssets.js` lataa puut ja muuntaa ne kitin muotoon; `models.js` käyttää niitä (`ASSET_TREES`), vanhat puut varalla;
  - `kitMaterials.js`: `treeLeaf`, `treeBark_<laji>` (tuore puu `freshWood`, lehtien normaalit `keepLeafNormal`);
  - `treeCut.js splitTree` säilyttää materiaaliryhmät; `breakables.js` ja `fallen.js` käyttävät `kitMaterials`-taulukkoa;
  - `objectTypes.js`: akasian ja karitteen tiheys suuremmaksi (vanhat puut pysyvät paikoillaan, ks. DECISIONS).
- Esineet: 17 mallia uusiksi (`items_misc.py`, `items_mats.py`, `items_food.py`); apufunktiot `shapes.facet_cuts`, `shapes.split_part`, `items_food.smooth_prof`; uudet materiaalit `ash`, `coal` (`itemAssets.js`).
- Testattiin:
  - esikatselu `shots/s56/trees.html` (myös tyven lähikuva `eye=2`);
  - pelissä headless: biomien kuvat, akasian ja karitteen kaato ja kanto (scratchpad `s56/fell.mjs`);
  - esineiden esikatselut ja koko `items.glb` (116 esinettä);
  - lint puhdas, Blender-skriptit kääntyvät.

**Kesken / tiedossa**
- Palmut, doumpalmu, kookospalmu ja kuollut puu ovat vanhoja malleja.
- Sademetsän puiden (jättiläispuu, kapokki, sademetsäpuu) kaatotesti ja suorituskykymittaus (piirtokutsut, kolmiot) olivat kesken commitin hetkellä; ne kaatuvat samalla koodilla kuin akasia ja karite.

**Seuraavaksi**
- Käyttäjän palaute puista, kannoista, tiheydestä ja esineistä (ks. TODO).

## 2026-10-27 (sessio 55)
**Tehtiin**
- Käyttäjän palaute:
  - eri tasojen aseiden ja kilpien pitää näyttää erilaisilta;
  - osa malleista on huonolaatuisia ja saa suunnitella uusiksi;
  - nuijan tekstuurit eivät näy pikapalkissa.
- Nuija:
  - kuvakkeet piirrettiin ennen kuin käyttäjän mallien tekstuurit ehtivät latautua;
  - `userItems.js` `userTexturesReady()`, ja `main.js` odottaa sitä ennen `renderItemIcons`.
- Tasot:
  - uudet muodot kuparille, raudalle ja rubiinille (`items_tools.py`, `items_weapons.py`, `items_bows.py`);
  - uudet apufunktiot `shapes.py`: `mirror_x`, `lathe_z`, `shaped_disc`; `blade`-funktioon urat ja keskilinjan siirto;
  - uudet apufunktiot `items_weapons.py`: `resample_loop`, `planks_shape`.
- Heikot mallit uusiksi (`items_mats.py`, `items_food.py`), litteille esineille kuvakekulmat (`icons.js`).
- Putkien ja nyörien kehykset rinnakkaissiirrolla (`itemlib.transport_frames`).
- Testattiin:
  - esikatselusivut `shots/s55/` (scratchpad);
  - pelin omat kuvakkeet isona arkkina (`s54/iconsheet.mjs`);
  - pelissä headless (`s54/game55.mjs`): 109/109 mallia, ei virheitä, uudet aseet kädessä ja kilvet vasemmassa kädessä;
  - lint puhdas.

**Kesken / tiedossa**
- GLB kasvoi 2,9 → 3,5 Mt (kohokuviot, taljojen reunat).

**Seuraavaksi**
- Käyttäjän palaute (ks. TODO).
- Leopardin ja gorillan animaatiot.

## 2026-10-27 (sessio 54)
**Tehtiin**
- Käyttäjän pyyntö: paremmat 3D-mallit ja tekstuurit kaikille esineille. Puunuija, soihtu ja kivipuukko jätettiin ennalleen.
- Blender 4.0.2 asennettiin pilviympäristöön (apt) sekä `python3-numpy` (glTF-vientiä varten).
- Putki `tools/blender/` (ks. `tools/blender/README.md`):
  - `itemlib.py`, `shapes.py` ja `paint.py`: muodot, UV:t, AO:n leivonta ja maalaus;
  - `items_*.py`: esineet ryhmittäin (työkalut, aseet, materiaalit, ruoat, sekalaiset, jouset, panssarit);
  - `prep_textures.py`: ambientCG-tekstuurit ja itse tehdyt rengas- ja suomutekstuurit;
  - `optimize_glb.mjs`: meshopt-pakkaus.
- Pelin puolella:
  - `src/models/itemAssets.js`: GLB:n lataus ja materiaalikirjasto;
  - `items.js` korvaa vanhat mallit uusilla;
  - `icons.js`, `drops.js` ja `main.js` käyttävät niitä;
  - `viewmodel.js`: jousen runko, jänteen nuoli ja kilven materiaali;
  - `archery.js`: lentävä nuoli.
- Testattiin:
  - esikatselusivut `shots/s54/` (vanha ja uusi rinnakkain; git-poissuljettu);
  - pelissä headless (`s54/game_items.mjs`, scratchpad): 109/109 mallia ladattu, ei virheitä, kuvakkeet, maassa olevat esineet, kädessä pidettävät, jousen jännitys ja laukaus;
  - vertailu session 53 versioon: kädessä näkyvät samat esineet samalla tavalla;
  - lint puhdas.

**Kesken / tiedossa**
- Pieniä hiottavia malleja (ks. TODO): köysikerä, pihka, taljojen reuna, kookospähkinän ääriviiva.

**Seuraavaksi**
- Käyttäjän palaute uusista malleista.
- Leopardin ja gorillan animaatiot (käyttäjä: eivät vielä täysin kunnossa): kysy, mikä on vialla.

## 2026-10-14 (sessio 53)
**Tehtiin**
- Käyttäjän palaute: leopardin ja gorillan animaatiot liian nopeita, leopardin kävely vaappuu.
- Syyt mitattiin:
  - leopardi kääntyi 5 rad/s napsahtaen ja kallistui joka käännöksessä noin 9°; esteiden kierto laukaisi tätä jatkuvasti;
  - paikallaan kääntyminen nosti askellajin raviin;
  - takajalan kanta laski maahan askeleen lopussa;
  - gorillan lyöntiklipissä koko malli on siirretty 1,7–2,2 m eteen, ja nousuklippi on vain 0,57 s.
- Korjaukset:
  - `mobs.js` `_steer`: pehmeä kääntyminen (`turnAcc`) leopardille ja gorillalle;
  - `models/leopard.js`: tahti, kallistus, kintereet, tassut, häntä;
  - `models/gorilla.js`: uusi `animateGorilla` (kävely raajojen vaiheista ja peilattu oikea jalka, nousun ja lyönnin ajoitus, rinnan lyönti IK:lla), lyöntiklipin juurisiirto pois;
  - `mobs.js` `_animGorilla` kutsuu sitä.
- Testattiin:
  - ruutusarjat `shots/s53/` (`leo_strip`, `ganim`, `gstrip`; git-poissuljettu);
  - pelissä leopardin käytös (`s52/leopard.mjs`) ja liikkeen arvot sademetsässä (`s53/run_prowl.mjs`), gorillan käytös (`s51/gorilla.mjs`).

**Seuraavaksi**
- Käyttäjän palaute tahdista (ks. TODO).

## 2026-10-13 (sessio 52)
**Tehtiin**
- Gorillan syöksy hitaammaksi (`mobs.js`: run, windup, attack, syöksy).
- Harmaapapukaijat:
  - malli `models/creatures.js` `makeParrot`;
  - tekoäly, lento ja animaatio `mobs.js` (`_thinkParrot`, `_parrotMove`, `_animParrot`, istumapaikat `_parrotPerches`);
  - nuolen osuma säikäyttää (`arrowImpact`), ja nuolen törmäyskorkeus kivillä on mallin mukainen (`archery.js` `_objTop`).
- Leopardi:
  - malli kevennetty scratchpadissa (`tropical/leo_prep.mjs`, `leo_norm.mjs`) → `assets/models/leopard/leopard.glb`;
  - luuranko, painot, oikean etujalan korjaus ja proseduraaliset animaatiot `models/leopard.js`;
  - tekoäly `mobs.js` `_thinkLeopard`;
  - syntetisoitu murina `sfx.leopardGrowl`.
- Testattiin:
  - mallisivut `shots/s52/` (rig-, anim- ja papukaijasivut, git-poissuljettu);
  - pelissä `s52/parrot*.mjs` ja `s52/leopard.mjs` (scratchpad): vaanii → loikkaa → raapii → vetäytyy, jähmettyy katsottaessa, soihtu, osumat.

**Seuraavaksi**
- Käyttäjän palaute papukaijoista, leopardista ja gorillan nopeudesta (ks. TODO).

## 2026-10-13 (sessio 51)
**Tehtiin**
- Gorilla:
  - malli `models/gorilla.js` (käyttäjän GLB kevennettynä: `assets/models/gorilla/gorilla.glb`);
  - tekoäly ja animaatio `game/mobs.js`: `_thinkGorilla` (säikähdysmittari, väistö, varoitus, karjaisu, hyökkäys, rauhoittuminen), `_gorillaAnger`, `_animGorilla`, `_trySpawnGorilla`;
  - pelaajan äkkinäiset liikkeet tunnistetaan `update()`:ssa (hyppy, laskeutuminen, uusi isku).
- Karjaisu: `sfx.gorillaRoar` ja tapahtuma `gorillaRoar`.
- Muut: kuolinteksti, F3-painike, tekijät (CREDITS ja Tekijät-paneeli).
- Testattiin: mallisivu `shots/s51/game_gorilla.html` (suunta ja animaatiot) ja pelissä `s51/gorilla.mjs` (scratchpad; askeltava simulaatio).

**Seuraavaksi**
- Käyttäjän palaute gorillan vaikeudesta ja käytöksestä.

## 2026-10-13 (sessio 50)
**Tehtiin**
- Ambienssin vika löytyi mittaamalla selaimessa:
  - paikallisesti viidakkoääni soi (analysaattori −36 dB, hiljaisessa kohdassa);
  - githack ohjaa mp3:t raw.githubusercontent.comiin, joten verkkoversiossa Web Audio sai hiljaisuutta;
  - korjaus `audio/sfx.js` (`crossOrigin`); testiskripti `s50/audio.mjs` (scratchpad; BASEURL githackiin).
- Kuoriainen NPC:ksi (`npc`-lippu: `mobs.js`, `archery.js`, `interaction.js`, `nameplates.js`, `styles.css`) ja yleisemmäksi.
- Kärpäset useammin ja kovempaa (`render/flies.js`, `sfx.js`).
- Hyttynen (`sfx.mosquito`, `assets/sfx/mosquito-buzz.mp3`, F3-painike); mäkärät (`render/insects.js`).

**Seuraavaksi**
- Käyttäjän palaute: kuuluuko ambienssi nyt verkkoversiossa.

## 2026-10-13 (sessio 49, jatko)
**Tehtiin**
- Banaanin hedelmäterttu korjattu:
  - muunnin `userglb.mjs` (scratchpad): `thinFruit` keventää banaanit yksitellen;
  - tarkistettu lähikuvalla `shots/s49/kitview.html?cam=...`.
- Päävalikkoon Tekijät-paneeli (`index.html`, `menu.js` `credits`, `menu.css` `.credits-list`); tarkistettu kuvakaappauksella.

**Seuraavaksi**
- Käyttäjän palaute session 49 muutoksista (ks. TODO).

## 2026-10-12 (sessio 49)
**Tehtiin**
- Herkuleskuoriainen:
  - 1,4 × isompi (`models/beetle.js` S);
  - lentää rungolta toiselle ja kiipeilee rungoilla (`game/mobs.js`: `_beetleFindTrunk`, `_trunkAt`, `_beetleAir`, rungolla asento `_animBeetle`:ssa);
  - osa syntyy suoraan rungolle.
- Käyttäjän mallit (banaanipuu, bambu, bambupensas; Sketchfab CC-BY-4.0):
  - muunnin `userglb.mjs` (scratchpad) → `models/kit/userKit.js`;
  - tekstuurit `assets/models/nature/banana_*`, `bamboo_*`;
  - materiaalit `kitMaterials.js` (`plantCard`, `plantSolid`);
  - uusi tyyppi `bambooBush` listan loppuun;
  - vanhat `makeBanana` ja `makeBamboo` poistettu.
- Kenttäkerros: koristekasvien tiheydet ylös. Latvusto: `trees.js` `widen` (leveämpi latvus, sama korttimäärä).
- Kärpäset (`render/flies.js`):
  - syöksyjät lähistöllä ja ohilento korvan ohi äänen kanssa (`sfx.flyBuzz`, `assets/sfx/fly-buzz.mp3`);
  - F3-painike "Kärpänen ohi".
- Tekijät `assets/CREDITS.txt` (CC-BY vaatii nimeämisen).

**Seuraavaksi**
- Käyttäjän palaute (ks. TODO): kuoriainen rungoilla, uudet kasvit, kärpäset, latvusto ja ruudunpäivitys.

## 2026-10-12 (sessio 48)
**Tehtiin**
- Ambienssi (`audio/sfx.js`): tasot mitattu (EBU R128), viidakkoääni kuuluviin.
- Jättiläispuu (`models/trees.js` `makeEmergentTree`), taimi (`makeSapling`) ja trooppiset kasvit (Poly Haven calathea ja fern_02 → `models/kit/tropicalKit.js`, muunnin scratchpadissa: gltf-transform + meshoptimizer).
  - Uudet tyypit `objectTypes.js`:n loppuun: `emergent`, `tropicalPlant`, `sapling`.
  - Materiaalit `kitMaterials.js`:ssä.
- Hyönteiset (`render/insects.js`, `ambient.js`:n kautta).
- Herkuleskuoriainen:
  - malli `models/beetle.js`;
  - tekoäly ja animaatio `game/mobs.js` (`_thinkBeetle`, `_animBeetle`, `_trySpawnBeetle`);
  - sarvi-esine `items.js` ja `items2.js`;
  - F3-painike.
- Käyttäjän referenssikuva kirjattu DESIGN.md:hen.
- Testattiin:
  - kuoriaisen testisivu `shots/s48/beetle.html` (kävely, uhittelu, lento, kuolema);
  - pelissä sademetsä vanha ja uusi rinnakkain (vaakasuoraan ja ylöspäin) sekä suorituskyky (kolmiot ja piirtokutsut);
  - kuoriaisen syntyminen ja lento;
  - pelin lataus ilman virheitä, ESLint.
- Kokeiltiin ja hylättiin: Poly Havenin anthurium ja pachira (raskaita, ja kevennys rikkoi UV:t), ks. DECISIONS.

**Seuraavaksi**
- Käyttäjän palaute: ruudunpäivitys sademetsässä, latvuston peitto, tiheikkö, hyönteiset ja kuoriainen.
- Avoimet kysymykset: kuoriaisen koko ja käytös, sarven käyttö, hidastaako tiheikkö liikkumista.

## 2026-10-12 (sessio 47)
**Tehtiin**
- Sademetsän tunnelma, vain sademetsässä ja päivällä:
  - `render/environment.js`: aurinko, lämmin sävy, hajavalo sekä usvan sävy, tummennus ja alku;
  - `main.js`: korkeussumu ja valokeilat env-arvoista;
  - `render/post.js`: värimäärittely (`gradeHumid`).
- Testattiin: sademetsä (sademetsän kohta 28, 1616), klo 8.30, 11 ja 15.30, kaksi suuntaa. Vertailtiin sessiota 36, nykyistä ja uusia arvoja samassa latauksessa (vanhat ja uudet rinnakkain). ESLint.

**Seuraavaksi**
- Käyttäjän palaute. Jos jokin on liikaa, arvot ovat `env.humid*`-ominaisuuksina (`environment.js`:n konstruktorissa) ja `post.gradeHumid`.

## 2026-10-12 (sessio 46)
**Tehtiin**
- Selvitettiin lehvästön pikselimössö ja välkyntä: sessio 36 ja nykyinen versio vertailtiin samasta kohdasta. Latvukset olivat samanlaiset, eli vika ei tullut grafiikkapäivityksestä.
- Testattiin varjot pois, entinen hajavalo, jälkikäsittely pois, syväterävyys pois, kolme alfareunan muunnelmaa, mipmap-bias ja varjojen pehmennys kaukana.
- `render/materials.js`: `softFoliage` (mipmap-bias kaukana ja keskitetty alfareuna). Käytössä `vegetation`- ja `bush`-materiaaleissa, `debris.js`:n lehdissä, `main.js`:n `activeMaterial`issa sekä `kitMaterials.js`:n lehdissä ja kukissa.
- `render/post.js`: syväterävyys hieman voimakkaammaksi.
- Testattiin: savanni klo 11, 1280 × 720, välkyntämittaus (kamera kääntyy 0,0006 rad), ESLint. Tarkistusajossa löytyi etumerkkivirhe (`-vViewPosition.z`, jolloin bias ei kytkeytynyt), ja se korjattiin. Korjattu versio: −11–16 % (bias 8–30 m), ja lopuksi alue siirrettiin 4–20 m:iin.

**Seuraavaksi**
- Käyttäjän palaute. Jos latvukset välkkyvät yhä liikaa, seuraava askel on rakenteellinen: kaukaisille puille harvemmat ja isommat lehtikortit tai valmiiksi renderöidyt kuvat (impostorit). Tämä on isompi työ, ja ruudunpäivitys on tarkistettava (sessio 43).

## 2026-10-12 (sessio 45)
**Tehtiin**
- `render/post.js`: okkluusio ohittaa ohuen geometrian (korret, lehdet), isompi säde, kevyempi ja leveämpi pehmennys; terävöinti poistettu.
- Terävöinnin asetus pois myös: `main.js`, `ui/menu.js`, `index.html`, `game/save.js` (vanha arvo poistetaan).
- Testattiin: savanni klo 11, okkluusio pois / vanha / uusi (shader kääntyy, ei virheitä), ESLint.

**Seuraavaksi**
- Käyttäjä kertoo, mikä tarkalleen näyttää yhä huonolta ("edelleen ei hyvä"). Tarjolla: lisää session 37 jälkeen tulleita tehosteita oletuksena pois (hehku, värimäärittely, vinjetti, syväterävyys).

## 2026-10-12 (sessio 44)
**Tehtiin**
- Session 43 lähdemuutokset peruttu (FPS).
- `render/post.js`: syväterävyys session 25 arvoihin; puolikkaan tarkkuuden sumennus sekoittuu vasta 0,2:sta alkaen.
- Tarkistettu: pikselitiheys ja MSAA ennallaan (eivät syy).
- Testattiin: savanni klo 11 (renderöityy, ei virheitä), ESLint. Käyttäjän kuvan kaltaista kaukaista auringonlaskunäkymää ei kuvattu.

**Seuraavaksi**
- Käyttäjän palaute. Jos kaukana näkyy yhä mössöä, kokeile syväterävyyden laskemista täydellä tarkkuudella tai poista se oletuksena.

## 2026-10-12 (sessio 43)
**Tehtiin**
- Kaukomallit: `models/trees.js` ja `models/flora.js` (`blob`), `models/palms.js` (lehdykät), `world/world.js` (`LOD_NEAR` 2,4).
- Testattiin: savanni klo 11, suurennos kaukaisista puista ennen ja jälkeen (latvukset täyteläisempiä), ESLint.

**Seuraavaksi**
- Käyttäjän palaute. Jos ruudunpäivitys kärsii, `LOD_NEAR` takaisin pienemmäksi.

## 2026-10-12 (sessio 42)
**Tehtiin**
- Takapakki: `player/viewmodel.js` (reunavalo hienovaraiseksi), `render/post.js` (liike-epäterävyys session 25 arvoihin), `game/save.js` (okkluusio ja liike-epäterävyys oletuksena pois, asetusversio 6).
- Testattiin: käsi ja kirves yöllä (`vm.html?night=1`), ESLint.

**Seuraavaksi**
- Käyttäjän palaute. Jos jokin tehoste on yhä häiritsevä, harkitse sen poistamista kokonaan.

## 2026-10-12 (sessio 41)
**Tehtiin**
- `player/viewmodel.js`: täytevalot pois; `addRim` (Fresnel), `vmMaterial` (materiaalikopiot), `skyEnvTexture` (heijastukset).
- Testisivu `shots/s29/vm.html?night=1` (yön valaistus).
- Testattiin: kirves, puukko ja nuija yöllä (ääriviivat ja terien heijastus erottuvat, ydin tumma), puukko päivällä (ennallaan), ESLint.
- Push remoteen `studios` (ks. sessio 40).

**Seuraavaksi**
- Käyttäjän palaute.

## 2026-10-12 (sessio 40)
**Tehtiin**
- `render/grassField.js`: alpha-to-coverage ja terävöity alfa.
- Anisotropia 16: `alphaMips.js`, `surfaces.js`, `textures.js`, `kitMaterials.js` ja `scannedMaterials.js`.
- `render/post.js`:
  - taivaan tummennus `skyDim`;
  - syväterävyys lievemmäksi;
  - okkluusio 0,62;
  - `handAE` 0,3.
- `player/viewmodel.js`: täytevalot miedommiksi.
- `game/save.js`: terävöinti oletuksena pois (asetusversio 5).
- Huom.: työympäristö palauttaa `origin`-remoten toistuvasti vanhaan repoon (`KSPKtech/sahel`, jäädytetty). Uudelle repolle tehtiin oma remote `studios` (`KSPKtechStudios/Sahel_survivor_game`), ja haara seuraa sitä: **pushaa aina `studios`iin, ei `origin`iin**.
- Testattiin: savanni klo 11 (ruohon reunat, vertailu session 37 kuvaan: korret pehmeämmät, taivas tummempi), sademetsä taivaalle päivällä (taivas ei puhkea) ja yöllä (nuija ja käsi hämäriä mutta erottuvat), ESLint.

**Seuraavaksi**
- Käyttäjän palaute reunojen laadusta.

## 2026-10-12 (sessio 39)
**Tehtiin**
- PR #1 oli yhdistetty mainiin, ja käyttäjä lisäsi videon mainiin. Työhaara siirrettiin mainin päälle (suora eteenpäin siirto).
- Intro: `index.html` (kerros ja skripti), `menu.css` (#intro), `main.js` (ei piirtoa intron aikana), `assets/videos/intro.mp4` (faststart, nimetty uudelleen).
- `render/post.js`:
  - valoisuus: sironta, valokeilat, säteet, silmän mukautumisen taivaspaino ja päivätavoite;
  - bloomin yläraja, terävöinti 0,25;
  - syväterävyys tarkennuksen mukaan;
  - liike-epäterävyys;
  - käden mukautuminen alfakanavalla (`uOutA`, `uHandAE`, `handAE`).
- `player/viewmodel.js`: täytevalot miedommiksi. `main.js`: valokeilojen ilma.
- Testattiin:
  - intro (Playwright; H.264 ei toimi testiselaimessa, joten testi syötti saman videon WebM-muodossa): toisto äänen kanssa ja Esc-ohitus, ja valikko latautui;
  - ilman videotukea intro ohittuu itsestään;
  - sademetsä aamulla, keskipäivällä ja yöllä;
  - ESLint.

**Seuraavaksi**
- Käyttäjän palaute.

## 2026-10-12 (sessio 38)
**Tehtiin**
- `render/post.js`:
  - bloomin arvot (`bloomCfg`: threshold, knee, intensity, spread);
  - CAS-terävöinti ja silmän mukautuminen `finalFS`:ssä (`_aeInFinal`);
  - bloomin esisuodatus laskee mukautumisen tekstuurista;
  - kontrastikäyrä säästää tummat sävyt;
  - `ae.humidNight`.
- `player/viewmodel.js`: `fill`, `rim` ja `amb` (pimeyden mukaan).
- `render/environment.js`: `humidNightAmb` 3,0 ja `humidFogDark` 0,45.
- `main.js`: valokeilat ja korkeussumu sademetsässä, asetus `sharpen`.
- Asetus Terävöinti: `save.js` (v4), `menu.js` ja `index.html`.
- Testattiin sademetsässä (paikka haetaan maastonäytteistä `rainforest` > 0,95, ja kosteus pakotetaan heti tavoitteeseen) päivällä ja yöllä kirves kädessä, ennen- ja jälkeen-kuvat (ennen-versio git worktreestä `shots/basewt`), sekä ESLint.

**Seuraavaksi**
- Käyttäjän palaute terävyydestä ja sademetsän valoisuudesta.

## 2026-10-12 (sessio 37)
**Tehtiin**
- `render/post.js`:
  - SSAO: `aoFS`, `aoBlurFS`, `aoAt` koosteessa;
  - bloom: `bloomPreFS`, `bloomDownFS`, `bloomUpFS`;
  - viimeistely: `finalFS` (ACES, värimäärittely, vinjetti, värisytys);
  - HDR-kuva `hdrRT`, johon käsi piirretään (`render(…, overlay)`);
  - silmän mukautumisen päivätavoite `ae.dayRef`.
- `main.js`: käsi välitetään `post.render`ille, asetukset `ao`, `bloom`, `grade` ja `vignette`.
- `render/environment.js`: avainkohdat (kultainen tunti klo 7.2 ja 16.9, aurinko voimakkaampi, keskipäivän taivas ja usva), päivän hajavalo `ambientDay` 0,6.
- Asetukset: `game/save.js` (oletukset, laatutasot, versio 3), `ui/menu.js` ja `index.html` (uudet rivit).
- Testattiin:
  - vertailukuvat pelistä ennen ja jälkeen (klo 7, 10/11, 13 ja 17.6) samasta paikasta; ennen-kuvat otettiin git worktreestä `shots/basewt`, joka poistettiin;
  - yö soihdun kanssa (bloom liekissä);
  - piirtoaika tehosteiden eri yhdistelmillä (ohjelmistorenderöinnillä vain suuntaa antava);
  - ESLint;
  - pelin käynnistys, maailman luonti ja pelaaminen ilman virheitä (kuvausajot).
- Skripti: `scratchpad/s37shots.mjs` (prefix, js ennen kuvia, kellonajat, suunnat, js lopuksi; `BASEURL` vaihtaa versiota).

**Seuraavaksi**
- Käyttäjän palaute kontrastista ja tehosteiden voimakkuudesta. Säätöarvot: `post.aoCfg`, `post.bloomCfg`, `post.gradeCfg`, `post.vigStrength`, `env.ambientDay`, `post.ae.dayRef`.

## 2026-10-12 (sessio 36)
**Tehtiin**
- `render/torchFlame.js`: tuulen kallistus ja puuskat, `uWind`- ja `uFlow`-uniformit (tuulilepatus, kiihtyvä kohina), liekki 0,52 leveä. Piilotus koskee vain liekkiä, ja `update(…, tip = null)` päivittää pelkät hiukkaset. Kova taipuma madaltaa liekkiä.
- `player/viewmodel.js`: liekin koko 0,42 (oli 0,32); liekkejä päivitetään piilotettunakin.
- `player/arms.js`: `_thumbOnIndex` (nyrkki ja ote), `_thumbAroundHandle` (kahvan läpäisyn esto); `THUMB_ON`. Vanha slerp-säätö ja kahvan peukalonkiertäjä poistettiin.
- Testisivu `shots/s29/vm.html`: uudet parametrit `wind`, `pre`, `hideN`, `th` ja `ht=1` (kamerat oikean käden ympärillä, `P<d>` = pelaajan näkölinja), sekä peukalon etäisyys kahvan akselista (`t17`, `t18`).
- Testattiin: liekki ilman tuulta ja tuulilla 0,35, 0,5 ja 0,9 (aikasarja), hiukkaset soihdun pois oton jälkeen (40 ja 240 ruutua), nyrkin peukalon neljä vaihtoehtoa kahdesta kulmasta, ote neljällä esineellä (kuva ja etäisyys akselista), pelin savutesti, ESLint.

**Seuraavaksi**
- Käyttäjän palaute.

## 2026-10-12 (sessio 35)
**Tehtiin**
- Uusi `render/torchFlame.js`: 4 kohinakuorta (simplex-kohina vertex- ja fragment-shaderissa), taipuma jousella, kipinä- ja savupisteet omalla shaderilla, piilotus tyhjentää partikkelit (valkoiset pisteet).
- `player/arms.js`: nyrkin peukalo 0,9 / 0,5 / 0,3.
- Testattiin: peukalon 8 vaihtoehtoa kahdesta kulmasta, liekki paikallaan ja liikkeessä päivä- ja yötaustaa vasten (`vm.html?camv=…&bg=…`), pelin savutesti (soihtu käteen ja pois: kipinät tyhjenevät), ESLint.

**Seuraavaksi**
- Käyttäjän palaute liekistä.

## 2026-10-12 (repon siirto)
**Tehtiin**
- Käyttäjä yhdisti uuden GitHub-tilin; uusi tyhjä repo `KSPKtechStudios/Sahel_survivor_game`. Tähän sessioon sitä ei voinut liittää (samanniminen `kspktech/sahel` jo liitetty), joten koko historia paketoitiin git bundle -tiedostoksi (`sahel-historia.bundle`), joka viedään uuteen sessioon ja pushataan sieltä.
- Testauslinkkien osoite päivitetty uuteen repoon (CLAUDE.md, README).

- Käyttäjä nimesi repon uudelleen (`KSPKtechStudios/Sahel_survivor_game`), jolloin sen sai liitettyä tähän sessioon: historia pushattiin suoraan (haarat `main` ja `claude/sahel-game-dev-yi990s`).

## 2026-10-12 (sessio 34)
**Tehtiin**
- Ote: `player/arms.js` (`GRIP_SQUEEZE`, `FLEX_MAX`, peukalo), `player/viewmodel.js` (`measureSocket` kolmioiden reunoista).
- Liekki: uusi `render/torchFlame.js` (shader, noste ja ilmavirta jousella, taipuma, kipinät); `viewmodel.js` `_updateTorchFlames` (vanhat spritet piiloon).
- Iskut: `arms.js` ROLL_MAX 0,3, ROLL_W 0,05, jousi 6/s; `viewmodel.js` nuijan ja terien iskujen loivennus.
- Testattiin: otteen kolme vaihtoehtoa kahdesta kulmasta, sormien etäisyys kahvan akselista (kaikki esineet), kierron ja ranteen kulmien läpikäynti iskuissa ennen ja jälkeen, liekki paikallaan ja liikkeessä (`vm.html?camv=…`), pelin savutesti, ESLint.

**Kesken / seuraavaksi**
- Käyttäjän palaute.
- Pushaa haara, kun GitHub-tili toimii.

## 2026-10-09 (sessio 33)
**Tehtiin**
- Käyttäjän nuija ja soihtu peliin: muunnin `shots/s33/convert.html` (suoristus, koko, otekohta, kvantisointi, WebP-tekstuurit), `src/models/userItems.js` ja `src/models/data/userItems.js`. Viewmodel ja drops käyttävät `geo.userData.material`-kenttää. Vanhat `itemClub` ja `itemTorch` poistettiin.
- Ihotekstuuri (ShareTextures Human Skin 2, normaali + AO + karheus) pintakuviona käden materiaaliin (`player/arms.js`).
- Kivipuukko: `userKnife` (lohkottu piikiviterä, puukahva, nyörisidos, ambientCG-tekstuurit, lakkapinta ja ympäristökartta).
- Norsu juomaan: `game/mobs.js` (`thirst`, `_elephantFindWater`, tilat toWater / drink), `models/elephant.js` (kärsän ja pään juomaliike).
- Testattiin: esineiden kuvat tekstuureilla ja ilman (`shots/s33/view.html`), kädessä (`shots/s29/vm.html`), ihon voimakkuus kahdella arvolla, juomisen kuvasarja, pelin savutesti, ESLint.

**Kesken / seuraavaksi**
- Käyttäjän palaute. Avoimet: norsun metsästys ja puolustus.
- Pushaa haara, kun GitHub-tili toimii.

## 2026-10-09 (sessio 32)
**Tehtiin**
- Iskut: nuija käyttää ylhäältä alas -iskuja (`game/combat.js`), muunnelmista pois kirveen vaakahakkuu ja nuijan/moukarin sivupyyhkäisy, uusi `smash4` (`player/viewmodel.js`). Nyrkkiiskut 4,5 cm ylempää.
- Nyrkin peukalo (`player/arms.js`: FIST-asennon peukalon kärkinivelet 0,6 / 0,5).
- Lastut ja kaarnahiutaleet: `render/debris.js` `splinters` (instanssiverkko), kutsut `game/breakables.js` (puut, pensaat, kuorinta), `game/fallen.js` (kaadettu runko), `game/interaction.js` (termiittikeko, liian heikko työkalu; ei kiviin).
- Norsu: polven lepokorjaus ja nilkkaluu (jalkapohja vaakatasossa), pään ja kärsän liikkeet isommiksi (`models/elephant.js`).
- Testattiin: nyrkin peukalon kolme vaihtoehtoa kolmesta kulmasta (`shots/s29/vm.html?block=fist&thumb=…`; parametri poistettiin koodista valinnan jälkeen), nuijan iskut kuvasarjoina, lastujen kuvasarja (`shots/s32/splinters.html`), norsun kävely ja seisonta (`shots/s31/elewalk.html`), pelin savutesti, ESLint.

**Kesken / seuraavaksi**
- Käyttäjän palaute. Avoimet: norsun metsästys ja puolustus, ihonsävy.
- Pushaa haara, kun GitHub-tili toimii.

## 2026-10-09 (sessio 31)
**Tehtiin**
- Norsu: `models/elephant.js` lataa käyttäjän mallin (`assets/models/elephant/elephant.glb`), rakentaa luurangon ja painot (jalat, kärsä, korvat, häntä, syöksyhampaat), ja `animateElephant` hoitaa kävelyn (sivuttaiskäynti, tukijalka paikallaan, rungon keinunta ja kallistus), kärsän, korvat ja hännän.
- `game/mobs.js`: norsu-olento (savanni, enintään 2, rauhallinen tekoäly graze / wander / alert / leave, ei kuole), törmäysjana `world.extraColliders`-listaan ja `bodyPoint` osumille (`combat.js`, `archery.js`, `ui/nameplates.js`). [F3]-paneeliin Norsu-nappi.
- Jousen jänteen käsi heiluu juostessa ja puukon ote pysyy sivuttaisiskuissa (`player/viewmodel.js`, `player/arms.js`; commitoitu jo aiemmin tässä sessiossa).
- Haamun viitta: muotojousi, rajattu poikkeama, taivutusrajoitteet ja liikkeen kanto; hihat omina kangasputkina (`models/ghostCloak.js`, `GhostSleeve`).
- Testattiin: rigin kuvat ääriasennossa, kävelyn kuvasarjat (`shots/s31/elewalk.html`), jalkojen akselit (`eleaxis.html`), viitan testi sivuttaislennossa, siksakissa, syöksyssä ja kädet ylhäällä (`ghost.html`), pelin savutesti (norsu syntyy, kävelee 1,05 m/s, päivitys 0,05 ms, lähtee lyötynä, poisto siivoaa törmäysjanan; haamu ja hihat ilman virheitä), ESLint.

**Kesken / seuraavaksi**
- Käyttäjän palaute norsusta ja viitasta. Avoin: metsästys ja puolustus, laumat ja poikaset, äänet.
- Ihonsävy (vaalea vs. tumma) on yhä avoin.
- Pushaa haara, kun GitHub-tili toimii.

## 2026-10-08 (sessio 30)
**Tehtiin**
- Ote kahvasta: `player/viewmodel.js` `measureSocket` (kahvan keskipiste ja säde esineen mallista: esineet, soihtu, jousen kahva), käsi kahvan kohdalle ja esine seuraa korjattua otetta.
- Sormet kahvan ympäri: `player/arms.js` `setGrip` ja `_wrapPose` (nivelet koukistuvat kosketukseen asti, peukalo vastakkain, välimuisti säteen mukaan); ranne säteen mukaan (`wrist0` + `wristR`). Materiaali kaksipuolinen, sirontaa vähemmän.
- Jousi: käsi nuolen alapuolelle (`BOW_HAND_Y`). Juoksuheilunta vasemmalle kädelle ja jouselle, oikean käden juoksutärinä pienemmäksi, otteen kierto pehmennetty (`arms.js`: `S.roll`).
- Hakatut puut: `render/debris.js` (palojen kaarnapinta ja märkyys, alkuperäiset normaalit, rungon palat suljetaan), `game/fallen.js` (rungon väli suljetaan), `models/trees.js` (rungon porras).
- Testattiin: otteen kalibrointi kolmesta kulmasta (keppi, viidakkoveitsi, puukko), jousi, juoksun kuvasarja, puiden vertailu (seisova ja hakattava), murskattu runko, ESLint.

**Kesken / seuraavaksi**
- Käyttäjän palaute otteista ja juoksusta. Sormien geometria on mallin oma, joten hyvin ohuilla kahvoilla nivelten iho voi yhä taittua.
- Pushaa haara, kun GitHub-tili toimii.

## 2026-10-08 (sessio 29)
**Tehtiin**
- Käyttäjän käsimalli peliin: FBX → GLB muunnos selaimessa (FBXLoader + GLTFExporter; luiden lepokierrot nollattu, metrit, valmiit asennot GLB:n userDataan), tekstuurit 1024 px WebP (`assets/models/arms/`).
- Uusi `player/arms.js`: kädet, IK (olkapään jousto, käden siirto, otteen kierto kahvan ympäri, ranteen rajat ja korjattu ote takaisin esineelle), sormien otteet (FIST, GRIP, CUP, RELAX, HOOK, OPEN), mattapintainen ihomateriaali (MeshPhysical + sirontajäljitelmä).
- `player/viewmodel.js`: oikea käsi animaation otteesta, vasen kilpi / soihtu / jousi / sama varsi / lepo; jousipehmennys (`_soften`), aikavenytys (`warpTime`), jatkoliike iskun jälkeen, pehmeämmät torjunta- ja vaihtoajat; terä-aseiden ja nuijan otekohdat; pistojen ja murskauksen lyöntiasento matalammaksi.
- `game/combat.js`: iskut 35 % pidempiä, osuma 12 % myöhemmin, kierto ennallaan (palautus vähennetään jäähdytyksestä); `game/building.js`: vasaran isku pidempi.
- Juuret yhtenäiseksi putkeksi (`models/ancient.js`), tähdenlennot useammin ja pehmeä häivytys (`render/sky.js`).
- Testattiin: testisivut `shots/s29/` (muunnos, otteen kalibrointi kolmesta kulmasta, iskujen kuvasarjat, ranteen kulmien läpikäynti kaikista animaatioista), ESLint, savutesti.

**Kesken / seuraavaksi**
- Käyttäjän palaute käsistä ja animaatioista; pistot ja nuijan murskaus mahdollisesti uusiksi käsivarren ehdoilla.
- Ihonsävy (vaalea vs. tumma), ks. TODO.
- Pushaa haara ja avaa PR, kun GitHub-tili toimii.

## 2026-10-08 (sessio 28)
**Tehtiin**
- Haamun viitta joka olennolle (`game/mobs.js`: `instantiate`).
- Lahopuun kuori (`assets/models/nature/deadbark*.jpg`, Poly Haven bark_willow_02; `render/kitMaterials.js`: toisto ja mittakaava; `assets/CREDITS.txt`).
- Bambu uusiksi (`models/plants.js`: `makeBamboo`, `bambooLeaves`; `models/models.js`: kaukoversio).
- Pehmeät normaalit loveissa (`game/treeCut.js`: `applyNotches`), rungon jatke latvukseen ja pyöreämmät oksat (`models/trees.js`, `models/flora.js`).
- Selkeän sään sumu (`render/environment.js`).
- Testattiin: testisivut (puut, bambu), pelikuva yöllä haamun kanssa, ESLint, savutesti.

**Kesken / seuraavaksi**
- Käyttäjän palaute.
- Pushaa haara ja avaa PR, kun GitHub-tili toimii.

## 2026-10-08 (sessio 27)
**Tehtiin**
- Pikakorjaukset: viidakon taustaäänen uudelleenyritys (`audio/sfx.js`: Bed), aavikon tuuli (`main.js`), silmän mukautuminen ja yön yläraja (`render/post.js`), jalanjäljet isommiksi (`render/footprints.js`).
- Leijuvat pisteet: lehtiatlaksen varret pois (`assets/textures/leaves.png`), peittävyyden vahvistuksen raja (`render/alphaMips.js`), alpha to coverage (`render/materials.js`, `render/kitMaterials.js`, `render/debris.js`, `main.js`).
- Liaanien fysiikka (`render/vines.js` uusi; `models/ancient.js`: `lianaSpec`; `models/trees.js`; `game/fallen.js`: `bindToLog`/`releaseLog`; `main.js`), kaatuvan latvuksen lehtien liike (`game/fallen.js`: `_initSway`, `_updateSway`).
- Kookokset (`game/coconuts.js` uusi; `models/palms.js`: `userData.fruit`; `game/interaction.js`: ravistus ja kehote; `game/fallen.js`; `main.js`: tallennus).
- Lahopuun kaato (`models/models.js`: `withTreeMeta`; `world/objectTypes.js`; `game/treeCut.js`: aAO ja kit; `game/breakables.js`, `game/fallen.js`, `world/world.js`: kitin materiaali).
- Lammikot kuoppiin ja kaislat vesistöjen varsille (`world/chunkGen.js`, `world/objectTypes.js`).
- Baobab, ryppäiset latvukset, sileät pönkkäjuuret (`models/trees.js`), pyöreät normaalit hakatuissa rungoissa (`game/treeCut.js`: `applyNotches`), banaanit (`models/palms.js`).
- Haamun viitta kankaana (`models/ghostCloak.js` uusi; `models/creatures.js`; `game/mobs.js`).
- Testattiin: erilliset testisivut (liaanit, puut, banaani, baobab, haamun viitta), pelikuva sademetsästä, ESLint puhdas, savutesti.

**Kesken / seuraavaksi**
- Käyttäjän palaute liaaneista, kookoksista, viitasta ja puista.
- Pushaa haara ja avaa PR, kun GitHub-tili toimii.

## 2026-10-08 (sessio 26)
**Tehtiin**
- Latvukset pelkistä lehtikorteista (`models/trees.js`, `models/flora.js`: `blob`; `models/util.js`: `leafCards(…, size, under)`; `models/plants.js`: tiheikkö).
- Lehtien kiilto pois (`render/materials.js`, `render/kitMaterials.js`, `main.js`: `addWet(…, 0.3, 0)`), sademetsän usva (`render/environment.js`, `main.js`: hfog), liaanien tupsut pois (`models/ancient.js`), sadepisarat (`render/rain.js`).
- Volumetriset valokeilat varjokartasta (`render/post.js`: `volFS`, `volRT`, `uVolCol`; `main.js`: `post.shafts`).
- Leijuvat pikselit: alfatekstuurien reunavärit ja peittävyyden säilyttävät mipmapit (`render/alphaMips.js` uusi; `render/surfaces.js`, `render/kitMaterials.js`, `render/grassField.js`).
- Uudet palmut, kookospalmut, doumpalmut ja banaanit (`models/palms.js` uusi; vanhat poistettu `models/trees.js`, `models/flora.js`; `models/models.js`).
- Simpukat (`models/shells.js` uusi; `models/items2.js`, `models/pickups.js`, `models/shore.js`, `world/objectTypes.js`: `seashellPick`, `game/items.js`: `seashell`).
- 3D-jalanjäljet (`render/footprints.js` uusiksi; `main.js`).
- Iskujen lisämuunnelmat (`player/viewmodel.js`: swingD, swingE, punchC, punchD, slashR3, slashL3, thrust3, smash3).
- Musiikki ja äänet (`audio/music.js`: uudelleenyritys, varakappale, lyhyempi pitoaika; `main.js`: aavikon ja savannin tuuli). Testattiin: nopealla silmukalla aavikon kappale alkaa ~3 s:ssa.
- Suorituskyky: vertailu session 25 versioon samassa paikassa; raskaat uudet mallit kevennettiin.
- Testattiin: kuvat (sademetsän valokeilat, latvukset, ranta), simpukka-, jalanjälki- ja palmukuvat erillisellä testisivulla, ESLint puhdas, savutesti.

**Kesken / seuraavaksi**
- Käyttäjän lisätoiveet (ks. DESIGN.md sessio 26 ja TODO): liaanien ja lehtien fysiikka, kaislat vesistöjen varsille, baobab, juuret ja kannot, lahopuun kaatuminen, haamun viitta ja sen fysiikka.
- Pushaa haara ja avaa PR, kun GitHub-tili toimii.

## 2026-10-08 (sessio 25)
**Tehtiin**
- Session 24 viimeistely: paketti ja kuvat toimitettiin (testiajoja lyhennettiin, ettei hidas ohjelmistorenderöinti jumita).
- Silmän mukautuminen (`render/post.js`: `lumFS`, `lumRT`, `uAE`), perusvalotus (`render/environment.js`), hämärän ja yön hajavalo (KEYS), huonon sään yö (`tinted`, `nightDark`).
- DOF ja liike-epäterävyys (`render/post.js`), lehtien läpikuultavuus (`render/materials.js`: `addTranslucency`, `sunUniforms`; `render/kitMaterials.js`; `main.js`).
- Sadepisarat päästä katsottuna (`render/rain.js`).
- Puun sirpaleet ja latvuksen ydin (`render/debris.js`: UV ja materiaali; `models/trees.js`, `models/flora.js`, `models/plants.js`).
- Rannat ja merenpohja (`models/shore.js` uusi; `world/objectTypes.js`: kelp, seabedRocks, shoreRocks, beachStones, kaislat tiheämmin; `world/chunkGen.js`: `seabed`).
- Jalanjäljet (`render/footprints.js` uusi; `main.js`), askelroiskeet (`main.js`, `player/player.js`).
- Iskujen muunnelmat ja Hermite-käyrä (`player/viewmodel.js`: `VARIANTS`, `keyframes`).
- Kello vain kädessä (`ui/hud.js`, `game/items.js`), kuun valokuva (`render/sky.js`, `assets/textures/moon.jpg`).
- Testattiin: valotuksen kalibrointi (päivä L ≈ 0,31 → kerroin 0,98; hämärä 1,09; yö), kuvat hämärästä, yöstä ja soihdusta; ESLint puhdas; savutesti.

**Kesken / seuraavaksi**
- Käyttäjän palaute valotuksesta (yön kirkkaus) ja uusista iskuista.
- Pushaa haara ja avaa PR, kun GitHub-tili toimii.

## 2026-10-08 (sessio 24)
**Tehtiin**
- Maaston pehmennys (`world/terrain.js`: `sabs`, `smin`, harjanteet, dyynit, vuoret, laterittitasanko, uomat; `config.js`: `chunkSegments` 48).
- Tiheä ruohokenttä: generointi säikeessä (`world/groundCover.js` uusi; `world/chunkGen.js`, `world/genWorker.js`), piirto (`render/grassField.js` uusi: tuuliaallot, pelaajan taivutus, häivytys, vastavalo; `world/world.js`, `main.js`). Atlakset `assets/textures/grass.png` (piirretty skriptillä) ja `forestfloor.png` (koottu kitin lehdistä). Vanhat ruohotupsut `retired` (`world/objectTypes.js`).
- Quaternius-kit (CC0): muunnos ja upotus (`models/kit/natureKit.js` + `build.js`, `render/kitMaterials.js` uusi, `assets/models/nature/`), saniainen, aluskasvit, kuolleet puut kitistä (`models/models.js`), uudet maanpeitteet (groundFern, forestPlant, kitMushrooms, wildFlowers, twigs) ja sammaleiset kivet (mossStone).
- Koristeiden sijoittelu chunkin verkosta ja tiheiden aluskasvien näyttö vain lähellä (`world/chunkGen.js`, `world/world.js`: `decorDist`, `_updateDecorNear`, `setDecorDensity`).
- Sammal: maastoon (`render/surfaces.js`: Moss002), rakenteisiin peitekerros (`cover`, `top`, `uMoss`) ja harmaantunut puu (`weather`); rauniot (`game/ruins.js`: Rock064).
- Tarinankerronta ja köynnökset (`models/ancient.js` uusi: pylväs, ruostunut kilpi, juuret, risut, liaanit, köynnös; `models/trees.js`; `render/materials.js`: `solid_ancient`).
- Tunnelma: korkeussumu (`render/post.js`: `uHFog`; `main.js`), itiöt ja usvapisarat (`render/ambient.js`: `Motes`), sateen kruunuroiskeet (`render/rain.js`).
- Asetus Kasvillisuus (`index.html`, `ui/menu.js`, `game/save.js`, `main.js`).
- Poistettu vahingossa commitoitu testikuva `undefined/shots/s9/smoke.png`.
- Testattiin headless-Chromiumilla: kuvat savannilta, kausilammelta, keitaalta, sademetsästä, vuoristosta, pylväistä, kilvistä ja juurista; vanhojen esineiden sijainnit ennallaan (1222/1225, 3 putosi rinnetarkistuksessa); generointi ~20–30 ms / chunk.

**Kesken / seuraavaksi**
- Käyttäjän palaute ulkoasusta ja suorituskyvystä (Kasvillisuus-asetus).
- Ruoho ei vielä väisty pelaajan rakentamien lattioiden alta.
- Sketchfab vaatii käyttäjän API-avaimen.
- Pushaa haara ja avaa PR, kun GitHub-tili toimii.

## 2026-10-08 (sessio 23)
**Tehtiin**
- Verkko oli aluksi estetty (403); käyttäjä avasi ympäristön verkkoasetukset. Poly Haven estää Pythonin oletus-User-Agentin, joten haut tehtiin curlilla.
- Tekstuurit (assets/textures/: hiekka, maa, metsänpohja, kallio, kaarna, laudat, lehtiatlas), lähteet assets/CREDITS.txt.
- Maasto (`world/terrain.js`: `groundWeights`; `world/chunkGen.js`, `world/genWorker.js`, `world/world.js`: `groundW`-attribuutti; `render/surfaces.js` uusi: `applyTerrainSurfaces`).
- Mallien pinnat (`render/surfaces.js`: `addSurfaceDetail`, värimaskit; `render/materials.js`: solid_rock / solid_wood / solid_earth; `world/objectTypes.js`: `surface`; `game/ruins.js`, `game/structures.js`, `models/boats.js`, `main.js`, `game/breakables.js`).
- Skannatut lohkareet (`models/scanned/boulders.js` + `build.js`, `render/scannedMaterials.js`, assets/models/rocks/; `models/models.js`, `world/world.js`, `game/breakables.js`).
- Lehvästöt (`models/util.js`: `leafCards`, `ensureUv`, UV:n säilytys; `models/trees.js`, `models/flora.js`, `models/plants.js`; `game/treeCut.js`: UV halkaisussa; materiaalit: lehtiatlas + alphaTest).
- Korjattu: baobab puuttui hakattavien mallien listalta (`models/models.js`: HAS_HI).
- three.js glTF-lataaja vendoroitu (ei vielä käytössä).
- Testattiin headless-Chromiumilla: kuvat biomeista, lohkareista, baobabista, kaarnasta ja lehvästöistä; kolmiomäärä sademetsässä 1,05 M → 1,63 M (kaukomallien kortteja harvennettu); baobabin kuorinta ja kaato, logiikkatesti, ESLint ja savutesti puhtaat.

**Kesken / seuraavaksi**
- Käyttäjän palaute ja osa 2 (palmut, ruoho, olennot, esineet, rakennelmat, lisää Poly Havenin malleja).
- Pushaa haara ja avaa PR, kun GitHub-tili toimii.

## 2026-10-08 (sessio 22)
**Tehtiin**
- Kysyttiin 4 kysymystä (metallien hankinta, baobab, asetyypit, poistot).
- Esineet ja reseptit (`game/items.js`: `TIERS`, uudet materiaalit, työkalut, aseet, kilvet, jouset, nuolet, panssarit, 67 reseptiä; simpukka ja terälehdet pois).
- Mallit (`models/items3.js` uusi: kirveet, hakut, miekat, tikarit, nuijat, moukari, keihäät, kilvet, panssarit, materiaalit; `models/items2.js`: jousityylit `BOW_STYLES`, kupari- ja rautanuolet; `render/itemGlow.js` uusi: rubiinin hehku; `ui/icons.js`, `game/drops.js`, `player/viewmodel.js`: otteet tyypin mukaan, hehku, kilven malli kädessä).
- Taistelu (`game/combat.js`: tikari, miekka, moukari + hyppyisku, `wmul`, kilpien arvot, panssarin vähennys, rubiinin elinvoima ja paraneminen).
- Puut ja tasot (`world/objectTypes.js`, `game/interaction.js`: `_tierOk`, kuorinta; `game/breakables.js`: `peel`, `_applyPeel`, ketjukaadon esto; `models/trees.js`: hakattava baobab; `world/world.js`: kannon koko).
- Työkaluvihje (`game/survival.js`), kehittäjätyökalut (`ui/devtools.js`: Metallit, Taso…), nuolijärjestys (`game/archery.js`).
- Testattiin headless-Chromiumilla: kaikille 107 esineelle malli ja kuvake, rubiiniosien hehku, panssari 20 → ×0,6, rautakilven arvot, tasovaatimukset (kivi ei sademetsäpuuhun, piikivi kyllä, kupari kapokkiin, rauta baobabiin), baobabin kuorinta (12 puuta) ja kaato, kaadetun rungon pilkonta (ydinpuu, puu, apinanleipä); kuvat kuvakkeista, esineistä kädessä (myös yöllä hehkuva rubiinikirves) ja baobabista. ESLint ja savutesti puhtaat.

**Kesken / seuraavaksi**
- Metallien hankinta ja jousien valmistus (käyttäjän päätös), tarina.
- Pushaa haara ja avaa PR, kun GitHub-tili toimii.

## 2026-10-08 (sessio 21)
**Tehtiin**
- Nimen esiintulo (`ui/hud.js`: `_revealTarget`; `game/interaction.js`: `prompt.key`).
- Hyppyisku (`game/combat.js`: `leap` kirveelle ja nuijalle, kriittinen osuma; `player/viewmodel.js`: `leap`-animaatio, toinen käsi varressa; `audio/sfx.js`: `crit`; `ui/hud.js` + `styles.css`: `#crit-ring`).
- Haamun äänet hiljemmiksi (`audio/sfx.js`). Parry: teksti pois (`game/interaction.js`), taintuminen ja tähdet (`game/mobs.js`: `_fxDaze`, retkahdus), kipinät (`game/combat.js`).
- Kuu: reunan korjaus (`render/sky.js`), satunnainen vaihe joka yö (`render/environment.js`: `moonHash`, `moonSeed`; `main.js`), kuuteksti pois (`main.js`), kuu kehittäjätyökaluihin (`ui/devtools.js`).
- Savipeikon nousu (`game/mobs.js`: `_emergeStart`, `_fxEmerge`). Esineiden katoaminen (`game/drops.js`). Kello kartan viereen + digitaaliaika (`index.html`, `styles.css`, `ui/hud.js`).
- Keularoiskeet linssille (`render/post.js`: `lensSplash`, `addSplash`; `game/boats.js`: `bowSpray`; `main.js`).
- Testattiin headless-Chromiumilla: 12 yön kuut (eri vaiheet, sama koko yön, vaihtuu keskipäivällä), esine katoaa ja aika tallentuu, ilmassa aloitettu isku = `leap` ja maassa tavallinen, kriittinen osuma 36 ja `crit`-tapahtuma, taintumisen tähdet tulevat ja poistuvat, nousun hehku poistuu; kuvat kuusta (täysi, puoli), kellosta, hyppyiskun vaiheista, taintumisesta, noususta ja linssiroiskeesta. ESLint ja savutesti puhtaat.

**Kesken / seuraavaksi**
- Käyttäjän palaute (hyppyiskun tuntuma, roiskeet oikeassa myrskyssä: testiselain ei pysty purjehtimaan reaaliajassa).
- Pushaa haara ja avaa PR, kun GitHub-tili toimii.

## 2026-10-08 (sessio 20)
**Tehtiin**
- Kysyttiin 4 kysymystä (käyttö repussa, pinot, kellon näyttö, linnunrata).
- Valkoinen maailma nopeissa siirroissa (`world/world.js`: `ensureLoaded` peruttavissa; `main.js`: `buildGen`, `teleportTo`).
- Kuumuusväreily (`render/post.js`), linnunrata (`render/sky.js`), nimet (`world/objectTypes.js`: osuma-alueet), yöhiljaisuus (`main.js`).
- Kello (`game/items.js`, `models/items.js`, `game/ruins.js`, `index.html`, `styles.css`, `ui/hud.js`).
- Toinen käsi (`game/inventory.js`: `offhand`, `selectedItem`; `player/viewmodel.js`: soihtu vasemmassa kädessä; `main.js`: [F], soihdun valo; `game/interaction.js`).
- Reppu: klikkaus ottaa/laskee, sykintä, Ctrl+oikea jakoikkuna, vihreä tausta, valmistuksen latausaika (`ui/inventoryUI.js`, `index.html`, `styles.css`); pinot (`game/items.js`).
- Testattiin headless-Chromiumilla: 15 nopeaa siirtoa ilman korjausta jumittui yli 10 min, korjauksen jälkeen valmis (muisti ennallaan, WebGL kunnossa); repussa klikkaus/lasku, jako 12 → 8 + 4, soihdun ja kilven vaihto toiseen käteen, valmistus "Valmistetaan…" ja tulos vasta latauksen jälkeen; kellotaulu ja vasemman käden soihtu kuvina. ESLint ja savutesti puhtaat.

**Kesken / seuraavaksi**
- Käyttäjän palaute; reppuun lisää myöhemmin (käyttäjä: "ei vielä valmis").
- Pushaa haara ja avaa PR, kun GitHub-tili toimii.

## 2026-10-08 (sessio 19)
**Tehtiin**
- Kysyttiin repusta, valmistuksesta, panssarista ja minikartasta 8 kysymystä kahdessa erässä.
- Viholliset (`game/mobs.js`: `_strafe`, `_circle`, `_attackers`, tilat `circle` ja `retreat`, vahvempi savipeikko; `ui/nameplates.js`), linnun ääni (`audio/sfx.js`), kirves (`game/combat.js`), kasvien murskaus (`game/fallen.js`, `main.js`).
- Reppu ja valmistus uusiksi (`ui/inventoryUI.js` uusi, `game/inventory.js`: `splitTo`, `quickMove`, `canEquip`, `armor`, tallennuksen siirto; `config.js`: 6 + 30; `index.html`, `styles.css`, `main.js`: pudotus).
- HUD: panssari, isompi terveys ja pikapalkki, minikartan kompassirengas (`ui/minimap.js`), opas [T] (`ui/guideUI.js`, `main.js`), ohjeet (`index.html`, `game/guide.js`).
- Testattiin headless-Chromiumilla: kasvien murskaus (7 kasvia 8 puusta), pahkasian kierto/perääntyminen; repussa oikeilla hiiritoiminnoilla raahaus, jako 12 → 6 + 6, Shift+klikkaus, varustus, pudotus maahan, valmistus (köysi), työkaluvihje; kuvat repusta ja HUD:sta. ESLint ja savutesti puhtaat.

**Kesken / seuraavaksi**
- Käyttäjän palaute uudesta repusta.
- Pushaa haara ja avaa PR, kun GitHub-tili toimii.

## 2026-10-07 (sessio 18)
**Tehtiin**
- Kysyttiin ensin 4 epäselvää kohtaa (kirves/nuija, viidakkoveitsi, paraneminen, kivet), sitten:
- Soihtu sateessa (`main.js`, `player/viewmodel.js`), kestävyys (`config.js`, `player/player.js`, `game/archery.js`), paraneminen (`game/survival.js`), taistelu (`game/combat.js`), puut ja kivet (`game/interaction.js`, `game/breakables.js`, `game/fallen.js`, `world/objectTypes.js`), tekstien poisto ja punainen hehku (`ui/hud.js`, `game/combat.js`, `game/mobs.js`, `styles.css`), kuumuusväreily (`render/post.js`), jousi (`game/items.js`), nimilappujen tarkkuus (`ui/nameplates.js`, `main.js`).
- Testattiin headless-Chromiumilla: puu 20 lyöntiä ilman kirvestä 5 → 4,8; kiven teksti; paraneminen 0,25 → 1 syödessä (30 s); punainen hehku tapahtumasta ja tyhjällä kestävyydellä; nimilappu tarkasti tähdättäessä; säteen hinta 0,016 ms. ESLint ja savutesti puhtaat.

**Huomiot**
- Testiselain oli tällä kertaa erityisen hidas (0,4–1,5 kuvaa/s, yksi kuva n. 7 s), joten ajastetut testit tehtiin osin kutsumalla päivityksiä suoraan.

**Kesken / seuraavaksi**
- Käyttäjän palaute tasapainosta.
- Pushaa haara ja avaa PR, kun GitHub-tili toimii.

## 2026-10-07 (sessio 17)
**Tehtiin**
- Puu pois käyttöliittymästä (`ui/woodArt.js` poistettu, `ui/hud.js`, `styles.css`).
- Nimilaput vain katsottaessa ja lähellä, viive ja pehmeä esiin/pois, lyödyn olennon lappu (`ui/nameplates.js`; `game/mobs.js`: `mobHit` sisältää olennon).
- Jousi: plus-tähtäin, jännityspalkki, nuolilaskuri (`index.html`, `styles.css`, `ui/hud.js`, `main.js`; `game/archery.js`: `AMMO_ORDER` viedään).
- Musiikin äänenvoimakkuuden varmistus (`audio/music.js`).
- Testattiin headless-Chromiumilla: nimilappu näkyy edessä 6 m:n päässä, ei sivulla eikä 22 m:n päässä; jousen tähtäin, palkki (65 %) ja laskuri (12) kuvana. ESLint ja savutesti puhtaat.

**Kesken / seuraavaksi**
- Käyttäjän palaute.
- Pushaa haara ja avaa PR, kun GitHub-tili toimii.

## 2026-10-07 (sessio 16)
**Tehtiin**
- Fontti: kaksi vertailukuvaa (Barlow, Signika, Cabin, Fira → liian tavallisia; Grenze, Alegreya Sans SC, Marcellus SC, Philosopher, Mohave, Special Elite), käyttäjä valitsi Philosopherin (`assets/fonts`, `menu.css`, `styles.css`, kartat, `main.js`). Logo jäi Eagle Lakeksi.
- Naulat puukylttien kulmiin (`ui/woodArt.js`, `ui/hud.js`).
- Animaatiot (`ui/hud.js`, `styles.css`): palkkien pehmennys, osuman tärähdys ja välähdys, parannuksen hehku, numeron hypähdys, kestävyyden liuku, ruokien sisään- ja ulostulo (FLIP), pikapalkki, viestit.
- Loppuvan ruoan välke ja hehku.
- Testattiin headless-Chromiumilla: kuvat (fontti, naulat, himmenevä ruoka), valikko, ESLint ja savutesti puhtaat. Huom: testiselain on liian hidas animaatioiden sulavuuden arviointiin, joten tuntuma pitää testata oikealla koneella.

**Kesken / seuraavaksi**
- Käyttäjän palaute animaatioiden tuntumasta.
- Pushaa haara ja avaa PR, kun GitHub-tili toimii.

## 2026-10-07 (sessio 15)
**Tehtiin**
- Käyttäjä halusi rustiikkisen puun ja modernin UI:n yhdistelmän. Tehtiin vertailukuva kolmesta vaihtoehdosta pelin taustan päällä (erillinen mallisivu), käyttäjä valitsi B:n (savulasi).
- `ui/woodArt.js`: `woodPanel` (valaistu rustiikkinen puulevy). HUD (`index.html`, `styles.css`, `ui/hud.js`) savulasityyliin.
- Testattiin headless-Chromiumilla: kuva pelistä (vastaa mallia), ruokajärjestelmä ennallaan, ESLint ja savutesti puhtaat.

**Kesken / seuraavaksi**
- Käyttäjän palaute; sama tyyli muuhun käyttöliittymään?
- Pushaa haara ja avaa PR, kun GitHub-tili toimii.

## 2026-10-07 (sessio 14)
**Tehtiin**
- Käyttöliittymä uusiksi kysymys kerrallaan (käyttäjän vastaukset `DESIGN.md`:ssä), kolme versiota: (1) kehykset köysin ja niitein → "mobiilipelimäinen"; (2) hillitty veistetty lauta → puu näytti piirretyltä ja tikut kapeilta; (3) valaistu korkeuskartta, leveämpi lauta, kestävyys keskelle.
- Ruokajärjestelmä (`game/survival.js` uusiksi; `player/player.js`: `maxHealth`, `maxStamina`; `game/combat.js`, `ui/devtools.js`, `ui/inventoryUI.js`: ruoan tiedot; `main.js`: kuolema).
- Puukuvat (`ui/woodArt.js` uusi), HUD (`index.html`, `styles.css`, `ui/hud.js`).
- Testattiin headless-Chromiumilla: lähtöeväät 70/70, kuusi ruokaa → 100/100, kylläisenä syöminen estyy, tallennus; kuvat versioista. ESLint ja savutesti puhtaat.

**Kesken / seuraavaksi**
- Käyttäjän palaute versiosta 3; mahdollisesti sama tyyli pikapalkkiin, minikarttaan ja muuhun.
- Pushaa haara ja avaa PR, kun GitHub-tili toimii.

## 2026-10-07 (sessio 13)
**Tehtiin**
- Käyttäjän toiveet (kirjattu `DESIGN.md`:hen).
- Eagle Lake -fontti kaikkialla (`styles.css`, `menu.css`, `ui/minimap.js`, `ui/bigMap.js`, `ui/explored.js`, `main.js`: fontin esilataus).
- Nimilaput (`ui/nameplates.js` uusi; `game/interaction.js`: kohteen ankkuripiste, ei kestävyyttä puilla ym.; `ui/hud.js`), huomattu-merkki (silmä).
- Pystypalkit ikoneineen vasempaan alakulmaan (`index.html`, `styles.css`, `ui/hud.js`).
- Kaatuva puu murskaa ja kaataa toisia puita (`game/fallen.js`: `_crush`, ala-askeleet, koko kaatuva pituus; `game/breakables.js`: `fellTree`; `main.js`: kytkennät).
- Soihtu sammuu vedessä ja yskii sateessa (`main.js`, `player/viewmodel.js`, `game/combat.js`: sytyttää vain palava soihtu).
- Kuun vaiheet (`render/environment.js`, `render/sky.js`), täysikuulla enemmän vihollisia (`game/mobs.js`), viesti illalla (`main.js`).
- Lammikot verkon pintaan (`world/chunkGen.js`: `meshHeight`, kaksi tarkistuskehää).
- Testattiin headless-Chromiumilla: olennon nimilappu ja silmä (näkyy jahdatessa, katoaa laiduntaessa), puun nimilappu kohteen kohdalla ilman palkkia ja ruudun sisällä, kaatuva puu (pelaaja 100 → 38–53, mobi 55 → 12 / kuoli, ketjukaato 5/6 kertaa 2–3 puuta), soihtu (sateessa liekki n. 0,5, poutaan palatessa 0,85 → 1, vedessä sammuu), kuu (sirppi ja täysikuu kuvina), lammikot (pahin 1,8 cm maanpinnan yläpuolella, ennen leijui). ESLint ja savutesti puhtaat.

**Huomiot**
- Testiselaimessa sademetsä piirtyy niin hitaasti (3 ruutua 8 s:ssa), että kaatumisfysiikkaa ajettiin testissä käsin 1/60 s:n askelin. Samalla huomattiin, että osumassa käytettiin vain hakattavan rungon pätkää (latva ei osunut), ja korjattiin.

**Kesken / seuraavaksi**
- Käyttäjän palaute (nimilappujen määrä, merkki, soihdun sytytys).
- Pushaa haara ja avaa PR, kun GitHub-tili toimii.

## 2026-10-07 (sessio 12e)
**Tehtiin**
- Käyttäjän toiveet ja 2 iskuääntä (kirjattu `DESIGN.md`:hen).
- Linssiheijastukset (`render/post.js`, `main.js`), asetus (`index.html`, `ui/menu.js`), DOF ja heijastukset oletuksena + asetusten versio (`game/save.js`).
- Linssipisarat vain myrskypurjehdukseen (`main.js`), haamuja harvemmin (`game/mobs.js`).
- Väistö (`audio/sfx.js`: taustaäänten väylä; `audio/music.js`: duck), iskuääni (`assets/sfx/punch1/2.mp3`, `game/combat.js`: `punch`), napsahdus ja huitaisu hiljemmaksi.
- [Shift]+[Q] koko pino (`main.js`), soihdun valo (`main.js`, `game/structures.js`), soihdun sytytys (`game/mobs.js`: `setOnFire`, `game/combat.js`).

- Testattiin headless-Chromiumilla: oletusasetukset (DOF ja heijastukset päällä), linssiheijastus kuvana ja voimakkuus 0,85 aurinkoon katsottaessa, iskuääni (−26 dB) ja väistö (taustaäänet 0,8 palautumassa), soihdun valo kuvina ennen/jälkeen (valo liekin kohdalla, maa valaistuu selvästi), sytytys (pahkasika 55 → 48 terveyttä 2 s:ssa), [Q] yksi ja [Shift]+[Q] koko pino (6 kpl). ESLint ja savutesti puhtaat.

**Huomiot**
- Komentorivin turvatarkistus oli välillä tavoittamattomissa ja istunnon työprosessi käynnistyi kerran uudelleen; muutokset tehtiin silloin Edit-työkalulla ja testattiin, kun komentorivi palasi.
- Testiselaimessa animaatiot etenevät hyvin hitaasti, joten [Shift]+[Q] näytti ensin toimimattomalta (painallus osui edellisen heiton keskelle); odottamalla animaation loppuun se toimi.

**Kesken / seuraavaksi**
- Käyttäjän palaute; [Shift]+[Q]-tulkinta (pino vai koko reppu).
- Pushaa haara ja avaa PR, kun GitHub-tili toimii.

## 2026-10-07 (sessio 12d)
**Tehtiin**
- Käyttäjän palaute ja 3 äänitiedostoa (kirjattu `DESIGN.md`:hen).
- Puun kaatumisääni rakennettiin uudelleen tiedostona (`assets/sfx/tree-fall.mp3`), koodista poistettiin päällekkäinen narinakopio (`audio/sfx.js`).
- Tyrskyt (`game/boats.js`, `render/splash.js`: suunnattu suihku, pooli 2 400), sadepisaroiden roiskeet vedenpinnalle (`render/rain.js`), linssipisarat (`render/post.js`, `main.js`).
- Veneiden nopeudet −35 % (`game/boats.js`).
- Kaarevien palmujen kaatunut runko (`models/trees.js`, `models/flora.js`: `logTop`; `game/treeCut.js`, `game/fallen.js`).
- Linnunradan pikselit ja saumaviiva (`render/sky.js`).
- Linnut ja huitaisut (`audio/sfx.js`, `game/combat.js`: `swing`-tapahtuma, `main.js`).
- Testattiin: palmu ja kookospalmu kaadettuna (osumat koko rungolla 3/3, runko hajoaa), linssipisarat kuvina (ensin liikaa ja liian tummia → harvennettiin), tyrskyt purjeveneen istuimelta myrskyssä (kuvat), linnunrata kuvana, veneiden nopeudet (purjevene sivutuulessa 5,5 → 3,6 m/s, laiva 6,3 → 4,1 m/s), puun räsähdys 2,1 s:n kaatumisessa oikeaan kohtaan, huitaisujen tasot (tasattiin huipputason mukaan), lintu. Savutesti ja ESLint puhtaat.

**Kesken / seuraavaksi**
- Käyttäjän palaute; lisää ääniä.
- Pushaa haara ja avaa PR, kun GitHub-tili toimii.

## 2026-10-07 (sessio 12c)
**Tehtiin**
- Käyttäjän palaute ja 5 äänitiedostoa (kirjattu `DESIGN.md`:hen).
- Haamun äänten vaimennus korjattu ja tasot nostettu, uusi ääntely (`audio/sfx.js`).
- Ukkosen hämärä (`render/environment.js`), haamujen syntyminen ukkosella (`game/mobs.js`).
- Salaman isku maahan: hiukkaset (`render/particles.js`: koko, kesto, painovoima, salaman valaisemat) ja tulipallo (`render/rain.js`), kytkentä `main.js`.
- Uudet äänet: aavikon tuuli, myrskytuuli (kerroksina), napsahdus heitossa (`main.js`), puun lyönti (`game/breakables.js`, `game/fallen.js`: `woodHit`).
- Testattiin: aavikko selkeä −39 dBFS / hiekkamyrsky −19 → hiljennettiin, meri ukkosella myrskytuuli mukana, haamun äänet 40 m:stä −26…−29 dBFS (ennen n. −40), napsahdus, puun lyönti (hiljennettiin), valotus selkeällä 0,95 / ukkosella 0,55 ja kuvat, salaman iskukohdan kuvat. Savutesti ja ESLint puhtaat.

**Kesken / seuraavaksi**
- Käyttäjän palaute; lisää ääniä.
- Pushaa haara ja avaa PR, kun GitHub-tili toimii.

## 2026-10-07 (sessio 12b)
**Tehtiin**
- Käyttäjän palaute ja 5 uutta äänitiedostoa (kirjattu `DESIGN.md`:hen).
- Sumu: kova raja johtui sadeverhoista 26 m:n päässä; verhot siirrettiin sumun kantamalle ja usva vain kunnon sateeseen (`render/rain.js`, `main.js`).
- Lähisalamat (`render/environment.js`, `render/rain.js`: nauhasalama hehkuineen, `index.html`/`styles.css`: näytön välähdys), jyrähdysäänet (`assets/sfx/thunder-clap1/2.mp3`, alun hiljaisuus leikattu).
- Haamun äänet (`game/mobs.js`: `haamuSound`-tapahtumat; `assets/sfx/ghost-*.mp3`).
- `audio/sfx.js`: yleiset kertaäänet suunnalla ja etäisyydellä, viidakon hiljennys ja alipäästö, puun äänen häivytys räsähdyksen jälkeen.
- Testattiin headless-Chromiumilla: viidakon taso (−41 dBFS, ennen n. −35), puun äänen loppu (hiljenee n. 0,6 s räsähdyksen jälkeen), jyrähdys myrskyn yli (+12…14 dB), Haamun äänet ja tapahtumat oikealla tekoälyllä (ilmestyminen, kirkaisu ennen syöksyä, hyökkäys, ääntely), sadeverhojen kuvat (ei rajaa), salamat kuvina 70 ja 140 m:n päästä. Savutesti ja ESLint puhtaat.

**Huomiot**
- Välähdyksen ajoitusta ei voi mitata testiselaimella (ruudut n. 0,25 s, välähdyskäyrä 0,55 s); pelissä se toimii ruudunpäivityksen tahdissa.

**Kesken / seuraavaksi**
- Käyttäjän palaute; Haamun vahinkoäänet ja muut äänet, kun käyttäjä toimittaa.
- Pushaa haara ja avaa PR, kun GitHub-tili toimii.

## 2026-10-07 (sessio 12)
**Tehtiin**
- Käyttäjän toiveet kirjattiin `DESIGN.md`:hen (sessio 12).
- Sääkierron [O] jumi korjattiin (`main.js`): kierto vain biomissa mahdollisten säiden läpi.
- Vuoristo kuivaksi (`render/environment.js`: säätaulukko, sateen ja salamoiden esto), tumbleweedit vuoristoon (`world/tumbleweeds.js`).
- Uusi `audio/sfx.js`: taustaäänikerrokset (striimaus, ristiinhäivytetyt silmukat), puun kaatumisääni (suunta, etäisyys, ajoitus kaatumisen keston mukaan), syntetisoidut askeleet. Äänet tasattiin ja muunnettiin (`assets/sfx/`, 7,7 Mt). Kytkennät: `main.js` (tasot sään ja biomin mukaan, askelmateriaali), `player/player.js` (askel- ja alastulotapahtumat, puulattia), `game/fallen.js` (kaatumisen kesto).
- Testattiin headless-Chromiumilla analysaattorilla: taustaäänten tasot biomeittain ja säittäin (savanni hiljaa, sademetsä viidakko, ukkosella sade + ukkonen + tuuli, vuoristo ja meri tuuli, hiekkamyrsky tuuli), silmukan vaihto (ristiinhäivytys, taso ei katkea), puun räsähdyksen ajoitus (huippu n. 1,9 s kohdalla, kun kaatuminen 1,9 s), kaikki 7 askelmateriaalia, kävely (15 askelta / 25 m), sääkierto vuoristossa (selkeä → pilvinen → usva → hiekkamyrsky → selkeä) ja sademetsässä (… → sade → ukkonen → sumu → selkeä). Savutesti ja ESLint puhtaat.

**Huomiot**
- Ääntä ei voi kuunnella testiympäristössä; tasot on mitattu, mutta käyttäjän korvat ratkaisevat.
- GitHub-tili on edelleen jäädytetty: commit vain paikallisesti, peli annettiin zip-pakettina.

**Kesken / seuraavaksi**
- Käyttäjän palaute äänistä ja voimakkuuksista; lisää äänitiedostoja käyttäjältä.
- Pushaa haara ja avaa PR, kun GitHub-tili toimii.

## 2026-10-07 (sessio 11)
**Tehtiin**
- Käyttäjän 15 korjaus- ja parannustoivetta (kirjattu `DESIGN.md`:hen). Kaikki toteutettiin:
  1. Tulikärpäset parvina jokien, purojen ja lampien rannoilla sekä osan akasioiden alla; ei merellä, rannalla, vuoristossa eikä aavikolla (`render/ambient.js`).
  2. Aallot pienemmiksi (`render/environment.js`, vaahtopäät `render/water.js`).
  3. Vesi ei näy veneiden sisällä: näkymätön syvyyssuoja laidan tasolla (`models/boats.js`).
  4. Uusi sade: tiheät ohuet viirut, kaukaiset sadeverhot, usva ja roiskeet (`render/rain.js`, `main.js`).
  5. Lammikot pysyviä vain sademetsässä ja keitailla; muualla sateella ilmestyvät ja kuivuvat (`world/objectTypes.js`, `world/chunkGen.js`, `render/materials.js`, `render/environment.js`, `main.js`).
  6. Säät biomeittain: uusi kuiva laterittitasankoilmasto, uudet säätaulukot, paikalliset rajoitukset, salamat vain sateen alueella, kehittäjätyökalujen ilmoitus (`render/environment.js`, `ui/devtools.js`).
  7. Rakennelmia n. 2 × ja laivanhylkyjä n. 120 / maailma, rantaviivan haku ruudukolla (`world/terrain.js`).
  8.–9. Hienovarainen linnunrata ja tähdenlennot (`render/sky.js`, `render/environment.js`).
  10. Purje: viuhkakaistojen syy (ruudukon sarakkeet suppenevat kolmion kulmaan) ja tumma varjopuoli korjattiin; lopuksi kaistat ja saumat siirrettiin varjostimeen, koska ruuduittain väritetyt kaistat näkyivät vielä porrasmaisina laikkuina (`models/boats.js`).
  11. Hento kimallus pudotetuille esineille (`game/drops.js`).
  12. Haamu latvusten alla, väistää runkoja, pakenee ylös alle 25 %:n terveydellä (`game/mobs.js`).
  13. Jousi oikeaan käteen (käsimallin peilaus), selvemmät nuolet ja lentojälki (`player/viewmodel.js`, `game/archery.js`, `models/items2.js`).
  14. Iskujen tahti: lyhyemmät jäähdytykset, hakkuussa vielä lyhyempi (`game/combat.js`).
  15. Tuulen nuolen suunta veneen paneelissa (`ui/boatHud.js`).
- Testattiin headless-Chromiumilla: veneiden istuinnäkymät (selkeä ja ukkonen: ei vettä rungon sisällä, purje ilman viuhkaa ja laikkuja), sade ja sadeverhot kuvina, säärajoitukset (meri: pöly 0, aavikko: sade 0, laterittitasanko: sade 0,01), lammikoiden kuivuminen (1 → 0 4 minuutissa), tulikärpäsmäärät (joki 229, metsikkö 43, ranta 0), linnunrata ja tähdenlento kuvina, Haamun korkeus (2,0–3,1 m kierrellessä, 6/6 osumaa paikallaan, 0/6 väistäessä, pako 13,7 m:iin ja katoaminen 8,7 s:ssa), jousi ja nuolen jälki kuvina, iskujen välit (nyrkit 0,53 s, puukko 0,45, kirves 0,67, keihäs 0,77, nuija 1,11, viidakkoveitsi 0,56 ilmaan / hakatessa), rakennelmatilastot kahdella siemenellä (n. 3 700–3 800, hylkyjä 120–122) ja hylyt kuvina rannalla. Vanhat savu-, toiminta-, taistelu-, jousi-, vene- (myös tallennus ja avomeri), eläin- ja riimukivitestit ajettiin uudelleen ilman konsolivirheitä. Avomeritestin laiva ajaa myötätuuliosuudella karille (kunto 1 200 → 1 002), mutta edellinen commit käyttäytyy testissä samoin (testireitti kulkee rannan vieressä), joten kyse ei ole regressiosta. ESLint puhdas.
- **GitHub-tili jäädytettiin väliaikaisesti kesken session.** Käyttäjän pyynnöstä työ jatkui paikallisesti: muutokset commitoitiin vain paikallisesti haaraan `claude/sahel-game-dev-yi990s` (ei pushattu, ei PR:ää eikä raw.githack-linkkiä). Käyttäjälle annettiin peli zip-pakettina paikallista testausta varten.

**Huomiot**
- Käyttäjä raportoi paketin testauksen jälkeen mustia pisteitä sademetsän sateessa (pahenivat hiirtä liikuttaessa). Syy: pisaravarjostimen pow(1 − vC.y) sai negatiivisen kannan → NaN, jonka liike-epäterävyys levitti. Korjattiin rajaamalla; testattiin sademetsän sateessa liike-epäterävyys ja DOF päällä kameraa kääntäen. Uusi paketti annettiin käyttäjälle.
- Rakennelmien solukoon muutos siirtää vanhojen maailmojen rakennelmien paikkoja.
- Kuu on pelissä aina täysi ja korkealla keskiyöllä, joten linnunradan himmennys kuun valossa on vain 30 % (muuten se ei näkyisi koskaan).
- Ensimmäinen sadeversio oli näkymätön (pisaranauhat olivat myötäpäivään, joten ne karsittiin takapintoina) ja liian harva; korjattiin kaksipuolisella materiaalilla ja tiheydellä.

**Kesken / seuraavaksi**
- Kun GitHub-tili toimii: pushaa haara, avaa PR `main`-haaraan ja anna raw.githack-linkki (myös claude.ai:n GitHub-yhteys pitää valtuuttaa uudelleen).
- Käyttäjän palaute session 11 korjauksista (paikallisesta paketista).
- Avoimet kysymykset: "mesabiomin" tulkinta, Haamu vai Aave ja pakenevan Haamun saalis, vuoriston ja meren tunnusmerkit, rakennelmien määrä.

## 2026-10-07 (sessio 10)
**Tehtiin**
- Käyttäjän 9 toivetta (kirjattu `DESIGN.md`:hen): vesiseinien korjaus, tumbleweedit vain aavikolle ja "mesabiomille", purjeiden outo käytös, liian arat ja nopeat eläimet, jokaiselle biomille tunnusomainen grafiikka (aavikon kuumuusväreily, sademetsän tihku, märkyys ja lammikot), nopeammin syvenevä meri, Haamu-vihollinen sademetsän öihin, pudotettujen esineiden hehku ja heitettyjen esineiden poimintaviive. Kaikki toteutettiin.
- Vesiseinät (`world/terrain.js`): syy selvitettiin mittaamalla jokien yhtymäkohdat (88/442:ssa yli 1,2 m:n porras, pahimmillaan 9 m). Korjaus: vedenpintojen sovittelu yhtymäkohdissa, sivujoen pinta liukuu pääuoman tasoon, kapeat purot seuraavat maastoa, järven kaivama kohta laskee joen pintaa, rakennelmat eivät tasoita uomia. Jäljelle jäi 1 (koskipaikka). Meren pohja syvenee nopeammin (`coastHeight`).
- `world/tumbleweeds.js`: elinympäristö (aavikko, dyynit, laterittitasanko, pöytävuoret), uppoaminen ja katoaminen.
- Purjeet (`models/boats.js`, `game/boats.js`): latinalaispurjeen raakapuun nosto ja lasku, käärityt purjeet keskilinjassa, pienempi lepatus.
- Arat eläimet (`game/mobs.js`): lyhyemmät huomaamisetäisyydet, hitaampi pako, tarkkailuvaihe, väsyminen, haavoittuneen hidastuminen.
- Sademetsä: märkyys jaettuihin materiaaleihin (`render/materials.js`: tummuminen, kiilto, laikuittaiset vesikalvot), lammikot (`models/flora.js`, `world/objectTypes.js`, `world/chunkGen.js`), tihku (`render/rain.js`, `main.js`), pilvet ja märkyyden kertymä (`render/environment.js`).
- Aavikon kuumuusväreily ja kangastus (`render/post.js`, `render/environment.js`).
- Uusi `render/ambient.js`: tulikärpäset ja pölypyörteet (Clauden ehdotukset muille biomeille).
- Haamu (`models/creatures.js`, `game/mobs.js`, `ui/hud.js`, `ui/devtools.js`, `main.js`): malli (kaapu, huppu, violetit silmät, hehku, jälkihehku), tekoäly (leijunta latvuksissa, kiertely, varoitus, syöksy, nousu, horjahdus, haihtuminen aamulla), nuotion valo vastakeinona, lähitaistelun korkeusehto.
- Pudotetut esineet (`game/drops.js`): hehku ja heitetyn esineen poimintaviive.
- Testattiin headless-Chromiumilla: vesiseinien mittaus ennen ja jälkeen, vesikuvat, eläinten pako (kävely, juoksu, hiipiminen, väsyminen, kiinni juokseminen), purjeet kuvina, sademetsän märkyys ja lammikot (kuvat ja varjostimen komponenttien vianetsintä), sade ja renkaat, aavikon väreily (kuvat, kehysten erotus), Haamu (kuvat, syöksyt seisten ja väistäen, ulottuvuus, nuolet ja saalis, aamu, syntymistiheys), tulikärpäset ja pölypyörre kuvina, meren syvyysprofiili ennen ja jälkeen, vanhat savu-, toiminta-, taistelu-, jousi- ja venetestit (veneet avomerellä). Ei konsolivirheitä.

**Huomiot**
- Lammikko näytti ensin vaalealta kiveltä: se heijasti kirkasta sumun väriä, vaikka metsässä heijastuu enimmäkseen tumma latvusto. Nyt lammikko on läpikuultava, heijastus noudattaa fresneliä ja reuna sulautuu maahan.
- Session 9 venetestin aloituspaikka osuu nyt pieneen lampeen (muuttuneet vesistöt), joten veneet testattiin merellä: soutu 2,4 / 3,2 m/s, purjevene sivutuulessa 5,5 m/s, laiva 6,3 m/s.
- Kuumuusväreily ei näy matalalla esiasetuksella (jälkikäsittely pois).
- Käyttäjä kirjoitti kesken työn "Try again"; työtä jatkettiin normaalisti.

**Kesken / seuraavaksi**
- Käyttäjän palaute kaikista kohdista, erityisesti Haamun vaarallisuudesta ja harvinaisuudesta, eläinten pyydystettävyydestä ja sademetsän märkyyden voimakkuudesta.
- Avoimet kysymykset: "mesabiomin" tulkinta, Haamu vai Aave, vuoriston ja meren tunnusmerkit.

## 2026-10-06–07 (sessio 9)
**Tehtiin**
- Käyttäjän 12 toivetta (kirjattu `DESIGN.md`:hen): joet eivät saa risteillä, enemmän hylättyjä paikkoja, biomit missä tahansa ja sopivan kokoisina, harvinaiset laivanhylyt rannoille, iskut harvemmaksi, keräilystä alkava peli (sienet ja kukat poimittaviksi, syötävät sienet ja myrkytys, paljon materiaaleja ja arkoja eläimiä, jousi), valtavasti esineitä ja työkaluja (nuotio ja rakennelmat vaativat työstöpenkin, joka rakennetaan vasaralla), linnunrata, 10 + 10 min vuorokausi, säät biomeittain, riimukivet käännöksineen ja veneet (soutuvene, purjevene, Santa Maria -tyylinen purjelaiva, purjeet tuulen mukaan). Kaikki 12 toteutettiin.
- Maailma (`terrain.js`, `chunkGen.js`): valumaverkon joet, biomisolut, saari meren ympäröimänä, rakennelmien taulukko (n. 1 800 / maailma), laivanhylyt ja riimukivet (`models/structures.js`, `game/ruins.js`, `game/lore.js`, `ui/runePanel.js`).
- Taistelu (`combat.js`): pidemmät jäähdytykset ja kalliimmat iskut, uudet aseet (keihäs, kivipuukko).
- Selviytyminen: `game/survival.js` (ravinto, syöminen, myrkytys, tilavaikutukset), `game/items.js` uusiksi (kymmeniä esineitä ja reseptejä, valmistus käsin / työstöpenkillä / nuotiolla), `models/items2.js` ja `models/pickups.js` (uudet mallit), `world/objectTypes.js` (poimittavat), `ui/inventoryUI.js` (välilehdet, tiedot), `ui/hud.js` (ravinto, tilavaikutukset, myrkytysreunus).
- Rakentaminen: `game/pieces.js`, `game/building.js`, `game/structures.js` uusiksi, `models/building.js`, `ui/buildMenu.js`; makuualusta herätyspaikkana ja nukkuminen, soihtu kädessä valaisee.
- Jousi (`game/archery.js`, `player/viewmodel.js`) ja arat eläimet (`game/mobs.js`, `models/creatures.js`).
- Taivas ja sää: linnunrata (`render/sky.js`), alueelliset säät ja salamat (`render/environment.js`), sade (`render/rain.js`), vuorokausi todellisessa ajassa.
- Veneet: `models/boats.js` (rungot asemista, kastellit, purjeet joiden muoto lasketaan joka ruudulla), `game/boats.js` (kelluminen, ohjaus, purjeiden veto tuulen kulman mukaan, karilleajo, korjaus, tallennus), `ui/boatHud.js`, vasaralla rakentaminen veteen, tuulen suunnan hidas kääntyminen, veneet kartoilla, F3-napit.
- Opas uusittiin keräilystä metsästykseen; valikon taustapaikka siirrettiin uuden biomijaon mukaan.
- Testattiin headless-Chromiumilla: jokikartat ja -verkon tarkistus (ei risteyksiä), biomikartat useilla siemenillä, rakennelmatilastot, iskujen tahti, keräily, syöminen ja myrkytys, rakentaminen (työstöpenkki, lattiat, seinät, katot, pinoaminen, purku), jousi (jännitys, laukaus, osuma, nuolen palautus), eläinten pako ja hiipiminen, linnunrata ja säät kuvina, riimukivien kehote ja käännös, veneet (soutu ja kestävyys, purjehdus eri tuulen kulmissa, vastatuuli, "hiljaa", karilleajo ja vauriot, rakentaminen veteen ja matalasta lähtö, kuvakkeet, tallennus ja lataus kyydissä, [E] kyytiin ja maihin oikeassa pelisilmukassa), vanhat savu- ja toimintatestit. Ei konsolivirheitä.

**Huomiot**
- Sisämaan merenlahdet ovat usein vain 1,5–2 m syviä, joten laivan syväys laskettiin 1,25 m:iin ja rakentaminen sallitaan matalaan rantaveteen, josta laiva ajetaan syvemmälle.
- Kaikki esineet, reseptit, hinnat, eläinten arvot ja riimukivien tekstit ovat Clauden paikkamerkkejä (käyttäjä antoi vapaat kädet); koottu `DESIGN.md`:hen.
- PR #1 oli jo yhdistetty, joten session 9 työ menee uuteen PR:ään.
- Sessio keskeytyi välillä (työprosessin uudelleenkäynnistys ja käyttörajan nollautuminen), ja työtä jatkettiin siitä mihin jäätiin.

**Kesken / seuraavaksi**
- Käyttäjän palaute kaikista 12 kohdasta, erityisesti iskujen tahdista, ruoasta ja myrkytyksestä, rakentamisesta ja veneistä.
- Avoimet kysymykset: riimukivien tekstit ja tarina, laivan kannella kävely ja lastiruuma, varastoarkut, metallit ja seppä, kalat.
- Tunnetut puutteet: sade sataa rakennetun katon läpi, opas peittää palkkeja kapealla näytöllä, makuualustan purku palauttaa aina pahkasian taljan.

## 2026-10-06 (julkaisu Alpha v0.1)
**Tehtiin**
- Käyttäjä pyysi pelin julkiseksi pelattavaksi versiona Alpha v0.1. Lisättiin versiomerkintä valikkoon, `.nojekyll`, pelilinkit README:hen, ja PR #1 yhdistettiin `main`-haaraan.

**Kesken / seuraavaksi**
- Käyttäjä kytkee GitHub Pagesin päälle (Settings → Pages → main / root) ja luo julkaisun Alpha v0.1 (tagi `alpha-v0.1`).
- Jatkokehitys uusissa haaroissa / PR:issä.

## 2026-10-06 (sessio 8)
**Tehtiin**
- Käyttäjän palaute: sademetsässä ei soinut musiikkia, häivytys liian pitkä, grafiikan esiasetukset (matala–ultra), lyömiseen ja komboon jäähdytys, kombo vain nopeille ja kevyille aseille, lisää tönäisyä, kuolemaefekti ja veri. Kirjattu `DESIGN.md`:hen.
- `combat.js`: uusi asetaulukko (sarja vain viidakkoveitsellä, jäähdytykset), tähtäin himmenee jäähdytyksen ajan (`hud.js`). `mobs.js`: osumahorjahdus, isompi tönäisy ja hypähdys, veriroiskeet ja kuolemalammikko. Uusi `src/render/blood.js` (pisarat ja läikät). `music.js`: sademetsä, lyhyemmät ajat. `save.js` + `menu.js` + `index.html`: grafiikan esiasetukset. `main.js`: Ultra 2× pikselitiheys, varjokartan koon muutos korjattu.
- Testattiin headless-Chromiumilla: esiasetukset ja "Oma", iskujen tahti (nyrkit 0,8 s, nuija 1,4 s, viidakkoveitsen sarja ja 1,3 s tauko), tönäisy (1,8 m, hypähdys 0,2 m), kuoleman roiske ja lammikko (kuvat), sademetsän musiikki, WebGL-varoitusten syy (Tarkka-varjot) ja korjaus, vanhat hakkuu- ja toimintatestit. Ei konsolivirheitä.

**Kesken / seuraavaksi**
- Käyttäjän palaute taistelun tahdista, tönäisystä, verestä ja esiasetuksista.
- Avoimet: oma kappale sademetsään, miekka tai muita kevyitä aseita, Alpha v0.1 -julkaisu GitHubissa (käyttäjä tekee).

## 2026-10-06 (sessio 7)
**Tehtiin**
- Käyttäjä pyysi: iskusarjojen rajoitus (yli 50 % kestävyydestä tai yksi sarja tyhjentää), kilpi varustetaan itse, savipeikot joutuvat aamulla paniikkiin ja syttyvät palamaan, F3-kehittäjätyökalut (siirtyminen, kutsuminen, lentäminen, nopeus, koko kartta) ja testityökalut pois valikosta, musiikki biomeittain ja päävalikkoon (luettelo, pelissä hiljaa, valikossa normaalisti, viive ja pitkät häivytykset), ääniasetukset, aavikko ja dyynit yhdeksi biomiksi. Kesken työn: versio nimetään GitHubissa Alpha v0.1:ksi. Kirjattu `DESIGN.md`:hen.
- Uudet tiedostot: `src/audio/music.js` (musiikki), `src/ui/devtools.js` (kehittäjätyökalut), `src/render/fire.js` (liekki-, kipinä- ja savuhiukkaset), `assets/music/` (viisi kappaletta, kansikuvat poistettu ilman uudelleenpakkausta). Muutettu: `combat.js` (sarjan raja ja hinnat), `inventory.js` + `inventoryUI.js` + `hud.js` + `interaction.js` + `viewmodel.js` (kilven varustus ja merkki), `mobs.js` (paniikki ja palaminen), `structures.js` (tulien valot jaetaan myös palaville olennoille), `explored.js` (koko kartan yleiskuva), `player.js` (lentäminen, kuolemattomuus, nopeus), `terrain.js` (`displayBiome`, dyynit = aavikko), `main.js` (F3-tila, musiikki, käynnistysklikkaus), `menu.js` + `save.js` + `index.html` + `styles.css` + `menu.css` (ääniasetukset, paneelit).
- Musiikin äänekkyys mitattiin (ffmpeg, EBU R128) ja kappaleet tasattiin samaan voimakkuuteen; kappaleiden alut ja loput häivyttyvät itsestään, joten tavallinen silmukka soi luontevasti.
- Testattiin headless-Chromiumilla: käynnistysruutu ja valikon musiikki, ääniasetukset (tallentuvat ja vaikuttavat heti), musiikin tilakone simuloituna (valikko → lataus → savanni → aavikko 45 s pidolla → 60 s rajalla edestakaisin ilman vaihtoa → sademetsä hiljenee → takaisin savanniin → valikkoon), musiikki oikeassa pelissä, F3-paneeli ja siirtyminen aavikolle, lentäminen, koko kartan paljastus (kuva), kilven varustus ja torjunta, kombo (yksi sarja, sitten yksittäiset iskut), savipeikon paniikki, palaminen ja tuhka (kuvat), vanhat taistelu-, hakkuu- ja toimintatestit. Ei konsolivirheitä.

**Huomiot**
- GitHub-tagin `alpha-v0.1` pushaus estettiin (403: tämä ympäristö saa pushata vain kehityshaaraan), eikä julkaisun luontiin ollut työkalua. Käyttäjälle annettiin ohjeet ja valmis julkaisuteksti.
- Selaimet päästävät äänen soimaan vasta klikkauksen jälkeen, siksi käynnistyksessä on "Klikkaa jatkaaksesi".
- Hiekan jäljet -kappale on repossa (`assets/music/hiekan-jaljet.mp3`), mutta ei käytössä, koska se ei ollut luettelossa.

**Kesken / seuraavaksi**
- Käyttäjän palaute musiikin voimakkuuksista ja ajoituksista, kehittäjätyökaluista, kombojen rajoituksesta ja palavista savipeikoista.
- Avoimet kysymykset: Hiekan jäljet -kappaleen paikka, musiikki muihin biomeihin ja tapahtumiin, äänitehosteet.

## 2026-10-06 (sessio 6)
**Tehtiin**
- Käyttäjän palaute sessiosta 5: DOF liian voimakas, kasvien pieni huojunta pitää säilyä myös tyynellä, purot ja joet olivat paikoin maasta koholla ja vesi valui reunojen yli, meren aallot käyttäytyivät oudosti. Kaikki korjattiin (ks. `CHANGELOG.md` ja `DECISIONS.md`).
- Käyttäjä pyysi seuraavaksi taistelun: kestävyys ja terveyspalkki, iskut ja kombot tietyillä aseilla (puunuija, viidakkoveitsi), torjunta hiiren oikealla (kilpi, ase, osa työkaluista, kädet), parry, pieni tönäisy pelaajalle ja olennoille, villieläin sopivaan biomiin, heikko vihollinen öisin kaikkiin biomeihin, karttamerkeille nimet, uinti kuluttaa kestävyyttä ja sen loputtua hukkuu, Ctrl = kyykky. Kirjattu `DESIGN.md`:hen.
- Uudet tiedostot: `src/game/combat.js` (iskusarjat, torjunta, parry, osumat), `src/game/mobs.js` (syntyminen, tekoäly, liike, osumat, kuolema), `src/models/creatures.js` (pahkasika ja savipeikko nivelineen). Muutettu: `player.js` (terveys, tönäisy, kyykky, uinnin kestävyys, hukkuminen, kuolema), `viewmodel.js` (uudet iskuanimaatiot asentoina, torjunta-asennot, vasemman käden kilpi, erillinen kyynärvarsi, osumapysäys), `hud.js` + `index.html` + `styles.css` (palkit, osuma- ja hukkumisreunus, parry-teksti, kuolemaruutu), `interaction.js` (iskut siirtyivät combat.js:ään, olennon nimi ja terveys tähtäimessä), `items.js` + `models/items.js` (puunuija, viidakkoveitsi, puukilpi, liha, nahka, savi), `ruins.js` (viidakkoveitsi arkkuihin), `bigMap.js` + `explored.js` + `minimap.js` (merkkien nimet), `main.js` (kytkennät, herääminen, testinapit, poistumisvahvistus).
- Testattiin headless-Chromiumilla: kaikkien aseiden iskuasennot kuvina (korjattiin käsivarsi, joka kääntyi isoissa iskuissa näkökenttään), olentojen mallit ja animaatiot (päivä, yö, maasta nousu, syöksyn varoitus, kuolema), logiikkatestit aika-askelilla (kyykky, pahkasika pakenee ja kyykyssä ei, nuijan kombo 11+11+24 vahinkoa ja kuolema, pahkasika hyökkää takaisin, torjunta 60 % / kilpi 90 %, parry horjuttaa, savipeikko syntyy yöllä ja hyökkää, viidakkoveitsi kaataa sen, aamulla murenee, hukkuminen, kuolema ja herääminen), karttamerkkien nimeäminen hiirellä ja näppäimistöllä, vanha toimintatesti (hakkuu, kaatuminen, saaliit, tallennus). Ei konsolivirheitä.

**Huomiot**
- Ctrl+W sulkee selaimen välilehden, eikä peli voi estää sitä. Siksi kyykky on kytkin (Ctrl tai C), ja peli kysyy pelin aikana ennen sivulta poistumista.
- Viidakkoveitsi löytyy vain arkuista; testaamista varten taukovalikon "Kutsu"-rivillä on "Aseet"-nappi sekä pahkasian ja savipeikon kutsu.
- Arvot (vahingot, nopeudet, ikkunat) ovat paikkamerkkejä ja helposti säädettävissä (`combat.js`, `mobs.js`, `config.js`).

**Kesken / seuraavaksi**
- Käyttäjän palaute taistelusta (tuntuma, vaikeus, animaatiot), olennoista ja uinnista.
- Avoimet kysymykset: lihan, nahan ja saven käyttö, viidakkoveitsen lähde, kuoleman seuraukset, savipeikko vai muu yön olento.

## 2026-10-06 (sessio 5)
**Tehtiin**
- Käyttäjä raportoi bambujen tärinän ja pyysi: lisää sisältöä ja maastonmuotoja biomeihin; sademetsään lampia, järviä, jokia ja puroja, Saheliin harvoin pieniä jokia, vuoristoon järviä ja puroja; uusi meribiomi; veden fysiikka (aallot sään mukaan, molskahdus ja aallot hypätessä, kävellessä ja esinettä heittäessä); realistiset varjot, ilmakehä, god rays; liike-epäterävyys ja DOF asetuksiin. Kirjattu `DESIGN.md`:hen.
- Bambun korjaus: korkeille kasveille oma tuulimateriaali (`tall`), pisteittäinen lepatus pois.
- Maasto (`terrain.js`) kirjoitettiin uusiksi: meri ja rannat, veden pinta (wl) jokaiselle pisteelle, joet ja purot (kohinan nollakohdat, uoma, penger, laakso, virtaus uoman suuntaan), järvet (reunan matalin kohta), graniittikalliot ja pöytävuoret, Sahelin kumpareet.
- Vesi: `render/water.js` (Gerstner-aallot, heijastus, vaahto, virtaus), `render/ripples.js` (aaltoyhtälö näytönohjaimella), `render/splash.js` (roiskeet), `world/waves.js` (yhteiset aaltokaavat), vesiverkko chunkeittain (`chunkGen.js`). Pelaaja ui aaltojen mukana, esineet kelluvat tai uppoavat, [Q] heittää esineen.
- Grafiikka: SunLight-varjokaskadit (three.js r186 addon kopioitu `vendor/three/addons/lights/`), `render/post.js` (valonsäteet, ilmakehän hehku, DOF, liike-epäterävyys), taivaan sironta. Asetuksiin kolme uutta valintaa.
- Sisältö: `models/flora.js` (14 uutta mallia), uusia esinetyyppejä ja sijoittelusääntöjä (kallioille lohkareita, lumpeet veden pinnalle).
- Testattiin headless-Chromiumilla: koko maailman kartat (vesistöjen määrät tilastona), kuvat rannasta, merestä (myös myrsky ja uinti), järvestä, joesta, purosta, väreilystä ja roiskeista, valonsäteistä (auringonlasku, sademetsä, usva), DOF:sta ja liike-epäterävyydestä sekä kaikista biomeista; fysiikkatesti aika-askelilla (puu kelluu, kivi uppoaa, risu ajelehtii joessa, hyppy veteen roiskuu); vanha toimintatesti. Ei konsolivirheitä.

**Huomiot**
- Kolmioita piirretään sademetsässä noin miljoona ruutua kohden (varjokaskadit mukaan lukien). Hitaalla koneella kannattaa laittaa varjot pois tai tehosteita pois.
- Vanhat tallennetut maailmat näyttävät erilaisilta, koska generointi muuttui.
- Joki voi paikoin kulkea loivasti ylämäkeen (veden pinta seuraa maaston loivaa muotoa), mutta virtaus näkyy aina alamäkeen.

**Kesken / seuraavaksi**
- Käyttäjän palaute vesistöistä, merestä, veden fysiikasta, grafiikasta ja suorituskyvystä.
- Avoimet kysymykset: meren takana, sukellus, kalat, juomavesi; aiemmat (arvoesineet, kartta esineenä, arkkujen uusiutuminen).

## 2026-10-06 (sessio 4)
**Tehtiin**
- Käyttäjä pyysi: (1) pehmeämmät valikko-, juoksu- ja työkaluanimaatiot, (2) karttaesikatselu pois maailman luonnista; pelissä tyhjä karttapohja, joka piirtyy tutkiessa, ja M:stä iso interaktiivinen kartta merkkeineen (raksi, pallukka, talo…), (3) biomien hiominen (sademetsä tiheäksi ja vaikeakulkuiseksi, vuoristo ja muut paremmiksi), (4) satunnaiset rakennelmat: kivikehät Saheliin, hylätyt leirit aavikolle, harvinaiset talon/kylän rauniot kaikkialle; 45 % arkku tavallisella saaliilla, 10 % arkuista arvoesineitä. Kirjattu `DESIGN.md`:hen.
- Toteutettiin kaikki (ks. `CHANGELOG.md`). Uudet tiedostot: `src/world/chunkGen.js`, `genWorker.js`, `genPool.js` (generointi taustasäikeissä), `src/models/structures.js`, `src/game/ruins.js` (rakennelmat ja arkut), `src/ui/explored.js` (tutkittu kartta ja merkit), `src/ui/bigMap.js` (iso kartta). `minimap.js`, `viewmodel.js`, `instancePool.js`, `world.js` ja `objectTypes.js` kirjoitettiin pitkälti uusiksi.
- Testattiin headless-Chromiumilla: kartan paljastuminen, merkkien lisäys/poisto, zoom ja vieritys, tallennus ja lataus; rakennelmat ja arkun avaus (saaliit putoavat maahan); biomikuvat; käden animaation jatkuvuus mitattiin ruutu kerrallaan (juoksuun siirtymän suurin hyppäys 0,35 rad → 0,03 rad); valikon käärön auki/kiinni-asennot; vanha toiminnallinen regressiotesti (hakkaaminen, kaatuminen, saaliit, tallennus). Ei konsolivirheitä.

**Huomiot**
- Headless-selaimessa CSS-animaatiot käynnistyvät hitaasti, joten testissä kartan koko pitää lukea vasta animaation jälkeen. Peli itse lukee koon ilman animaation skaalausta.
- Todellista ruudunpäivitystä ei voi mitata ilman GPU:ta; käyttäjän kannattaa kertoa, tuntuuko kävely ja valikko nyt sulavalta.

**Kesken / seuraavaksi**
- Käyttäjän palaute kartasta, rakennelmista, sademetsästä ja animaatioista.
- Avoimet kysymykset: arvoesineiden käyttö, onko kartta aina käytössä, uusiutuvatko arkut.

## 2026-10-06 (sessio 3)
**Tehtiin**
- Käyttäjä kehui prototyyppiä ja pyysi jatkokehitystä: hajoaminen ja putoavat saaliit, puiden kaatuminen ja lovet, mallikuvan mukainen päävalikko (Pelaa + Asetukset, pehmeät animaatiot) sekä valtava, joka kerta omalla siemenellä generoitava vyöhykkeellinen maailma (luonnos: spawn, tier 1 Sahel, tier 2 aavikko + sademetsä, vuoristoreuna). Kirjattu `DESIGN.md`:hen.
- Toteutettiin kaikki pyydetyt asiat (ks. `CHANGELOG.md`). Mallikoodi jaettiin useaan tiedostoon (`src/models/`), uusia järjestelmiä: `treeCut.js`, `fallen.js`, `breakables.js`, `drops.js`, `debris.js`, `menu.js`, `menu.css`.
- Testattiin headless-Chromiumilla: kuvat päävalikosta, maailmojen valinnasta, asetuksista, taukovalikosta, kaikista uusista biomeista ja hajoamisen vaiheista; toiminnallinen testi (pensas -> saaliit -> automaattinen poiminta, puun lovi -> kaatuminen -> pilkkominen, kiven säröt -> murskautuminen, tallennus). Ei konsolivirheitä.

**Huomiot**
- Headless-testissä (SwiftShader, n. 5 FPS) CSS-animaatiot näyttävät viivästyvän; oikeassa selaimessa ne toimivat normaalisti.
- Iso vesitaso piirtyi ohjelmistorenderöijällä maan päälle; korjattiin jakamalla taso pienempiin kolmioihin.
- Hiiren lukitusta ei voi testata headless-selaimessa; pelin aloitus vaatii "Klikkaa pelaamaan" -napin painalluksen.

**Kesken / seuraavaksi**
- Käyttäjän palaute uusista ominaisuuksista.
- Avoimet kysymykset (`DESIGN.md`), erityisesti maailman reunan takainen alue ja valikon taustakuva.
- Tier 2 -biomeille omia resursseja ja oppaan jatkovaiheita.

## 2026-10-06 (sessio 2)
**Tehtiin**
- Käyttäjä kertoi konseptin: Valheim/Minecraft-tyyppinen selviytymispeli Burkina Fason Sahelissa, 3D avoin maailma, ensimmäinen persoona, näkyvä käsi, vuorokausi, neljä säätä, opas oikealla alhaalla, minikartta biomin nimellä oikealla ylhäällä. Musiikki/äänet tulevat myöhemmin. Kirjattu `DESIGN.md`:hen.
- Tehtiin ensimmäinen pelattava prototyyppi selaimeen (three.js, ei käännösvaihetta). Sisältö ks. `CHANGELOG.md`.
- Testattiin headless-Chromiumilla: kuvakaappaukset kaikista säistä, vuorokaudenajoista ja biomeista; toiminnallinen testi (poiminta, hakkuu, valmistus, kaato, louhinta, nuotion asettaminen, tallennus). Ei konsolivirheitä.
- Optimoitiin kolmiomäärä ~1,2 M → ~650 k / ruutu.
- Repo on nyt julkinen, joten raw.githack-linkki toimii.

**Huomiot**
- Headless-testissä (SwiftShader) näkyy vasemmassa alakulmassa suorakulmainen tekstuuriartefakti; se johtuu ohjelmistorenderöijästä, ei pelistä (katoaa kun maastotekstuuri poistetaan).
- CC0-tekstuuri-/mallipalvelut (Poly Haven, ambientCG) ovat estettyjä Clauden ympäristöstä, joten tekstuurit ja mallit ovat proseduraalisia.
- Todellista ruudunpäivitystä ei voitu mitata (ei GPU:ta); käyttäjän kannattaa kertoa, pyöriikö peli sujuvasti.

**Kesken / seuraavaksi**
- Käyttäjän palaute prototyypistä.
- Avoimet kysymykset `DESIGN.md`:ssä (selviytymismittarit, eläimet, rakentaminen, hahmo).
- Oppaan jatkovaiheet, kun pelin suunta tarkentuu.

## 2026-10-06 (sessio 1)
**Tehtiin**
- GitHub-repon luonti `gh`:lla epäonnistui (403, istunto sidottu valmiiksi määritettyihin repoihin). Käyttäjä pyysi tekemään sen hänen puolestaan, joten repo `KSPKtech/sahel` luotiin selaimella käyttäjän omalla GitHub-kirjautumisella. Näkyvyys: yksityinen.
- Repo liitettiin istuntoon ja ensimmäinen commit pushattiin `main`-haaraan.
- Pystytettiin paikallinen projektin runko ja muistiinpanot (`README.md`, `CLAUDE.md`, `docs/`).
- Tehtiin ensimmäinen paikallinen commit.
- Kirjoitettiin `CLAUDE.md` uusiksi Claude Codea varten: muistiinpanojen luku/kirjoitus, haara + PR, raw.githack-linkki joka työn lopuksi.

**Kesken / seuraavaksi**
- Päätettävä repon näkyvyys: raw.githack toimii vain julkisille repoille.
- Selvitettävä pelin konsepti, genre, moottori ja alusta (ks. `DESIGN.md`).
