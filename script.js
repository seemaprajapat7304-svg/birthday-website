/* =========================================================
   Payal's Birthday Surprise — all the interactions
   Easy settings are at the top. Everything else is commented.
   ========================================================= */

// ================== EASY SETTINGS ==================
var CONFIG = {
  pin: "1234",                 // <-- the 4-digit passcode (e.g. the day you met: "1402" = 14 Feb)
  goldenSeconds: 5,            // how long Step 3 shows before moving on
  totalSteps: 7,
  // Step 7 gallery: photo files inside the "images" folder + captions
  gallery7: [
    { src: "images/sath ki.jpeg", cap: "Hamari Pehli Mulaqat ❤️" },
    { src: "images/again sath ki.jpeg", cap: "Hamari Doosri Mulaqat ❤️" },

    
    
  ],
  // Step 8 scrapbook photos (captions are editable on the page too)
  gallery8: [
    { src: "images/mukaa.jpeg", cap:  " "},
    { src: "images/payal.jpeg", cap: "" }
  ],
  // Step 8 memory cards — replace the placeholders with your real dates & memories
  moments: [
    { ico: "💞", title: "Hamari Pehli Mulaqat ❤️", date: "[12-3-2027]" },
    { ico: "💍", title: "Hamari Pehli Baat 💬", date: "[21-6-2023]" },
  ],
  // Step 7 love letter (typed out letter by letter)
  letter:
    "\n\n" +
    "Baby schi me , me na tumse bhut pyar krta hu hnaa \n\n" +
    "Vo baat alg hai ki kbhi kbhi gusaa bhi bhut jldi ho jata hu ❤️\n\n" +
    "But You are always my favourite person❤️\n\n" +
    "I Love You Soooo Much ❤️❤️❤️❤️\n\n" +
    "And again..... ❤️❤️❤️❤️\n\n" +
    "Wish You a Very Very Happiest Birthday, Baby ! ❤️❤️\n\n" +
    "Tum hmesa kush rho , or Muskurati rho..❤️❤️\n\n" +
    "Tumhara Pyara ❤️\nSuresh ❤️"
};

// Small helpers
var $ = function (s) { return document.querySelector(s); };
var rand = function (a, b) { return a + Math.random() * (b - a); };
var PINKS = ["#f06595", "#d6336c", "#ffc2d6", "#ff8fab", "#fcc419", "#b197fc", "#ffffff", "#ff6b6b"];

// ================== SCREEN NAVIGATION ==================
var current = 1;
var onEnter = {};   // functions that run when a step opens

function go(n) {
  document.getElementById("s" + current).classList.remove("active");
  current = n;
  var next = document.getElementById("s" + n);
  next.classList.add("active");
  next.scrollTop = 0;
  updateProgress(n);
  $("#musicBtn").classList.toggle("hidden", n < 3);
  if (onEnter[n]) onEnter[n]();
}

// Heart progress indicator (shown from Step 2)
function updateProgress(n) {
  var box = $("#progress");
  box.classList.toggle("hidden", n < 2);
  $("#progressText").textContent = "STEP " + n + " OF " + CONFIG.totalSteps;
  var html = "";
  for (var i = 1; i <= CONFIG.totalSteps; i++) html += '<i class="' + (i <= n ? "on" : "") + '">❤</i>';
  $("#progressHearts").innerHTML = html;
}

// ================== BACKGROUND DECORATIONS ==================
function fillHearts() {
  document.querySelectorAll(".hearts-bg").forEach(function (box) {
    for (var i = 0; i < 18; i++) {
      var h = document.createElement("span");
      h.className = "fheart";
      h.textContent = Math.random() < .8 ? "❤" : "♡";
      h.style.left = rand(0, 100) + "%";
      h.style.fontSize = rand(10, 24) + "px";
      h.style.animationDuration = rand(9, 18) + "s";
      h.style.animationDelay = -rand(0, 18) + "s";
      h.style.setProperty("--drift", rand(-60, 60) + "px");
      box.appendChild(h);
    }
  });
  document.querySelectorAll(".sparkles").forEach(function (box) {
    for (var i = 0; i < 26; i++) {
      var s = document.createElement("i");
      s.className = "spark";
      s.style.left = rand(0, 100) + "%"; s.style.top = rand(0, 100) + "%";
      s.style.animationDelay = rand(0, 3) + "s";
      box.appendChild(s);
    }
  });
  document.querySelectorAll(".petals").forEach(function (box) {
    for (var i = 0; i < 14; i++) {
      var p = document.createElement("i");
      p.className = "petal";
      p.style.left = rand(-10, 100) + "%";
      p.style.animationDuration = rand(8, 16) + "s";
      p.style.animationDelay = -rand(0, 16) + "s";
      box.appendChild(p);
    }
  });
  var dust = $(".gold-dust");
  for (var i = 0; i < 40; i++) {
    var d = document.createElement("i");
    d.className = "gold-dot";
    d.style.left = rand(0, 100) + "%"; d.style.top = rand(40, 105) + "%";
    d.style.animationDuration = rand(4, 9) + "s";
    d.style.animationDelay = -rand(0, 9) + "s";
    dust.appendChild(d);
  }
}

