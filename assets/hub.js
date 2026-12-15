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
    var dist = Math.abs(index - mid);
    var span = mid === 0 ? 1 : mid;
    /* Center of the arc sits a little higher. Kept shallow so it stays under the preview line. */
    var lift = count === 1 ? 0 : -Math.round((1 - dist / span) * 10);
    planet.style.setProperty("--lift", lift + "px");
    planet.style.setProperty("--i", String(index));
    planet.dataset.side = index < mid - 0.01 ? "left" : index > mid + 0.01 ? "right" : "center";

    var artInfo = PLANET_FILES[category.id];
    var art = document.createElement("span");
    art.className = "planet-art";
    var img = document.createElement("img");
    img.alt = artInfo.alt;
    img.src = "assets/planet-" + category.id + ".webp";
    img.srcset = "assets/planet-" + category.id + "-256.webp 256w, assets/planet-" + category.id + ".webp 512w";
    img.sizes = "(max-width: 760px) 64px, 146px";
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

    copy.append(name, brand);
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

/* Head look.
   Hover or keyboard focus on a planet looks toward that planet:
   left uses the ooh photo, right mirrors it, and the center uses the
   same ooh photo with no mirror, so looking straight up is always that face.
   Choosing a planet glides it to the middle of the arc. Reduced motion
   only swaps the photo, then opens a live link immediately. */
(function () {
  var tilt = document.getElementById("head-tilt");
  var portrait = document.getElementById("portrait");
  if (!tilt || !portrait) return;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var poses = portrait.querySelectorAll(".pose");
  var current = "ooh";
  var poseLocked = false;
  var gazing = null;

  function setPose(name) {
    if (!name || name === current) return;
    current = name;
    poses.forEach(function (img) {
      var on = img.getAttribute("data-pose") === name;
      img.classList.toggle("is-on", on);
    });
  }

  function setMirror(on) {
    portrait.classList.toggle("is-mirrored", !!on);
  }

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
    var rowBox = row.getBoundingClientRect();
    var targetX = rowBox.left + rowBox.width / 2;
    var centerPlanet = row.querySelector('[data-side="center"]') || planet;
    var centerBox = centerPlanet.getBoundingClientRect();
    var targetY = centerBox.top;

    if (row) row.classList.add("is-choosing");
    document.querySelectorAll(".planet").forEach(function (item) {
      if (item === planet) {
        var box = item.getBoundingClientRect();
        var dx = targetX - (box.left + box.width / 2);
        var dy = targetY - box.top;
        var lift = parseFloat(getComputedStyle(item).getPropertyValue("--lift")) || 0;
        item.classList.add("is-chosen");
        item.style.zIndex = "6";
        item.style.transform = "translate(" + dx.toFixed(1) + "px, " + (lift + dy).toFixed(1) + "px)";
      } else {
        item.style.pointerEvents = "none";
        item.style.opacity = "0";
        item.style.transform = "translateY(var(--lift, 0px)) scale(0.68)";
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
