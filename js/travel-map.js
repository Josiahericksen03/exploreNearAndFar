/**
 * Travel map — Leaflet + OpenStreetMap basemap.
 * Pin kinds: explored | planned | both
 */
(function () {
  var roots = Array.prototype.slice.call(document.querySelectorAll("[data-travel-map]"));
  if (!roots.length) return;

  var DESTINATIONS = [
    {
      id: "frankfurt",
      name: "Frankfurt, Germany",
      kind: "explored",
      lat: 50.1109,
      lng: 8.6821,
      image: "assets/photos/map/frankfurt.jpg",
      blurb: "Gateway days in Germany — city walks and the start of river itineraries we’ve taken ourselves.",
    },
    {
      id: "nuremberg",
      name: "Nuremberg, Germany",
      kind: "explored",
      lat: 49.4529,
      lng: 11.0765,
      image: "assets/photos/map/nuremberg.jpg",
      blurb: "Old Town lanes and castle views from our own travels through Bavaria.",
    },
    {
      id: "linz",
      name: "Linz, Austria",
      kind: "explored",
      lat: 48.3069,
      lng: 14.2858,
      image: "assets/photos/map/linz.jpg",
      blurb: "A Danube stop we’ve walked ourselves — quieter streets and an easy Austrian pace.",
    },
    {
      id: "vienna",
      name: "Vienna, Austria",
      kind: "explored",
      lat: 48.2082,
      lng: 16.3738,
      image: "assets/photos/map/vienna.jpg",
      blurb: "Looking out over Stephansplatz — a Vienna city day from trips we’ve taken ourselves.",
    },
    {
      id: "bratislava",
      name: "Bratislava, Slovakia",
      kind: "explored",
      lat: 48.1429,
      lng: 17.1089,
      image: "assets/photos/map/bratislava.jpg",
      blurb: "Čumil, the famous “man at work” statue — a Bratislava street stop from our own travels.",
    },
    {
      id: "budapest",
      name: "Budapest, Hungary",
      kind: "explored",
      lat: 47.5021,
      lng: 19.035,
      image: "assets/photos/map/budapest.jpg?v=2",
      blurb: "Fisherman’s Bastion views and Danube evenings from our own travels through Hungary.",
    },
    {
      id: "blaskogabyggd",
      name: "Bláskógabyggð, Iceland",
      kind: "explored",
      lat: 64.259,
      lng: -20.35,
      image: "assets/photos/map/blaskogabyggd.jpg",
      blurb: "Golden Circle country — geysers, waterfalls, and open Icelandic landscape we’ve explored firsthand.",
    },
    {
      id: "reykjavik",
      name: "Reykjavík, Iceland",
      kind: "explored",
      lat: 64.1466,
      lng: -21.9426,
      image: "assets/photos/map/reykjavik.jpg",
      blurb: "Harbor walks, local food, and the base for scenic road trips we’ve taken in Iceland.",
    },
    {
      id: "isafjordur",
      name: "Ísafjörður, Iceland",
      kind: "explored",
      lat: 66.0625,
      lng: -23.2074,
      image: "assets/photos/map/isafjordur.jpg",
      blurb: "Westfjords scenery and a quieter Icelandic port stop from our own sailing days.",
    },
    {
      id: "akureyri",
      name: "Akureyri, Iceland",
      kind: "explored",
      lat: 65.6835,
      lng: -18.1002,
      image: "assets/photos/map/akureyri.jpg",
      blurb: "Northern Iceland’s capital — fjord views and day trips we’ve experienced ourselves.",
    },
    {
      id: "invergordon",
      name: "Invergordon, Scotland",
      kind: "explored",
      lat: 57.6879,
      lng: -4.1685,
      image: "assets/photos/map/invergordon.jpg",
      blurb: "A Scottish Highlands cruise call from our own travels.",
    },
    {
      id: "edinburgh",
      name: "Edinburgh, Scotland",
      kind: "explored",
      lat: 55.9533,
      lng: -3.1883,
      image: "assets/photos/map/edinburgh.jpg",
      blurb: "Castle rock, Royal Mile walks, and neighborhood meals from trips we’ve taken together.",
    },
    {
      id: "amsterdam",
      name: "Amsterdam, Netherlands",
      kind: "explored",
      lat: 52.3784,
      lng: 4.8988,
      image: "assets/photos/map/amsterdam.jpg",
      blurb: "Canal-side stays and neighborhood walks we’ve enjoyed and love to plan for others.",
    },
    {
      id: "portsmouth",
      name: "Portsmouth, England",
      kind: "explored",
      lat: 50.794,
      lng: -1.1046,
      image: "assets/photos/map/portsmouth.jpg",
      blurb: "Harbor history and English seaside days from our own UK travels.",
    },
    {
      id: "detroit",
      name: "Detroit, Michigan",
      kind: "explored",
      lat: 42.3314,
      lng: -83.0458,
      image: "assets/photos/map/detroit.jpg",
      blurb: "A Detroit city day from our own travels — neighborhoods and landmarks up close.",
    },
    {
      id: "cleveland",
      name: "Cleveland, Ohio",
      kind: "explored",
      lat: 41.4993,
      lng: -81.6944,
      image: "assets/photos/map/cleveland.jpg",
      blurb: "Lake Erie days and downtown exploring from our own Midwest travels.",
    },
    {
      id: "solola",
      name: "Sololá, Guatemala",
      kind: "planned",
      lat: 14.7729,
      lng: -91.1832,
      image: "assets/photos/map/solola.jpg",
      blurb: "A client journey we planned — highland towns, markets, and travel details handled end to end.",
    },
    {
      id: "savannah",
      name: "Savannah, Georgia",
      kind: "explored",
      lat: 32.0809,
      lng: -81.0912,
      image: "assets/photos/map/savannah.jpg",
      blurb: "Square-by-square walks and Southern evenings from a trip we’ve taken ourselves.",
    },
    {
      id: "hot-springs",
      name: "Hot Springs, Arkansas",
      kind: "explored",
      lat: 34.5037,
      lng: -93.0552,
      image: "assets/photos/map/hot-springs.jpg",
      blurb: "A Hot Springs stop from our own travels.",
    },
    {
      id: "celebration",
      name: "Celebration, Florida",
      kind: "explored",
      lat: 28.3253,
      lng: -81.5333,
      image: "assets/photos/map/celebration.jpg",
      blurb: "Home base — Celebration, minutes from Walt Disney World.",
    },
    {
      id: "tenerife",
      name: "Santa Cruz de Tenerife, Spain",
      kind: "explored",
      lat: 28.4636,
      lng: -16.2518,
      image: "assets/photos/map/tenerife.jpg",
      blurb: "Canary Islands days we’ve experienced firsthand.",
    },
    {
      id: "funchal",
      name: "Funchal, Portugal",
      kind: "explored",
      lat: 32.6669,
      lng: -16.9241,
      image: "assets/photos/map/funchal.jpg",
      blurb: "Madeira’s capital — harbor and hillside views from our travels.",
    },
    {
      id: "casablanca",
      name: "Casablanca, Morocco",
      kind: "explored",
      lat: 33.5731,
      lng: -7.5898,
      image: "assets/photos/map/casablanca.jpg",
      blurb: "Casablanca streets and markets from trips we’ve taken ourselves.",
    },
    {
      id: "palma",
      name: "Palma, Mallorca, Spain",
      kind: "explored",
      lat: 39.5696,
      lng: 2.6502,
      image: "assets/photos/map/palma.jpg",
      blurb: "Mallorca’s capital — a Mediterranean stop we’ve explored.",
    },
    {
      id: "barcelona",
      name: "Barcelona, Spain",
      kind: "explored",
      lat: 41.3874,
      lng: 2.1686,
      image: "assets/photos/map/barcelona.jpg",
      blurb: "Barcelona city days from our own travels.",
    },
    {
      id: "copenhagen",
      name: "Copenhagen, Denmark",
      kind: "explored",
      lat: 55.6761,
      lng: 12.5683,
      image: "assets/photos/map/copenhagen.jpg",
      blurb: "Copenhagen walks and harbor views we’ve enjoyed firsthand.",
    },
    {
      id: "wieliczka",
      name: "Wieliczka Salt Mine, Kraków, Poland",
      kind: "explored",
      lat: 49.983,
      lng: 20.0558,
      image: "assets/photos/map/wieliczka.jpg",
      blurb: "The Wieliczka Salt Mine near Kraków — a visit from our own travels.",
    },
    {
      id: "warsaw",
      name: "Saxon Gardens, Warsaw, Poland",
      kind: "explored",
      lat: 52.2405,
      lng: 21.0122,
      image: "assets/photos/map/warsaw.jpg",
      blurb: "Saxon Gardens in Warsaw from trips we’ve taken ourselves.",
    },
    {
      id: "brooklyn",
      name: "Brooklyn Bridge, New York City",
      kind: "explored",
      lat: 40.7061,
      lng: -73.9969,
      image: "assets/photos/map/brooklyn.jpg",
      blurb: "Brooklyn Bridge views from our own New York travels.",
    },
    {
      id: "chicago",
      name: "Chicago, Illinois",
      kind: "explored",
      lat: 41.8781,
      lng: -87.6298,
      image: "assets/photos/map/chicago.jpg",
      blurb: "Chicago city days we’ve experienced ourselves.",
    },
    {
      id: "milwaukee",
      name: "Milwaukee, Wisconsin",
      kind: "explored",
      lat: 43.0389,
      lng: -87.9065,
      image: "assets/photos/map/milwaukee.jpg",
      blurb: "A Milwaukee stop from our own Midwest travels.",
    },
    {
      id: "santorini",
      name: "Santorini, Greece",
      kind: "explored",
      lat: 36.3932,
      lng: 25.4615,
      image: "assets/photos/map/santorini.jpg",
      blurb: "Santorini cliffs and caldera views from our travels.",
    },
    {
      id: "istanbul",
      name: "Cisterns, Istanbul, Turkey",
      kind: "explored",
      lat: 41.0084,
      lng: 28.9779,
      image: "assets/photos/map/istanbul.jpg",
      blurb: "Istanbul’s cisterns — underground history we’ve explored firsthand.",
    },
    {
      id: "mykonos",
      name: "Mykonos, Greece",
      kind: "explored",
      lat: 37.4467,
      lng: 25.3289,
      image: "assets/photos/map/mykonos.jpg",
      blurb: "Mykonos streets and harbor from trips we’ve taken ourselves.",
    },
    {
      id: "athens",
      name: "Acropolis, Athens, Greece",
      kind: "explored",
      lat: 37.9715,
      lng: 23.7267,
      image: "assets/photos/map/athens.jpg",
      blurb: "The Acropolis in Athens — a landmark day from our own travels.",
    },
    {
      id: "denver",
      name: "Denver, Colorado",
      kind: "explored",
      lat: 39.7392,
      lng: -104.9903,
      image: "assets/photos/map/denver.jpg",
      blurb: "Denver from our own U.S. travels.",
    },
    {
      id: "ciudad-juarez",
      name: "Ciudad Juárez, Mexico",
      kind: "explored",
      lat: 31.6904,
      lng: -106.4245,
      image: "assets/photos/map/ciudad-juarez.jpg",
      blurb: "Ciudad Juárez from trips we’ve taken ourselves.",
    },
    {
      id: "white-sands",
      name: "White Sands National Park, New Mexico",
      kind: "explored",
      lat: 32.7798,
      lng: -106.1717,
      image: "assets/photos/map/white-sands.jpg",
      blurb: "White Sands National Park — dunes we’ve walked ourselves.",
    },
    {
      id: "franklin-mountains",
      name: "Franklin Mountains State Park, El Paso, Texas",
      kind: "explored",
      lat: 31.8903,
      lng: -106.5013,
      image: "assets/photos/map/franklin-mountains.jpg",
      blurb: "Franklin Mountains State Park near El Paso from our own travels.",
    },
    {
      id: "albuquerque",
      name: "66 Diner, Albuquerque, New Mexico",
      kind: "explored",
      lat: 35.0805,
      lng: -106.618,
      image: "assets/photos/map/albuquerque.jpg",
      blurb: "66 Diner in Albuquerque — milkshakes and Route 66 flavor from our travels.",
    },
    {
      id: "grand-canyon",
      name: "Grand Canyon National Park, Arizona",
      kind: "explored",
      lat: 36.0544,
      lng: -112.1401,
      image: "assets/photos/map/grand-canyon.jpg",
      blurb: "Grand Canyon National Park — a visit from our own travels.",
    },
    {
      id: "malibu",
      name: "Malibu Lagoon State Park, California",
      kind: "explored",
      lat: 34.0334,
      lng: -118.68,
      image: "assets/photos/map/malibu.jpg",
      blurb: "Malibu Lagoon State Park from our California travels.",
    },
    {
      id: "catalina",
      name: "Catalina Island, California",
      kind: "explored",
      lat: 33.3422,
      lng: -118.3273,
      image: "assets/photos/map/catalina.jpg",
      blurb: "Catalina Island days we’ve experienced ourselves.",
    },
    {
      id: "ensenada",
      name: "Ensenada, Mexico",
      kind: "explored",
      lat: 31.8667,
      lng: -116.5964,
      image: "assets/photos/map/ensenada.jpg",
      blurb: "Ensenada from our own travels.",
    },
    {
      id: "temecula",
      name: "Temecula, California",
      kind: "explored",
      lat: 33.4936,
      lng: -117.1484,
      image: "assets/photos/map/temecula.jpg",
      blurb: "Temecula from trips we’ve taken ourselves.",
    },
    {
      id: "sequoia",
      name: "Sequoia National Park, California",
      kind: "explored",
      lat: 36.4864,
      lng: -118.5658,
      image: "assets/photos/map/sequoia.jpg",
      blurb: "Sequoia National Park — giant trees we’ve stood under ourselves.",
    },
    {
      id: "los-angeles",
      name: "Los Angeles, California",
      kind: "explored",
      lat: 34.0522,
      lng: -118.2437,
      image: "assets/photos/map/los-angeles.jpg",
      blurb: "Los Angeles from our own California travels.",
    },
    {
      id: "wynwood",
      name: "Wynwood, Miami, Florida",
      kind: "explored",
      lat: 25.801,
      lng: -80.1994,
      image: "assets/photos/map/wynwood.jpg",
      blurb: "Wynwood neighborhood in Miami — street art and city energy we’ve explored.",
    },
    {
      id: "normandy",
      name: "Normandy American Cemetery, France",
      kind: "explored",
      lat: 49.3567,
      lng: -0.8533,
      image: "assets/photos/map/normandy.jpg",
      blurb: "Normandy American Cemetery — a meaningful stop from our own travels.",
    },
    {
      id: "versailles",
      name: "Palace of Versailles, France",
      kind: "explored",
      lat: 48.8049,
      lng: 2.1204,
      image: "assets/photos/map/versailles.jpg",
      blurb: "The Palace of Versailles from trips we’ve taken ourselves.",
    },
    {
      id: "caveau-paris",
      name: "Caveau de la Huchette, Paris, France",
      kind: "explored",
      lat: 48.8527,
      lng: 2.3469,
      image: "assets/photos/map/caveau-paris.jpg",
      blurb: "Caveau de la Huchette jazz club in Paris — a night we’ve enjoyed firsthand.",
    },
    {
      id: "trevi",
      name: "Trevi Fountain, Rome, Italy",
      kind: "explored",
      lat: 41.9009,
      lng: 12.4833,
      image: "assets/photos/map/trevi.jpg",
      blurb: "Trevi Fountain in Rome from our own Italian travels.",
    },
    {
      id: "san-gimignano",
      name: "San Gimignano, Tuscany, Italy",
      kind: "explored",
      lat: 43.4677,
      lng: 11.0435,
      image: "assets/photos/map/san-gimignano.jpg",
      blurb: "San Gimignano’s towers — Tuscany from trips we’ve taken ourselves.",
    },
    {
      id: "pisa",
      name: "Leaning Tower of Pisa, Italy",
      kind: "explored",
      lat: 43.723,
      lng: 10.3966,
      image: "assets/photos/map/pisa.jpg",
      blurb: "The Leaning Tower of Pisa from our own travels.",
    },
    {
      id: "sorrento",
      name: "Sorrento, Italy",
      kind: "explored",
      lat: 40.6263,
      lng: 14.3758,
      image: "assets/photos/map/sorrento.jpg",
      blurb: "Sorrento on the Amalfi coast from trips we’ve taken ourselves.",
    },
    {
      id: "venice",
      name: "Venice, Italy",
      kind: "explored",
      lat: 45.4408,
      lng: 12.3155,
      image: "assets/photos/map/venice.jpg",
      blurb: "Venice canals and squares from our own travels.",
    },
    {
      id: "cinque-terre",
      name: "Cinque Terre, Italy",
      kind: "explored",
      lat: 44.119,
      lng: 9.703,
      image: "assets/photos/map/cinque-terre.jpg",
      blurb: "Il Gabbiano between Vernazza and Corniglia — Cinque Terre views we’ve enjoyed ourselves.",
    },
    {
      id: "florence",
      name: "Florence, Italy",
      kind: "explored",
      lat: 43.7696,
      lng: 11.2558,
      image: "assets/photos/map/florence.jpg",
      blurb: "Florence from trips we’ve taken ourselves.",
    },
    {
      id: "pompeii",
      name: "Pompeii, Italy",
      kind: "explored",
      lat: 40.7489,
      lng: 14.4989,
      image: "assets/photos/map/pompeii.jpg",
      blurb: "Pompeii from our own Italian travels.",
    },
    {
      id: "fort-myers",
      name: "JetBlue Park, Fort Myers, Florida",
      kind: "explored",
      lat: 26.6333,
      lng: -81.766,
      image: "assets/photos/map/fort-myers.jpg",
      blurb: "JetBlue Park at Fenway South in Fort Myers — baseball spring training we’ve attended.",
    },
    {
      id: "london",
      name: "London, England",
      kind: "explored",
      lat: 51.5074,
      lng: -0.1278,
      image: "assets/photos/map/london.jpg",
      blurb: "London from trips we’ve taken ourselves.",
    }
  ];

  function kindLabel(kind) {
    if (kind === "explored") return "Personally explored";
    if (kind === "planned") return "Planned for clients";
    return "Explored &amp; planned";
  }

  function loadLeaflet(done) {
    if (window.L) {
      done();
      return;
    }

    var css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
    css.integrity = "sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=";
    css.crossOrigin = "";
    document.head.appendChild(css);

    var script = document.createElement("script");
    script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
    script.integrity = "sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=";
    script.crossOrigin = "";
    script.onload = done;
    script.onerror = function () {
      roots.forEach(function (root) {
        root.innerHTML =
          '<p class="map-fallback">Map could not load. Check your network connection, then refresh.</p>';
      });
    };
    document.head.appendChild(script);
  }

  function pinIcon(kind) {
    return window.L.divIcon({
      className: "travel-pin travel-pin--" + kind,
      html: '<span class="travel-pin-dot" aria-hidden="true"></span>',
      iconSize: [22, 22],
      iconAnchor: [11, 20],
      popupAnchor: [0, -18],
    });
  }

  function cardHtml(dest) {
    return (
      '<div class="travel-map-popup">' +
      '<div class="travel-map-card-media"><img src="' +
      dest.image +
      '" alt=""></div>' +
      '<p class="travel-map-card-kind">' +
      kindLabel(dest.kind) +
      "</p>" +
      "<h3>" +
      dest.name +
      "</h3>" +
      "<p>" +
      dest.blurb +
      "</p>" +
      '<p class="actions"><a class="btn btn-primary" href="plan-your-trip.html?trip=other">Plan a trip here</a></p>' +
      "</div>"
    );
  }

  function buildMap(root) {
    var preview = root.getAttribute("data-travel-map") === "preview";
    var pins = preview ? DESTINATIONS.slice(0, 6) : DESTINATIONS;

    root.innerHTML = "";
    var canvas = document.createElement("div");
    canvas.className = "travel-map-canvas";
    canvas.setAttribute("role", "region");
    canvas.setAttribute(
      "aria-label",
      "Map of destinations Faith and Rob have explored or planned"
    );
    root.appendChild(canvas);

    var map = window.L.map(canvas, {
      scrollWheelZoom: !preview,
      dragging: !preview,
      doubleClickZoom: !preview,
      boxZoom: !preview,
      keyboard: !preview,
      zoomControl: !preview,
      attributionControl: true,
    });

    window.L
      .tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        subdomains: "abc",
        maxZoom: 12,
        minZoom: 1,
      })
      .addTo(map);

    var bounds = [];

    pins.forEach(function (dest) {
      var marker = window.L.marker([dest.lat, dest.lng], {
        icon: pinIcon(dest.kind),
        title: dest.name.replace(/&amp;/g, "&"),
        keyboard: true,
        riseOnHover: true,
      }).addTo(map);

      bounds.push([dest.lat, dest.lng]);

      if (preview) {
        marker.on("click", function () {
          window.location.href = "about.html#travels";
        });
      } else {
        marker.bindPopup(cardHtml(dest), {
          maxWidth: 280,
          className: "travel-map-leaflet-popup",
          autoPanPadding: [24, 24],
        });
      }
    });

    if (bounds.length) {
      map.fitBounds(bounds, {
        padding: preview ? [36, 36] : [56, 56],
        maxZoom: preview ? 3 : 4,
      });
    } else {
      map.setView([28, -40], 2);
    }

    setTimeout(function () {
      map.invalidateSize();
    }, 80);
  }

  loadLeaflet(function () {
    roots.forEach(buildMap);
  });
})();