// Scalloped ring around Payal's photo (Step 1)
function drawScallopRing() {
  var svg = $(".scallop-ring"), html = "", n = 22;
  for (var i = 0; i < n; i++) {
    var a = (i / n) * Math.PI * 2;
    html += '<circle cx="' + (100 + Math.cos(a) * 86) + '" cy="' + (100 + Math.sin(a) * 86) + '" r="14" fill="#fff8ef"/>';
  }
  html += '<circle cx="100" cy="100" r="88" fill="#fff8ef"/>';
  html += '<circle cx="100" cy="100" r="80" fill="none" stroke="#ffc2d6" stroke-width="2" stroke-dasharray="4 5"/>';
  svg.innerHTML = html;
}

// If a photo file is missing, show a pretty placeholder instead of a broken image
function placeholder(name) {
  var svg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
    '<stop offset="0" stop-color="#ffe3ec"/><stop offset="1" stop-color="#e9ddff"/></linearGradient></defs>' +
    '<rect width="400" height="400" fill="url(#g)"/><text x="200" y="190" font-size="90" text-anchor="middle" fill="#f06595">❤</text>' +
    '<text x="200" y="260" font-size="24" text-anchor="middle" fill="#a6385f" font-family="sans-serif">Add ' + name + '</text></svg>';
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}
function safeImage(img, name) {
  img.onerror = function () { img.onerror = null; img.src = placeholder(name); };
}

// ================== STEP 1 : PASSCODE ==================
var pin = "";
function renderPin() {
  document.querySelectorAll("#pinBoxes span").forEach(function (box, i) {
    box.textContent = i < pin.length ? "❤" : "";
    box.classList.toggle("filled", i < pin.length);
  });
}
$("#keypad").addEventListener("click", function (e) {
  var k = e.target.closest("button"); if (!k) return;
  var key = k.dataset.k;
  $("#pinError").textContent = "";
  if (key === "clear") pin = "";
  else if (key === "back") pin = pin.slice(0, -1);
  else if (pin.length < 4) pin += key;      // never more than four digits
  renderPin();
});
// Keyboard support on laptops
document.addEventListener("keydown", function (e) {
  if (current !== 1) return;
  if (/^[0-9]$/.test(e.key) && pin.length < 4) pin += e.key;
  else if (e.key === "Backspace") pin = pin.slice(0, -1);
  else if (e.key === "Enter") return checkPin();
  else return;
  renderPin();
});
$("#enterBtn").addEventListener("click", checkPin);

function checkPin() {
  var card = $("#pinCard");
  if (pin === CONFIG.pin) {
    var box = $(".success-hearts"); box.innerHTML = "";
    for (var i = 0; i < 12; i++) {
      var h = document.createElement("span");
      h.textContent = "❤";
      h.style.setProperty("--a", (i * 30) + "deg");
      h.style.setProperty("--r", (Math.min(innerWidth, 600) * 0.38) + "px");
      h.style.fontSize = (14 + (i % 3) * 8) + "px";
      box.appendChild(h);
    }
    $("#unlockSuccess").classList.add("show");
    burst(innerWidth / 2, innerHeight / 2, 70, "hearts");
    setTimeout(function () { go(2); }, 2800);
  } else {
    $("#pinError").textContent = pin.length < 4
      ? "Please enter all four digits ❤️"
      : "❤️Oops! Galat code hai meri jaan , ek baar phir try karo!... Tumhara Surprise intezaar kar raha hai! ❤️";
    card.classList.remove("shake"); void card.offsetWidth; card.classList.add("shake");
    if (pin.length === 4) { pin = ""; setTimeout(renderPin, 400); }
  }
}

// ================== STEP 2 → 3 ==================
var goldTimer;
onEnter[2] = function () {
  clearTimeout(goldTimer);
  goldTimer = setTimeout(function () { if (current === 2) go(3); }, CONFIG.goldenSeconds * 1000);
};

// ================== STEP 3 : HEART TREE ==================
var tree = { running: false };
onEnter[3] = function () {
  $("#toS5").classList.remove("show");
  startTree();
};
$("#toS5").addEventListener("click", function () { go(4); });

function heartPath(ctx, x, y, s) {   // tiny heart shape of size s
  ctx.moveTo(x, y + s * 0.3);
  ctx.bezierCurveTo(x, y, x - s * 0.5, y, x - s * 0.5, y + s * 0.3);
  ctx.bezierCurveTo(x - s * 0.5, y + s * 0.6, x, y + s * 0.8, x, y + s);
  ctx.bezierCurveTo(x, y + s * 0.8, x + s * 0.5, y + s * 0.6, x + s * 0.5, y + s * 0.3);
  ctx.bezierCurveTo(x + s * 0.5, y, x, y, x, y + s * 0.3);
}

