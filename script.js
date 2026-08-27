let spielfeld = [
  [0, 0, 0, 0],
  [0, 0, 0, 0],
  [0, 0, 0, 0],
  [0, 0, 0, 0],
];
let punktestand = 0;
let bestpunktzahl = Number(localStorage.getItem("bestpunktzahl")) || 0;
let hatGewonnen = false;
let spielVorbei = false;
function aktualisiereSpielfeld() {
  for (let reihe = 0; reihe < 4; reihe++) {
    for (let spalte = 0; spalte < 4; spalte++) {
      const zellenZahl = reihe * 4 + spalte;
      const zellenNummer = "zelle-" + zellenZahl;
      const zelle = document.getElementById(zellenNummer);
      const wert = spielfeld[reihe][spalte];
      zelle.className = "zelle zelle-" + wert;
      if (wert === 0) {
        zelle.textContent = "";
      } else {
        zelle.textContent = wert;
      }
    }
  }
  document.getElementById("punktestand").textContent = punktestand;
  document.getElementById("bestpunktzahl").textContent = bestpunktzahl;
  if (!spielVorbei && istSpielVorbei()) {
    spielVorbei = true;
    zeigeSpielende();
  }
}
function zeigeSpielende() {
  document.getElementById("endpunktestand").textContent = punktestand;
  document.getElementById("spielende-overlay").hidden = false;
}
aktualisiereSpielfeld();
document.addEventListener("keydown", function (event) {
  event.preventDefault();
  if (event.key === "ArrowLeft") {
    bewegeLinks();
  }
  if (event.key === "ArrowRight") {
    bewegeRechts();
  }
  if (event.key === "ArrowUp") {
    bewegeOben();
  }
  if (event.key === "ArrowDown") {
    bewegeUnten();
  }
});
function verschiebeLinks(reihe) {
  let zahlen = [];
  for (let spalte = 0; spalte < 4; spalte++) {
    let wert = reihe[spalte];
    if (wert !== 0) {
      zahlen.push(wert);
    }
  }
  for (let i = 0; i < zahlen.length - 1; i++) {
    if (zahlen[i] === zahlen[i + 1]) {
      zahlen[i] *= 2;
      punktestand += zahlen[i];
      if (punktestand > bestpunktzahl) {
        bestpunktzahl = punktestand;
        localStorage.setItem("bestpunktzahl", bestpunktzahl);
      }
      zahlen.splice(i + 1, 1);
      if (zahlen[i] === 2048 && !hatGewonnen) {
        hatGewonnen = true;
        alert("Herzlichen Glückwunsch! Du hast 2048 erreicht!");
      }
    }
  }
  while (zahlen.length < 4) {
    zahlen.push(0);
  }
  return zahlen;
}
function bewegeLinks() {
  let hatSichBewegt = false;
  for (let reihe = 0; reihe < 4; reihe++) {
    const alteReihe = spielfeld[reihe];
    const neueReihe = verschiebeLinks(alteReihe);
    for (let spalte = 0; spalte < 4; spalte++) {
      if (alteReihe[spalte] !== neueReihe[spalte]) {
        hatSichBewegt = true;
      }
    }
    spielfeld[reihe] = neueReihe;
  }
  if (hatSichBewegt) {
    waehleZufaelligeLeereZelle();
  }
  aktualisiereSpielfeld();
}
function bewegeRechts() {
  let hatSichBewegt = false;
  for (let reihe = 0; reihe < 4; reihe++) {
    const alteReihe = spielfeld[reihe];
    const neueReihe = verschiebeLinks([...alteReihe].reverse()).reverse();
    for (let spalte = 0; spalte < 4; spalte++) {
      if (alteReihe[spalte] !== neueReihe[spalte]) {
        hatSichBewegt = true;
      }
    }
    spielfeld[reihe] = neueReihe;
  }
  if (hatSichBewegt) {
    waehleZufaelligeLeereZelle();
  }
  aktualisiereSpielfeld();
}
function bewegeOben() {
  let hatSichBewegt = false;
  for (let spalte = 0; spalte < 4; spalte++) {
    let alteReihe = [];
    for (let reihe = 0; reihe < 4; reihe++) {
      alteReihe.push(spielfeld[reihe][spalte]);
    }
    const neueReihe = verschiebeLinks(alteReihe);
    for (let reihe = 0; reihe < 4; reihe++) {
      if (alteReihe[reihe] !== neueReihe[reihe]) {
        hatSichBewegt = true;
      }
      spielfeld[reihe][spalte] = neueReihe[reihe];
    }
  }
  if (hatSichBewegt) {
    waehleZufaelligeLeereZelle();
  }
  aktualisiereSpielfeld();
}
function bewegeUnten() {
  let hatSichBewegt = false;
  for (let spalte = 0; spalte < 4; spalte++) {
    let alteReihe = [];
    for (let reihe = 0; reihe < 4; reihe++) {
      alteReihe.push(spielfeld[reihe][spalte]);
    }
    const neueReihe = verschiebeLinks([...alteReihe].reverse()).reverse();
    for (let reihe = 0; reihe < 4; reihe++) {
      if (alteReihe[reihe] !== neueReihe[reihe]) {
        hatSichBewegt = true;
      }
      spielfeld[reihe][spalte] = neueReihe[reihe];
    }
  }
  if (hatSichBewegt) {
    waehleZufaelligeLeereZelle();
  }
  aktualisiereSpielfeld();
}
function findeLeereZelle() {
  let leereZellen = [];
  for (let reihe = 0; reihe < 4; reihe++) {
    for (let spalte = 0; spalte < 4; spalte++) {
      if (spielfeld[reihe][spalte] === 0) {
        leereZellen.push([reihe, spalte]);
      }
    }
  }
  return leereZellen;
}
function waehleZufaelligeLeereZelle() {
  let leereZellen = findeLeereZelle();
  let zufaelligeZelle =
    leereZellen[Math.floor(Math.random() * leereZellen.length)];
  const zufaelligeZahl = Math.random() < 0.9 ? 2 : 4;
  spielfeld[zufaelligeZelle[0]][zufaelligeZelle[1]] = zufaelligeZahl;
}
function neuesSpiel() {
  document.getElementById("spielende-overlay").hidden = true;
  hatGewonnen = false;
  spielVorbei = false;
  spielfeld = [
    [0, 0, 0, 0],
    [0, 0, 0, 0],
    [0, 0, 0, 0],
    [0, 0, 0, 0],
  ];
  punktestand = 0;
  waehleZufaelligeLeereZelle();
  waehleZufaelligeLeereZelle();
  aktualisiereSpielfeld();
}
document.getElementById("neues-spiel").addEventListener("click", function () {
  neuesSpiel();
});
document
  .getElementById("nochmal-spielen")
  .addEventListener("click", function () {
    neuesSpiel();
  });
function gibtEsLeereZellen() {
  for (let reihe = 0; reihe < 4; reihe++) {
    for (let spalte = 0; spalte < 4; spalte++) {
      if (spielfeld[reihe][spalte] === 0) {
        return true;
      }
    }
  }
  return false;
}
function gibtEsGleicheNachbarn() {
  for (let reihe = 0; reihe < 4; reihe++) {
    for (let spalte = 0; spalte < 4; spalte++) {
      const wert = spielfeld[reihe][spalte];
      if (wert === 0) {
        continue;
      }
      if (reihe > 0 && spielfeld[reihe - 1][spalte] === wert) {
        return true;
      }
      if (reihe < 3 && spielfeld[reihe + 1][spalte] === wert) {
        return true;
      }
      if (spalte > 0 && spielfeld[reihe][spalte - 1] === wert) {
        return true;
      }
      if (spalte < 3 && spielfeld[reihe][spalte + 1] === wert) {
        return true;
      }
    }
  }
  return false;
}
function istSpielVorbei() {
  return !gibtEsLeereZellen() && !gibtEsGleicheNachbarn();
}
neuesSpiel();
