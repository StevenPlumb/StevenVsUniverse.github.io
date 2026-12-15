/* StevenVsUniverse category hub.

   Only entries with live: true and a real href are shown.
   To add a branch later, set live to true and set href to a real page.
   Open index.html?preview=all to see Music, Fitness, Family, and Travel
   before they are public. Their drawings live in assets/planet-art.js.

   POSE maps a moment to a photo. Change the names to retarget them.
   Photos live in assets/ and are stacked in index.html (data-pose).
     ooh   = steven-ooh.webp    looking up-left, lips pursed
     think = steven-think.webp  looking up-right, hand on chin
     laugh = steven-laugh.webp  looking up, laughing
*/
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

  var previewAll = false;
  try {
    previewAll = new URLSearchParams(window.location.search).get("preview") === "all";
  } catch (error) {
    previewAll = false;
  }

  var shown = CATEGORIES.filter(function (category) {
    if (previewAll) return true;
    return category.live === true && category.href;
  });

  if (previewAll) {
    var note = document.getElementById("preview-note");
    if (note) note.hidden = false;
  }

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
    }

    var count = shown.length;
    var mid = (count - 1) / 2;
    var dist = Math.abs(index - mid);
    var span = mid === 0 ? 1 : mid;
    /* Center of the arc sits highest. Ends stay above the head, just lower. */
    var lift = count === 1 ? 0 : -Math.round((1 - dist / span) * 34);
    planet.style.setProperty("--lift", lift + "px");
    planet.style.setProperty("--i", String(index));
    planet.dataset.side = index < mid - 0.01 ? "left" : index > mid + 0.01 ? "right" : "center";

    var art = document.createElement("span");
    art.className = "planet-art";
    art.setAttribute("aria-hidden", "true");
    art.innerHTML = (window.PLANET_ART && PLANET_ART[category.id]) || "";

    var copy = document.createElement("span");
    copy.className = "planet-copy";

    var name = document.createElement("span");
    name.className = "planet-name";
    name.textContent = category.name;

    var brand = document.createElement("span");
    brand.className = "planet-brand";
    brand.textContent = category.brand;

    copy.append(name, brand);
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
   left uses the ooh photo, right mirrors it, center uses the laugh
   photo (looking straight up). A small move toward the planet takes
   about 250ms. With nothing hovered, the pointer still tilts the head.
   Reduced motion only swaps the photo, with no tilt or move. */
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
    if (side === "right") {
      setPose("ooh");
      setMirror(true);
    } else if (side === "left") {
      setPose("ooh");
      setMirror(false);
    } else {
      setPose("laugh");
      setMirror(false);
    }

    if (reduce) return;

    var planetBox = planet.getBoundingClientRect();
    var headBox = portrait.getBoundingClientRect();
    var dx = (planetBox.left + planetBox.width / 2) - (headBox.left + headBox.width / 2);
    var rot = Math.max(-7, Math.min(7, dx / 90));
    var tx = Math.max(-22, Math.min(22, dx / 28));
    tilt.classList.add("is-gazing");
    tilt.style.transform = "translate(" + tx.toFixed(1) + "px, -8px) rotate(" + rot.toFixed(2) + "deg)";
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
      var link = event.target.closest("a.planet");
      if (!link) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (event.button !== 0) return;
      event.preventDefault();
      poseLocked = true;
      gazing = null;
      setMirror(false);
      tilt.classList.remove("is-gazing");
      if (!reduce) tilt.style.transform = "translateY(-6px)";
      setPose(POSE.activate);
      window.setTimeout(function () {
        if (link.target === "_blank") {
          window.open(link.href, "_blank", "noopener");
        } else {
          window.location.href = link.href;
        }
      }, reduce ? 280 : 480);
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