function startTree() {
  var cv = $("#treeCanvas"), ctx = cv.getContext("2d");
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var W = cv.clientWidth, H = cv.clientHeight;
  cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  var cx = W / 2, crownY = H * 0.36, size = Math.min(W * 0.42, H * 0.34);
  var count = W < 500 ? 700 : 1300;
  var colors = ["#f06595", "#d6336c", "#ff8fab", "#ffc2d6", "#e64980", "#ff6b9a", "#c2255c"];
  var hearts = [];
  while (hearts.length < count) {
    // pick random points inside a big heart shape
    var x = rand(-1.2, 1.2), y = rand(-1.2, 1.2);
    var yy = -y;
    if (Math.pow(x * x + yy * yy - 1, 3) - x * x * yy * yy * yy < 0) {
      hearts.push({
        tx: cx + x * size, ty: crownY + y * size * 0.95,
        sx: rand(0, W), sy: H + rand(10, 200),
        delay: rand(0, 2600) + 900, s: rand(5, 11),
        c: colors[(Math.random() * colors.length) | 0], ph: rand(0, 6.28)
      });
    }
  }
  var floaters = [];
  for (var i = 0; i < 25; i++) floaters.push({ x: rand(0, W), y: rand(0, H), s: rand(6, 12), v: rand(.2, .6), ph: rand(0, 6) });

  var t0 = performance.now(), shown = false, lastFw = 0;
  tree.running = true;
  cancelAnimationFrame(tree.raf);

  function frame(now) {
    if (current !== 3) { tree.running = false; return; }
    var t = now - t0;
    ctx.clearRect(0, 0, W, H);

    // trunk grows first
    var g = Math.min(t / 1200, 1);
    var baseY = H * 0.97, topY = crownY + size * 0.55;
    ctx.save();
    ctx.strokeStyle = "#8b5a3c"; ctx.lineCap = "round";
    ctx.lineWidth = Math.max(10, size * 0.1);
    ctx.beginPath(); ctx.moveTo(cx, baseY);
    ctx.quadraticCurveTo(cx - 12, baseY - (baseY - topY) * 0.5 * g, cx, baseY - (baseY - topY) * g); ctx.stroke();
    if (g === 1) {   // branches
      ctx.lineWidth = Math.max(4, size * 0.04);
      [[-0.5, -0.25], [0.5, -0.3], [-0.25, -0.55], [0.3, -0.6]].forEach(function (b) {
        ctx.beginPath(); ctx.moveTo(cx, topY + 10);
        ctx.quadraticCurveTo(cx + b[0] * size * 0.4, topY, cx + b[0] * size * 0.8, topY + b[1] * size); ctx.stroke();
      });
    }
    ctx.restore();

    // hearts fly in and gather into the crown
    var done = 0;
    for (var i = 0; i < hearts.length; i++) {
      var h = hearts[i], p = Math.max(0, Math.min((t - h.delay) / 1600, 1));
      if (p <= 0) continue;
      if (p >= 1) done++;
      var e = 1 - Math.pow(1 - p, 3);
      var sway = p >= 1 ? Math.sin(now / 900 + h.ph) * 1.5 : 0;
      var x = h.sx + (h.tx - h.sx) * e + sway, y = h.sy + (h.ty - h.sy) * e;
      ctx.globalAlpha = 0.85;
      ctx.fillStyle = h.c; ctx.beginPath(); heartPath(ctx, x, y, h.s); ctx.fill();
    }
    // floating hearts around the tree
    ctx.globalAlpha = 0.5;
    floaters.forEach(function (f) {
      f.y -= f.v; if (f.y < -20) { f.y = H + 10; f.x = rand(0, W); }
      ctx.fillStyle = "#f783ac"; ctx.beginPath(); heartPath(ctx, f.x + Math.sin(now / 1000 + f.ph) * 10, f.y, f.s); ctx.fill();
    });
    ctx.globalAlpha = 1;

    if (!shown && done > hearts.length * 0.95) {
      shown = true;
      $("#toS5").classList.add("show");
      confettiRain(120);
    }
    if (shown && now - lastFw > 1600 && t < 16000) {   // soft fireworks for a while
      lastFw = now;
      firework(rand(innerWidth * 0.15, innerWidth * 0.85), rand(innerHeight * 0.12, innerHeight * 0.4));
    }
    tree.raf = requestAnimationFrame(frame);
  }
  tree.raf = requestAnimationFrame(frame);
}

