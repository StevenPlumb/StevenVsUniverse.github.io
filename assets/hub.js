/* StevenVsUniverse category hub.

   Only entries with live: true are shown.
   To add a branch later, copy one of the hidden entries,
   set live to true, and set href to a real page or profile.
   Music, Fitness, Family, and Travel stay hidden until then.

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
      icon: "\uD83C\uDFAE",
      live: true
    },
    {
      id: "music",
      name: "Music",
      brand: "StevenVsMusic",
      href: "",
      icon: "\uD83C\uDFB5",
      live: false
    },
    {
      id: "fitness",
      name: "Fitness",
      brand: "Fitness",
      href: "",
      icon: "\uD83D\uDCAA",
      live: false
    },
    {
      id: "family",
      name: "Family",
      brand: "Family",
      href: "",
      icon: "\uD83C\uDFE0",
      live: false
    },
    {
      id: "travel",
      name: "Travel",
      brand: "Travel",
      href: "",
      icon: "\u2708\uFE0F",
      live: false
    }
  ];

  var nav = document.getElementById("planets");
  if (!nav) return;

  var live = CATEGORIES.filter(function (category) {
    return category.live === true && category.href;
  });

  live.forEach(function (category, index) {
    var link = document.createElement("a");
    link.className = "planet";
    link.href = category.href;
    link.dataset.cat = category.id;

    if (/^https?:/i.test(category.href)) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }

    var count = live.length;
    /* -40deg puts a single planet up and to the right, where the think pose looks. */
    var angle = (-40 + (360 / count) * index) * Math.PI / 180;
    var radius = 248;
    link.style.setProperty("--tx", Math.cos(angle) * radius + "px");
    link.style.setProperty("--ty", Math.sin(angle) * radius + "px");
    link.style.setProperty("--i", String(index));

    var orb = document.createElement("span");
    orb.className = "orb";
    orb.setAttribute("aria-hidden", "true");
    orb.textContent = category.icon;

    var copy = document.createElement("span");
    copy.className = "planet-copy";

    var name = document.createElement("span");
    name.className = "planet-name";
    name.textContent = category.name;

    var brand = document.createElement("span");
    brand.className = "planet-brand";
    brand.textContent = category.brand;

    copy.append(name, brand);
    link.append(orb, copy);
    nav.appendChild(link);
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

  var stage = document.querySelector(".stage");
  if (stage) stage.addEventListener("animationend", complete);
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

/* Head look: subtle tilt toward the pointer, and a pose swap.
   Phones have no hover, so they slowly alternate idle and the
   right-hand pose. Reduced motion keeps one still photo. */
(function () {
  var tilt = document.getElementById("head-tilt");
  var portrait = document.getElementById("portrait");
  if (!tilt || !portrait) return;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var poses = portrait.querySelectorAll(".pose");
  var current = "ooh";
  var poseLocked = false;

  function setPose(name) {
    if (!name || name === current) return;
    current = name;
    poses.forEach(function (img) {
      var on = img.getAttribute("data-pose") === name;
      img.classList.toggle("is-on", on);
    });
  }

  poses.forEach(function (img) {
    img.decoding = "async";
  });

  if (reduce) {
    setPose(POSE.idle);
    return;
  }

  var planets = document.getElementById("planets");
  if (planets) {
    planets.addEventListener("click", function (event) {
      var link = event.target.closest("a.planet");
      if (!link) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (event.button !== 0) return;
      event.preventDefault();
      poseLocked = true;
      setPose(POSE.activate);
      window.setTimeout(function () {
        if (link.target === "_blank") {
          window.open(link.href, "_blank", "noopener");
        } else {
          window.location.href = link.href;
        }
      }, 520);
    });
  }

  if (!finePointer) {
    var cycle = [POSE.idle, POSE.pointerRight];
    var step = 0;
    window.setInterval(function () {
      if (poseLocked || document.hidden) return;
      step = (step + 1) % cycle.length;
      setPose(cycle[step]);
    }, 4200);
    return;
  }

  var targetX = 0;
  var targetY = 0;
  var currentX = 0;
  var currentY = 0;
  var maxTilt = 6;

  function poseForPointer(event) {
    if (event.target.closest && event.target.closest("a.planet")) {
      return POSE.planetHover;
    }
    var rect = portrait.getBoundingClientRect();
    var dx = event.clientX - (rect.left + rect.width / 2);
    if (dx > 24) return POSE.pointerRight;
    if (dx < -24) return POSE.pointerLeft;
    return POSE.idle;
  }

  window.addEventListener("pointermove", function (event) {
    if (event.pointerType === "touch" || poseLocked) return;
    var rect = portrait.getBoundingClientRect();
    var nx = (event.clientX - (rect.left + rect.width / 2)) / (rect.width * 0.85);
    var ny = (event.clientY - (rect.top + rect.height * 0.38)) / (rect.height * 0.85);
    nx = Math.max(-1, Math.min(1, nx));
    ny = Math.max(-1, Math.min(1, ny));
    targetY = nx * maxTilt;
    targetX = -ny * maxTilt * 0.65;
    setPose(poseForPointer(event));
  });

  window.addEventListener("pointerout", function (event) {
    if (event.relatedTarget || poseLocked) return;
    targetX = 0;
    targetY = 0;
    setPose(POSE.idle);
  });

  function frame() {
    currentX += (targetX - currentX) * 0.12;
    currentY += (targetY - currentY) * 0.12;
    if (Math.abs(currentX) < 0.02) currentX = 0;
    if (Math.abs(currentY) < 0.02) currentY = 0;
    tilt.style.transform = "rotateX(" + currentX.toFixed(2) + "deg) rotateY(" + currentY.toFixed(2) + "deg)";
    window.requestAnimationFrame(frame);
  }

  window.requestAnimationFrame(frame);
})();
