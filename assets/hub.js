/* StevenVsUniverse category hub.

   All five worlds are on the homepage. A world with live: true and a real
   href opens that page. The others glide to center and show Coming soon.
   Artwork is assets/planet-<id>.webp (512) and planet-<id>-256.webp.

   POSE maps a moment to a photo. Change the names to retarget them.
   Photos live in assets/ and are stacked in index.html (data-pose).
     ooh   = steven-ooh.webp    looking up-left, lips pursed
     up    = steven-up.webp     facing camera, looking straight up
     think = steven-think.webp  looking up-right, hand on chin
*/
var PLANET_FILES = {
  travel: {
    w: 505,
    h: 512,
    alt: "A globe with an airplane, a suitcase, a map, and destination pins"
  },
  family: {
    w: 512,
    h: 470,
    alt: "A floating island with a glowing heart, a house, and a family"
  },
  games: {
    w: 512,
    h: 453,
    alt: "A voxel planet with a neon game controller, a trophy, a flag, a treasure chest, and a blue and red ring"
  },
  music: {
    w: 512,
    h: 512,
    alt: "A purple planet with a guitar, a keyboard, drums, and headphones"
  },
  fitness: {
    w: 512,
    h: 506,
    alt: "A rock planet with dumbbells, a kettlebell, and a red ring"
  }
};

var POSE = {
  idle: "ooh",
  pointerLeft: "ooh",
  pointerRight: "think",
  planetHover: "think",
  activate: "laugh"
};
(function () {
  var CATEGORIES = [
    {
      id: "games",
      name: "Games",
      brand: "StevenVsGames",
      href: "games.html",
      live: true
    },
    {
      id: "music",
      name: "Music",
      brand: "StevenVsMusic",
      href: "",
      live: false
    },
    {
      id: "fitness",
      name: "Fitness",
      brand: "Fitness",
      href: "",
      live: false
    },
    {
      id: "family",
      name: "Family",
      brand: "Family",
      href: "",
      live: false
    },
    {
      id: "travel",
      name: "Travel",
      brand: "Travel",
      href: "",
      live: false
    }
  ];

  var nav = document.getElementById("planets");
  if (!nav) return;

  var shown = CATEGORIES.slice();

  var arcRank = { travel: 0, family: 1, games: 2, music: 3, fitness: 4 };
  if (shown.length > 1) {
    shown.sort(function (a, b) {
      return (arcRank[a.id] || 0) - (arcRank[b.id] || 0);
    });
  }

  shown.forEach(function (category, index) {
    var linked = category.live === true && category.href;
    var planet = document.createElement(linked ? "a" : "div");
    planet.className = "planet";
    planet.dataset.cat = category.id;

    if (linked) {
      planet.href = category.href;
      if (/^https?:/i.test(category.href)) {
        planet.target = "_blank";
        planet.rel = "noopener noreferrer";
      }
    } else {
      planet.tabIndex = 0;
      planet.setAttribute("role", "button");
      planet.setAttribute("aria-disabled", "true");
    }

    var count = shown.length;
    var mid = (count - 1) / 2;
    planet.style.setProperty("--i", String(index));
    planet.dataset.side = index < mid - 0.01 ? "left" : index > mid + 0.01 ? "right" : "center";

    var artInfo = PLANET_FILES[category.id];
    var art = document.createElement("span");
    art.className = "planet-art";
    var img = document.createElement("img");
    img.alt = artInfo.alt;
    img.src = "assets/planet-" + category.id + ".webp";
    img.srcset = "assets/planet-" + category.id + "-256.webp 256w, assets/planet-" + category.id + ".webp 512w";
    img.sizes = "(max-width: 760px) 76px, 168px";
    img.width = artInfo.w;
    img.height = artInfo.h;
    img.decoding = "async";
    art.appendChild(img);

    var copy = document.createElement("span");
    copy.className = "planet-copy";

    var name = document.createElement("span");
    name.className = "planet-name";
    name.textContent = category.name;

    var brand = document.createElement("span");
    brand.className = "planet-brand";
    brand.textContent = category.brand;

    copy.appendChild(name);
    if (category.brand && category.brand.toLowerCase() !== category.name.toLowerCase()) {
      copy.appendChild(brand);
    }
    if (!linked) {
      var soonHidden = document.createElement("span");
      soonHidden.className = "visually-hidden";
      soonHidden.textContent = "Coming soon";
      var soonTag = document.createElement("span");
      soonTag.className = "soon-tag";
      soonTag.hidden = true;
      soonTag.textContent = "Coming soon";
      copy.append(soonHidden, soonTag);
    }
    planet.append(art, copy);
    nav.appendChild(planet);
  });

  var root = document.documentElement;
  var skip = document.getElementById("skip-intro");

  function finishIntro() {
    root.classList.remove("hub-intro");
    root.classList.add("hub-ready");
    try {
      sessionStorage.setItem("svuHubSeen", "1");
    } catch (error) {
      /* sessionStorage can be blocked; the hub still works. */
    }
  }

  if (!root.classList.contains("hub-intro")) return;

  var finished = false;
  function complete(event) {
    if (finished) return;
    if (event && event.target && !event.target.classList.contains("planet")) {
      return;
    }
    finished = true;
    finishIntro();
  }

  var scene = document.querySelector(".hero-scene");
  if (scene) scene.addEventListener("animationend", complete);
  window.setTimeout(function () {
    if (!finished) complete();
  }, 3200);

  if (skip) {
    skip.addEventListener("click", function () {
      finished = true;
      finishIntro();
    });
  }
})();