// ================== THE CAKE (shared by Step 4 and Step 5) ==================
// One drawing function = the exact same cake on both steps.
function cakeSVG(id, withCandleIds) {
  var pearls = "";
  for (var x = 48; x <= 272; x += 12) {
    var py = 270 + 18 * Math.sqrt(Math.max(0, 1 - Math.pow((x - 160) / 120, 2))) - 3;
    pearls += '<circle cx="' + x + '" cy="' + py.toFixed(1) + '" r="4" fill="url(#' + id + 'pearl)"/>';
  }
  var pearlsTop = "";
  for (var x2 = 92; x2 <= 228; x2 += 11) {
    var py2 = 178 + 12 * Math.sqrt(Math.max(0, 1 - Math.pow((x2 - 160) / 75, 2))) - 2;
    pearlsTop += '<circle cx="' + x2 + '" cy="' + py2.toFixed(1) + '" r="3.2" fill="url(#' + id + 'pearl)"/>';
  }
  function strawberry(x, y, s) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' +
      '<path d="M0 -8 C10 -8 12 2 0 14 C-12 2 -10 -8 0 -8Z" fill="#e8364f"/>' +
      '<circle cx="-3" cy="-1" r=".9" fill="#ffe066"/><circle cx="3" cy="2" r=".9" fill="#ffe066"/><circle cx="0" cy="6" r=".9" fill="#ffe066"/>' +
      '<path d="M-6 -8 L0 -5 L6 -8 L3 -11 L0 -8 L-3 -11Z" fill="#40c057"/></g>';
  }
  function flower(x, y, c) {
    var p = "";
    for (var i = 0; i < 5; i++) p += '<ellipse cx="0" cy="-5" rx="3.4" ry="5" fill="' + c + '" transform="rotate(' + i * 72 + ')"/>';
    return '<g transform="translate(' + x + ' ' + y + ')">' + p + '<circle r="2.6" fill="#ffd43b"/></g>';
  }
  function candle(x, i) {
    return '<g class="candle" data-i="' + i + '"' + (withCandleIds ? ' role="button" aria-label="Candle ' + (i + 1) + '"' : "") + '>' +
      '<rect x="' + (x - 14) + '" y="20" width="28" height="90" fill="transparent"/>' +
      '<rect x="' + (x - 5) + '" y="58" width="10" height="46" rx="3" fill="url(#' + id + 'stripe)"/>' +
      '<line x1="' + x + '" y1="58" x2="' + x + '" y2="51" stroke="#444" stroke-width="1.5"/>' +
      '<g class="flame"><circle class="flame-glow" cx="' + x + '" cy="42" r="15" fill="url(#' + id + 'glow)" opacity=".7"/>' +
      '<path d="M' + x + ' 26 C' + (x + 9) + ' 38 ' + (x + 7) + ' 52 ' + x + ' 52 C' + (x - 7) + ' 52 ' + (x - 9) + ' 38 ' + x + ' 26Z" fill="url(#' + id + 'fl)"/>' +
      '<path d="M' + x + ' 38 C' + (x + 4) + ' 44 ' + (x + 3) + ' 50 ' + x + ' 50 C' + (x - 3) + ' 50 ' + (x - 4) + ' 44 ' + x + ' 38Z" fill="#fff8d6"/></g></g>';
  }
  var art =
    '<g id="' + id + 'art">' +
    // plate
    '<ellipse cx="160" cy="290" rx="150" ry="20" fill="#f1e4ec"/><ellipse cx="160" cy="286" rx="146" ry="17" fill="#fff"/>' +
    // bottom tier
    '<path d="M40 180 L40 270 A120 18 0 0 0 280 270 L280 180 Z" fill="url(#' + id + 'pinkBody)"/>' +
    '<ellipse cx="160" cy="180" rx="120" ry="18" fill="#ffd3e2"/>' +
    '<path d="M40 180 Q40 200 50 196 Q58 212 66 197 Q78 206 88 199 Q100 216 112 201 Q126 208 140 202 Q152 218 164 202 Q178 210 190 201 Q202 214 214 199 Q226 206 236 198 Q248 212 258 196 Q268 204 280 182 A120 18 0 0 1 40 180Z" fill="#fff"/>' +
    '<text x="160" y="248" text-anchor="middle" font-family="Great Vibes, cursive" font-size="30" fill="#c2255c">Happy Birthday</text>' +
    pearls +
    flower(58, 236, "#ffffff") + flower(262, 236, "#ffffff") + flower(72, 252, "#f783ac") + flower(248, 252, "#f783ac") +
    // top tier
    '<path d="M85 105 L85 178 A75 12 0 0 0 235 178 L235 105 Z" fill="url(#' + id + 'whiteBody)"/>' +
    '<ellipse cx="160" cy="105" rx="75" ry="12" fill="#fff"/>' +
    '<path d="M85 105 Q86 122 94 118 Q100 132 108 120 Q118 128 126 121 Q134 136 144 123 Q154 130 162 122 Q172 136 180 122 Q190 130 198 121 Q206 134 214 119 Q222 126 228 118 Q235 122 235 106 A75 12 0 0 1 85 105Z" fill="#f9a8c4"/>' +
    '<text x="160" y="158" text-anchor="middle" font-family="Great Vibes, cursive" font-size="32" fill="#d6336c">Payal</text>' +
    pearlsTop +
    flower(100, 160, "#f783ac") + flower(220, 160, "#f783ac") +
    // strawberries on the lower ledge and on top
    strawberry(62, 186, 1) + strawberry(100, 192, 1.05) + strawberry(222, 192, 1.05) + strawberry(258, 186, 1) +
    strawberry(100, 106, .8) + strawberry(220, 106, .8) +
    '</g>';
  var defs =
    '<defs>' +
    '<linearGradient id="' + id + 'pinkBody" x1="0" x2="1"><stop offset="0" stop-color="#f7a1bf"/><stop offset=".45" stop-color="#ffc2d6"/><stop offset="1" stop-color="#ef8fb0"/></linearGradient>' +
    '<linearGradient id="' + id + 'whiteBody" x1="0" x2="1"><stop offset="0" stop-color="#f3e6ea"/><stop offset=".45" stop-color="#ffffff"/><stop offset="1" stop-color="#ead8de"/></linearGradient>' +
    '<radialGradient id="' + id + 'pearl" cx=".35" cy=".35"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#e7d3dc"/></radialGradient>' +
    '<pattern id="' + id + 'stripe" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width="10" height="10" fill="#fff"/><rect width="5" height="10" fill="#f783ac"/></pattern>' +
    '<radialGradient id="' + id + 'glow"><stop offset="0" stop-color="#fff3bf"/><stop offset="1" stop-color="#fff3bf" stop-opacity="0"/></radialGradient>' +
    '<linearGradient id="' + id + 'fl" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff922b"/><stop offset=".6" stop-color="#ffd43b"/><stop offset="1" stop-color="#fff3bf"/></linearGradient>' +
    '<pattern id="' + id + 'sponge" width="320" height="22" patternUnits="userSpaceOnUse"><rect width="320" height="22" fill="#f5d9a8"/><rect y="9" width="320" height="5" fill="#fff4f8"/><rect y="14" width="320" height="2" fill="#f06595"/></pattern>' +
    '<clipPath id="' + id + 'slice"><polygon points="198,180 274,186 274,281 214,288 214,197"/></clipPath>' +
    '</defs>';
  var candles = '<g class="candles">' + candle(125, 0) + candle(160, 1) + candle(195, 2) + '</g>';
  return { defs: defs, art: art, candles: candles };
}

