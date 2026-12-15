/* Hand-drawn planet art for the hub. Decorative only.
   The category name next to each planet is the accessible label.
   Swap a drawing here to change how that branch looks. */
var PLANET_ART = {
  games:
    '<svg class="art-games" viewBox="0 0 16 16" aria-hidden="true">' +
      '<g shape-rendering="crispEdges">' +
        '<rect class="twinkle" x="0" y="7" width="2" height="1" fill="#e7f0ff"/>' +
        '<rect x="2" y="8" width="1" height="1" fill="#8eb6ff"/>' +
        '<rect class="twinkle" x="14" y="7" width="2" height="1" fill="#e7f0ff"/>' +
        '<rect x="13" y="6" width="1" height="1" fill="#8eb6ff"/>' +
        '<rect x="6" y="2" width="4" height="1" fill="#7aa7ff"/>' +
        '<rect x="4" y="3" width="8" height="1" fill="#5b93f5"/>' +
        '<rect x="3" y="4" width="10" height="1" fill="#3f7ef0"/>' +
        '<rect x="3" y="5" width="10" height="1" fill="#326ee0"/>' +
        '<rect x="2" y="6" width="12" height="1" fill="#285ec8"/>' +
        '<rect x="2" y="7" width="12" height="1" fill="#1f50b0"/>' +
        '<rect x="2" y="8" width="12" height="1" fill="#1a4496"/>' +
        '<rect x="3" y="9" width="10" height="1" fill="#15387e"/>' +
        '<rect x="4" y="10" width="8" height="1" fill="#112e68"/>' +
        '<rect x="6" y="11" width="4" height="1" fill="#0d244f"/>' +
        '<rect x="5" y="3" width="2" height="1" fill="#ffffff"/>' +
        '<rect x="4" y="4" width="3" height="1" fill="#d5e4ff"/>' +
        '<rect x="7" y="6" width="3" height="1" fill="#f43f56"/>' +
        '<rect x="8" y="5" width="1" height="3" fill="#f43f56"/>' +
        '<rect x="11" y="7" width="1" height="1" fill="#ffffff"/>' +
        '<rect x="12" y="8" width="1" height="1" fill="#ffc2cc"/>' +
      "</g>" +
    "</svg>",

  music:
    '<svg class="art-music" viewBox="0 0 64 64" aria-hidden="true">' +
      '<defs>' +
        '<radialGradient id="planetMusic" cx="34%" cy="30%">' +
          '<stop offset="0%" stop-color="#f4f8ff"/>' +
          '<stop offset="26%" stop-color="#7aa7ff"/>' +
          '<stop offset="68%" stop-color="#1d4eaa"/>' +
          '<stop offset="100%" stop-color="#0c2248"/>' +
        "</radialGradient>" +
      "</defs>" +
      '<circle cx="32" cy="32" r="13" fill="url(#planetMusic)"/>' +
      '<ellipse cx="32" cy="32" rx="21" ry="7.5" fill="none" stroke="#f43f56" stroke-width="1.5" transform="rotate(-24 32 32)"/>' +
      '<g class="orbit-spin" fill="#f7f9ff">' +
        '<g transform="translate(32 9)">' +
          '<ellipse cx="0" cy="0" rx="3.2" ry="2.2" transform="rotate(-28)"/>' +
          '<rect x="2.2" y="-12" width="1.6" height="12"/>' +
          '<path d="M3.8-12h5.4v1.7H3.8z" fill="#f43f56"/>' +
        "</g>" +
        '<g transform="translate(52 38)">' +
          '<ellipse cx="0" cy="0" rx="3.2" ry="2.2" transform="rotate(-28)"/>' +
          '<rect x="2.2" y="-12" width="1.6" height="12"/>' +
          '<path d="M3.8-12h5.4v1.7H3.8z" fill="#f43f56"/>' +
        "</g>" +
        '<g transform="translate(14 44)">' +
          '<ellipse cx="0" cy="0" rx="3.2" ry="2.2" transform="rotate(-28)"/>' +
          '<rect x="2.2" y="-12" width="1.6" height="12"/>' +
          '<path d="M3.8-12h5.4v1.7H3.8z" fill="#f43f56"/>' +
        "</g>" +
      "</g>" +
    "</svg>",

  fitness:
    '<svg class="art-fitness" viewBox="0 0 64 64" aria-hidden="true">' +
      '<defs>' +
        '<radialGradient id="planetFit" cx="36%" cy="32%">' +
          '<stop offset="0%" stop-color="#f4f8ff"/>' +
          '<stop offset="32%" stop-color="#6ea2ff"/>' +
          '<stop offset="100%" stop-color="#10284f"/>' +
        "</radialGradient>" +
      "</defs>" +
      '<g class="barbell">' +
        '<rect x="7" y="29.5" width="50" height="5" rx="1" fill="#d5e4ff"/>' +
        '<rect x="5" y="22" width="5" height="20" rx="1.2" fill="#f43f56"/>' +
        '<rect x="10" y="24.5" width="4" height="15" rx="1" fill="#8eb6ff"/>' +
        '<rect x="54" y="22" width="5" height="20" rx="1.2" fill="#f43f56"/>' +
        '<rect x="50" y="24.5" width="4" height="15" rx="1" fill="#8eb6ff"/>' +
      "</g>" +
      '<circle cx="32" cy="32" r="11.5" fill="url(#planetFit)"/>' +
      '<ellipse cx="27.5" cy="28" rx="3.2" ry="2" fill="#ffffff" opacity="0.55"/>' +
    "</svg>",

  family:
    '<svg class="art-family" viewBox="0 0 64 64" aria-hidden="true">' +
      '<defs>' +
        '<radialGradient id="planetHeart" cx="38%" cy="32%">' +
          '<stop offset="0%" stop-color="#ffe4ea"/>' +
          '<stop offset="34%" stop-color="#ff5d74"/>' +
          '<stop offset="100%" stop-color="#8d1734"/>' +
        "</radialGradient>" +
      "</defs>" +
      '<ellipse cx="32" cy="33" rx="24" ry="9" fill="none" stroke="#8eb6ff" stroke-width="1.4" transform="rotate(-18 32 33)"/>' +
      '<path fill="url(#planetHeart)" d="M32 52C20 43 11 35 11 25c0-7 5-12 11.5-12 4 0 7 2.2 9.5 6 2.5-3.8 5.5-6 9.5-6C48 13 53 18 53 25c0 10-9 18-21 27z"/>' +
      '<ellipse cx="23" cy="23" rx="4" ry="2.3" fill="#ffffff" opacity="0.4"/>' +
    "</svg>",

  travel:
    '<svg class="art-travel" viewBox="0 0 64 64" aria-hidden="true">' +
      '<defs>' +
        '<radialGradient id="planetTravel" cx="36%" cy="30%">' +
          '<stop offset="0%" stop-color="#f4f8ff"/>' +
          '<stop offset="30%" stop-color="#6ea2ff"/>' +
          '<stop offset="100%" stop-color="#0e2448"/>' +
        "</radialGradient>" +
      "</defs>" +
      '<circle cx="32" cy="32" r="14" fill="url(#planetTravel)"/>' +
      '<g fill="none" stroke="#d5e4ff" stroke-width="1.15">' +
        '<ellipse cx="32" cy="32" rx="14" ry="5.2"/>' +
        '<ellipse cx="32" cy="32" rx="5.5" ry="14"/>' +
        '<path d="M18 32h28"/>' +
      "</g>" +
      '<g class="needle">' +
        '<polygon points="32,15 35.2,33 28.8,33" fill="#f43f56"/>' +
        '<polygon points="32,49 35.2,31 28.8,31" fill="#d5e4ff"/>' +
        '<circle cx="32" cy="32" r="2.1" fill="#ffffff"/>' +
      "</g>" +
    "</svg>"
};
