/* Shared device-language entry point. */
;(function(){if(window.__ATLANTIS_LANGUAGE_V1__||document.getElementById("atl-language-loader")||document.querySelector('script[src$="/js/atlantis-language.js"]'))return;const s=document.createElement("script");s.id="atl-language-loader";s.src="/js/atlantis-language.js";s.async=true;document.head.appendChild(s);})();
/* ATLANTIS TOURS AND EXPERIENCES — Navigation & premium transitions V2.
   Routes are derived from the checked GitHub file inventory.
   The optional SEO sync workflow refreshes this map from the actual repository. */
(function () {
    "use strict";
    if (window.__ATLANTIS_NAVIGATION_V2__) return;
    window.__ATLANTIS_NAVIGATION_V2__ = true;
    const BASE = "/";
    const LANGUAGES = [
        ["en","English"],["de","Deutsch"],["ru","Русский"],["fr","Français"],
        ["pl","Polski"],["it","Italiano"],["es","Español"],["ar","العربية"],
        ["cs","Čeština"],["tr","Türkçe"]
    ];
    const codes = new Set(LANGUAGES.map(([code]) => code));
    const ROUTES = /* ATLANTIS_ROUTES_BEGIN */{"index.html":{"en":"index.html","de":"de/index.html","ru":"ru/index.html","fr":"fr/index.html","pl":"pl/index.html","it":"it/index.html","es":"es/index.html","ar":"ar/index.html","cs":"cs/index.html","tr":"tr/index.html"},"all-tours.html":{"en":"all-tours.html","de":"de/all-tours.html","ru":"ru/all-tours.html","fr":"fr/all-tours.html","pl":"pl/all-tours.html","it":"it/all-tours.html","es":"es/all-tours.html","ar":"ar/all-tours.html","cs":"cs/all-tours.html","tr":"tr/all-tours.html"},"booking.html":{"en":"booking.html","de":"de/booking.html","ru":"ru/booking.html","fr":"fr/booking.html","pl":"pl/booking.html","it":"it/booking.html","es":"es/booking.html","ar":"ar/booking.html","cs":"cs/booking.html","tr":"tr/booking.html"},"contact.html":{"en":"contact.html","de":"de/contact.html","ru":"ru/contact.html","fr":"fr/contact.html","pl":"pl/contact.html","it":"it/contact.html","es":"es/contact.html","ar":"ar/contact.html","cs":"cs/contact.html","tr":"tr/contact.html"},"stories.html":{"en":"stories.html","de":"de/stories.html","ru":"ru/stories.html","fr":"fr/stories.html","pl":"pl/stories.html","it":"it/stories.html","es":"es/stories.html","ar":"ar/stories.html","cs":"cs/stories.html","tr":"tr/stories.html"},"hurghada.html":{"en":"hurghada.html","de":"de/hurghada.html","ru":"ru/hurghada.html","fr":"fr/hurghada.html","pl":"pl/hurghada.html","it":"it/hurghada.html","es":"es/hurghada.html","ar":"ar/hurghada.html","cs":"cs/hurghada.html","tr":"tr/hurghada.html"},"hurghada-price-guide.html":{"en":"hurghada-price-guide.html","de":"de/hurghada-price-guide.html","ru":"ru/hurghada-price-guide.html","fr":"fr/hurghada-price-guide.html","pl":"pl/hurghada-price-guide.html","it":"it/hurghada-price-guide.html","es":"es/hurghada-price-guide.html","ar":"ar/hurghada-price-guide.html","cs":"cs/hurghada-price-guide.html","tr":"tr/hurghada-price-guide.html"},"features/hurghada-live.html":{"en":"features/hurghada-live.html","de":"de/features/hurghada-live.html","ru":"ru/features/hurghada-live.html","fr":"fr/features/hurghada-live.html","pl":"pl/features/hurghada-live.html","it":"it/features/hurghada-live.html","es":"es/features/hurghada-live.html","ar":"ar/features/hurghada-live.html","cs":"cs/features/hurghada-live.html","tr":"tr/features/hurghada-live.html"},"features/pocket-guide.html":{"en":"features/pocket-guide.html","de":"de/features/pocket-guide.html","ru":"ru/features/pocket-guide.html","fr":"fr/features/pocket-guide.html","pl":"pl/features/pocket-guide.html","it":"it/features/pocket-guide.html","es":"es/features/pocket-guide.html","ar":"ar/features/pocket-guide.html","cs":"cs/features/pocket-guide.html","tr":"tr/features/pocket-guide.html"},"features/red-sea-live.html":{"en":"features/red-sea-live.html","de":"de/features/red-sea-live.html","ru":"ru/features/red-sea-live.html","fr":"fr/features/red-sea-live.html","pl":"pl/features/red-sea-live.html","it":"it/features/red-sea-live.html","es":"es/features/red-sea-live.html","ar":"ar/features/red-sea-live.html","cs":"cs/features/red-sea-live.html","tr":"tr/features/red-sea-live.html"},"price-list.html":{"en":"price-list.html","de":"de/price-list.html","ru":"ru/price-list.html","fr":"fr/price-list.html","pl":"pl/price-list.html","it":"it/price-list.html","es":"es/price-list.html","ar":"ar/price-list.html","cs":"cs/price-list.html","tr":"tr/price-list.html"},"offers.html":{"en":"offers.html","de":"de/offers.html","ru":"ru/offers.html","fr":"fr/offers.html","pl":"pl/offers.html","it":"it/offers.html","es":"es/offers.html","ar":"ar/offers.html","cs":"cs/offers.html","tr":"tr/offers.html"},"atlantis-companion.html":{"en":"atlantis-companion.html","de":"de/atlantis-companion.html","ru":"ru/atlantis-companion.html","fr":"fr/atlantis-companion.html","pl":"pl/atlantis-companion.html","it":"it/atlantis-companion.html","es":"es/atlantis-companion.html","ar":"ar/atlantis-companion.html","cs":"cs/atlantis-companion.html","tr":"tr/atlantis-companion.html"},"atlantis-assistant/assistant.html":{"en":"atlantis-assistant/assistant.html","de":"atlantis-assistant/assistant-de.html","ru":"atlantis-assistant/assistant-ru.html","fr":"atlantis-assistant/assistant-fr.html","pl":"atlantis-assistant/assistant-pl.html","it":"atlantis-assistant/assistant-it.html","es":"atlantis-assistant/assistant-es.html","ar":"atlantis-assistant/assistant-ar.html","cs":"atlantis-assistant/assistant-cs.html","tr":"atlantis-assistant/assistant-tr.html"},"tours/abu-dabbab-bay.html":{"en":"tours/abu-dabbab-bay.html","de":"de/tours/abu-dabbab-bay.html","ru":"ru/tours/abu-dabbab-bay.html","fr":"fr/tours/abu-dabbab-bay.html","pl":"pl/tours/abu-dabbab-bay.html","it":"it/tours/abu-dabbab-bay.html","es":"es/tours/abu-dabbab-bay.html","ar":"ar/tours/abu-dabbab-bay.html","cs":"cs/tours/abu-dabbab-bay.html","tr":"tr/tours/abu-dabbab-bay.html"},"tours/abu-simbel.html":{"en":"tours/abu-simbel.html","de":"de/tours/abu-simbel.html","ru":"ru/tours/abu-simbel.html","fr":"fr/tours/abu-simbel.html","pl":"pl/tours/abu-simbel.html","it":"it/tours/abu-simbel.html","es":"es/tours/abu-simbel.html","ar":"ar/tours/abu-simbel.html","cs":"cs/tours/abu-simbel.html","tr":"tr/tours/abu-simbel.html"},"tours/advanced-open-water.html":{"en":"tours/advanced-open-water.html","de":"de/tours/advanced-open-water.html","ru":"ru/tours/advanced-open-water.html","fr":"fr/tours/advanced-open-water.html","pl":"pl/tours/advanced-open-water.html","it":"it/tours/advanced-open-water.html","es":"es/tours/advanced-open-water.html","ar":"ar/tours/advanced-open-water.html","cs":"cs/tours/advanced-open-water.html","tr":"tr/tours/advanced-open-water.html"},"tours/adventure-diver.html":{"en":"tours/adventure-diver.html","de":"de/tours/adventure-diver.html","ru":"ru/tours/adventure-diver.html","fr":"fr/tours/adventure-diver.html","pl":"pl/tours/adventure-diver.html","it":"it/tours/adventure-diver.html","es":"es/tours/adventure-diver.html","ar":"ar/tours/adventure-diver.html","cs":"cs/tours/adventure-diver.html","tr":"tr/tours/adventure-diver.html"},"tours/airport-and-private-transfers.html":{"en":"tours/airport-and-private-transfers.html","de":"de/tours/airport-and-private-transfers.html","ru":"ru/tours/airport-and-private-transfers.html","fr":"fr/tours/airport-and-private-transfers.html","pl":"pl/tours/airport-and-private-transfers.html","it":"it/tours/airport-and-private-transfers.html","es":"es/tours/airport-and-private-transfers.html","ar":"ar/tours/airport-and-private-transfers.html","cs":"cs/tours/airport-and-private-transfers.html","tr":"tr/tours/airport-and-private-transfers.html"},"tours/alexandria-city-tour.html":{"en":"tours/alexandria-city-tour.html","de":"de/tours/alexandria-city-tour.html","ru":"ru/tours/alexandria-city-tour.html","fr":"fr/tours/alexandria-city-tour.html","pl":"pl/tours/alexandria-city-tour.html","it":"it/tours/alexandria-city-tour.html","es":"es/tours/alexandria-city-tour.html","ar":"ar/tours/alexandria-city-tour.html","cs":"cs/tours/alexandria-city-tour.html","tr":"tr/tours/alexandria-city-tour.html"},"tours/aswan-trip.html":{"en":"tours/aswan-trip.html","de":"de/tours/aswan-trip.html","ru":"ru/tours/aswan-trip.html","fr":"fr/tours/aswan-trip.html","pl":"pl/tours/aswan-trip.html","it":"it/tours/aswan-trip.html","es":"es/tours/aswan-trip.html","ar":"ar/tours/aswan-trip.html","cs":"cs/tours/aswan-trip.html","tr":"tr/tours/aswan-trip.html"},"tours/bedouin-village-experience.html":{"en":"tours/bedouin-village-experience.html","de":"de/tours/bedouin-village-experience.html","ru":"ru/tours/bedouin-village-experience.html","fr":"fr/tours/bedouin-village-experience.html","pl":"pl/tours/bedouin-village-experience.html","it":"it/tours/bedouin-village-experience.html","es":"es/tours/bedouin-village-experience.html","ar":"ar/tours/bedouin-village-experience.html","cs":"cs/tours/bedouin-village-experience.html","tr":"tr/tours/bedouin-village-experience.html"},"tours/bubble-maker.html":{"en":"tours/bubble-maker.html","de":"de/tours/bubble-maker.html","ru":"ru/tours/bubble-maker.html","fr":"fr/tours/bubble-maker.html","pl":"pl/tours/bubble-maker.html","it":"it/tours/bubble-maker.html","es":"es/tours/bubble-maker.html","ar":"ar/tours/bubble-maker.html","cs":"cs/tours/bubble-maker.html","tr":"tr/tours/bubble-maker.html"},"tours/buoyancy.html":{"en":"tours/buoyancy.html","de":"de/tours/buoyancy.html","ru":"ru/tours/buoyancy.html","fr":"fr/tours/buoyancy.html","pl":"pl/tours/buoyancy.html","it":"it/tours/buoyancy.html","es":"es/tours/buoyancy.html","ar":"ar/tours/buoyancy.html","cs":"cs/tours/buoyancy.html","tr":"tr/tours/buoyancy.html"},"tours/cairo-day-trip.html":{"en":"tours/cairo-day-trip.html","de":"de/tours/cairo-day-trip.html","ru":"ru/tours/cairo-day-trip.html","fr":"fr/tours/cairo-day-trip.html","pl":"pl/tours/cairo-day-trip.html","it":"it/tours/cairo-day-trip.html","es":"es/tours/cairo-day-trip.html","ar":"ar/tours/cairo-day-trip.html","cs":"cs/tours/cairo-day-trip.html","tr":"tr/tours/cairo-day-trip.html"},"tours/cairo-museums.html":{"en":"tours/cairo-museums.html","de":"de/tours/cairo-museums.html","ru":"ru/tours/cairo-museums.html","fr":"fr/tours/cairo-museums.html","pl":"pl/tours/cairo-museums.html","it":"it/tours/cairo-museums.html","es":"es/tours/cairo-museums.html","ar":"ar/tours/cairo-museums.html","cs":"cs/tours/cairo-museums.html","tr":"tr/tours/cairo-museums.html"},"tours/daily-diving.html":{"en":"tours/daily-diving.html","de":"de/tours/daily-diving.html","ru":"ru/tours/daily-diving.html","fr":"fr/tours/daily-diving.html","pl":"pl/tours/daily-diving.html","it":"it/tours/daily-diving.html","es":"es/tours/daily-diving.html","ar":"ar/tours/daily-diving.html","cs":"cs/tours/daily-diving.html","tr":"tr/tours/daily-diving.html"},"tours/deep-diver.html":{"en":"tours/deep-diver.html","de":"de/tours/deep-diver.html","ru":"ru/tours/deep-diver.html","fr":"fr/tours/deep-diver.html","pl":"pl/tours/deep-diver.html","it":"it/tours/deep-diver.html","es":"es/tours/deep-diver.html","ar":"ar/tours/deep-diver.html","cs":"cs/tours/deep-diver.html","tr":"tr/tours/deep-diver.html"},"tours/discover-scuba.html":{"en":"tours/discover-scuba.html","de":"de/tours/discover-scuba.html","ru":"ru/tours/discover-scuba.html","fr":"fr/tours/discover-scuba.html","pl":"pl/tours/discover-scuba.html","it":"it/tours/discover-scuba.html","es":"es/tours/discover-scuba.html","ar":"ar/tours/discover-scuba.html","cs":"cs/tours/discover-scuba.html","tr":"tr/tours/discover-scuba.html"},"tours/divemaster.html":{"en":"tours/divemaster.html","de":"de/tours/divemaster.html","ru":"ru/tours/divemaster.html","fr":"fr/tours/divemaster.html","pl":"pl/tours/divemaster.html","it":"it/tours/divemaster.html","es":"es/tours/divemaster.html","ar":"ar/tours/divemaster.html","cs":"cs/tours/divemaster.html","tr":"tr/tours/divemaster.html"},"tours/dolphin-watching-boat-trip.html":{"en":"tours/dolphin-watching-boat-trip.html","de":"de/tours/dolphin-watching-boat-trip.html","ru":"ru/tours/dolphin-watching-boat-trip.html","fr":"fr/tours/dolphin-watching-boat-trip.html","pl":"pl/tours/dolphin-watching-boat-trip.html","it":"it/tours/dolphin-watching-boat-trip.html","es":"es/tours/dolphin-watching-boat-trip.html","ar":"ar/tours/dolphin-watching-boat-trip.html","cs":"cs/tours/dolphin-watching-boat-trip.html","tr":"tr/tours/dolphin-watching-boat-trip.html"},"tours/drift-diver.html":{"en":"tours/drift-diver.html","de":"de/tours/drift-diver.html","ru":"ru/tours/drift-diver.html","fr":"fr/tours/drift-diver.html","pl":"pl/tours/drift-diver.html","it":"it/tours/drift-diver.html","es":"es/tours/drift-diver.html","ar":"ar/tours/drift-diver.html","cs":"cs/tours/drift-diver.html","tr":"tr/tours/drift-diver.html"},"tours/eden-island.html":{"en":"tours/eden-island.html","de":"de/tours/eden-island.html","ru":"ru/tours/eden-island.html","fr":"fr/tours/eden-island.html","pl":"pl/tours/eden-island.html","it":"it/tours/eden-island.html","es":"es/tours/eden-island.html","ar":"ar/tours/eden-island.html","cs":"cs/tours/eden-island.html","tr":"tr/tours/eden-island.html"},"tours/emergency-first-response.html":{"en":"tours/emergency-first-response.html","de":"de/tours/emergency-first-response.html","ru":"ru/tours/emergency-first-response.html","fr":"fr/tours/emergency-first-response.html","pl":"pl/tours/emergency-first-response.html","it":"it/tours/emergency-first-response.html","es":"es/tours/emergency-first-response.html","ar":"ar/tours/emergency-first-response.html","cs":"cs/tours/emergency-first-response.html","tr":"tr/tours/emergency-first-response.html"},"tours/giza-pyramids.html":{"en":"tours/giza-pyramids.html","de":"de/tours/giza-pyramids.html","ru":"ru/tours/giza-pyramids.html","fr":"fr/tours/giza-pyramids.html","pl":"pl/tours/giza-pyramids.html","it":"it/tours/giza-pyramids.html","es":"es/tours/giza-pyramids.html","ar":"ar/tours/giza-pyramids.html","cs":"cs/tours/giza-pyramids.html","tr":"tr/tours/giza-pyramids.html"},"tours/hula-hula-island.html":{"en":"tours/hula-hula-island.html","de":"de/tours/hula-hula-island.html","ru":"ru/tours/hula-hula-island.html","fr":"fr/tours/hula-hula-island.html","pl":"pl/tours/hula-hula-island.html","it":"it/tours/hula-hula-island.html","es":"es/tours/hula-hula-island.html","ar":"ar/tours/hula-hula-island.html","cs":"cs/tours/hula-hula-island.html","tr":"tr/tours/hula-hula-island.html"},"tours/hurghada-city-tour.html":{"en":"tours/hurghada-city-tour.html","de":"de/tours/hurghada-city-tour.html","ru":"ru/tours/hurghada-city-tour.html","fr":"fr/tours/hurghada-city-tour.html","pl":"pl/tours/hurghada-city-tour.html","it":"it/tours/hurghada-city-tour.html","es":"es/tours/hurghada-city-tour.html","ar":"ar/tours/hurghada-city-tour.html","cs":"cs/tours/hurghada-city-tour.html","tr":"tr/tours/hurghada-city-tour.html"},"tours/intro-diving.html":{"en":"tours/intro-diving.html","de":"de/tours/intro-diving.html","ru":"ru/tours/intro-diving.html","fr":"fr/tours/intro-diving.html","pl":"pl/tours/intro-diving.html","it":"it/tours/intro-diving.html","es":"es/tours/intro-diving.html","ar":"ar/tours/intro-diving.html","cs":"cs/tours/intro-diving.html","tr":"tr/tours/intro-diving.html"},"tours/jeep-desert-safari.html":{"en":"tours/jeep-desert-safari.html","de":"de/tours/jeep-desert-safari.html","ru":"ru/tours/jeep-desert-safari.html","fr":"fr/tours/jeep-desert-safari.html","pl":"pl/tours/jeep-desert-safari.html","it":"it/tours/jeep-desert-safari.html","es":"es/tours/jeep-desert-safari.html","ar":"ar/tours/jeep-desert-safari.html","cs":"cs/tours/jeep-desert-safari.html","tr":"tr/tours/jeep-desert-safari.html"},"tours/kitesurfing-and-windsurfing.html":{"en":"tours/kitesurfing-and-windsurfing.html","de":"de/tours/kitesurfing-and-windsurfing.html","ru":"ru/tours/kitesurfing-and-windsurfing.html","fr":"fr/tours/kitesurfing-and-windsurfing.html","pl":"pl/tours/kitesurfing-and-windsurfing.html","it":"it/tours/kitesurfing-and-windsurfing.html","es":"es/tours/kitesurfing-and-windsurfing.html","ar":"ar/tours/kitesurfing-and-windsurfing.html","cs":"cs/tours/kitesurfing-and-windsurfing.html","tr":"tr/tours/kitesurfing-and-windsurfing.html"},"tours/kitesurfing.html":{"en":"tours/kitesurfing.html","de":"de/tours/kitesurfing.html","ru":"ru/tours/kitesurfing.html","fr":"fr/tours/kitesurfing.html","pl":"pl/tours/kitesurfing.html","it":"it/tours/kitesurfing.html","es":"es/tours/kitesurfing.html","ar":"ar/tours/kitesurfing.html","cs":"cs/tours/kitesurfing.html","tr":"tr/tours/kitesurfing.html"},"tours/luxor-day-trip.html":{"en":"tours/luxor-day-trip.html","de":"de/tours/luxor-day-trip.html","ru":"ru/tours/luxor-day-trip.html","fr":"fr/tours/luxor-day-trip.html","pl":"pl/tours/luxor-day-trip.html","it":"it/tours/luxor-day-trip.html","es":"es/tours/luxor-day-trip.html","ar":"ar/tours/luxor-day-trip.html","cs":"cs/tours/luxor-day-trip.html","tr":"tr/tours/luxor-day-trip.html"},"tours/magawish-island.html":{"en":"tours/magawish-island.html","de":"de/tours/magawish-island.html","ru":"ru/tours/magawish-island.html","fr":"fr/tours/magawish-island.html","pl":"pl/tours/magawish-island.html","it":"it/tours/magawish-island.html","es":"es/tours/magawish-island.html","ar":"ar/tours/magawish-island.html","cs":"cs/tours/magawish-island.html","tr":"tr/tours/magawish-island.html"},"tours/mahmya-island.html":{"en":"tours/mahmya-island.html","de":"de/tours/mahmya-island.html","ru":"ru/tours/mahmya-island.html","fr":"fr/tours/mahmya-island.html","pl":"pl/tours/mahmya-island.html","it":"it/tours/mahmya-island.html","es":"es/tours/mahmya-island.html","ar":"ar/tours/mahmya-island.html","cs":"cs/tours/mahmya-island.html","tr":"tr/tours/mahmya-island.html"},"tours/marsaalam-shark-diving.html":{"en":"tours/marsaalam-shark-diving.html","de":"de/tours/marsaalam-shark-diving.html","ru":"ru/tours/marsaalam-shark-diving.html","fr":"fr/tours/marsaalam-shark-diving.html","pl":"pl/tours/marsaalam-shark-diving.html","it":"it/tours/marsaalam-shark-diving.html","es":"es/tours/marsaalam-shark-diving.html","ar":"ar/tours/marsaalam-shark-diving.html","cs":"cs/tours/marsaalam-shark-diving.html","tr":"tr/tours/marsaalam-shark-diving.html"},"tours/night-diver.html":{"en":"tours/night-diver.html","de":"de/tours/night-diver.html","ru":"ru/tours/night-diver.html","fr":"fr/tours/night-diver.html","pl":"pl/tours/night-diver.html","it":"it/tours/night-diver.html","es":"es/tours/night-diver.html","ar":"ar/tours/night-diver.html","cs":"cs/tours/night-diver.html","tr":"tr/tours/night-diver.html"},"tours/nitrox.html":{"en":"tours/nitrox.html","de":"de/tours/nitrox.html","ru":"ru/tours/nitrox.html","fr":"fr/tours/nitrox.html","pl":"pl/tours/nitrox.html","it":"it/tours/nitrox.html","es":"es/tours/nitrox.html","ar":"ar/tours/nitrox.html","cs":"cs/tours/nitrox.html","tr":"tr/tours/nitrox.html"},"tours/open-water-referral.html":{"en":"tours/open-water-referral.html","de":"de/tours/open-water-referral.html","ru":"ru/tours/open-water-referral.html","fr":"fr/tours/open-water-referral.html","pl":"pl/tours/open-water-referral.html","it":"it/tours/open-water-referral.html","es":"es/tours/open-water-referral.html","ar":"ar/tours/open-water-referral.html","cs":"cs/tours/open-water-referral.html","tr":"tr/tours/open-water-referral.html"},"tours/open-water-upgrade.html":{"en":"tours/open-water-upgrade.html","de":"de/tours/open-water-upgrade.html","ru":"ru/tours/open-water-upgrade.html","fr":"fr/tours/open-water-upgrade.html","pl":"pl/tours/open-water-upgrade.html","it":"it/tours/open-water-upgrade.html","es":"es/tours/open-water-upgrade.html","ar":"ar/tours/open-water-upgrade.html","cs":"cs/tours/open-water-upgrade.html","tr":"tr/tours/open-water-upgrade.html"},"tours/open-water.html":{"en":"tours/open-water.html","de":"de/tours/open-water.html","ru":"ru/tours/open-water.html","fr":"fr/tours/open-water.html","pl":"pl/tours/open-water.html","it":"it/tours/open-water.html","es":"es/tours/open-water.html","ar":"ar/tours/open-water.html","cs":"cs/tours/open-water.html","tr":"tr/tours/open-water.html"},"tours/orange-bay.html":{"en":"tours/orange-bay.html","de":"de/tours/orange-bay.html","ru":"ru/tours/orange-bay.html","fr":"fr/tours/orange-bay.html","pl":"pl/tours/orange-bay.html","it":"it/tours/orange-bay.html","es":"es/tours/orange-bay.html","ar":"ar/tours/orange-bay.html","cs":"cs/tours/orange-bay.html","tr":"tr/tours/orange-bay.html"},"tours/paradise-island.html":{"en":"tours/paradise-island.html","de":"de/tours/paradise-island.html","ru":"ru/tours/paradise-island.html","fr":"fr/tours/paradise-island.html","pl":"pl/tours/paradise-island.html","it":"it/tours/paradise-island.html","es":"es/tours/paradise-island.html","ar":"ar/tours/paradise-island.html","cs":"cs/tours/paradise-island.html","tr":"tr/tours/paradise-island.html"},"tours/parasailing.html":{"en":"tours/parasailing.html","de":"de/tours/parasailing.html","ru":"ru/tours/parasailing.html","fr":"fr/tours/parasailing.html","pl":"pl/tours/parasailing.html","it":"it/tours/parasailing.html","es":"es/tours/parasailing.html","ar":"ar/tours/parasailing.html","cs":"cs/tours/parasailing.html","tr":"tr/tours/parasailing.html"},"tours/private-boat---yacht-trips.html":{"en":"tours/private-boat---yacht-trips.html","de":"de/tours/private-boat---yacht-trips.html","ru":"ru/tours/private-boat---yacht-trips.html","fr":"fr/tours/private-boat---yacht-trips.html","pl":"pl/tours/private-boat---yacht-trips.html","it":"it/tours/private-boat---yacht-trips.html","es":"es/tours/private-boat---yacht-trips.html","ar":"ar/tours/private-boat---yacht-trips.html","cs":"cs/tours/private-boat---yacht-trips.html","tr":"tr/tours/private-boat---yacht-trips.html"},"tours/quad-bike-safari.html":{"en":"tours/quad-bike-safari.html","de":"de/tours/quad-bike-safari.html","ru":"ru/tours/quad-bike-safari.html","fr":"fr/tours/quad-bike-safari.html","pl":"pl/tours/quad-bike-safari.html","it":"it/tours/quad-bike-safari.html","es":"es/tours/quad-bike-safari.html","ar":"ar/tours/quad-bike-safari.html","cs":"cs/tours/quad-bike-safari.html","tr":"tr/tours/quad-bike-safari.html"},"tours/reef-snorkeling.html":{"en":"tours/reef-snorkeling.html","de":"de/tours/reef-snorkeling.html","ru":"ru/tours/reef-snorkeling.html","fr":"fr/tours/reef-snorkeling.html","pl":"pl/tours/reef-snorkeling.html","it":"it/tours/reef-snorkeling.html","es":"es/tours/reef-snorkeling.html","ar":"ar/tours/reef-snorkeling.html","cs":"cs/tours/reef-snorkeling.html","tr":"tr/tours/reef-snorkeling.html"},"tours/rescue-diver.html":{"en":"tours/rescue-diver.html","de":"de/tours/rescue-diver.html","ru":"ru/tours/rescue-diver.html","fr":"fr/tours/rescue-diver.html","pl":"pl/tours/rescue-diver.html","it":"it/tours/rescue-diver.html","es":"es/tours/rescue-diver.html","ar":"ar/tours/rescue-diver.html","cs":"cs/tours/rescue-diver.html","tr":"tr/tours/rescue-diver.html"},"tours/scuba-diver.html":{"en":"tours/scuba-diver.html","de":"de/tours/scuba-diver.html","ru":"ru/tours/scuba-diver.html","fr":"fr/tours/scuba-diver.html","pl":"pl/tours/scuba-diver.html","it":"it/tours/scuba-diver.html","es":"es/tours/scuba-diver.html","ar":"ar/tours/scuba-diver.html","cs":"cs/tours/scuba-diver.html","tr":"tr/tours/scuba-diver.html"},"tours/semi-submarine-and-glass-bottom-boat.html":{"en":"tours/semi-submarine-and-glass-bottom-boat.html","de":"de/tours/semi-submarine-and-glass-bottom-boat.html","ru":"ru/tours/semi-submarine-and-glass-bottom-boat.html","fr":"fr/tours/semi-submarine-and-glass-bottom-boat.html","pl":"pl/tours/semi-submarine-and-glass-bottom-boat.html","it":"it/tours/semi-submarine-and-glass-bottom-boat.html","es":"es/tours/semi-submarine-and-glass-bottom-boat.html","ar":"ar/tours/semi-submarine-and-glass-bottom-boat.html","cs":"cs/tours/semi-submarine-and-glass-bottom-boat.html","tr":"tr/tours/semi-submarine-and-glass-bottom-boat.html"},"tours/special-dives.html":{"en":"tours/special-dives.html","de":"de/tours/special-dives.html","ru":"ru/tours/special-dives.html","fr":"fr/tours/special-dives.html","pl":"pl/tours/special-dives.html","it":"it/tours/special-dives.html","es":"es/tours/special-dives.html","ar":"ar/tours/special-dives.html","cs":"cs/tours/special-dives.html","tr":"tr/tours/special-dives.html"},"tours/spider-buggy-safari.html":{"en":"tours/spider-buggy-safari.html","de":"de/tours/spider-buggy-safari.html","ru":"ru/tours/spider-buggy-safari.html","fr":"fr/tours/spider-buggy-safari.html","pl":"pl/tours/spider-buggy-safari.html","it":"it/tours/spider-buggy-safari.html","es":"es/tours/spider-buggy-safari.html","ar":"ar/tours/spider-buggy-safari.html","cs":"cs/tours/spider-buggy-safari.html","tr":"tr/tours/spider-buggy-safari.html"},"tours/wreck-diver.html":{"en":"tours/wreck-diver.html","de":"de/tours/wreck-diver.html","ru":"ru/tours/wreck-diver.html","fr":"fr/tours/wreck-diver.html","pl":"pl/tours/wreck-diver.html","it":"it/tours/wreck-diver.html","es":"es/tours/wreck-diver.html","ar":"ar/tours/wreck-diver.html","cs":"cs/tours/wreck-diver.html","tr":"tr/tours/wreck-diver.html"},"tours/wreck-trips.html":{"en":"tours/wreck-trips.html","de":"de/tours/wreck-trips.html","ru":"ru/tours/wreck-trips.html","fr":"fr/tours/wreck-trips.html","pl":"pl/tours/wreck-trips.html","it":"it/tours/wreck-trips.html","es":"es/tours/wreck-trips.html","ar":"ar/tours/wreck-trips.html","cs":"cs/tours/wreck-trips.html","tr":"tr/tours/wreck-trips.html"},"guides/egyptian-arabic-airport-taxi.html":{"en":"guides/egyptian-arabic-airport-taxi.html","de":"de/guides/egyptian-arabic-airport-taxi.html","ru":"ru/guides/egyptian-arabic-airport-taxi.html","fr":"fr/guides/egyptian-arabic-airport-taxi.html","pl":"pl/guides/egyptian-arabic-airport-taxi.html","it":"it/guides/egyptian-arabic-airport-taxi.html","es":"es/guides/egyptian-arabic-airport-taxi.html","ar":"ar/guides/egyptian-arabic-airport-taxi.html","cs":"cs/guides/egyptian-arabic-airport-taxi.html","tr":"tr/guides/egyptian-arabic-airport-taxi.html"},"guides/egyptian-arabic-beach.html":{"en":"guides/egyptian-arabic-beach.html","de":"de/guides/egyptian-arabic-beach.html","ru":"ru/guides/egyptian-arabic-beach.html","fr":"fr/guides/egyptian-arabic-beach.html","pl":"pl/guides/egyptian-arabic-beach.html","it":"it/guides/egyptian-arabic-beach.html","es":"es/guides/egyptian-arabic-beach.html","ar":"ar/guides/egyptian-arabic-beach.html","cs":"cs/guides/egyptian-arabic-beach.html","tr":"tr/guides/egyptian-arabic-beach.html"},"guides/egyptian-arabic-directions.html":{"en":"guides/egyptian-arabic-directions.html","de":"de/guides/egyptian-arabic-directions.html","ru":"ru/guides/egyptian-arabic-directions.html","fr":"fr/guides/egyptian-arabic-directions.html","pl":"pl/guides/egyptian-arabic-directions.html","it":"it/guides/egyptian-arabic-directions.html","es":"es/guides/egyptian-arabic-directions.html","ar":"ar/guides/egyptian-arabic-directions.html","cs":"cs/guides/egyptian-arabic-directions.html","tr":"tr/guides/egyptian-arabic-directions.html"},"guides/egyptian-arabic-greetings.html":{"en":"guides/egyptian-arabic-greetings.html","de":"de/guides/egyptian-arabic-greetings.html","ru":"ru/guides/egyptian-arabic-greetings.html","fr":"fr/guides/egyptian-arabic-greetings.html","pl":"pl/guides/egyptian-arabic-greetings.html","it":"it/guides/egyptian-arabic-greetings.html","es":"es/guides/egyptian-arabic-greetings.html","ar":"ar/guides/egyptian-arabic-greetings.html","cs":"cs/guides/egyptian-arabic-greetings.html","tr":"tr/guides/egyptian-arabic-greetings.html"},"guides/egyptian-arabic-health-emergencies.html":{"en":"guides/egyptian-arabic-health-emergencies.html","de":"de/guides/egyptian-arabic-health-emergencies.html","ru":"ru/guides/egyptian-arabic-health-emergencies.html","fr":"fr/guides/egyptian-arabic-health-emergencies.html","pl":"pl/guides/egyptian-arabic-health-emergencies.html","it":"it/guides/egyptian-arabic-health-emergencies.html","es":"es/guides/egyptian-arabic-health-emergencies.html","ar":"ar/guides/egyptian-arabic-health-emergencies.html","cs":"cs/guides/egyptian-arabic-health-emergencies.html","tr":"tr/guides/egyptian-arabic-health-emergencies.html"},"guides/egyptian-arabic-hotel.html":{"en":"guides/egyptian-arabic-hotel.html","de":"de/guides/egyptian-arabic-hotel.html","ru":"ru/guides/egyptian-arabic-hotel.html","fr":"fr/guides/egyptian-arabic-hotel.html","pl":"pl/guides/egyptian-arabic-hotel.html","it":"it/guides/egyptian-arabic-hotel.html","es":"es/guides/egyptian-arabic-hotel.html","ar":"ar/guides/egyptian-arabic-hotel.html","cs":"cs/guides/egyptian-arabic-hotel.html","tr":"tr/guides/egyptian-arabic-hotel.html"},"guides/egyptian-arabic-numbers.html":{"en":"guides/egyptian-arabic-numbers.html","de":"de/guides/egyptian-arabic-numbers.html","ru":"ru/guides/egyptian-arabic-numbers.html","fr":"fr/guides/egyptian-arabic-numbers.html","pl":"pl/guides/egyptian-arabic-numbers.html","it":"it/guides/egyptian-arabic-numbers.html","es":"es/guides/egyptian-arabic-numbers.html","ar":"ar/guides/egyptian-arabic-numbers.html","cs":"cs/guides/egyptian-arabic-numbers.html","tr":"tr/guides/egyptian-arabic-numbers.html"},"guides/egyptian-arabic-restaurant.html":{"en":"guides/egyptian-arabic-restaurant.html","de":"de/guides/egyptian-arabic-restaurant.html","ru":"ru/guides/egyptian-arabic-restaurant.html","fr":"fr/guides/egyptian-arabic-restaurant.html","pl":"pl/guides/egyptian-arabic-restaurant.html","it":"it/guides/egyptian-arabic-restaurant.html","es":"es/guides/egyptian-arabic-restaurant.html","ar":"ar/guides/egyptian-arabic-restaurant.html","cs":"cs/guides/egyptian-arabic-restaurant.html","tr":"tr/guides/egyptian-arabic-restaurant.html"},"guides/egyptian-arabic-shopping.html":{"en":"guides/egyptian-arabic-shopping.html","de":"de/guides/egyptian-arabic-shopping.html","ru":"ru/guides/egyptian-arabic-shopping.html","fr":"fr/guides/egyptian-arabic-shopping.html","pl":"pl/guides/egyptian-arabic-shopping.html","it":"it/guides/egyptian-arabic-shopping.html","es":"es/guides/egyptian-arabic-shopping.html","ar":"ar/guides/egyptian-arabic-shopping.html","cs":"cs/guides/egyptian-arabic-shopping.html","tr":"tr/guides/egyptian-arabic-shopping.html"},"guides/hurghada-grocery-prices.html":{"en":"guides/hurghada-grocery-prices.html","de":"de/guides/hurghada-grocery-prices.html","ru":"ru/guides/hurghada-grocery-prices.html","fr":"fr/guides/hurghada-grocery-prices.html","pl":"pl/guides/hurghada-grocery-prices.html","it":"it/guides/hurghada-grocery-prices.html","es":"es/guides/hurghada-grocery-prices.html","ar":"ar/guides/hurghada-grocery-prices.html","cs":"cs/guides/hurghada-grocery-prices.html","tr":"tr/guides/hurghada-grocery-prices.html"},"guides/hurghada-pharmacy-prices.html":{"en":"guides/hurghada-pharmacy-prices.html","de":"de/guides/hurghada-pharmacy-prices.html","ru":"ru/guides/hurghada-pharmacy-prices.html","fr":"fr/guides/hurghada-pharmacy-prices.html","pl":"pl/guides/hurghada-pharmacy-prices.html","it":"it/guides/hurghada-pharmacy-prices.html","es":"es/guides/hurghada-pharmacy-prices.html","ar":"ar/guides/hurghada-pharmacy-prices.html","cs":"cs/guides/hurghada-pharmacy-prices.html","tr":"tr/guides/hurghada-pharmacy-prices.html"},"guides/hurghada-restaurant-prices.html":{"en":"guides/hurghada-restaurant-prices.html","de":"de/guides/hurghada-restaurant-prices.html","ru":"ru/guides/hurghada-restaurant-prices.html","fr":"fr/guides/hurghada-restaurant-prices.html","pl":"pl/guides/hurghada-restaurant-prices.html","it":"it/guides/hurghada-restaurant-prices.html","es":"es/guides/hurghada-restaurant-prices.html","ar":"ar/guides/hurghada-restaurant-prices.html","cs":"cs/guides/hurghada-restaurant-prices.html","tr":"tr/guides/hurghada-restaurant-prices.html"},"guides/hurghada-sim-and-snorkeling-prices.html":{"en":"guides/hurghada-sim-and-snorkeling-prices.html","de":"de/guides/hurghada-sim-and-snorkeling-prices.html","ru":"ru/guides/hurghada-sim-and-snorkeling-prices.html","fr":"fr/guides/hurghada-sim-and-snorkeling-prices.html","pl":"pl/guides/hurghada-sim-and-snorkeling-prices.html","it":"it/guides/hurghada-sim-and-snorkeling-prices.html","es":"es/guides/hurghada-sim-and-snorkeling-prices.html","ar":"ar/guides/hurghada-sim-and-snorkeling-prices.html","cs":"cs/guides/hurghada-sim-and-snorkeling-prices.html","tr":"tr/guides/hurghada-sim-and-snorkeling-prices.html"},"guides/hurghada-transport-prices.html":{"en":"guides/hurghada-transport-prices.html","de":"de/guides/hurghada-transport-prices.html","ru":"ru/guides/hurghada-transport-prices.html","fr":"fr/guides/hurghada-transport-prices.html","pl":"pl/guides/hurghada-transport-prices.html","it":"it/guides/hurghada-transport-prices.html","es":"es/guides/hurghada-transport-prices.html","ar":"ar/guides/hurghada-transport-prices.html","cs":"cs/guides/hurghada-transport-prices.html","tr":"tr/guides/hurghada-transport-prices.html"},"features/travel-wallet.html":{"en":"features/travel-wallet.html","de":"de/features/travel-wallet.html","ru":"ru/features/travel-wallet.html","fr":"fr/features/travel-wallet.html","pl":"pl/features/travel-wallet.html","it":"it/features/travel-wallet.html","es":"es/features/travel-wallet.html","ar":"ar/features/travel-wallet.html","cs":"cs/features/travel-wallet.html","tr":"tr/features/travel-wallet.html"},"features/stay-navigator.html":{"en":"features/stay-navigator.html","de":"de/features/stay-navigator.html","ru":"ru/features/stay-navigator.html","fr":"fr/features/stay-navigator.html","pl":"pl/features/stay-navigator.html","it":"it/features/stay-navigator.html","es":"es/features/stay-navigator.html","ar":"ar/features/stay-navigator.html","cs":"cs/features/stay-navigator.html","tr":"tr/features/stay-navigator.html"},"guides/hurghada-airport-arrival.html":{"en":"guides/hurghada-airport-arrival.html","de":"de/guides/hurghada-airport-arrival.html","ru":"ru/guides/hurghada-airport-arrival.html","fr":"fr/guides/hurghada-airport-arrival.html","pl":"pl/guides/hurghada-airport-arrival.html","it":"it/guides/hurghada-airport-arrival.html","es":"es/guides/hurghada-airport-arrival.html","ar":"ar/guides/hurghada-airport-arrival.html","cs":"cs/guides/hurghada-airport-arrival.html","tr":"tr/guides/hurghada-airport-arrival.html"},"guides/egypt-sim-esim-phone-registration.html":{"en":"guides/egypt-sim-esim-phone-registration.html","de":"de/guides/egypt-sim-esim-phone-registration.html","ru":"ru/guides/egypt-sim-esim-phone-registration.html","fr":"fr/guides/egypt-sim-esim-phone-registration.html","pl":"pl/guides/egypt-sim-esim-phone-registration.html","it":"it/guides/egypt-sim-esim-phone-registration.html","es":"es/guides/egypt-sim-esim-phone-registration.html","ar":"ar/guides/egypt-sim-esim-phone-registration.html","cs":"cs/guides/egypt-sim-esim-phone-registration.html","tr":"tr/guides/egypt-sim-esim-phone-registration.html"}}/* ATLANTIS_ROUTES_END */;
    /* ATLANTIS_HOTEL_ROUTES_BEGIN */
    for (const key of ["hotels/index.html","hotels/area-hurghada.html","hotels/area-ahyaa.html","hotels/area-gouna.html","hotels/area-sahl.html","hotels/area-makadi.html","hotels/area-soma.html","hotels/area-safaga.html","hotels/ali-pasha.html","hotels/ancient-sands.html","hotels/baron-palace-sahl-hasheesh.html","hotels/beach-albatros.html","hotels/captains-inn.html","hotels/casa-cook-el-gouna.html","hotels/club-paradisio.html","hotels/cooks-club-el-gouna.html","hotels/family-star-makadi.html","hotels/fanadir.html","hotels/fort-arabesque.html","hotels/golden-beach-resort.html","hotels/grand-waterworld-makadi.html","hotels/iberotel-makadi-beach.html","hotels/imperial-shams.html","hotels/jaz-aquamarine.html","hotels/jaz-aquaviva.html","hotels/jaz-bluemarine.html","hotels/jaz-casa-del-mar-resort.html","hotels/jaz-elite-asteria.html","hotels/jaz-elite-casa-del-mar-beach.html","hotels/jaz-elite-makadi.html","hotels/jaz-makadi-oasis.html","hotels/jaz-saraya-palms.html","hotels/jaz-makadi-saraya.html","hotels/jaz-makadi-star-spa.html","hotels/jaz-makadina.html","hotels/jaz-neo-ivory.html","hotels/jaz-soma-beach.html","hotels/kempinski-soma-bay.html","hotels/la-maison-bleue.html","hotels/meraki-hurghada.html","hotels/mosaique.html","hotels/movenpick-el-gouna.html","hotels/pickalbatros-alf-leila.html","hotels/pickalbatros-aqua-blu.html","hotels/pickalbatros-aqua-park.html","hotels/pickalbatros-aqua-vista.html","hotels/pickalbatros-blu-spa.html","hotels/pickalbatros-dana-beach.html","hotels/pickalbatros-jungle-aqua-park.html","hotels/pickalbatros-palace.html","hotels/pickalbatros-white-beach.html","hotels/robinson-soma-bay.html","hotels/shams-lodge.html","hotels/shams-safaga.html","hotels/sheraton-miramar.html","hotels/sheraton-soma-bay.html","hotels/siva-golden-bay-makadi.html","hotels/siva-grand-beach.html","hotels/steigenberger-aldau-beach.html","hotels/steigenberger-golf-el-gouna.html","hotels/steigenberger-makadi.html","hotels/steigenberger-pure-lifestyle.html","hotels/steigenberger-ras-soma.html","hotels/sultan-bey.html","hotels/sunrise-alma-bay.html","hotels/sunrise-aqua-joy.html","hotels/sunrise-crystal-bay.html","hotels/sunrise-garden-beach.html","hotels/sunrise-holidays.html","hotels/sunrise-juman-beach.html","hotels/sunrise-makadi-boutique.html","hotels/sunrise-mamlouk-palace.html","hotels/sunrise-royal-makadi.html","hotels/sunrise-solara.html","hotels/sunrise-tucana.html","hotels/the-breakers.html","hotels/cascades-soma-bay.html","hotels/the-chedi-el-gouna.html","hotels/grand-hotel-hurghada.html","hotels/grand-makadi.html","hotels/grand-palace.html","hotels/grand-resort-hurghada.html","hotels/makadi-palace.html","hotels/the-makadi-spa.html","hotels/three-corners-ocean-view.html","hotels/three-corners-rihana.html","hotels/three-corners-sunny-beach.html","hotels/turtles-inn.html"]) ROUTES[key]=Object.fromEntries(["en","de","ru","fr","pl","it","es","ar","cs","tr"].map(lang=>[lang,(lang==="en"?"":lang+"/")+key]));
    /* ATLANTIS_HOTEL_ROUTES_END */
    const byPath = new Map();
    for (const [key,variants] of Object.entries(ROUTES)) {
        for (const [lang,path] of Object.entries(variants)) byPath.set(path,{key,lang});
    }
    function sitePath(pathname) {
        if (!pathname.startsWith(BASE)) return null;
        let path;
        try { path = decodeURI(pathname.slice(BASE.length)); } catch (_) { return null; }
        if (!path) return "index.html";
        if (path.endsWith("/")) path += "index.html";
        return path;
    }
    function describe(path) {
        if (!path) return null;
        if (byPath.has(path)) return byPath.get(path);
        // Recover duplicated locale prefixes and nested feature-page links.
        const parts = path.split("/");
        let lang = "en";
        while (codes.has(parts[0])) { lang = parts.shift(); }
        let key = parts.join("/") || "index.html";
        if (ROUTES[key]) return {key,lang};
        // Only recover exact known page basenames, not arbitrary broken links.
        if (parts.length > 1 && ROUTES[parts[parts.length-1]]) {
            key = parts[parts.length-1];
            return {key,lang};
        }
        const featureIndex = parts.lastIndexOf("features");
        if (featureIndex >= 0 && ROUTES[parts.slice(featureIndex).join("/")]) {
            return {key:parts.slice(featureIndex).join("/"),lang};
        }
        return null;
    }
    const currentPath = sitePath(location.pathname);
    const current = describe(currentPath);
    const pathLang = current ? current.lang : (codes.has(currentPath?.split("/")[0]) ? currentPath.split("/")[0] : "en");
    // The URL, not a previous browser language, determines the current language.
    try { localStorage.setItem("atlantis_lang",pathLang); } catch (_) {}
    const urlFor = (path,search="",hash="") => new URL(BASE+path+search+hash,location.origin).href;
    function routeFor(key,lang) {
        const options = ROUTES[key];
        return options ? options[lang] || options.en || Object.values(options)[0] : null;
    }
    function languageTarget(lang) {
        return current && ROUTES[current.key]?.[lang]
          ? ROUTES[current.key][lang] : routeFor("index.html",lang);
    }
    function explicitLanguage(link) {
        const tag = (link.getAttribute("hreflang") || link.getAttribute("data-lang") || "").toLowerCase();
        if (codes.has(tag)) return tag;
        const label = (link.textContent || "").trim().toLowerCase();
        for (const [code,native] of LANGUAGES) {
            if (label === code || label === native.toLowerCase()) return code;
        }
        return null;
    }
    function rewriteLink(link) {
        const raw = link.getAttribute("href");
        if (!raw || /^(#|mailto:|tel:|javascript:|data:)/i.test(raw) || link.hasAttribute("download")) return;
        let target;
        try { target = new URL(raw,document.baseURI); } catch (_) { return; }
        if (target.origin !== location.origin || !/^https?:$/.test(target.protocol)) return;
        const path = sitePath(target.pathname);
        if (!path) return;
        const info = describe(path);
        if (!info) return; // No guessed destinations.
        const explicit = explicitLanguage(link);
        // Respect an existing explicit cross-language link, and otherwise keep the visitor's language.
        const lang = explicit || (info.lang !== "en" && info.lang !== pathLang && byPath.has(path) ? info.lang : pathLang);
        const route = routeFor(info.key,lang);
        if (!route) return;
        const next = urlFor(route,target.search,target.hash);
        if (target.href !== next) link.href = next;
    }
    function normalizeLinks() {
        document.querySelectorAll("a[href]").forEach(rewriteLink);
    }
    function syncSelector() {
        const select = document.getElementById("atlantisLanguageSelect");
        if (select && select.tagName === "SELECT") {
            for (const [code,name] of LANGUAGES) {
                let option = Array.from(select.options).find(o=>o.value.toLowerCase()===code);
                if (!option) {
                    option = document.createElement("option");
                    option.value=code;
                    option.textContent=code.toUpperCase();
                    select.appendChild(option);
                }
                option.title=name;
            }
            const selected=Array.from(select.options).find(o=>o.value.toLowerCase()===pathLang);
            if (selected) select.value=selected.value;
        }
        document.querySelectorAll(".lang-btn[data-lang]").forEach(button=>{
            const active=button.getAttribute("data-lang").toLowerCase()===pathLang;
            button.classList.toggle("active",active);
            button.setAttribute("aria-pressed",String(active));
        });
    }
    function sync() {
        try { localStorage.setItem("atlantis_lang",pathLang); } catch (_) {}
        document.documentElement.lang=pathLang;
        document.documentElement.dir=pathLang==="ar"?"rtl":"ltr";
        syncSelector();
        normalizeLinks();
    }
    const CONFIG = {logo:BASE+"assets/images/atlantis-logo-ui-144-v1.webp",transitionDelay:180,fadeDuration:450,background:"#0A1725",accent:"#C6A66B"};
    const styles=document.createElement("style");
    styles.textContent=`
      #atlantic-page-loader{position:fixed;inset:0;z-index:999999;display:flex;flex-direction:column;align-items:center;justify-content:center;background:radial-gradient(circle at center,#19344A 0%,#0A1725 55%,#07111C 100%);opacity:0;visibility:hidden;pointer-events:none;transition:opacity ${CONFIG.fadeDuration}ms ease,visibility ${CONFIG.fadeDuration}ms ease}
      #atlantic-page-loader.active{opacity:1;visibility:visible;pointer-events:all}
      #atlantic-page-loader .atlantic-loader-logo{width:clamp(115px,17vw,190px);height:auto;max-height:150px;object-fit:contain;filter:drop-shadow(0 8px 30px rgba(198,166,107,.16))}
      #atlantic-page-loader .atlantic-loader-line{width:110px;height:2px;margin-top:35px;overflow:hidden;position:relative;background:rgba(255,255,255,.12)}
      #atlantic-page-loader .atlantic-loader-line::after{content:"";position:absolute;top:0;left:-45%;width:45%;height:100%;background:${CONFIG.accent};animation:atlanticLoaderMove 1.2s ease-in-out infinite}
      #atlantic-page-loader .atlantic-loader-caption{margin-top:18px;color:rgba(255,255,255,.68);font-family:Arial,sans-serif;font-size:10px;font-weight:500;letter-spacing:3px;text-transform:uppercase}
      @keyframes atlanticLoaderMove{0%{left:-45%}100%{left:110%}}
      @media(prefers-reduced-motion:reduce){#atlantic-page-loader,#atlantic-page-loader *{animation-duration:.01ms!important;transition-duration:.01ms!important}}
    `;
    document.head.appendChild(styles);
    function createLoader(){
        if(!document.body||document.getElementById("atlantic-page-loader"))return;
        const node=document.createElement("div");
        node.id="atlantic-page-loader";
        node.setAttribute("aria-hidden","true");
        node.innerHTML=`<img class="atlantic-loader-logo" src="${CONFIG.logo}" alt="Atlantis Tours and Experiences"><div class="atlantic-loader-line"></div><div class="atlantic-loader-caption">Discover The Red Sea</div>`;
        document.body.appendChild(node);
    }
    function showLoader(){
        createLoader();
        const loader=document.getElementById("atlantic-page-loader");
        if (loader) {loader.classList.add("active");loader.setAttribute("aria-hidden","false");}
    }
    function hideLoader(){
        const loader=document.getElementById("atlantic-page-loader");
        if(loader){loader.classList.remove("active");loader.setAttribute("aria-hidden","true");}
    }
    let moving=false;
    function navigate(url) {
        if(moving)return;
        moving=true;showLoader();
        const reduced=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
        window.setTimeout(()=>location.assign(url),reduced?0:CONFIG.transitionDelay);
        // Do not leave the overlay stuck if the browser cancels navigation.
        window.setTimeout(()=>{moving=false;hideLoader();},3500);
    }
    function chooseLanguage(event,lang){
        if(!codes.has(lang))return;
        const target=languageTarget(lang);
        if(!target)return;
        // Explicit language selections take precedence over automatic device matching.
        try { localStorage.setItem("atlantis_language_choice_v1",lang); } catch (_) {}
        try { sessionStorage.setItem("atlantis_language_choice_v1",lang); } catch (_) {}
        event.preventDefault();event.stopImmediatePropagation();
        if(lang===pathLang){syncSelector();return;}
        try{localStorage.setItem("atlantis_lang",lang);}catch(_){}
        const equivalent=current && ROUTES[current.key]?.[lang];
        navigate(urlFor(target,equivalent?location.search:"",equivalent?location.hash:""));
    }
    // Capture phase prevents legacy in-place translation from overriding the real URL switch.
    document.addEventListener("change",event=>{
        if(event.target?.id==="atlantisLanguageSelect")chooseLanguage(event,String(event.target.value).toLowerCase());
    },true);
    document.addEventListener("click",event=>{
        if(!(event.target instanceof Element)||event.defaultPrevented||event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
        const button=event.target.closest(".lang-btn[data-lang]");
        if(button){chooseLanguage(event,button.getAttribute("data-lang").toLowerCase());return;}
        const link=event.target.closest("a[href]");
        if(link)rewriteLink(link);
    },true);
    document.addEventListener("click",event=>{
        if(!(event.target instanceof Element)||event.defaultPrevented||event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
        const link=event.target.closest("a[href]");
        if(!link||link.target&&link.target!=="_self"||link.hasAttribute("download"))return;
        const raw=link.getAttribute("href");
        if(!raw||/^(#|mailto:|tel:|javascript:|data:)/i.test(raw))return;
        let target;
        try{target=new URL(raw,document.baseURI);}catch(_){return;}
        if(target.origin!==location.origin||!target.pathname.startsWith(BASE))return;
        if(target.pathname===location.pathname&&target.search===location.search)return;
        // Only animate actual document navigation, not media or downloadable assets.
        if(!target.pathname.endsWith(".html")&&!target.pathname.endsWith("/"))return;
        event.preventDefault();navigate(target.href);
    },false);
    function initialize(){createLoader();sync();}
    if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",initialize,{once:true});
    else initialize();
    window.addEventListener("pageshow",()=>{moving=false;hideLoader();sync();});
})();


/* Atlantis Analytics — Google Analytics 4 (shared across website languages/pages). */
;(function () {
  "use strict";
  if (window.__ATLANTIS_GA4_LOADED__) return;
  window.__ATLANTIS_GA4_LOADED__ = true;
  var measurementId = "G-YDRN4NZWJR";
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.gtag("js", new Date());
  window.gtag("config", measurementId);
  var analyticsScript = document.createElement("script");
  analyticsScript.async = true;
  analyticsScript.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(measurementId);
  (document.head || document.documentElement).appendChild(analyticsScript);
})();

/* Atlantis interaction analytics V1 — intent only; no form values or WhatsApp message content. */
;(function installAtlantisEvents(window, document, location) {
  "use strict";
  if (window.__ATLANTIS_EVENTS_V1__) return;
  window.__ATLANTIS_EVENTS_V1__ = true;
  const root = "/";
  const pagePath = location.pathname;
  const route = pagePath.startsWith(root) ? pagePath.slice(root.length).replace(/^(?:de|ru|fr|pl|it|es|ar|cs|tr)\//, "") : "";
  const pageType = /^tours\/[^/]+\.html$/.test(route) ? "tour" : route === "booking.html" ? "booking" : route === "stories.html" ? "stories" : route === "all-tours.html" ? "catalog" : /^(?:index\.html)?$/.test(route) ? "home" : "other";
  const lang = /^(en|de|ru|fr|pl|it|es|ar|cs|tr)$/.test(document.documentElement.lang) ? document.documentElement.lang : "en";
  function emit(name) {
    if (window.navigator && (window.navigator.globalPrivacyControl === true || window.navigator.doNotTrack === "1")) return;
    if (typeof window.gtag !== "function") return;
    try { window.gtag("event", name, { atl_page_type: pageType, atl_language: lang, page_location: location.origin + pagePath, transport_type: "beacon" }); } catch (_) {}
  }
  function bookingForm(form) {
    return !!form && (form.id === "bookingForm" || (pageType === "tour" && form.tagName === "FORM"));
  }
  const started = new WeakSet();
  function start(event) {
    const form = event.target && event.target.form;
    if (!bookingForm(form) || started.has(form)) return;
    started.add(form);
    emit("atl_booking_start");
  }
  document.addEventListener("input", start, true);
  document.addEventListener("change", start, true);
  document.addEventListener("submit", function (event) {
    const form = event.target;
    if (!bookingForm(form) || !form.checkValidity()) return;
    emit("atl_booking_submit_intent");
  }, true);
  document.addEventListener("click", function (event) {
    const target = event.target;
    const link = target && typeof target.closest === "function" ? target.closest("a[href]") : null;
    if (!link) return;
    // HTMLAnchorElement exposes the resolved URL without reading or sending message text.
    if (link.protocol === "whatsapp:" || (link.protocol === "https:" && /^(?:wa\.me|(?:api|web)\.whatsapp\.com)$/.test(link.hostname))) { emit("atl_whatsapp_click"); return; }
    if (link.origin !== location.origin || !link.pathname.startsWith(root)) return;
    const dest = link.pathname.slice(root.length).replace(/^(?:de|ru|fr|pl|it|es|ar|cs|tr)\//, "");
    if (dest === "booking.html" && pageType !== "booking") emit("atl_booking_open");
    else if (/^tours\/[^/]+\.html$/.test(dest)) emit("atl_tour_open");
    else if (dest === "stories.html" && pageType !== "stories") emit("atl_story_open");
  }, true);
})(window, document, location);

/* Official Atlantis contact network */
(function(){if(window.__ATLANTIS_CONTACT_NETWORK__||document.getElementById("atl-contact-network-loader"))return;const s=document.createElement("script");s.id="atl-contact-network-loader";const cur=document.currentScript;s.src=cur&&cur.src?new URL("atlantis-contact-links.js",cur.src).href:"/js/atlantis-contact-links.js";s.async=true;document.head.appendChild(s);})();