function buildCake(stageSel, id) {
  var c = cakeSVG(id, true);
  $(stageSel).innerHTML = '<svg viewBox="0 0 320 310">' + c.defs + c.art + c.candles + "</svg>";
  return c;
}

// ================== STEP 4 : BLOW OUT THE CANDLES ==================
var candlesLeft = 3;
onEnter[4] = function () {
  candlesLeft = 3;
  $("#wishDone").classList.remove("show");
  $("#candleCounter").textContent = "3 Baaki hai ";
  buildCake("#cake5", "c5");
  document.querySelectorAll("#cake5 .candle").forEach(function (cd) {
    cd.addEventListener("click", function () { blowCandle(cd); });
  });
};
function blowCandle(cd) {
  if (cd.classList.contains("out")) return;
  cd.classList.add("out");
  var r = cd.querySelector(".flame-glow").getBoundingClientRect();
  burst(r.left + r.width / 2, r.top + r.height / 2, 55, "magic");
  candlesLeft--;
  $("#candleCounter").textContent = candlesLeft === 0 ? "Wish made! ✨" : candlesLeft + (candlesLeft === 1 ? " Baaki hai " : " Baaki hai ");
  if (candlesLeft === 0) {
    setTimeout(function () {
      $("#wishDone").classList.add("show");
      confettiRain(220);
      for (var i = 0; i < 4; i++) setTimeout(function () { firework(rand(innerWidth * .2, innerWidth * .8), rand(innerHeight * .15, innerHeight * .45)); }, i * 450);
    }, 700);
  }
}
$("#toS6").addEventListener("click", function () { go(5); });

// ================== STEP 5 : CUT ONE SLICE ==================
var cutting = false;
onEnter[5] = function () {
  cutting = false;
  var c = buildCake("#cake6", "c6");
  var svg = $("#cake6 svg");
  // candles are already blown out from Step 5
  svg.querySelectorAll(".candle").forEach(function (cd) { cd.classList.add("out"); });
  // the "inside" of the cake that shows where the slice was removed (hidden until cut)
  svg.insertAdjacentHTML("beforeend",
    '<g class="cavity"><polygon points="198,180 274,186 274,281 214,288 214,197" fill="#e9b8c9"/>' +
    '<polygon points="214,197 214,288 240,285 240,190 198,180" fill="url(#c6sponge)"/>' +
    '<polygon points="198,180 214,197 214,288 205,272" fill="rgba(90,30,50,.18)"/></g>');
  // the slice itself: a copy of the same cake, clipped to the slice shape
  var layer = document.createElement("div");
  layer.className = "slice-layer"; layer.id = "sliceLayer";
  layer.innerHTML = '<svg viewBox="0 0 320 310" style="width:100%;height:auto;overflow:visible">' + cakeSVG("c6s", false).defs.replace(/c6s/g, "c6s") +
    '<g clip-path="url(#c6sslice)">' + cakeSVG("c6s", false).art.replace(/<ellipse cx="160" cy="290"[^>]*\/><ellipse cx="160" cy="286"[^>]*\/>/, "") + "</g>" +
    '<polygon points="198,180 214,197 214,288 205,276" fill="url(#c6ssponge)"/></svg>';
  $("#cake6").appendChild(layer);
  $("#cake6").classList.remove("cut");
  $("#plate").classList.remove("show");
  $("#cutBtn").classList.remove("hidden");
  $("#toS7").classList.remove("show");
  $("#cutTitle").textContent = "Ab tumhara birthday cake cut karne ka time aa gya , Baby! ❤️";
  $("#cutSub").textContent = "A little sweetness for someone special. 🎂";
  var knife = $("#knife");
  knife.style.opacity = 1; knife.style.left = ""; knife.style.right = "2%"; knife.style.top = "0px";
  knife.getAnimations().forEach(function (a) { a.cancel(); });
};