/* Place the five worlds on an arch around a smaller portrait.
   Desktop: Games crowns the arch, Travel and Fitness sit beside the head
   with clear space, and nothing covers hair or face.
   Phone: a shallow arch above the head. The photo is anchored so the hoodie
   runs off the bottom and the side edges stay outside the screen.
   The ellipse is centered on the face line (FACE in the look script). */
(function () {
  /* Widest idle-hair extent, as a fraction of the photo. */
  var HAIR_LEFT = 0.30;
  var HAIR_RIGHT = 0.98;

  function place(planet, x, y) {
    var art = planet.querySelector(".planet-art");
    var ah = art && art.offsetHeight > 8 ? art.offsetHeight : 80;
    planet.style.left = (x - planet.offsetWidth / 2) + "px";
    planet.style.top = (y - ah / 2) + "px";
  }

  function layoutArc() {
    var scene = document.querySelector(".hero-scene");
    var portrait = document.getElementById("portrait");
    var figure = document.querySelector(".figure");
    var note = document.getElementById("preview-note");
    var planets = document.querySelectorAll("#planets .planet");
    if (!scene || !portrait || !figure || !planets.length) return;

    var narrow = window.matchMedia("(max-width: 760px)").matches;
    if (narrow) layoutPhone(scene, portrait, figure, note, planets);
    else layoutDesk(scene, portrait, figure, note, planets);
  }

  function layoutPhone(scene, portrait, figure, note, planets) {
    var sceneBox = scene.getBoundingClientRect();
    var art = 74;
    var col = 76;
    scene.style.setProperty("--planet-size", art + "px");
    scene.style.setProperty("--planet-col", col + "px");

    var noteBottom = note ? note.getBoundingClientRect().bottom : sceneBox.top + 8;
    var margin = 8;
    var slot = (sceneBox.width - margin * 2) / planets.length;
    var lifts = { travel: 0, family: 22, games: 40, music: 22, fitness: 0 };
    var order = { travel: 0, family: 1, games: 2, music: 3, fitness: 4 };
    var base = (noteBottom - sceneBox.top) + 46 + art * 0.45;
    Array.prototype.forEach.call(planets, function (planet) {
      var i = order[planet.dataset.cat];
      if (i == null) i = 2;
      var x = margin + slot * (i + 0.5);
      var y = base - (lifts[planet.dataset.cat] || 0);
      place(planet, x, y);
    });

    var lowest = noteBottom;
    Array.prototype.forEach.call(planets, function (planet) {
      var box = planet.getBoundingClientRect();
      if (box.bottom > lowest) lowest = box.bottom;
    });
    var hairTop = lowest + 12;
    var width = Math.ceil(sceneBox.width * 1.55);
    var height = Math.ceil(width * (760 / 690));
    var figureTop = figure.getBoundingClientRect().top;
    var topInFigure = hairTop - figureTop;
    var sceneBottom = Math.max(sceneBox.bottom, window.innerHeight);
    if (hairTop + height < sceneBottom + 80) {
      height = Math.ceil(sceneBottom + 80 - hairTop);
      width = Math.ceil(height * (690 / 760));
    }
    portrait.style.width = width + "px";
    portrait.style.height = height + "px";
    portrait.style.top = topInFigure.toFixed(1) + "px";
    portrait.style.bottom = "auto";
  }

  function layoutDesk(scene, portrait, figure, note, planets) {
    var sceneBox = scene.getBoundingClientRect();
    var short = window.innerWidth < 1100 || window.innerHeight <= 700;
    var art = short ? 118 : 150;
    var col = short ? 132 : 168;
    scene.style.setProperty("--planet-size", art + "px");
    scene.style.setProperty("--planet-col", col + "px");

    var noteBottom = note ? note.getBoundingClientRect().bottom : sceneBox.top + 8;
    var gamesPlanet = scene.querySelector('.planet[data-cat="games"]') || planets[0];
    var labelH = 36;
    var copy = gamesPlanet.querySelector(".planet-copy");
    if (copy && copy.offsetHeight > 8) labelH = copy.offsetHeight;
    var artH = art * 0.9;
    var sample = gamesPlanet.querySelector(".planet-art");
    if (sample && sample.getBoundingClientRect().height > 20) {
      artH = sample.getBoundingClientRect().height;
    }

    var gap = short ? 28 : 24;
    var archDrop = short ? 28 : 36;
    var hairTopView = noteBottom + 8 + artH + labelH + archDrop;
    var visible = Math.max(220, window.innerHeight - hairTopView - 4);
    var portraitH = visible / 0.62;
    var figureTop = figure.getBoundingClientRect().top;
    portrait.style.width = "auto";
    portrait.style.height = portraitH.toFixed(1) + "px";
    portrait.style.top = (hairTopView - figureTop).toFixed(1) + "px";
    portrait.style.bottom = "auto";

    var head = portrait.getBoundingClientRect();
    var hairL = head.left + head.width * HAIR_LEFT - sceneBox.left;
    var hairR = head.left + head.width * HAIR_RIGHT - sceneBox.left;
    var hairT = head.top + head.height * 0.01 - sceneBox.top;
    var eyeY = head.top + head.height * 0.30 - sceneBox.top;
    var half = art / 2;
    var colW = col;

    var gamesY = hairT - gap - labelH - artH / 2;
    var minGamesY = (noteBottom - sceneBox.top) + 6 + artH / 2;
    if (gamesY < minGamesY) gamesY = minGamesY;
    var sideY = Math.min(eyeY, window.innerHeight - sceneBox.top - labelH - artH / 2 - 8);
    if (sideY < gamesY + artH) sideY = gamesY + artH + 24;

    var familyX = hairL - gap - half;
    var musicX = hairR + gap + half;
    var travelX = familyX - colW - 10;
    var fitnessX = musicX + colW + 10;
    var minX = half + 6;
    var maxX = sceneBox.width - half - 6;
    travelX = Math.max(minX, travelX);
    fitnessX = Math.min(maxX, fitnessX);
    familyX = Math.max(travelX + colW * 0.92, Math.min(familyX, hairL - gap - half));
    musicX = Math.min(fitnessX - colW * 0.92, Math.max(musicX, hairR + gap + half));

    var midY = gamesY + (sideY - gamesY) * 0.55;
    var spots = {
      games: { x: sceneBox.width / 2, y: gamesY },
      family: { x: familyX, y: midY },
      music: { x: musicX, y: midY },
      travel: { x: travelX, y: sideY },
      fitness: { x: fitnessX, y: sideY }
    };
    Array.prototype.forEach.call(planets, function (planet) {
      var spot = spots[planet.dataset.cat] || spots.games;
      place(planet, spot.x, spot.y);
    });
  }

  layoutArc();
  window.addEventListener("resize", layoutArc);
  window.addEventListener("load", layoutArc);
})();