$("#cutBtn").addEventListener("click", function () {
  if (cutting) return;
  cutting = true;
  $("#cutBtn").classList.add("hidden");
  var area = $(".cut-area").getBoundingClientRect();
  var stage = $("#cake6").getBoundingClientRect();
  var k = 320 / stage.width;                       // svg units per pixel
  var knife = $("#knife");
  var kw = knife.offsetWidth, kh = knife.offsetHeight;
  // pixel positions of the two cut lines (svg x = 214 and 274) relative to the cut area
  var x1 = stage.left - area.left + 214 / k - kw / 2;
  var x2 = stage.left - area.left + 266 / k - kw / 2;
  var topY = stage.top - area.top + 140 / k - kh;   // knife tip just above the cake
  var downY = stage.top - area.top + 285 / k - kh;  // knife tip at the bottom of the cake
  var startL = knife.offsetLeft;
  knife.style.right = "auto";
  var anim = knife.animate([
    { left: startL + "px", top: "0px", transform: "rotate(180deg)" },
    { left: x1 + "px", top: topY + "px", transform: "rotate(180deg)", offset: .2 },
    { left: x1 + "px", top: downY + "px", transform: "rotate(180deg)", offset: .38 },
    { left: x1 + "px", top: topY + "px", transform: "rotate(180deg)", offset: .5 },
    { left: x2 + "px", top: topY + "px", transform: "rotate(180deg)", offset: .6 },
    { left: x2 + "px", top: downY + "px", transform: "rotate(180deg)", offset: .78 },
    { left: x2 + "px", top: topY - 40 + "px", transform: "rotate(160deg)", offset: 1 }
  ], { duration: 3200, easing: "ease-in-out", fill: "forwards" });

  // crumbs on each cut
  setTimeout(function () { crumbs(stage.left + 214 / k, stage.top + 240 / k); }, 1100);
  setTimeout(function () { crumbs(stage.left + 266 / k, stage.top + 240 / k); }, 2400);

  anim.onfinish = function () {
    knife.style.opacity = 0;
    $("#plate").classList.add("show");
    $("#cake6").classList.add("cut");
    // move the slice onto the plate
    var plate = $("#plate").getBoundingClientRect();
    var sliceCx = stage.left + 240 / k, sliceBottom = stage.top + 286 / k;
    var dx = plate.left + plate.width / 2 - sliceCx;
    var dy = plate.top + plate.height * 0.55 - sliceBottom;
    var layer = $("#sliceLayer");
    layer.style.transform = "translate(" + (dx * 0.5) + "px," + (dy - 60) + "px) rotate(4deg)";
    setTimeout(function () { layer.style.transform = "translate(" + dx + "px," + dy + "px) rotate(0deg)"; }, 800);
    setTimeout(function () {
      confettiRain(200);
      burst(plate.left + plate.width / 2, plate.top, 60, "hearts");
      $("#cutTitle").textContent = "Yehh baby ! Cake ab tyar hai ❤️";
      $("#cutSub").textContent = "A sweet little celebration for Payal! ✨";
      $("#toS7").classList.add("show");
    }, 1800);
  };
});
function crumbs(x, y) {
  for (var i = 0; i < 18; i++) {
    parts.push({ x: x + rand(-6, 6), y: y + rand(-20, 30), vx: rand(-1.5, 1.5), vy: rand(-2, 0), g: .25, life: 70, max: 70, s: rand(2, 4), c: Math.random() < .5 ? "#f5d9a8" : "#ffc2d6", shape: "dot", rot: 0, vr: 0 });
  }
  runFx();
}
$("#toS7").addEventListener("click", function () { go(6); });

// ================== STEP 6 : ENVELOPE, LETTER, MEMORIES ==================
var typing;
onEnter[6] = function () {
  clearInterval(typing);
  $("#envIntro").classList.remove("hidden");
  $("#envelope").classList.remove("open");
  $("#openLetter").classList.remove("hidden");
  $("#loveLetter").classList.add("hidden");
  $("#memories7").classList.add("hidden");
};
$("#openLetter").addEventListener("click", function () {
  $("#openLetter").classList.add("hidden");
  $("#envelope").classList.add("open");
  var r = $("#envelope").getBoundingClientRect();
  burst(r.left + r.width / 2, r.top + r.height / 3, 40, "hearts");
  setTimeout(function () {
    $("#envIntro").classList.add("hidden");
    $("#loveLetter").classList.remove("hidden");
    $("#tapSkip").classList.remove("hidden");
    typeLetter();
  }, 1900);
});
function typeLetter() {
  var el = $("#llText"), i = 0, text = CONFIG.letter;
  el.textContent = ""; el.classList.remove("done");
  clearInterval(typing);
  typing = setInterval(function () {
    i += 2; el.textContent = text.slice(0, i);
    if (i >= text.length) finishLetter();
  }, 35);
}
function finishLetter() {
  clearInterval(typing);
  $("#llText").textContent = CONFIG.letter;
  $("#llText").classList.add("done");
  $("#tapSkip").classList.add("hidden");
  if ($("#memories7").classList.contains("hidden")) {
    $("#memories7").classList.remove("hidden");
    burst(innerWidth / 2, innerHeight * .6, 40, "hearts");
  }
}
$("#loveLetter").addEventListener("click", finishLetter);
$("#toS8").addEventListener("click", function () { go(7); });

function buildGallery(sel, list, editable, key) {
  var saved = JSON.parse(localStorage.getItem(key) || "{}");
  var box = $(sel);
  list.forEach(function (p, i) {
    var card = document.createElement("div");
    card.className = "polaroid";
    card.style.setProperty("--rot", (i % 2 ? 1 : -1) * rand(2, 6) + "deg");
    var img = document.createElement("img");
    img.alt = p.cap; img.loading = "lazy";
    safeImage(img, p.src.split("/").pop());
    img.src = p.src;
    var cap = document.createElement("p");
    cap.className = "cap"; cap.textContent = saved[i] || p.cap;
    if (editable) {
      cap.contentEditable = "true";
      cap.addEventListener("input", function () { saved[i] = cap.textContent; localStorage.setItem(key, JSON.stringify(saved)); });
    }
    img.addEventListener("click", function () { openLightbox(img.src, cap.textContent); });
    card.appendChild(img); card.appendChild(cap); box.appendChild(card);
  });
}
function openLightbox(src, cap) {
  $("#lbImg").src = src; $("#lbCap").textContent = cap;
  $("#lightbox").classList.add("show");
}
$("#lightbox").addEventListener("click", function (e) {
  if (e.target.id !== "lbImg") $("#lightbox").classList.remove("show");
});

// ================== STEP 7 : FOREVER STORY ==================
function buildMoments() {
  var saved = JSON.parse(localStorage.getItem("payal-moments") || "{}");
  CONFIG.moments.forEach(function (m, i) {
    var d = document.createElement("div");
    d.className = "moment";
    d.innerHTML = '<div class="ico">' + m.ico + '</div><h4 style="font-family:var(--serif);color:#6b2c47">' + m.title + '</h4>' +
      '<p class="date" contenteditable="true"></p><p class="txt" contenteditable="true"></p>';
    var date = d.querySelector(".date"), txt = d.querySelector(".txt");
    date.textContent = saved["d" + i] || m.date;
    txt.textContent = saved["t" + i] || m.txt;
    [["d", date], ["t", txt]].forEach(function (pair) {
      pair[1].addEventListener("input", function () { saved[pair[0] + i] = pair[1].textContent; localStorage.setItem("payal-moments", JSON.stringify(saved)); });
    });
    $("#moments").appendChild(d);
  });
}
var finaleSeen = false;
onEnter[7] = function () { finaleSeen = false; };
// Start the grand finale fireworks when the finale scrolls into view
new IntersectionObserver(function (entries) {
  if (entries[0].isIntersecting && current === 7 && !finaleSeen) {
    finaleSeen = true;
    confettiRain(250);
    for (var i = 0; i < 8; i++) setTimeout(function () { firework(rand(innerWidth * .1, innerWidth * .9), rand(innerHeight * .1, innerHeight * .5)); }, i * 500);
  }
}, { threshold: .4 }).observe($("#finale"));

$("#replay").addEventListener("click", function () {
  pin = ""; renderPin();
  $("#pinError").textContent = "";
  $("#unlockSuccess").classList.remove("show");
  go(1);
});