/* Head look.
   Hover or keyboard focus on a planet looks toward that planet:
   left uses the ooh photo, right mirrors it, and the center uses the
   same ooh photo with no mirror, so looking straight up is always that face.
   Choosing a planet glides it to the top of the arch (the Games spot).
   Reduced motion only swaps the photo, then opens a live link immediately.

   FACE is where the nose / between the eyes sits, as a fraction of each
   photo's width. The cutouts are asymmetric, so the portrait shifts until
   that point is on the arch's center line. */
(function () {
  var FACE = { ooh: 0.575, up: 0.58, think: 0.47 };
  var tilt = document.getElementById("head-tilt");
  var portrait = document.getElementById("portrait");
  if (!tilt || !portrait) return;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var poses = portrait.querySelectorAll(".pose");
  var current = "ooh";
  var mirrored = false;
  var poseLocked = false;
  var gazing = null;

  function applyFace() {
    var fraction = FACE[current] || 0.5;
    if (mirrored) fraction = 1 - fraction;
    portrait.style.setProperty("--face", fraction.toFixed(4));
  }

  function setPose(name) {
    if (!name || name === current) return;
    current = name;
    poses.forEach(function (img) {
      var on = img.getAttribute("data-pose") === name;
      img.classList.toggle("is-on", on);
    });
    applyFace();
  }

  function setMirror(on) {
    mirrored = !!on;
    portrait.classList.toggle("is-mirrored", mirrored);
    applyFace();
  }

  applyFace();

  poses.forEach(function (img) {
    img.decoding = "async";
  });

  function lookAtPlanet(planet) {
    if (!planet || poseLocked) return;
    gazing = planet;
    var side = planet.dataset.side || "center";
    if (side === "center") {
      setPose("up");
      setMirror(false);
    } else {
      setPose("ooh");
      setMirror(side === "right");
    }

    if (reduce) return;

    tilt.classList.add("is-gazing");
    if (side === "center") {
      tilt.style.transform = "translateY(-4px)";
      return;
    }

    var planetBox = planet.getBoundingClientRect();
    var headBox = portrait.getBoundingClientRect();
    var dx = (planetBox.left + planetBox.width / 2) - (headBox.left + headBox.width / 2);
    var rot = Math.max(-7, Math.min(7, dx / 90));
    var tx = Math.max(-22, Math.min(22, dx / 28));
    tilt.style.transform = "translate(" + tx.toFixed(1) + "px, -8px) rotate(" + rot.toFixed(2) + "deg)";
  }

  function lookStraightUp() {
    gazing = null;
    setMirror(false);
    setPose("up");
    if (reduce) {
      tilt.classList.remove("is-gazing");
      tilt.style.transform = "";
      return;
    }
    tilt.classList.add("is-gazing");
    tilt.style.transform = "translateY(-4px)";
  }

  function restorePlanets() {
    var row = document.getElementById("planets");
    if (row) row.classList.remove("is-choosing");
    document.querySelectorAll(".planet").forEach(function (item) {
      item.classList.remove("is-chosen");
      item.style.transform = "";
      item.style.opacity = "";
      item.style.zIndex = "";
      item.style.pointerEvents = "";
    });
    poseLocked = false;
    clearGaze();
  }

  function choosePlanet(planet) {
    if (!planet || poseLocked) return;
    var liveLink = planet.tagName === "A" && planet.getAttribute("href");
    poseLocked = true;

    if (reduce) {
      lookStraightUp();
      if (liveLink) window.location.href = planet.href;
      else poseLocked = false;
      return;
    }

    var row = document.getElementById("planets");
    var games = row.querySelector('[data-cat="games"]') || planet;
    var gamesArt = games.querySelector(".planet-art");
    var chosenArt = planet.querySelector(".planet-art");
    var target = gamesArt.getBoundingClientRect();
    var from = chosenArt.getBoundingClientRect();
    var dx = (target.left + target.width / 2) - (from.left + from.width / 2);
    var dy = (target.top + target.height / 2) - (from.top + from.height / 2);

    if (row) row.classList.add("is-choosing");
    document.querySelectorAll(".planet").forEach(function (item) {
      if (item === planet) {
        item.classList.add("is-chosen");
        item.style.zIndex = "6";
        item.style.transform = "translate(" + dx.toFixed(1) + "px, " + dy.toFixed(1) + "px)";
      } else {
        item.style.pointerEvents = "none";
        item.style.opacity = "0";
        item.style.transform = "scale(0.68)";
      }
    });

    window.setTimeout(function () {
      lookStraightUp();
      var soonTag = planet.querySelector(".soon-tag");
      if (soonTag) soonTag.hidden = false;
    }, 520);
    window.setTimeout(function () {
      if (liveLink) {
        window.location.href = planet.href;
        return;
      }
      var soonTag = planet.querySelector(".soon-tag");
      if (soonTag) soonTag.hidden = true;
      restorePlanets();
    }, 1500);
  }

  var targetX = 0;
  var targetY = 0;
  var currentX = 0;
  var currentY = 0;

  function clearGaze() {
    if (poseLocked) return;
    gazing = null;
    setMirror(false);
    tilt.classList.remove("is-gazing");
    targetX = 0;
    targetY = 0;
    currentX = 0;
    currentY = 0;
    if (!reduce) tilt.style.transform = "";
    setPose(POSE.idle);
  }

  var planets = document.getElementById("planets");
  if (planets) {
    planets.addEventListener("pointerover", function (event) {
      var planet = event.target.closest(".planet");
      if (planet) lookAtPlanet(planet);
    });
    planets.addEventListener("pointerout", function (event) {
      var planet = event.target.closest(".planet");
      if (!planet) return;
      var next = event.relatedTarget && event.relatedTarget.closest
        ? event.relatedTarget.closest(".planet")
        : null;
      if (next) return;
      clearGaze();
    });
    planets.addEventListener("focusin", function (event) {
      var planet = event.target.closest(".planet");
      if (planet) lookAtPlanet(planet);
    });
    planets.addEventListener("focusout", function (event) {
      var next = event.relatedTarget && event.relatedTarget.closest
        ? event.relatedTarget.closest(".planet")
        : null;
      if (next) return;
      clearGaze();
    });
    planets.addEventListener("click", function (event) {
      var planet = event.target.closest(".planet");
      if (!planet) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (typeof event.button === "number" && event.button !== 0) return;
      event.preventDefault();
      choosePlanet(planet);
    });
    planets.addEventListener("keydown", function (event) {
      if (event.key !== "Enter" && event.key !== " ") return;
      var planet = event.target.closest(".planet");
      if (!planet) return;
      event.preventDefault();
      choosePlanet(planet);
    });
  }

  if (reduce || !finePointer) {
    if (!reduce && !finePointer) {
      var cycle = [POSE.idle, POSE.pointerRight];
      var step = 0;
      window.setInterval(function () {
        if (poseLocked || gazing || document.hidden) return;
        step = (step + 1) % cycle.length;
        setMirror(false);
        setPose(cycle[step]);
      }, 4200);
    }
    return;
  }

  var maxTilt = 6;

  window.addEventListener("pointermove", function (event) {
    if (event.pointerType === "touch" || poseLocked || gazing) return;
    var rect = portrait.getBoundingClientRect();
    var nx = (event.clientX - (rect.left + rect.width / 2)) / (rect.width * 0.75);
    var ny = (event.clientY - (rect.top + rect.height * 0.32)) / (rect.height * 0.75);
    nx = Math.max(-1, Math.min(1, nx));
    ny = Math.max(-1, Math.min(1, ny));
    targetY = nx * maxTilt;
    targetX = -ny * maxTilt * 0.55;
    setMirror(false);
    if (nx > 0.12) setPose(POSE.pointerRight);
    else setPose(POSE.pointerLeft);
  });

  window.addEventListener("pointerout", function (event) {
    if (event.relatedTarget || poseLocked || gazing) return;
    targetX = 0;
    targetY = 0;
    setMirror(false);
    setPose(POSE.idle);
  });

  function frame() {
    if (!gazing && !poseLocked) {
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;
      if (Math.abs(currentX) < 0.02) currentX = 0;
      if (Math.abs(currentY) < 0.02) currentY = 0;
      tilt.style.transform = "rotateX(" + currentX.toFixed(2) + "deg) rotateY(" + currentY.toFixed(2) + "deg)";
    }
    window.requestAnimationFrame(frame);
  }

  window.requestAnimationFrame(frame);
})();