// ================== CONFETTI / FIREWORKS ENGINE ==================
var fx = $("#fx"), fctx = fx.getContext("2d"), parts = [], fxRunning = false;
function sizeFx() {
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  fx.width = innerWidth * dpr; fx.height = innerHeight * dpr;
  fctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
addEventListener("resize", function () { sizeFx(); if (current === 3) startTree(); });
sizeFx();

function burst(x, y, n, kind) {
  for (var i = 0; i < n; i++) {
    var a = rand(0, Math.PI * 2), sp = rand(2, 7);
    var shape = kind === "hearts" ? "heart" : ["heart", "star", "rect", "dot"][(Math.random() * 4) | 0];
    parts.push({ x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 2, g: .12, life: rand(60, 110), max: 110,
      s: rand(5, 11), c: PINKS[(Math.random() * PINKS.length) | 0], shape: shape, rot: rand(0, 6), vr: rand(-.2, .2) });
  }
  runFx();
}
function firework(x, y) {
  var c = PINKS[(Math.random() * 6) | 0];
  for (var i = 0; i < 60; i++) {
    var a = (i / 60) * Math.PI * 2, sp = rand(2.5, 4.5);
    parts.push({ x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, g: .05, life: rand(50, 80), max: 80, s: rand(2, 3.5), c: c, shape: "dot", rot: 0, vr: 0, glow: true });
  }
  runFx();
}
function confettiRain(n) {
  for (var i = 0; i < n; i++) {
    parts.push({ x: rand(0, innerWidth), y: rand(-innerHeight * .6, -10), vx: rand(-1, 1), vy: rand(2, 4), g: .02, life: 260, max: 260,
      s: rand(6, 11), c: PINKS[(Math.random() * PINKS.length) | 0], shape: Math.random() < .3 ? "heart" : "rect", rot: rand(0, 6), vr: rand(-.15, .15) });
  }
  runFx();
}
function drawShape(p) {
  fctx.fillStyle = p.c;
  if (p.shape === "rect") { fctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); return; }
  fctx.beginPath();
  if (p.shape === "dot") fctx.arc(0, 0, p.s, 0, 7);
  else if (p.shape === "heart") heartPath(fctx, 0, -p.s / 2, p.s);
  else for (var i = 0; i < 10; i++) {   // star
    var r = i % 2 ? p.s / 2.4 : p.s, a = i * Math.PI / 5;
    fctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  fctx.fill();
}
function runFx() {
  if (fxRunning) return;
  fxRunning = true;
  (function loop() {
    fctx.clearRect(0, 0, innerWidth, innerHeight);
    for (var i = parts.length - 1; i >= 0; i--) {
      var p = parts[i];
      p.vy += p.g; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.life--;
      if (p.life <= 0 || p.y > innerHeight + 30) { parts.splice(i, 1); continue; }
      fctx.save();
      fctx.globalAlpha = Math.min(1, p.life / 40);
      if (p.glow) { fctx.shadowColor = p.c; fctx.shadowBlur = 10; }
      fctx.translate(p.x, p.y); fctx.rotate(p.rot);
      drawShape(p);
      fctx.restore();
    }
    if (parts.length) requestAnimationFrame(loop);
    else { fxRunning = false; fctx.clearRect(0, 0, innerWidth, innerHeight); }
  })();
}

// ================== BACKGROUND MUSIC ==================
// Add your own song as "music.mp3" in this folder. Without it, a soft
// "Happy Birthday" tune is played. Music never starts on its own.
var musicBtn = $("#musicBtn"), song = new Audio("music.mp3"), hasSong = true, playing = false, audioCtx, tuneTimer;
song.loop = true;
song.addEventListener("error", function () { hasSong = false; });
var TUNE = [[392,1],[392,1],[440,2],[392,2],[523,2],[494,4],[392,1],[392,1],[440,2],[392,2],[587,2],[523,4],
            [392,1],[392,1],[784,2],[659,2],[523,2],[494,2],[440,4],[698,1],[698,1],[659,2],[523,2],[587,2],[523,4]];
function playTune() {
  audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
  var t = audioCtx.currentTime + .05, beat = .32;
  TUNE.forEach(function (n) {
    var o = audioCtx.createOscillator(), g = audioCtx.createGain();
    o.type = "sine"; o.frequency.value = n[0];
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.12, t + .03); g.gain.exponentialRampToValueAtTime(.001, t + n[1] * beat);
    o.connect(g); g.connect(audioCtx.destination); o.start(t); o.stop(t + n[1] * beat + .05);
    t += n[1] * beat;
  });
  tuneTimer = setTimeout(playTune, (t - audioCtx.currentTime + 1.2) * 1000);
}
musicBtn.addEventListener("click", function () {
  if (playing) {
    song.pause(); clearTimeout(tuneTimer); if (audioCtx) audioCtx.suspend();
    playing = false;
  } else {
    playing = true;
    if (hasSong) song.play().catch(function () { hasSong = false; startTune(); });
    else startTune();
  }
  musicBtn.classList.toggle("playing", playing);
  musicBtn.setAttribute("aria-label", playing ? "Pause music" : "Play music");
});
function startTune() { if (audioCtx) audioCtx.resume(); playTune(); }

// ================== START ==================
fillHearts();
drawScallopRing();
safeImage($(".frame-photo"), "payal.jpg");
$(".frame-photo").src = "images/main logo.jpeg";
buildGallery("#gallery7", CONFIG.gallery7, false, "payal-cap7");
buildGallery("#gallery8", CONFIG.gallery8, true, "payal-cap8");
buildMoments();
renderPin();

// Handy for testing: open index.html#step5 to jump straight to a step
var m = location.hash.match(/step(\d)/);
if (m) go(+m[1]);
