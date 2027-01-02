(() => {
  "use strict";
  function setup() {
    const shell = document.querySelector("[data-atl-shell]");
    const source = shell?.querySelector(".atl-brand-row > .atl-plan-tools");
    if (!source) return;
    const row = shell.querySelector(".atl-compact-actions");
    const menu = row?.querySelector(".atl-menu-toggle");
    let mobile;
    if (row && menu) {
      mobile = source.cloneNode(true);
      mobile.classList.add("atl-plan-tools-mobile");
      mobile.removeAttribute("id");
      row.append(mobile);
      shell.classList.add("atl-tools-ready");
      mobile.addEventListener("toggle", () => {
        if (mobile.open && menu.getAttribute("aria-expanded") === "true") menu.click();
      });
      menu.addEventListener("click", () => { if (menu.getAttribute("aria-expanded") === "true") mobile.open = false; });
    }
    const instances = [source, mobile].filter(Boolean);
    function openAnchoredTools() {
      if (window.location.hash !== "#digital-tools") return;
      const current = instances.find(control => control.getClientRects().length);
      if (current) current.open = true;
    }
    window.addEventListener("hashchange", openAnchoredTools);
    openAnchoredTools();
    document.addEventListener("click", event => {
      for (const control of instances) if (control.open && !control.contains(event.target)) control.open = false;
    });
    shell.addEventListener("keydown", event => {
      if (event.key !== "Escape") return;
      const current = instances.find(control => control.open && control.getClientRects().length);
      if (!current) return;
      current.open = false;
      current.querySelector("summary")?.focus();
    });
  }
  if (document.readyState !== "complete") document.addEventListener("DOMContentLoaded", setup, {once:true});
  else setup();
})();

/* Atlantis home services: photo-first, lazy, localized, one compact preview at a time. */
;(() => {
  "use strict";
  const TEXT = {"en":["Discover Egypt with Atlantis","We help you plan your holiday and explore hotels, Nile cruises, excursions, diving and snorkeling, private transfers and tailored travel plans, with handy digital tools in one place.","Choose a service","Swipe for more","Close","Choose an item to view its full details.","Photo credits","Explore places along the Nile and request a cruise plan. Ship programmes, dates and prices are subject to operator confirmation.","Request a full cruise programme",["Hotels","Excursions","Nile cruises","Diving & snorkeling","Transfers","Design your holiday","Travel wallet","Hurghada prices","Learn Egyptian Arabic","Travel tools"],["View all hotels","View all excursions","Explore cultural excursions","All diving trips","All transfers","Plan your holiday","Open travel wallet","Full Hurghada price guide","All Egyptian words & phrases","All travel tools","All snorkeling trips"],["Orange Bay","Luxor day trip","Cairo & pyramids","Desert safari","Private boat trips","Luxor","Aswan","Abu Simbel","Reef snorkeling","Abu Dabbab Bay","Daily diving","Intro diving","Wreck diving","Private car","Minivan","Minibus","Compare transfer routes","Plan your transfer","Choose hotel & dates","Explore excursions","Budget guide","Stay navigator","Request a tailored trip","Add an expense","Currency converter","Budget","Split a bill","Use offline","Water & drinks","Local meals","Fruit & vegetables","Local transport","Excursion price list","Greetings & conversation","Restaurant phrases","Hotel phrases","Airport & taxi phrases","Shopping & bargaining","Hurghada weather & sea","Hurghada markets","Airport arrival guide","SIM & eSIM guide","Atlantis Companion"],["Hurghada","Makadi Bay","Abu Soma","El Dahar"],"1–3 passengers","4–8 passengers","9–15 passengers"],"ar":["اكتشف مصر مع أتلانتس","نساعدك في تخطيط إجازتك واختيار الفنادق والنايل كروز والرحلات وتجارب الغوص والسنوركلينج والانتقالات الخاصة وبرامج السفر المصممة حسب رغبتك، مع أدواتك الرقمية في مكان واحد.","اختر الخدمة اللي تهمك","اسحب للمزيد","إغلاق","اختار اللي يناسبك عشان تشوف كل تفاصيله.","مصادر الصور","استكشف وجهات على امتداد النيل واطلب برنامج كروز. تفاصيل المراكب والمواعيد والأسعار حسب تأكيد الشركات المشغلة.","اطلب برنامج كروز كامل",["الفنادق","الرحلات","النايل كروز","غوص وسنوركلينج","الانتقالات","صمّم إجازتك","محفظتك","أسعار الغردقة","اتعلّم كلمات مصرية","أدوات السفر"],["عرض كل الفنادق","عرض كل الرحلات","استكشف الرحلات الثقافية","عرض كل رحلات الغوص","عرض كل الانتقالات","صمّم إجازتك","افتح محفظتك","عرض دليل أسعار الغردقة","عرض كل الكلمات والعبارات","عرض كل أدوات السفر","عرض كل رحلات السنوركلينج"],["أورنج باي","رحلة الأقصر","القاهرة والأهرامات","سفاري الصحراء","رحلات المراكب الخاصة","الأقصر","أسوان","أبو سمبل","سنوركلينج الشعاب المرجانية","أبو دباب","الغوص اليومي","تجربة الغوص","غوص حطام السفن","سيارة خاصة","ميني فان","ميني باص","قارن مسارات الانتقالات","خطط لانتقالاتك","اختار الفندق والتواريخ","استكشف الرحلات","دليل الميزانية والأسعار","دليل إقامتك","اطلب برنامج سفر خاص","سجّل مصروفًا","تحويل العملات","الميزانية","تقسيم الفاتورة","استخدام بدون إنترنت","المياه والمشروبات","الأكل المحلي","الفاكهة والخضار","المواصلات المحلية","قائمة أسعار الرحلات","التحية والكلام اليومي","كلمات المطاعم","كلمات الفندق","المطار والتاكسي","التسوّق والفصال","الطقس والبحر في الغردقة","أسواق الغردقة","دليل الوصول للمطار","شرائح SIM وeSIM","مساعد أتلانتس"],["الغردقة","مكادي باي","أبو سوما","الدهار"],"١–٣ أفراد","٤–٨ أفراد","٩–١٥ فردًا"],"de":["Entdecke Ägypten mit Atlantis","Wir helfen dir bei der Urlaubsplanung: Hotels, Nilkreuzfahrten, Ausflüge, Tauchen und Schnorcheln, private Transfers und individuelle Reiseprogramme mit digitalen Reisehelfern an einem Ort.","Wähle deinen Bereich","Wischen für mehr","Schließen","Wähle ein Angebot für alle Details.","Bildnachweise","Entdecke Ziele am Nil und frage ein Kreuzfahrtprogramm an. Schiffe, Termine und Preise müssen vom Anbieter bestätigt werden.","Komplettes Nilkreuzfahrtprogramm anfragen",["Hotels","Ausflüge","Nilkreuzfahrten","Tauchen & Schnorcheln","Transfers","Urlaub planen","Reise-Wallet","Hurghada-Preise","Ägyptisch-Arabisch lernen","Reisehelfer"],["Alle Hotels ansehen","Alle Ausflüge ansehen","Kulturausflüge entdecken","Alle Tauchausflüge","Alle Transfers","Urlaub planen","Reise-Wallet öffnen","Zum Hurghada-Preisguide","Alle Wörter und Redewendungen","Alle Reisehelfer","Alle Schnorchelausflüge"],["Orange Bay","Luxor-Tagesausflug","Kairo & Pyramiden","Wüstensafari","Private Bootstouren","Luxor","Assuan","Abu Simbel","Riffschnorcheln","Abu Dabbab","Tauchausflüge","Schnuppertauchen","Wracktauchen","Privatwagen","Minivan","Minibus","Transferrouten vergleichen","Transfer planen","Hotel & Reisedaten wählen","Ausflüge entdecken","Budget-Ratgeber","Aufenthaltsplaner","Individuelle Reise anfragen","Ausgabe erfassen","Währungsrechner","Budget","Rechnung teilen","Offline nutzen","Wasser & Getränke","Lokale Gerichte","Obst & Gemüse","Nahverkehr","Preisliste für Ausflüge","Begrüßung & Alltag","Restaurant-Wörter","Hotel-Wörter","Flughafen & Taxi","Einkaufen & Handeln","Wetter & Meer in Hurghada","Märkte in Hurghada","Ankunft am Flughafen","SIM- und eSIM-Ratgeber","Atlantis Companion"],["Hurghada","Makadi Bay","Abu Soma","El Dahar"],"1–3 Personen","4–8 Personen","9–15 Personen"],"fr":["Découvrez l’Égypte avec Atlantis","Nous vous aidons à préparer vos vacances : hôtels, croisières sur le Nil, excursions, plongée et snorkeling, transferts privés et séjours sur mesure, avec des outils pratiques au même endroit.","Choisissez un service","Balayez pour voir plus","Fermer","Sélectionnez une option pour voir tous les détails.","Crédits photos","Découvrez les sites du Nil et demandez un programme de croisière. Bateaux, dates et tarifs à confirmer par les opérateurs.","Demander un programme complet",["Hôtels","Excursions","Croisières sur le Nil","Plongée & snorkeling","Transferts","Créer vos vacances","Carnet de voyage","Prix à Hurghada","Apprendre l’arabe égyptien","Outils de voyage"],["Voir tous les hôtels","Voir toutes les excursions","Explorer les visites culturelles","Toutes les plongées","Tous les transferts","Créer vos vacances","Ouvrir le carnet","Guide des prix à Hurghada","Tous les mots et expressions","Tous les outils de voyage","Tout le snorkeling"],["Orange Bay","Excursion à Louxor","Le Caire et les pyramides","Safari dans le désert","Sorties en bateau privé","Louxor","Assouan","Abou Simbel","Snorkeling sur les récifs","Abu Dabbab","Plongée à la journée","Baptême de plongée","Plongée sur épaves","Voiture privée","Minivan","Minibus","Comparer les trajets","Planifier un transfert","Choisir hôtel et dates","Explorer les excursions","Guide du budget","Guide de séjour","Demander un séjour sur mesure","Ajouter une dépense","Convertisseur de devises","Budget","Partager une addition","Utiliser hors connexion","Eau et boissons","Repas locaux","Fruits et légumes","Transports locaux","Tarifs des excursions","Salutations et conversation","Expressions au restaurant","Expressions à l’hôtel","Aéroport et taxi","Achats et marchandage","Météo et mer à Hurghada","Marchés de Hurghada","Guide d’arrivée à l’aéroport","Guide SIM et eSIM","Atlantis Companion"],["Hurghada","Makadi Bay","Abu Soma","El Dahar"],"1–3 personnes","4–8 personnes","9–15 personnes"],"es":["Descubre Egipto con Atlantis","Te ayudamos a planificar tus vacaciones y explorar hoteles, cruceros por el Nilo, excursiones, buceo y snorkel, traslados privados y viajes a medida, con herramientas digitales en un solo lugar.","Elige un servicio","Desliza para ver más","Cerrar","Elige una opción para ver todos los detalles.","Créditos de fotos","Explora destinos del Nilo y solicita un programa de crucero. Barcos, fechas y precios sujetos a confirmación del operador.","Solicitar un programa completo",["Hoteles","Excursiones","Cruceros por el Nilo","Buceo y snorkel","Traslados","Diseña tus vacaciones","Cartera de viaje","Precios en Hurghada","Aprende árabe egipcio","Herramientas de viaje"],["Ver todos los hoteles","Ver todas las excursiones","Explorar excursiones culturales","Todas las salidas de buceo","Todos los traslados","Diseña tus vacaciones","Abrir cartera de viaje","Guía completa de precios","Todas las palabras y frases","Todas las herramientas de viaje","Todas las salidas de snorkel"],["Orange Bay","Excursión a Lúxor","El Cairo y las pirámides","Safari por el desierto","Paseos en barco privado","Lúxor","Asuán","Abu Simbel","Snorkel en arrecifes","Abu Dabbab","Buceo de día","Bautismo de buceo","Buceo en pecios","Coche privado","Minivan","Minibús","Comparar rutas","Planificar traslado","Elegir hotel y fechas","Explorar excursiones","Guía de presupuesto","Guía de estancia","Solicitar viaje a medida","Añadir un gasto","Conversor de moneda","Presupuesto","Dividir la cuenta","Uso sin conexión","Agua y bebidas","Comidas locales","Frutas y verduras","Transporte local","Lista de precios de excursiones","Saludos y conversación","Frases de restaurante","Frases de hotel","Aeropuerto y taxi","Compras y regateo","Clima y mar en Hurghada","Mercados de Hurghada","Guía de llegada al aeropuerto","Guía SIM y eSIM","Atlantis Companion"],["Hurghada","Makadi Bay","Abu Soma","El Dahar"],"1–3 personas","4–8 personas","9–15 personas"],"it":["Scopri l’Egitto con Atlantis","Ti aiutiamo a organizzare le vacanze: hotel, crociere sul Nilo, escursioni, immersioni e snorkeling, trasferimenti privati e viaggi su misura, con strumenti digitali in un unico posto.","Scegli un servizio","Scorri per vedere altro","Chiudi","Scegli un’opzione per vedere tutti i dettagli.","Crediti fotografici","Esplora le località lungo il Nilo e richiedi un programma di crociera. Navi, date e prezzi da confermare con gli operatori.","Richiedi un programma completo",["Hotel","Escursioni","Crociere sul Nilo","Immersioni e snorkeling","Trasferimenti","Crea la tua vacanza","Portafoglio viaggio","Prezzi a Hurghada","Impara l’arabo egiziano","Strumenti di viaggio"],["Tutti gli hotel","Tutte le escursioni","Scopri le escursioni culturali","Tutte le immersioni","Tutti i trasferimenti","Crea la tua vacanza","Apri il portafoglio","Guida ai prezzi di Hurghada","Tutte le parole e frasi","Tutti gli strumenti di viaggio","Tutto lo snorkeling"],["Orange Bay","Escursione a Luxor","Il Cairo e le piramidi","Safari nel deserto","Gite in barca privata","Luxor","Assuan","Abu Simbel","Snorkeling alla barriera","Abu Dabbab","Immersioni giornaliere","Prima immersione","Immersioni sui relitti","Auto privata","Minivan","Minibus","Confronta i percorsi","Pianifica un trasferimento","Scegli hotel e date","Scopri le escursioni","Guida al budget","Guida al soggiorno","Richiedi un viaggio su misura","Aggiungi una spesa","Convertitore valuta","Budget","Dividi il conto","Usa offline","Acqua e bevande","Piatti locali","Frutta e verdura","Trasporti locali","Listino delle escursioni","Saluti e conversazione","Frasi al ristorante","Frasi in hotel","Aeroporto e taxi","Acquisti e trattative","Meteo e mare a Hurghada","Mercati di Hurghada","Guida all’arrivo in aeroporto","Guida SIM ed eSIM","Atlantis Companion"],["Hurghada","Makadi Bay","Abu Soma","El Dahar"],"1–3 persone","4–8 persone","9–15 persone"],"ru":["Откройте Египет с Atlantis","Поможем спланировать отдых: отели, круизы по Нилу, экскурсии, дайвинг и снорклинг, индивидуальные трансферы и программы по вашим пожеланиям, а также удобные цифровые инструменты.","Выберите раздел","Листайте дальше","Закрыть","Выберите вариант, чтобы открыть подробности.","Источники фото","Познакомьтесь с местами на Ниле и запросите программу круиза. Суда, даты и цены требуют подтверждения оператора.","Запросить программу круиза",["Отели","Экскурсии","Круизы по Нилу","Дайвинг и снорклинг","Трансферы","План отдыха","Дорожный кошелёк","Цены в Хургаде","Египетский арабский","Инструменты путешествия"],["Все отели","Все экскурсии","Культурные экскурсии","Все дайвинг-туры","Все трансферы","Спланировать отдых","Открыть кошелёк","Полный путеводитель по ценам","Все слова и фразы","Все инструменты путешествия","Все туры со снорклингом"],["Orange Bay","Экскурсия в Луксор","Каир и пирамиды","Сафари в пустыне","Частные морские прогулки","Луксор","Асуан","Абу-Симбел","Снорклинг на рифах","Абу-Даббаб","Дневной дайвинг","Пробное погружение","Дайвинг на затонувших судах","Легковой автомобиль","Минивэн","Микроавтобус","Сравнить маршруты","Планировать трансфер","Выбрать отель и даты","Смотреть экскурсии","Путеводитель по бюджету","Гид по проживанию","Запросить индивидуальный тур","Добавить расход","Конвертер валют","Бюджет","Разделить счёт","Работа офлайн","Вода и напитки","Местные блюда","Фрукты и овощи","Городской транспорт","Цены на экскурсии","Приветствия и общение","Фразы в ресторане","Фразы в отеле","Аэропорт и такси","Покупки и торг","Погода и море в Хургаде","Рынки Хургады","Прибытие в аэропорт","Гид по SIM и eSIM","Atlantis Companion"],["Хургада","Макади-Бей","Абу-Сома","Эль-Дахар"],"1–3 человека","4–8 человек","9–15 человек"],"pl":["Odkryj Egipt z Atlantis","Pomożemy zaplanować wakacje: hotele, rejsy po Nilu, wycieczki, nurkowanie i snorkeling, prywatne transfery i wyjazdy na miarę, z praktycznymi narzędziami w jednym miejscu.","Wybierz usługę","Przesuń, aby zobaczyć więcej","Zamknij","Wybierz opcję, aby poznać szczegóły.","Źródła zdjęć","Poznaj miejsca nad Nilem i zapytaj o program rejsu. Statki, terminy i ceny wymagają potwierdzenia operatora.","Zapytaj o pełny program rejsu",["Hotele","Wycieczki","Rejsy po Nilu","Nurkowanie i snorkeling","Transfery","Zaplanuj wakacje","Portfel podróży","Ceny w Hurghadzie","Ucz się egipskiego arabskiego","Narzędzia podróży"],["Zobacz wszystkie hotele","Zobacz wszystkie wycieczki","Wycieczki kulturalne","Wszystkie wyjazdy nurkowe","Wszystkie transfery","Zaplanuj wakacje","Otwórz portfel","Pełny przewodnik po cenach","Wszystkie słowa i zwroty","Wszystkie narzędzia podróży","Wszystkie wyjazdy na snorkeling"],["Orange Bay","Wycieczka do Luksoru","Kair i piramidy","Safari na pustyni","Prywatne rejsy","Luksor","Asuan","Abu Simbel","Snorkeling na rafach","Abu Dabbab","Nurkowanie dzienne","Pierwsze nurkowanie","Nurkowanie wrakowe","Prywatny samochód","Minivan","Minibus","Porównaj trasy","Zaplanuj transfer","Wybierz hotel i daty","Odkryj wycieczki","Przewodnik po budżecie","Przewodnik po pobycie","Zapytaj o wyjazd na miarę","Dodaj wydatek","Przelicznik walut","Budżet","Podziel rachunek","Używaj offline","Woda i napoje","Lokalne posiłki","Owoce i warzywa","Transport lokalny","Cennik wycieczek","Powitania i rozmowa","Zwroty w restauracji","Zwroty w hotelu","Lotnisko i taxi","Zakupy i targowanie","Pogoda i morze w Hurghadzie","Targi w Hurghadzie","Przewodnik po lotnisku","Przewodnik SIM i eSIM","Atlantis Companion"],["Hurghada","Makadi Bay","Abu Soma","El Dahar"],"1–3 osoby","4–8 osób","9–15 osób"],"cs":["Objevte Egypt s Atlantis","Pomůžeme vám naplánovat dovolenou: hotely, plavby po Nilu, výlety, potápění a šnorchlování, soukromé transfery a cesty podle vašich přání, s praktickými digitálními nástroji na jednom místě.","Vyberte službu","Posuňte pro více","Zavřít","Vyberte možnost a zobrazte podrobnosti.","Zdroje fotografií","Poznejte místa podél Nilu a požádejte o program plavby. Lodě, termíny a ceny musí potvrdit provozovatel.","Vyžádat úplný program plavby",["Hotely","Výlety","Plavby po Nilu","Potápění a šnorchlování","Transfery","Naplánujte dovolenou","Cestovní peněženka","Ceny v Hurghadě","Naučte se egyptskou arabštinu","Cestovní nástroje"],["Zobrazit všechny hotely","Zobrazit všechny výlety","Kulturní výlety","Všechny potápěčské výlety","Všechny transfery","Naplánovat dovolenou","Otevřít peněženku","Úplný průvodce cenami","Všechna slova a fráze","Všechny cestovní nástroje","Všechny výlety se šnorchlováním"],["Orange Bay","Výlet do Luxoru","Káhira a pyramidy","Pouštní safari","Soukromé plavby","Luxor","Asuán","Abú Simbel","Šnorchlování na útesech","Abu Dabbab","Denní potápění","První ponor","Potápění k vrakům","Soukromý vůz","Minivan","Minibus","Porovnat trasy","Naplánovat transfer","Vybrat hotel a termín","Prozkoumat výlety","Průvodce rozpočtem","Průvodce pobytem","Požádat o cestu na míru","Přidat výdaj","Převodník měn","Rozpočet","Rozdělit účet","Používat offline","Voda a nápoje","Místní jídla","Ovoce a zelenina","Místní doprava","Ceník výletů","Pozdravy a konverzace","Fráze v restauraci","Fráze v hotelu","Letiště a taxi","Nakupování a smlouvání","Počasí a moře v Hurghadě","Trhy v Hurghadě","Průvodce příletem na letiště","Průvodce SIM a eSIM","Atlantis Companion"],["Hurghada","Makadi Bay","Abu Soma","El Dahar"],"1–3 osoby","4–8 osob","9–15 osob"],"tr":["Atlantis ile Mısır’ı keşfedin","Tatilinizi planlamanıza yardımcı oluyoruz: oteller, Nil gezileri, turlar, dalış ve şnorkelle yüzme, özel transferler ve size özel seyahat planları; tüm dijital araçlar bir arada.","Bir hizmet seçin","Daha fazlası için kaydırın","Kapat","Tüm ayrıntıları görmek için bir seçenek belirleyin.","Fotoğraf kaynakları","Nil boyunca gezilecek yerleri keşfedin ve bir gemi turu programı isteyin. Gemiler, tarihler ve fiyatlar operatör onayına bağlıdır.","Tam Nil turu programı isteyin",["Oteller","Turlar","Nil gemi turları","Dalış ve şnorkel","Transferler","Tatilini planla","Seyahat cüzdanı","Hurgada fiyatları","Mısır Arapçası öğrenin","Seyahat araçları"],["Tüm oteller","Tüm turlar","Kültür turlarını keşfet","Tüm dalış turları","Tüm transferler","Tatili planla","Cüzdanı aç","Tam Hurgada fiyat rehberi","Tüm kelimeler ve ifadeler","Tüm seyahat araçları","Tüm şnorkel turları"],["Orange Bay","Luksor günübirlik turu","Kahire ve piramitler","Çöl safarisi","Özel tekne gezileri","Luksor","Asvan","Ebu Simbel","Resiflerde şnorkel","Abu Dabbab","Günlük dalış","Tanıtım dalışı","Batık dalışı","Özel araç","Minivan","Minibüs","Transfer rotalarını karşılaştır","Transferini planla","Otel ve tarih seç","Turları keşfet","Bütçe rehberi","Konaklama rehberi","Özel seyahat iste","Harcama ekle","Döviz çevirici","Bütçe","Hesabı böl","Çevrimdışı kullan","Su ve içecekler","Yerel yemekler","Meyve ve sebze","Yerel ulaşım","Tur fiyat listesi","Selamlaşma ve sohbet","Restoran ifadeleri","Otel ifadeleri","Havalimanı ve taksi","Alışveriş ve pazarlık","Hurgada hava ve deniz durumu","Hurgada pazarları","Havalimanı varış rehberi","SIM ve eSIM rehberi","Atlantis Companion"],["Hurgada","Makadi Bay","Abu Soma","El Dahar"],"1–3 kişi","4–8 kişi","9–15 kişi"]};
  const A="/assets/images/";
  const images={
    hotel:A+"hotels/sea-star-beau-rivage-official-overview.webp",
    trips:A+"tour-covers/giza-pyramids.webp",
    nile:"/tours/nile-mayfair-01.webp",
    dive:A+"atlantis-abu-dabbab-480-v1.webp",
    transfer:A+"atlantis-hrg-airport-commons.jpg"
  };
  const hotelPhotos=[
    ["Sea Star Beau Rivage","sea-star-beau-rivage",0,images.hotel],
    ["Stella Beach Resort","stella-beach-makadi",1,A+"hotels/stella-beach-makadi-official-overview.webp"],
    ["Prima Life Makadi","prima-life-makadi",1,A+"hotels/prima-life-makadi-official-overview.webp"],
    ["Shams Prestige Abu Soma","shams-prestige-abu-soma",2,A+"hotels/shams-prestige-abu-soma-official-overview.webp"],
    ["New Geisum Resort","new-geisum-resort",3,A+"hotels/new-geisum-resort-official-overview.webp"]
  ];
  const item=(n,path,img,sub=null)=>({n,path,img,sub});
  const tour=(n,id,img)=>item(n,"tours/"+id+".html",img);
  const travel=[
    tour(0,"orange-bay",A+"IMG-20261117-WA0013(1).jpg"),
    tour(1,"luxor-day-trip",A+"trip-covers/luxor-cover.webp"),
    tour(2,"cairo-day-trip",images.trips),
    tour(3,"quad-bike-safari",A+"trip-galleries/quad-abdel-samie.webp"),
    tour(4,"private-boat---yacht-trips",A+"tour-covers/private-boat---yacht-trips.webp")
  ];
  const nile=[
    tour(5,"luxor-day-trip",A+"trip-covers/luxor-cover.webp"),
    tour(6,"aswan-trip",images.nile),
    tour(7,"abu-simbel",A+"trip-galleries/abu-simbel-main.webp")
  ];
  const dives=[
    tour(8,"reef-snorkeling",A+"trip-galleries/reef-hurghada-snorkel.webp"),
    tour(9,"abu-dabbab-bay",images.dive),
    tour(10,"daily-diving",A+"daily-diving.webp"),
    tour(11,"intro-diving",A+"intro-diving.webp"),
    tour(12,"wreck-trips",A+"trip-galleries/wreck-salem-structure.webp")
  ];
  const transferPath="tours/airport-and-private-transfers.html";
  const transfers=[
    item(13,transferPath+"#tr-planner","@car",13),
    item(14,transferPath+"#tr-planner","@van",14),
    item(15,transferPath+"#tr-planner","@bus",15),
    item(16,transferPath+"#tr-prices",images.transfer),
    item(17,transferPath+"#tr-planner","@plan")
  ];
  const planning=[
    item(18,"hotels/index.html#ht-plan",images.hotel),
    item(19,"all-tours.html?category=all#experiences",images.trips),
    item(20,"hurghada-price-guide.html","@wallet"),
    item(21,"features/stay-navigator.html","@plan"),
    item(22,"booking.html","@plan")
  ];
  const wallet=[
    item(23,"features/travel-wallet.html#expenses","@wallet"),
    item(24,"features/travel-wallet.html#converter","@coin"),
    item(25,"features/travel-wallet.html#budget","@plan"),
    item(26,"features/travel-wallet.html#split","@coin"),
    item(27,"features/travel-wallet.html#wallet-offline","@phone")
  ];
  const priceGuide="hurghada-price-guide.html";
  const prices=[
    item(28,priceGuide+"#heading-drinks","@coin"),
    item(29,priceGuide+"#heading-meals","@food"),
    item(30,priceGuide+"#heading-produce","@food"),
    item(31,priceGuide+"#heading-city","@car"),
    item(32,"price-list.html","@plan")
  ];
  const phrases=[
    item(33,"guides/egyptian-arabic-greetings.html","@words"),
    item(34,"guides/egyptian-arabic-restaurant.html","@food"),
    item(35,"guides/egyptian-arabic-hotel.html",images.hotel),
    item(36,"guides/egyptian-arabic-airport-taxi.html",images.transfer),
    item(37,"guides/egyptian-arabic-shopping.html","@coin")
  ];
  const tools=[
    item(38,"features/hurghada-live.html","@sun"),
    item(39,"hurghada-market.html","@food"),
    item(40,"guides/hurghada-airport-arrival.html",images.transfer),
    item(41,"guides/egypt-sim-esim-phone-registration.html","@phone"),
    item(42,"atlantis-companion.html","@words")
  ];
  const definitions=[
    {cover:images.hotel,more:"hotels/index.html"},
    {cover:images.trips,entries:travel,more:"all-tours.html?category=all#experiences"},
    // No cruise ship catalogue has yet been published. Offer verified destination
    // pages and a genuine programme enquiry, not fictional ships, schedules or rates.
    {cover:images.nile,entries:nile,more:"all-tours.html?category=culture#experiences",inquiry:"booking.html"},
    {cover:images.dive,entries:dives,more:"all-tours.html?category=diving#experiences",extra:"all-tours.html?category=snorkeling#experiences"},
    {cover:images.transfer,entries:transfers,more:transferPath},
    {cover:"@plan",entries:planning,more:"booking.html"},
    {cover:"@wallet",entries:wallet,more:"features/travel-wallet.html"},
    {cover:"@coin",entries:prices,more:priceGuide},
    {cover:"@words",entries:phrases,more:"features/pocket-guide.html"},
    {cover:"@phone",entries:tools,more:"index.html#digital-tools"}
  ];
  const CSS=`
#atl-home-services{--as-bg:#f6f4e9;--as-ink:#123a49;--as-muted:#456775;--as-panel:#eaf1eb;--as-card:#fff;--as-line:#b6c9c7;--as-accent:#176b67;--as-action:#176b67;--as-art:#e4eeeb;position:relative;isolation:isolate;background:var(--as-bg);color:var(--as-ink);padding:clamp(24px,4vw,50px) 0;line-height:1.55}
html[data-atl-home-appearance="night"] #atl-home-services{--as-bg:#0c2633;--as-ink:#f6efe2;--as-muted:#c5d8dc;--as-panel:#153744;--as-card:#102f3d;--as-line:#537783;--as-accent:#edc77d;--as-action:#176b67;--as-art:#dce8e3}
#atl-home-services *{box-sizing:border-box}
#atl-home-services .as-wrap{width:min(95%,1400px);margin-inline:auto;min-width:0}
#atl-home-services .as-heading{font-size:clamp(1.55rem,3vw,2.65rem);line-height:1.2;font-weight:850;color:var(--as-ink);margin:0 0 .5rem}
#atl-home-services .as-intro{font-size:clamp(.98rem,1.65vw,1.15rem);max-width:82ch;margin:0 0 1.1rem;color:var(--as-ink);line-height:1.75}
#atl-home-services .as-label-row{display:flex;justify-content:space-between;align-items:center;gap:12px;margin:0 0 10px}
#atl-home-services .as-label{font-size:clamp(1.08rem,2vw,1.45rem);font-weight:800;color:var(--as-ink)}
#atl-home-services .as-swipe{display:block;color:var(--as-muted);font-size:.83rem}
#atl-home-services .as-rail-controls{display:flex;align-items:center;gap:8px;flex-shrink:0}
#atl-home-services .as-rail-nav{appearance:none;width:40px;height:40px;display:grid;place-items:center;border-radius:9px;border:1px solid var(--as-line);background:var(--as-card);color:var(--as-ink);font-weight:800;font-size:1.25rem;cursor:pointer}
#atl-home-services .as-rail-nav:focus-visible{outline:3px solid var(--as-accent);outline-offset:2px}
@media(max-width:620px){#atl-home-services .as-rail-controls{gap:5px}#atl-home-services .as-rail-nav{width:36px;height:38px}#atl-home-services .as-swipe{font-size:.71rem}}
#atl-home-services .as-rail{list-style:none;display:grid;grid-auto-flow:column;grid-auto-columns:clamp(145px,calc((100% - 54px)/7),205px);grid-auto-rows:1fr;gap:9px;padding:3px 3px 11px;margin:0;min-width:0;overflow-x:auto;overscroll-behavior-inline:contain;scroll-snap-type:inline proximity;scrollbar-width:thin}
#atl-home-services .as-rail>li{min-width:0;scroll-snap-align:start}
#atl-home-services .as-service,#atl-home-services .as-item{appearance:none;margin:0;width:100%;min-width:0;overflow:hidden;border:1px solid var(--as-line);border-radius:15px;background:var(--as-card);color:var(--as-ink);padding:7px;cursor:pointer;text-decoration:none;display:flex;flex-direction:column;align-items:stretch;text-align:center;height:100%;font:inherit;font-weight:750;transition:border-color .15s,box-shadow .15s}
#atl-home-services .as-service:hover,#atl-home-services .as-item:hover{border-color:var(--as-accent)}
#atl-home-services .as-service[aria-expanded="true"]{outline:2px solid var(--as-accent);outline-offset:-2px;border-color:var(--as-accent)}
#atl-home-services :is(.as-service,.as-item,.as-more,.as-close,.as-rail):focus-visible{outline:3px solid var(--as-accent);outline-offset:2px}
#atl-home-services .as-picture{aspect-ratio:3/2;width:100%;border-radius:10px;background:var(--as-art);overflow:hidden;display:flex;align-items:center;justify-content:center;position:relative}
#atl-home-services .as-picture img{display:block;width:100%;height:100%;object-fit:contain;object-position:center;background:var(--as-art);border-radius:0;filter:none}
#atl-home-services .as-picture svg{width:70%;height:85%;display:block}
#atl-home-services .as-service-title{font-size:clamp(.8rem,1.1vw,1rem);line-height:1.35;display:flex;align-items:center;justify-content:center;flex:1;min-height:3.4rem;padding:7px 1px 2px;overflow-wrap:anywhere}
#atl-home-services .as-panel{margin:12px 0 0;border:1px solid var(--as-line);background:var(--as-panel);border-radius:18px;padding:clamp(12px,2.3vw,25px);scroll-margin-top:100px}
#atl-home-services .as-panel[hidden]{display:none!important}
#atl-home-services .as-panel-head{display:flex;justify-content:space-between;align-items:center;gap:12px;margin:0 0 5px}
#atl-home-services .as-panel-head h3{font-size:clamp(1.25rem,2.6vw,1.7rem);font-weight:850;color:var(--as-ink);margin:0}
#atl-home-services .as-close{appearance:none;border:1px solid var(--as-line);border-radius:12px;padding:6px 11px;background:var(--as-card);color:var(--as-ink);cursor:pointer;font:inherit;min-height:44px;font-weight:700}
#atl-home-services .as-panel-desc{margin:0 0 14px;color:var(--as-muted);line-height:1.65;font-size:.94rem}
#atl-home-services .as-items{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));grid-auto-rows:1fr;gap:12px;list-style:none;margin:0;padding:0;min-width:0}
#atl-home-services .as-item{align-items:stretch;text-align:start;min-height:0}
#atl-home-services .as-item-title{padding:9px 5px 4px;min-height:calc(2.7em + 13px);line-height:1.35;font-size:clamp(.85rem,1.15vw,1.02rem);overflow-wrap:anywhere;font-weight:800}
#atl-home-services .as-item-sub{margin-top:auto;padding:0 5px 6px;font-size:.83rem;color:var(--as-muted);font-weight:500}
#atl-home-services .as-panel-actions{display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-start;margin-top:16px}
#atl-home-services .as-more{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:10px 19px;border:1px solid var(--as-action);border-radius:11px;background:var(--as-action);color:#fff;text-align:center;text-decoration:none;font-weight:800;font-size:.94rem;line-height:1.25}
#atl-home-services .as-secondary{color:var(--as-ink);background:var(--as-card);border:1px solid var(--as-line)}
#atl-home-services .as-credits{margin:11px 0 0;color:var(--as-muted);font-size:.72rem;line-height:1.55}
#atl-home-services .as-credits a{color:inherit;text-decoration:underline;text-underline-offset:2px}
@media(max-width:1100px){#atl-home-services .as-rail{grid-template-columns:none;grid-auto-flow:column;grid-auto-columns:clamp(135px,26vw,190px);overflow-x:auto;overscroll-behavior-inline:contain;scroll-snap-type:inline proximity;scrollbar-width:thin}#atl-home-services .as-rail>li{scroll-snap-align:start;min-width:0}#atl-home-services .as-swipe{display:block}#atl-home-services .as-items{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media(max-width:620px){#atl-home-services .as-wrap{width:94%}#atl-home-services .as-rail{grid-auto-columns:clamp(125px,41vw,165px);gap:8px}#atl-home-services .as-items{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}#atl-home-services .as-items>li:last-child:nth-child(odd){grid-column:1/-1;width:calc((100% - 9px)/2);justify-self:center}#atl-home-services .as-panel-actions>.as-more{flex:1 1 100%}#atl-home-services .as-service-title{font-size:.82rem;min-height:3.4rem}#atl-home-services .as-item-title{font-size:.9rem}}
@media(prefers-reduced-motion:reduce){#atl-home-services .as-service,#atl-home-services .as-item{transition:none}}

/* Homepage only: existing accessible menu is collapsed on all screen sizes.
   Retain every navigation link and the original Travel Tools disclosure. */
html.atl-home-page .atl-shell.atl-compact-ready:not(.atl-nav-open) > :is(.atl-quick,.atl-menu){display:none!important}
html.atl-home-page .atl-shell.atl-compact-ready .atl-compact-actions > a:not(.atl-mobile-book):not(.atl-mobile-wa){display:none!important}
@media(min-width:701px){
 html.atl-home-page .atl-shell.atl-compact-ready{display:flex;flex-direction:column}
 html.atl-home-page .atl-shell.atl-compact-ready .atl-brand-row{order:0}
 html.atl-home-page .atl-shell.atl-compact-ready .atl-compact-actions{order:1;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;width:min(94%,540px);margin-inline:auto;padding:0 0 10px}
 html.atl-home-page .atl-shell.atl-compact-ready .atl-compact-actions > :is(a,button){min-width:0;min-height:44px;border:1px solid var(--atl-border);border-radius:8px;background:var(--atl-panel2);color:var(--atl-text);font:700 13px/1.25 Manrope,Arial,sans-serif;display:flex;justify-content:center;align-items:center;text-align:center;padding:6px 10px;cursor:pointer;overflow-wrap:anywhere}
 html.atl-home-page .atl-shell.atl-compact-ready .atl-compact-actions .atl-mobile-book{background:#dfb35e;color:#092432;border-color:#dfb35e;font-weight:800}
 html.atl-home-page .atl-shell.atl-compact-ready .atl-compact-actions .atl-mobile-wa{background:#11683e;color:#fff;border-color:#68ba8c}
 html.atl-home-page .atl-shell.atl-compact-ready .atl-quick{order:2}
 html.atl-home-page .atl-shell.atl-compact-ready .atl-menu{order:3}
 html.atl-home-page .atl-shell.atl-compact-ready.atl-nav-open>.atl-menu{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px!important}
 html.atl-home-page .atl-shell.atl-compact-ready.atl-nav-open>.atl-menu>a{min-height:44px;display:flex;align-items:center;justify-content:center;text-align:center;border:1px solid var(--atl-border);border-radius:8px;padding:8px}
 html.atl-home-page .atl-shell.atl-compact-ready.atl-nav-open>.atl-quick{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
}
@media(max-width:700px){
 html.atl-home-page .atl-shell.atl-compact-ready.atl-tools-ready .atl-compact-actions{grid-template-columns:repeat(4,minmax(0,1fr))}
 html.atl-home-page .atl-shell.atl-compact-ready.atl-tools-ready .atl-compact-actions > :is(a,.atl-menu-toggle,.atl-plan-tools-mobile){grid-column:auto}
}
@media(max-width:480px){
 html.atl-home-page .atl-shell.atl-compact-ready.atl-tools-ready .atl-compact-actions{grid-template-columns:repeat(2,minmax(0,1fr))}
}
`;
  const el=(tag,cls,text)=>{let n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n;};
  const svgPaths={
    plan:'<rect x="32" y="12" width="96" height="96" rx="14" fill="#fff" stroke="#176b67" stroke-width="5"/><path d="M50 36v48" stroke="#d9a94e" stroke-width="3"/><rect x="44" y="30" width="12" height="12" rx="3" fill="#176b67"/><rect x="44" y="54" width="12" height="12" rx="3" fill="#176b67"/><rect x="44" y="78" width="12" height="12" rx="3" fill="#176b67"/><path d="M68 36h42M68 60h42M68 84h42" stroke="#a9c6c0" stroke-width="8" stroke-linecap="round"/>',
    wallet:'<rect x="25" y="34" width="110" height="66" rx="12" fill="#185b64"/><rect x="38" y="18" width="78" height="42" rx="8" fill="#d9a94e"/><rect x="25" y="45" width="110" height="55" rx="12" fill="#176b67"/><rect x="103" y="62" width="40" height="24" rx="8" fill="#c8e1db"/><circle cx="115" cy="74" r="4" fill="#176b67"/>',
    car:'<path d="M18 79V60l15-9 13-26h66l17 26 13 9v19z" fill="#176b67"/><path d="m48 30-10 24h79l-13-24z" fill="#d1e7e5"/><circle cx="46" cy="82" r="13" fill="#103440"/><circle cx="116" cy="82" r="13" fill="#103440"/>',
    van:'<path d="M14 78V35h102l27 24v19z" fill="#176b67"/><path d="M23 42h30v21H23zm41 0h40v21H64zm50 0 20 19h-20z" fill="#d1e7e5"/><circle cx="40" cy="80" r="12" fill="#103440"/><circle cx="119" cy="80" r="12" fill="#103440"/>',
    bus:'<rect x="12" y="24" width="136" height="59" rx="10" fill="#176b67"/><path d="M22 34h26v22H22zm34 0h26v22H56zm34 0h26v22H90zm34 0h14v22h-14z" fill="#d1e7e5"/><circle cx="40" cy="83" r="12" fill="#103440"/><circle cx="125" cy="83" r="12" fill="#103440"/>',
    coin:'<circle cx="58" cy="56" r="29" fill="#d9a94e"/><circle cx="105" cy="70" r="29" fill="#176b67"/><path d="m38 56 9 9 18-20m28 27 7 7 15-17" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>',
    words:'<path d="M13 18h94a12 12 0 0 1 12 12v39a12 12 0 0 1-12 12H47L24 100V81H13A12 12 0 0 1 1 69V30A12 12 0 0 1 13 18" fill="#176b67" transform="translate(12 0)"/><path d="M44 37h54M44 49h38M44 61h46" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M112 82l22 16V59" fill="none" stroke="#d9a94e" stroke-width="5" stroke-linecap="round"/>',
    food:'<circle cx="80" cy="60" r="44" fill="#fff" stroke="#176b67" stroke-width="5"/><circle cx="80" cy="60" r="25" fill="#dce8e3" stroke="#d9a94e" stroke-width="4"/><path d="M18 26v69M10 26v26h16V26M139 25v70m0-70c-13 15-13 32 0 35" stroke="#176b67" stroke-width="4" fill="none" stroke-linecap="round"/>',
    sun:'<circle cx="80" cy="38" r="17" fill="#d9a94e"/><path d="M80 10v10M80 56v10M52 38h10M98 38h10M59 17l8 8m26 26 8 8m0-42-8 8M67 51l-8 8" stroke="#d9a94e" stroke-width="4" stroke-linecap="round"/><path d="M14 83q18-14 36 0t36 0 36 0 24 0M14 100q18-14 36 0t36 0 36 0 24 0" fill="none" stroke="#176b67" stroke-width="6" stroke-linecap="round"/>',
    phone:'<rect x="50" y="12" width="60" height="98" rx="12" fill="#fff" stroke="#176b67" stroke-width="5"/><path d="M60 30h40M65 87h30" stroke="#a9c6c0" stroke-width="5" stroke-linecap="round"/><path d="m65 60 10 10 20-24" stroke="#176b67" stroke-width="6" fill="none" stroke-linecap="round"/>'
  };
  function setupServices(){
    const hero=document.getElementById("atlantis-brand-entrance");
    if(!hero||!document.documentElement.classList.contains("atl-home-page")||document.getElementById("atl-home-services"))return;
    const lang=(document.documentElement.lang||"en").split("-")[0];
    const key=Object.prototype.hasOwnProperty.call(TEXT,lang)?lang:"en", t=TEXT[key];
    const prefix=key==="en"?"/":"/"+key+"/", path=p=>p.startsWith("/")?p:prefix+p;
    const style=el("style");style.id="atl-home-services-css";style.textContent=CSS;document.head.append(style);
    const root=el("section");root.id="atl-home-services";root.setAttribute("aria-labelledby","atl-services-title");
    const wrap=el("div","as-wrap"),heading=el("h2","as-heading",t[0]);heading.id="atl-services-title";
    wrap.append(heading,el("p","as-intro",t[1]));
    const lr=el("div","as-label-row");
    const rail=el("ul","as-rail");rail.id="atl-service-rail";rail.tabIndex=0;rail.setAttribute("aria-label",t[2]);
    const navNames={en:["Previous services","Next services"],ar:["الخدمات السابقة","الخدمات التالية"],de:["Vorherige Services","Weitere Services"],fr:["Services précédents","Services suivants"],es:["Servicios anteriores","Servicios siguientes"],it:["Servizi precedenti","Servizi successivi"],ru:["Предыдущие услуги","Следующие услуги"],pl:["Poprzednie usługi","Następne usługi"],cs:["Předchozí služby","Další služby"],tr:["Önceki hizmetler","Sonraki hizmetler"]};
    const controls=el("div","as-rail-controls"),rtl=document.documentElement.dir==="rtl";
    const previous=el("button","as-rail-nav",rtl?"›":"‹"),next=el("button","as-rail-nav",rtl?"‹":"›");
    for(const [i,b] of [previous,next].entries()){b.type="button";b.setAttribute("aria-label",navNames[key][i]);b.setAttribute("aria-controls",rail.id);}
    const shift=forward=>rail.scrollBy({left:(forward===!rtl?1:-1)*Math.max(145,rail.clientWidth*.75),behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});
    previous.addEventListener("click",()=>shift(false));next.addEventListener("click",()=>shift(true));
    controls.append(el("span","as-swipe",t[3]),previous,next);
    lr.append(el("h3","as-label",t[2]),controls);wrap.append(lr);
    const panel=el("section","as-panel");panel.id="atl-service-preview";panel.hidden=true;panel.setAttribute("aria-labelledby","atl-service-preview-title");
    const credits=el("p","as-credits");
    const cred=el("a",null,t[6]);cred.href="/photo-credits.html";
    const airport=el("a",null,"HRG: M.M. Minderhoud / Wikimedia Commons (CC BY-SA 3.0)");airport.href="/"+(key==="en"?"":key+"/")+transferPath+"#tr-photo-credit";
    const hotelCredit={en:"Official hotel photos",ar:"الصور من المعارض الرسمية للفنادق",de:"Offizielle Hotelbilder",fr:"Photos officielles des hôtels",es:"Fotos oficiales de los hoteles",it:"Foto ufficiali degli hotel",ru:"Официальные фотографии отелей",pl:"Oficjalne zdjęcia hoteli",cs:"Oficiální fotografie hotelů",tr:"Resmî otel fotoğrafları"};
    credits.append(document.createTextNode(hotelCredit[key]+" · "),cred,document.createTextNode(" · "),airport);
    let active=null;
    let observer=null;
    if("IntersectionObserver" in window)observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){const i=entry.target;if(i.dataset.asSrc){i.src=i.dataset.asSrc;delete i.dataset.asSrc;}observer.unobserve(i);}}},{rootMargin:"80px"});
    function pic(src){
      const box=el("div","as-picture");
      if(src[0]==="@"){
        const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");svg.setAttribute("viewBox","0 0 160 120");svg.setAttribute("aria-hidden","true");svg.setAttribute("focusable","false");svg.innerHTML=svgPaths[src.slice(1)]||svgPaths.plan;box.append(svg);
      }else{
        const img=el("img");img.alt="";img.width=480;img.height=320;img.loading="lazy";img.decoding="async";img.setAttribute("fetchpriority","low");if(observer){img.dataset.asSrc=src;observer.observe(img);}else img.src=src;
        img.addEventListener("error",()=>{img.remove();},{once:true});box.append(img);
      }
      return box;
    }
    const buttons=definitions.map((d,i)=>{
      const li=el("li"),b=el("button","as-service");b.type="button";b.dataset.asService=String(i);b.setAttribute("aria-controls",panel.id);b.setAttribute("aria-expanded","false");
      b.append(pic(d.cover),el("span","as-service-title",t[9][i]));li.append(b);rail.append(li);
      b.addEventListener("click",()=>toggle(i));return b;
    });
    function linkButton(label,to,secondary=false){const a=el("a","as-more"+(secondary?" as-secondary":""),label);a.href=path(to);return a;}
    function clear(){
      if(observer)panel.querySelectorAll("img").forEach(img=>observer.unobserve(img));
      panel.replaceChildren();
    }
    function close(restore=false){
      if(active===null)return;
      const b=buttons[active];b.setAttribute("aria-expanded","false");active=null;clear();panel.hidden=true;if(restore)b.focus({preventScroll:true});
    }
    function toggle(idx){
      if(active===idx){close(true);return;}
      if(active!==null)buttons[active].setAttribute("aria-expanded","false");
      clear();active=idx;buttons[idx].setAttribute("aria-expanded","true");
      const d=definitions[idx], head=el("div","as-panel-head"),title=el("h3",null,t[9][idx]);title.id="atl-service-preview-title";
      const x=el("button","as-close",t[4]);x.type="button";x.addEventListener("click",()=>close(true));head.append(title,x);
      panel.append(head,el("p","as-panel-desc",idx===2?t[7]:t[5]));
      const list=el("ul","as-items");
      const entries=idx===0?hotelPhotos.map(([name,id,area,img])=>({title:name,path:"hotels/"+id+".html",img,desc:t[12][area]})):idx===2?["mayfair","mayflower","esplanade"].map(n=>({title:"M.S. "+n[0].toUpperCase()+n.slice(1),path:"/tours/nile-"+n+"-"+key+".html",img:"/tours/nile-"+n+"-01.webp"})):d.entries.map(v=>({title:t[11][v.n],path:v.path,img:v.img,desc:v.sub===null?null:t[v.sub]}));
      for(const v of entries.slice(0,5)){
        const li=el("li"),a=el("a","as-item");a.href=path(v.path);
        const label=el("span","as-item-title",v.title);if(idx===0)label.dir="auto";
        a.append(pic(v.img),label);if(v.desc)a.append(el("span","as-item-sub",v.desc));li.append(a);list.append(li);
      }
      panel.append(list);
      const actions=el("div","as-panel-actions");
      function requestHere(value,fallback){const a=linkButton(t[8],fallback);a.addEventListener("click",event=>{if(event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;const form=document.querySelector("#atl-quick-book form[data-atl-inline]");if(!form)return;event.preventDefault();form.dispatchEvent(new CustomEvent("atl:quick-choice",{detail:value}));});return a;}
      if(idx===2)actions.append(requestHere("Nile cruise enquiry",d.inquiry));
      else if(idx===0)actions.append(requestHere("Hotel enquiry","booking.html?tour=Hotel+enquiry"));
      else if(d.inquiry)actions.append(linkButton(t[8],d.inquiry));
      const shipsLabel={en:"View all Nile cruises",ar:"عرض كل مراكب النايل كروز",de:"Alle Nilkreuzfahrten",fr:"Toutes les croisières",es:"Todos los cruceros",it:"Tutte le crociere",ru:"Все круизы",pl:"Wszystkie rejsy",cs:"Všechny plavby",tr:"Tüm Nil turları"};if(idx===5){const plan=requestHere("Tailor-made itinerary enquiry",d.more);plan.textContent=t[10][idx];actions.append(plan);}
      else actions.append(linkButton(idx===2?shipsLabel[key]:t[10][idx],idx===2?"/tours/nile-cruises-"+key+".html":d.more,idx===0||!!d.inquiry));
      if(d.extra)actions.append(linkButton(t[10][10],d.extra,true));
      panel.append(actions);panel.hidden=false;
      // Do not jump the visitor if the preview is already visible. When needed,
      // the preview begins directly beneath the service rail.
      requestAnimationFrame(()=>{const top=panel.getBoundingClientRect().top;if(top>window.innerHeight-70)panel.scrollIntoView({block:"start",behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});});
    }
    root.addEventListener("keydown",e=>{if(e.key==="Escape"&&active!==null){e.preventDefault();close(true);}});
    wrap.append(rail,panel,credits);root.append(wrap);
    hero.insertAdjacentElement("afterend",root);
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",setupServices,{once:true});else setupServices();
})();
/* Atlantis site guide: on-device search of current public Atlantis pages.
   No API key, request to LLM, personal-data collection or CAPTCHA bypass.
   The existing protected general-AI mode remains available separately. */
;(() => {
"use strict";
const lang=(document.documentElement.lang||"en").split("-")[0];
const texts={
en:["Ask Atlantis · travel guide","Answers from the Atlantis website, without sending your message to an AI provider. Prices and bookings are subject to confirmation.","Source","General AI (optional, limited)","Searching published information…","I couldn't find a reliable answer on our site yet. Ask us directly; we won't guess.","For a hotel quote, please tell us your dates, adults and children's ages. Availability and final prices must be confirmed.","See the full travel services","Ask Atlantis on WhatsApp","Tour details","Published starting prices only. Please confirm availability, inclusions and any extras before booking.","Hotel information from our published profile; please confirm your exact stay and offer.","Please type your question first.","Our travel guide is here to help. Ask about a trip, a hotel's name, airport transfer, diving, prices, or a cruise.","No confirmed cruise prices or availability yet. We can help prepare a personalised Nile cruise enquiry.","Tell us your preferred date, hotel, number of adults and children's ages, and which experience interests you."],
ar:["اسأل أتلانتس · دليل السفر","أجيبك من المعلومات المنشورة على موقع أتلانتس، دون إرسال سؤالك لخدمة ذكاء اصطناعي خارجية. الأسعار والحجوزات تحتاج تأكيد.","المصدر","الذكاء الاصطناعي العام (اختياري ومحدود)","بدور في معلومات الموقع…","ملقتش إجابة مؤكدة في الموقع للسؤال ده. اسألنا مباشرة، مش هخمن لك معلومات.","لسعر الفندق، ابعت الوصول والمغادرة وعدد الكبار وأعمار الأطفال. السعر النهائي والتوفر لازم يتأكدوا.","شوف كل خدمات أتلانتس","اسأل أتلانتس على واتساب","تفاصيل الرحلة","دي أسعار استرشادية منشورة. لازم نأكد التوافر والمشمول وأي رسوم إضافية قبل الحجز.","دي تفاصيل الفندق المنشورة عندنا؛ أكد الباقة وتفاصيل إقامتك قبل الحجز.","اكتب سؤالك الأول.","أهلاً! اسألني عن رحلة، اسم فندق، الانتقالات، الغوص، الأسعار أو النايل كروز.","أسعار وتوفر النايل كروز لسه محتاجين تأكيد. نقدر نجهز لك استفسار ببرنامج مناسب.","قول لنا التاريخ والفندق وعدد الكبار وأعمار الأطفال والخدمة اللي حابب تحجزها."],
de:["Atlantis fragen · Reiseführer","Antworten direkt von unserer Website, ohne die Frage an einen KI-Dienst zu senden. Preise und Buchungen werden bestätigt.","Quelle","Allgemeine KI (optional, begrenzt)","Website-Informationen suchen…","Dazu finde ich keine verlässliche Antwort auf unserer Website. Frag unser Team direkt; wir raten nicht.","Für ein Hotelangebot brauchen wir An-/Abreise, Erwachsene und Alter der Kinder. Preis und Verfügbarkeit bestätigen lassen.","Alle Reiseangebote","Atlantis per WhatsApp fragen","Ausflugsdetails","Veröffentlichte Richtpreise. Verfügbarkeit, Leistungen und Extras vor Buchung bestätigen lassen.","Angaben aus unserem Hotelprofil; bitte das konkrete Angebot bestätigen lassen.","Bitte zuerst eine Frage eingeben.","Hallo! Frag nach Ausflügen, Hotels, Transfer, Tauchen, Preisen oder Nilkreuzfahrten.","Preise und Verfügbarkeit von Nilkreuzfahrten müssen bestätigt werden. Wir helfen gern mit einer individuellen Anfrage.","Bitte Datum, Hotel, Anzahl der Erwachsenen, Kinderalter und gewünschte Leistung nennen."],
fr:["Demandez à Atlantis · guide de voyage","Réponses issues de notre site, sans transmettre votre question à un service d’IA. Prix et réservations à confirmer.","Source","IA générale (optionnelle, limitée)","Recherche sur le site…","Je ne trouve pas de réponse fiable sur notre site. Contactez notre équipe : nous ne devinons pas.","Pour un devis hôtel, indiquez les dates, adultes et âges des enfants. Prix et disponibilité à confirmer.","Tous les services","Demander sur WhatsApp","Détails de l’excursion","Tarifs indicatifs publiés. Faites confirmer disponibilité, prestations et suppléments.","Informations de notre fiche hôtel ; confirmez votre séjour et offre.","Saisissez votre question.","Bonjour ! Posez une question sur nos excursions, hôtels, transferts, plongée, prix ou croisières.","Prix et disponibilité des croisières à confirmer. Nous pouvons préparer une demande personnalisée.","Indiquez la date, l’hôtel, les adultes, l’âge des enfants et l’activité souhaitée."],
es:["Pregunta a Atlantis · guía de viaje","Respuestas de nuestra web, sin enviar tu consulta a un servicio de IA. Precios y reservas sujetos a confirmación.","Fuente","IA general (opcional, limitada)","Buscando información publicada…","No encuentro una respuesta fiable en nuestra web. Contacta con el equipo; no inventamos datos.","Para un presupuesto de hotel, indica fechas, adultos y edades de los niños. Precio y disponibilidad por confirmar.","Todos los servicios","Preguntar por WhatsApp","Detalles de la excursión","Precios orientativos publicados. Confirma disponibilidad, servicios y extras antes de reservar.","Información de nuestra ficha del hotel; confirma la estancia y oferta exactas.","Escribe tu pregunta.","¡Hola! Pregunta por excursiones, hoteles, traslados, buceo, precios o cruceros.","Precios y disponibilidad de cruceros por confirmar. Podemos preparar una consulta personalizada.","Indica fecha, hotel, adultos, edades de los niños y servicio deseado."],
it:["Chiedi ad Atlantis · guida di viaggio","Risposte dal nostro sito, senza inviare la domanda a un servizio IA. Prezzi e prenotazioni da confermare.","Fonte","IA generale (opzionale, limitata)","Ricerca delle informazioni…","Non trovo una risposta affidabile sul sito. Contatta il nostro team; non inventiamo dati.","Per un preventivo hotel, indica date, adulti ed età dei bambini. Prezzo e disponibilità da confermare.","Tutti i servizi","Chiedi su WhatsApp","Dettagli dell’escursione","Prezzi indicativi pubblicati. Conferma disponibilità, inclusioni ed extra prima di prenotare.","Informazioni dalla scheda hotel; conferma soggiorno e offerta.","Scrivi prima la domanda.","Ciao! Chiedi di escursioni, hotel, trasferimenti, immersioni, prezzi o crociere.","Prezzi e disponibilità delle crociere da confermare. Possiamo preparare una richiesta personalizzata.","Indica data, hotel, adulti, età dei bambini e servizio desiderato."],
pl:["Zapytaj Atlantis · przewodnik","Odpowiedzi z naszej strony, bez wysyłania pytania do usługi AI. Ceny i rezerwacje wymagają potwierdzenia.","Źródło","Ogólna AI (opcjonalna, ograniczona)","Szukam na stronie…","Nie znajduję pewnej odpowiedzi na stronie. Zapytaj zespół; nie zgadujemy.","Aby wycenić hotel, podaj daty, dorosłych i wiek dzieci. Cenę i dostępność trzeba potwierdzić.","Wszystkie usługi","Zapytaj na WhatsAppie","Szczegóły wycieczki","Opublikowane ceny orientacyjne. Potwierdź dostępność, zakres i dodatkowe opłaty.","Informacje z profilu hotelu; potwierdź konkretny pobyt i ofertę.","Najpierw wpisz pytanie.","Cześć! Zapytaj o wycieczki, hotele, transfer, nurkowanie, ceny lub rejsy.","Ceny i dostępność rejsów wymagają potwierdzenia. Możemy przygotować indywidualne zapytanie.","Podaj datę, hotel, dorosłych, wiek dzieci i usługę."],
cs:["Zeptejte se Atlantis · průvodce","Odpovědi z našeho webu bez odeslání dotazu AI službě. Ceny a rezervace je třeba potvrdit.","Zdroj","Obecná AI (volitelná, omezená)","Hledám na webu…","Na webu nenacházím spolehlivou odpověď. Zeptejte se týmu; údaje nehádáme.","Pro nabídku hotelu uveďte termín, dospělé a věk dětí. Cenu a dostupnost potvrdíme.","Všechny služby","Dotaz na WhatsAppu","Podrobnosti výletu","Zveřejněné orientační ceny. Potvrďte dostupnost, služby a příplatky.","Informace z profilu hotelu; potvrďte konkrétní pobyt a nabídku.","Nejdříve napište dotaz.","Dobrý den! Zeptejte se na výlety, hotely, transfery, potápění, ceny nebo plavby.","Ceny a dostupnost plaveb je třeba potvrdit. Připravíme individuální poptávku.","Uveďte datum, hotel, dospělé, věk dětí a službu."],
ru:["Спросите Atlantis · путеводитель","Ответы с нашего сайта без отправки вопроса сервису ИИ. Цены и бронирования требуют подтверждения.","Источник","Общий ИИ (опция, ограничено)","Ищу информацию на сайте…","На сайте не нашёл надёжного ответа. Напишите нашей команде; мы не будем угадывать.","Для расчёта отеля сообщите даты, число взрослых и возраст детей. Цена и наличие подтверждаются.","Все услуги","Спросить в WhatsApp","Детали экскурсии","Опубликованные ориентировочные цены. Уточните наличие, услуги и доплаты.","Информация из нашей карточки отеля; подтвердите конкретное предложение.","Сначала напишите вопрос.","Здравствуйте! Спросите об экскурсиях, отелях, трансфере, дайвинге, ценах или круизах.","Цены и наличие круизов требуют подтверждения. Поможем составить индивидуальный запрос.","Укажите дату, отель, взрослых, возраст детей и желаемую услугу."],
tr:["Atlantis'e sorun · seyahat rehberi","Sorunuzu bir yapay zekâ servisine göndermeden sitemizden yanıt veririz. Fiyat ve rezervasyon onaylanmalıdır.","Kaynak","Genel yapay zekâ (isteğe bağlı, sınırlı)","Sitede bilgi aranıyor…","Sitemizde güvenilir bir yanıt bulamadım. Ekibimize sorun; tahminde bulunmayız.","Otel teklifi için tarihler, yetişkin sayısı ve çocuk yaşlarını yazın. Fiyat ve müsaitlik onaylanmalıdır.","Tüm hizmetler","WhatsApp'tan Atlantis'e sorun","Tur ayrıntıları","Yayımlanan tahmini fiyatlar. Müsaitlik, dahil olanlar ve ek ücretleri onaylayın.","Otel profilimizdeki bilgiler; konaklama ve teklifinizi doğrulayın.","Önce sorunuzu yazın.","Merhaba! Turlar, oteller, transfer, dalış, fiyatlar veya gemi turları hakkında sorun.","Nehir turu fiyatı ve müsaitliği onaylanmalıdır. Kişisel talep hazırlayabiliriz.","Tarih, otel, yetişkinler, çocuk yaşları ve istediğiniz hizmeti yazın."]
};
const localUI={
en:["Send","New chat","✦ Ask Atlantis","Orange Bay price?","Tell me about Prima Life hotel","Nile cruise options?","General AI requires a connection and verification; it may be unavailable."],
ar:["إرسال","محادثة جديدة","✦ اسأل أتلانتس","سعر رحلة أورانج باي؟","تفاصيل فندق بريما لايف","خيارات النايل كروز؟","الذكاء الاصطناعي العام يحتاج اتصالًا وتحققًا وقد لا يكون متاحًا."],
de:["Senden","Neuer Chat","✦ Atlantis fragen","Was kostet Orange Bay?","Hotel Prima Life: Details","Nilkreuzfahrt?","Allgemeine KI benötigt Verbindung und Prüfung und ist eventuell nicht verfügbar."],
fr:["Envoyer","Nouvelle discussion","✦ Demander à Atlantis","Prix d’Orange Bay ?","Hôtel Prima Life : détails","Croisière sur le Nil ?","L’IA générale nécessite une connexion et une vérification ; elle peut être indisponible."],
es:["Enviar","Nuevo chat","✦ Pregunta a Atlantis","¿Precio de Orange Bay?","Hotel Prima Life: detalles","¿Crucero por el Nilo?","La IA general requiere conexión y verificación; puede no estar disponible."],
it:["Invia","Nuova chat","✦ Chiedi ad Atlantis","Prezzo di Orange Bay?","Hotel Prima Life: dettagli","Crociera sul Nilo?","L’IA generale richiede connessione e verifica; potrebbe non essere disponibile."],
pl:["Wyślij","Nowy czat","✦ Zapytaj Atlantis","Cena Orange Bay?","Hotel Prima Life: szczegóły","Rejs po Nilu?","Ogólna AI wymaga połączenia i weryfikacji; może być niedostępna."],
cs:["Odeslat","Nový chat","✦ Zeptejte se Atlantis","Cena Orange Bay?","Hotel Prima Life: podrobnosti","Plavba po Nilu?","Obecná AI vyžaduje připojení a ověření; nemusí být dostupná."],
ru:["Отправить","Новый чат","✦ Спросить Atlantis","Цена Orange Bay?","Отель Prima Life: подробности","Круиз по Нилу?","Общий ИИ требует подключения и проверки; может быть недоступен."],
tr:["Gönder","Yeni sohbet","✦ Atlantis'e sorun","Orange Bay fiyatı?","Prima Life oteli: ayrıntılar","Nil gezisi?","Genel yapay zekâ bağlantı ve doğrulama gerektirir; kullanılamayabilir."]
};
const localPrivacy={
en:"The travel guide has no daily question limit and uses only published site information. Optional general AI uses Supabase, Groq and Cloudflare verification, has separate usage limits, and may make mistakes. Do not share sensitive data.",
ar:"دليل السفر مجاني ومن غير حد يومي لعدد الأسئلة. الذكاء الاصطناعي العام اختياري، ويستخدم Supabase وGroq والتحقق من Cloudflare؛ له حدود استخدام منفصلة وقد يخطئ. لا تشارك بيانات حساسة.",
de:"Der Reiseführer hat kein tägliches Fragenlimit und nutzt veröffentlichte Website-Informationen. Optionale allgemeine KI nutzt Supabase, Groq und Cloudflare, hat separate Limits und kann Fehler machen. Keine sensiblen Daten teilen.",
fr:"Le guide de voyage n’a pas de limite quotidienne de questions. L’IA générale optionnelle utilise Supabase, Groq et Cloudflare, avec ses propres limites et des erreurs possibles. Ne partagez pas de données sensibles.",
es:"La guía de viaje no tiene límite diario de preguntas. La IA general opcional usa Supabase, Groq y Cloudflare, tiene límites independientes y puede equivocarse. No compartas datos sensibles.",
it:"La guida di viaggio non ha limiti giornalieri di domande. L’IA generale opzionale usa Supabase, Groq e Cloudflare, ha limiti separati e può sbagliare. Non condividere dati sensibili.",
pl:"Przewodnik nie ma dziennego limitu pytań. Opcjonalna ogólna AI korzysta z Supabase, Groq i Cloudflare, ma osobne limity i może się mylić. Nie podawaj danych wrażliwych.",
cs:"Průvodce nemá denní limit dotazů. Volitelná obecná AI používá Supabase, Groq a Cloudflare, má vlastní limity a může se mýlit. Nesdílejte citlivá data.",
ru:"У путеводителя нет суточного лимита вопросов. Дополнительный общий ИИ использует Supabase, Groq и Cloudflare, имеет отдельные ограничения и может ошибаться. Не передавайте конфиденциальные данные.",
tr:"Seyahat rehberinde günlük soru sınırı yoktur. İsteğe bağlı genel yapay zekâ Supabase, Groq ve Cloudflare kullanır; ayrı kullanım sınırları vardır ve hata yapabilir. Hassas veri paylaşmayın."
};
const t=texts[lang]||texts.en, root=lang==="en"?"/":"/"+(texts[lang]?lang:"en")+"/";
const norm=s=>String(s||"").toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f\u064b-\u065f\u0640]/g,"").replace(/[أإآٱ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/ё/g,"е").replace(/[^\p{L}\p{N}]+/gu," ").trim();
const matches=(q,k)=>(" "+q+" ").includes(" "+norm(k)+" ");
const any=(q,s)=>s.split("|").some(x=>matches(q,x));
const text=e=>String(e?.textContent||"").replace(/\s+/g," ").trim();
const clean=s=>String(s||"").replace(/\s+/g," ").trim().slice(0,620);
const alias={
"orange-bay":"اورانج باي|اورنج باي|اورانج|اورنج|оранж бей|оранж бэй",
"mahmya-island":"محمية|جزيرة محمية|mahmiya|махмья","abu-dabbab-bay":"ابو دباب|ابو دبابه|абу дабаб","hula-hula-island":"هولا هولا|هوله هوله|хула хула","eden-island":"ايدن|ايدين|جزيرة ايدن","paradise-island":"بارادايس|باراديس|парадайз","magawish-island":"مجاويش|магавиш",
"cairo-day-trip":"القاهره|رحله القاهره|каир|kairo|le caire|el cairo|il cairo|kair|kahire",
"luxor-day-trip":"الاقصر|رحله الاقصر|луксор|luxor|louxor|luksor|luksor",
"abu-simbel":"ابو سمبل|абу симбел","aswan-trip":"اسوان|асуан|aswan|assuan|assouan|aswan","alexandria-city-tour":"اسكندريه|الاسكندريه|александрия",
"quad-bike-safari":"كواد بايك|دراجات رباعيه|بيتش باجي|quad bike|quad safari|quadfahren","jeep-desert-safari":"جيب سفاري|jeep safari","bedouin-village-experience":"قريه بدويه|البدو",
"dolphin-watching-boat-trip":"الدلافين|دولفين هاوس|دولفين|dolphin house|delfine|дельфины","hurghada-city-tour":"سيتي تور|جوله الغردقه|جوله المدينه|stadtfuhrung hurghada",
"airport-and-private-transfers":"ترانسفير|انتقال من المطار|المطار للفندق|airport transfer|flughafentransfer|traslado aeropuerto|transfert aeroport|transfer lotnisko|трансфер аэропорт|havalimani transferi",
"private-boat---yacht-trips":"سبيد بوت|مركب خاص|يخت خاص|speedboat|private boat|privatboot|bateau prive|barco privado|частная лодка",
"semi-submarine-and-glass-bottom-boat":"سب مارين|غواصه|سي سكوب|seascope|glass bottom boat|u boot",
"parasailing":"باراشوت|باراسيلنج|парасейлинг","kitesurfing":"كايت سيرف|kite surfing","spider-buggy-safari":"اسبايدر باجي|باجي خاص",
"advanced-open-water":"ادفانس اوبن ووتر|advanced open water|aowd|aowc","open-water":"اوبن ووتر|open water course|open water diver","discover-scuba":"ديسكفر سكوبا|discover scuba","intro-diving":"غطسه تجريبيه|غوص للمبتدئين|intro dive|schnuppertauchen|bautismo de buceo","daily-diving":"غوص يومي|غطسات يوميه|غوص للمعتمدين|daily diving|certified diving|tagestauchen","wreck-trips":"غوص حطام|سالم اكسبريس|سالم اكسبرس|ثيستلجورم|ابو نحاس|wreck diving|salem express|thistlegorm|abu nuhas","reef-snorkeling":"سنوركلينج الشعاب|reef snorkeling|riff schnorcheln",
"marsaalam-shark-diving":"غوص القرش مرسي علم|shark diving marsa alam","giza-pyramids":"الاهرامات|اهرامات الجيزه|giza pyramids|pyramiden von gizeh","cairo-museums":"متاحف القاهره|المتحف المصري|cairo museums"
};
const hotelsAlias={"prima-life-makadi":"بريما لايف|بريما لايف مكادي|prima life","stella-beach-makadi":"ستيلا بيتش|ستلا بيتش|stella beach","stella-gardens-makadi":"ستيلا جاردنز|ستلا جاردن|ستيلا جاردن|stella gardens","shams-prestige-abu-soma":"شمس بريستيج|شمس برستيج|shams prestige","sea-star-beau-rivage":"سي ستار|سي ستار بو ريفاج|sea star","jaz-aquaviva":"جاز اكوا فيفا|جاز اكوافيفا|jaz aqua viva|aquaviva","jaz-makadi-star-spa":"جاز مكادي ستار","hurghada-long-beach":"لونج بيتش|long beach","ali-baba-palace":"علي بابا بالاس|على بابا بالاس|ali baba palace","aladdin-beach-resort":"علاء الدين|الادين","jasmine-palace-hurghada":"ياسمين بالاس|جاسمين بالاس|jasmine palace","kaisol-romance":"كاي سول|كايسول رومانس|kaisol romance","minamark-resort":"مينامارك|مينا مارك|minamark","new-geisum-resort":"جيسوم|جيسم|نيو جيسوم|new geisum"};
const travelWords="رحلات|رحله|خدمات|تقدموا|بتقدموا|tour|trips|excursions|ausfluge|excursiones|escursioni|wycieczki|vylety|экскурсии|turlar";
const hotelWords="فندق|الفندق|فنادق|الفنادق|اوتيل|اوتيلات|منتجع|hotel|hotels|resort|hoteles|hotels|hotele|hotely|отель|отели|otel|oteller";
const priceWords="سعر|السعر|والسعر|اسعار|الاسعار|كام|تكلفه|price|prices|cost|preis|preise|prix|precio|precios|prezzo|cena|ceny|цена|стоимость|fiyat";
const cruiseWords="نايل كروز|نيل كروز|كروز|رحله نيليه|nile cruise|cruise|nilkreuzfahrt|croisiere|crucero|crociera|rejs|plavba|круиз|nil gezisi";
const bookWords="احجز|حجز|احجزوا|booking|book|buchen|reservar|reservation|prenotare|rezerwacja|rezervace|бронировать|rezervasyon";
const diningWords="اكل|الاكل|مطاعم|المطاعم|مطعم|بار|مشروبات|كحول|انكلوسيف|all inclusive|alcohol|dining|restaurant|meal|verpflegung|restaurante|restauracja|питание";
const roomWords="غرفه|الغرفه|غرف|الغرف|اوضه|room|rooms|zimmer|chambre|habitacion|camera|pokoj|pokoj|номер|oda";
const facilityWords="شاطئ|مسبح|حمام سباحه|بيسين|اكوا بارك|مرافق|beach|pool|aquapark|facilities|strand|schwimmbad|plage|piscine|playa|piscina|basen|пляж|бассейн|havuz";
const cache=new Map();
async function fetchDoc(path,type="html"){
 if(!/^\/(?:[a-z]{2}\/)?(?:all-tours\.html|tours\/[a-z0-9-]+\.html|data\/atlantis-hotels\.json|js\/atlantis-faq-bank\.json|hurghada-price-guide\.html)$/.test(path))throw Error("path");
 if(cache.has(path))return cache.get(path);
 const work=(async()=>{const c=new AbortController(),timer=setTimeout(()=>c.abort(),9000);try{const response=await fetch(path,{signal:c.signal,credentials:"same-origin",cache:"no-cache"});if(!response.ok)throw Error("unavailable");if(type==="json")return await response.json();return new DOMParser().parseFromString(await response.text(),"text/html");}finally{clearTimeout(timer)}})();
 cache.set(path,work);try{return await work}catch(e){cache.delete(path);throw e}
}
function best(q,entries,aliases){
 const found=[];
 for(const item of entries){const id=item.id,names=[item.title,id.replace(/-/g," "),...(aliases[id]||"").split("|")].filter(Boolean);
 let score=0;for(const name of names){const n=norm(name);if(n.length>=4&&matches(q,n))score=Math.max(score,n.length+(n.includes(" ")?8:0));}
 if(score)found.push({item,score});
 }found.sort((a,b)=>b.score-a.score);
 if(found.length&&(!found[1]||found[0].score>found[1].score))return found[0].item;
 return null
}
const target=(label,url)=>({label,url}), wa=()=>target(t[8],"https://wa.me/201557745501"), booking=()=>target(t[15],root+"booking.html");
function sections(section){const output=[];let current=null;for(const e of section?.children||[]){if(/^H[2-4]$/.test(e.tagName)){current={name:text(e),body:[]};output.push(current)}else if(current){const v=clean(text(e));if(v)current.body.push(v)}}return output}
async function tourAnswer(entry,q){
 const page=await fetchDoc(entry.path), title=text(page.querySelector("h1"))||entry.title;
 const price=page.querySelector(".at-program[data-atl-pricing]"),program=[...page.querySelectorAll(".at-program")].find(e=>!e.hasAttribute("data-atl-pricing")&&e.querySelector(".at-steps"))||page.querySelector(".tour-summary-box");
 const parts=[title];
 if(price){const p=sections(price);for(const x of p.slice(0,1)){parts.push(x.name+": "+x.body.join("\n").slice(0,950))}}
 else{const published=text(page.querySelector(".at-book .at-price"));if(published)parts.push(published)}
 if(program){const s=sections(program);for(const x of s.slice(0,3)){if(x.body.length)parts.push(x.name+": "+x.body.join("\n").slice(0,620))}}
 parts.push(t[10]);return {text:parts.join("\n\n"),links:[target(t[2]+" · "+title,entry.path),wa()],subject:entry};
}
async function hotelAnswer(item,q){
 const prof=item.profile||{}, translated=prof.translations?.[lang], localized=translated||((lang==="en")?prof:null), parts=[item.name];
 if(item.district)parts.push(item.district);
 if(any(q,priceWords))parts.push(t[6]);
 if(localized){const selected=any(q,diningWords)?["dining"]:any(q,roomWords)?["rooms"]:any(q,facilityWords)?["facilities"]:["facilities","rooms","dining"];
 for(const key of selected){for(const row of (localized[key]||[]).slice(0,selected.length===1?3:1)){if(row.name&&row.detail)parts.push(clean(row.name)+": "+clean(row.detail))}}
 }else parts.push(t[5]);
 parts.push(t[11]);return {text:parts.join("\n\n"),links:[target(t[2]+" · "+item.name,root+"hotels/"+item.id+".html"),wa()],subject:{hotel:item.id}};
}
function intent(q){
 const cards=[
 ["تعلم|كلمات مصريه|مصري|arabic words|egyptian arabic|arabisch|mots arabes|frases arabe|арабские слова", "features/pocket-guide.html"],
 ["محفظه|ميزانيه|budget|wallet|reisekasse|presupuesto|budzet|бюджет","features/travel-wallet.html"],
 ["اسعار الغردقه|دليل الاسعار|تكلفه المعيشه|hurghada prices|price guide|preise hurghada|prix hurghada|ceny hurghady|цены хургада","hurghada-price-guide.html"],
 ["طقس|رياح|حاله البحر|weather|wetter|meteo|tiempo|pogoda|погода|hava durumu","features/hurghada-live.html"],
 ["شريحه|esim|sim card|sim karte|carte sim|sim карта","guides/egypt-sim-esim-phone-registration.html"],
 ["صمم اجازتك|برنامج اجازتي|plan my holiday|tailor made|reise planen|planear vacaciones|planification voyage","booking.html"]
 ];
 for(const [keywords,path] of cards)if(any(q,keywords))return {text:t[2]+": "+keywords.split("|").find(x=>matches(q,x)),links:[target(t[7],root+path),wa()]};
 if(any(q,cruiseWords))return {text:t[14],links:[booking(),target(t[2],"/tours/nile-cruises-"+lang+".html"),wa()]};
 return null
}
/* Expanded multilingual customer FAQ. Compact question templates + source-backed answer plans.
 * Fetch the FAQ index only on first question; no additional homepage requests.
 * Prices and hotel facts always read the existing current Atlantis source. */
const moreHotelAliases={
"desert-rose-resort":"ديزرت روز|دزرت روز|desert rose","jaz-aquamarine":"جاز اكوا مارين|جاز اكوامارين|aquamarine","jaz-bluemarine":"جاز بلو مارين|bluemarine","jaz-makadi-oasis":"جاز مكادي اواسيس|جاز مكادي اويسس|makadi oasis","jaz-makadina":"جاز مكادينا|makadina","jaz-elite-asteria":"جاز اليت استيريا|جاز ايليت استيريا|asteria","jaz-soma-beach":"جاز سوما بيتش","jaz-makadi-saraya":"جاز مكادي سرايا|جاز سرايا","jaz-saraya-palms":"جاز سرايا بالمز","jaz-palmariva":"جاز بالماريفا","jaz-casa-del-mar-resort":"جاز كازا ديل مار ريزورت","jaz-elite-casa-del-mar-beach":"جاز اليت كازا ديل مار بيتش","kempinski-soma-bay":"كمبنسكي|كمبينسكي|كيمبنسكي|kempinski","hilton-hurghada-plaza":"هيلتون بلازا|هيلتون الغردقه بلازا","hurghada-marriott-beach":"ماريوت الغردقه|ماريوت بيتش|hurghada marriott","cleopatra-luxury-makadi":"كليوباترا لاكشري مكادي","cleopatra-luxury-adults":"كليوباترا لاكشري بيتش للكبار","rixos-premium-magawish":"ريكسوس مجاويش|ريكسوس بريميوم","robinson-soma-bay":"روبنسون سوما باي","sindbad-club":"سندباد|سندباد كلوب","serry-beach-resort":"سيري بيتش|سيري ريزورت","steigenberger-aldau-beach":"شتايجنبرجر الدو|شتايجن برجر الداو|ستيجنبرجر الداو|aldau beach","steigenberger-aqua-magic":"شتايجنبرجر اكوا ماجيك|اكوا ماجيك","steigenberger-pure-lifestyle":"شتايجنبرجر بيور لايف ستايل|pure lifestyle","pickalbatros-dana-beach":"دانا بيتش|دانا بيتش الباتروس","pickalbatros-jungle-aqua-park":"جانجل اكوا بارك|نيفرلاند جانجل|jungle aqua park","pickalbatros-aqua-vista":"اكوا فيستا|الباتروس اكوا فيستا","pickalbatros-aqua-blu":"اكوا بلو|الباتروس اكوا بلو","pickalbatros-citadel":"الباتروس سيتادل|سيتادل|citadel","pickalbatros-white-beach":"وايت بيتش|الباتروس وايت بيتش","pickalbatros-alf-leila":"الف ليله وليله|الف ليلة وليلة","pickalbatros-water-valley":"ووتر فالي|water valley","pickalbatros-palace":"الباتروس بالاس","beach-albatros":"بيتش الباتروس|الباتروس بيتش","golden-beach-resort":"جولدن بيتش|غولدن بيتش","baron-palace-sahl-hasheesh":"بارون بالاس|بارون سهل حشيش","fort-arabesque":"فورت ارابيسك|فورت ارابيسك مكادي","premier-le-reve":"بريمير لو ريف|لو ريف","pyramisa-sahl-hasheesh":"بيراميزا سهل حشيش","old-palace-sahl-hasheesh":"اولد بالاس|اولد بالاس سهل حشيش","meraki-hurghada":"ميراكي|ميراكى","mirage-bay":"ميراج باي|ميراج اكوا بارك","caribbean-world-soma":"كاريبيان وورلد|كاريبيان سوما","movenpick-soma":"موفنبيك سوما باي","movenpick-el-gouna":"موفنبيك الجونه","palm-royale-soma":"بالم رويال|بالم رويال سوما","bel-air-azur":"بيل اير ازور|بيل اير","arabia-azur":"ارابيا ازور|عربيه ازور","arabella-azur":"ارابيلا ازور","giftun-azur":"جفتون ازور","pharaoh-azur":"فرعون ازور","caves-beach":"كيفز بيتش|كيفز","regina-resort-hurghada":"ريجينا|ريجينا ريزورت","bella-vista-hurghada":"بيلا فيستا","bellagio-beach":"بيلاجيو بيتش|بيلاجيو","continental-hurghada":"كونتيننتال الغردقه|كونتيننتال","sunny-days-el-palacio":"صني دايز بالاسيو|ال بالاسيو","sunny-days-palma-de-mirette":"صني دايز بالما ديميريت|بالما دي ميريت","royal-lagoons":"رويال لاجونز","seagull-beach-resort":"سي جل|سيجال|seagull","king-tut-aqua-park":"كينج توت اكوا بارك","sphinx-aqua-park":"سفينكس اكوا بارك","amc-royal":"ايه ام سي رويال|ام سي رويال","amarina-abu-soma":"امارينا ابو سوما","new-eagles-zahabia":"نيو ايجلز دهبيه|نيو ايجلز زهبيه","lamera-hotel":"لاميرا|لا ميرا","le-pacha-resort":"لو باشا|لو باشا ريزورت","sunrise-alma-bay":"صن رايز الما باي",
};
const allHotelAliases={...hotelsAlias,...moreHotelAliases};
const noName=new Set("hotel hotels resort spa beach aqua park waterpark club royal hurghada makadi bay soma el gouna sahl hasheesh egypt red sea by and the in of hotelu resortu отель отели отеля фندق الفندق منتجع الغردقه مكادي خليج باي".split(" "));
const words=s=>norm(s).split(" ").filter(Boolean);
function arabicStem(s){return s.replace(/^(?:وال|بال|فال|كال|لل|ال)(?=[\u0600-\u06ff]{3,})/u,"");}
function smartContains(q,term){const w=words(term);if(!w.length)return false;const a=words(q);if(matches(q,term))return true;const b=a.map(arabicStem),c=w.map(arabicStem);return b.some((_,i)=>c.every((v,k)=>b[i+k]===v||(/^[وف][\u0600-\u06ff]{3,}$/u.test(b[i+k]||"")&&b[i+k].slice(1)===v)))}
const hasSmart=(q,terms)=>terms.split("|").some(term=>smartContains(q,term));
function smartScore(q,term){const w=words(term);if(!w.length)return 0;if(smartContains(q,term))return 12+w.join("").length+w.length*5;return 0}
function matchBankGeneral(q,bank){
 let best=null;const locale=bank.general[lang]||bank.general.en;
 const priorities=['contact','payment','cancel','cruise','arrival','transfer','sim','language','wallet','stay','prices','weather','markets','offers','planner','compare','diving','snorkel','safari','islands','culture','hotels','child','private','available','booking','services','stories','safety','thanks','app'];
 for(const loc of [lang,'ar','en',...Object.keys(bank.general)].filter((x,i,a)=>a.indexOf(x)===i)){
  for(const [id,row] of Object.entries(bank.general[loc]||{})){
   if(!locale[id])continue;for(const term of row.phrases){let score=smartScore(q,term);if(!score)continue;
    if(id==='thanks'&&words(q).length>4)continue;
    score+=loc===lang?2:0;
    if(!best||score>best.score||(score===best.score&&priorities.indexOf(id)<priorities.indexOf(best.id)))best={id,score,row:locale[id]};
   }
  }
 }return best;
}
function rankedEntities(q,list,aliases,allowPartial=true){
 const seen=[];const qwords=words(q).map(arabicStem);
 for(const e of list){if(!e.id||!e.title)continue;
  const names=[e.title,e.id.replace(/-/g," "),...(aliases[e.id]||"").split("|")].filter(Boolean);
  let score=0;
  for(const name of names){const n=norm(name),a=words(n);const distinctive=a.filter(x=>!noName.has(x)&&x.length>=3);
   if(n.length>=4&&distinctive.length&&smartContains(q,n))score=Math.max(score,50+n.length+a.length*6);
   if(allowPartial){const meaningful=distinctive.filter(x=>qwords.includes(arabicStem(x)));if(meaningful.length>=2)score=Math.max(score,26+meaningful.length*11+meaningful.join("").length*.5);
   else if(meaningful.length===1&&distinctive.length===1&&meaningful[0].length>=6&&!noName.has(meaningful[0]))score=Math.max(score,22+meaningful[0].length)}
  }
  if(score)seen.push({...e,score});
 }
 return seen.sort((a,b)=>b.score-a.score);
}
function pickEntity(list){if(!list.length)return null;if(list[1]&&list[0].score===list[1].score)return null;return list[0]}
function questionType(q,bank,kind){
 const priority=kind==="hotel"?['checkin','dining','rooms','facilities','location','restrictions','price','booking','child']:['price','includes','child','pickup','equipment','program','private','booking'];
 const matchesList=[];
 for(const id of priority){const max=Math.max(0,...(bank.signals[id]||'').split('|').map(x=>smartScore(q,x)));if(max)matchesList.push({id,max});}
 // Explicit rate questions outrank generic words in the property/activity name.
 if(matchesList.some(x=>x.id==='price'))return 'price';
 if(kind==="hotel"){if(matchesList.some(x=>x.id==='checkin'))return 'checkin';if(matchesList.some(x=>x.id==='dining')&&hasSmart(q,diningWords))return 'dining'}
 return matchesList.sort((a,b)=>b.max-a.max||priority.indexOf(a.id)-priority.indexOf(b.id))[0]?.id||null;
}
const confirmFacts={
ar:["لو التفاصيل المطلوبة مش مذكورة صراحة في المصدر، هنراجعها مع المشغّل بدل ما نفتي فيها.","لو بتسأل على سعر الطفل أو السن المناسب أو مكان الاستلام أو المعدات بالتحديد، ابعت العدد والعمر والفندق والتاريخ. نأكدها قبل الحجز.","اختار تاريخك وعدد الأشخاص وأعمار الأطفال والفندق وهنراجع التوفر والسعر النهائي."],
en:["If that exact detail is not stated in the source, our team will check it with the operator rather than guess.","Send guest numbers, ages, hotel and date for exact child pricing, pickup, equipment or eligibility.","Send date, guests, children's ages and hotel for availability and a final written quote."],
de:["Wenn das Detail nicht ausdrücklich veröffentlicht ist, prüfen wir es beim Anbieter, statt zu raten.","Nenne Personen, Alter, Hotel und Datum für Kinderpreis, Abholung, Ausrüstung oder Teilnahmebedingungen.","Sende Datum, Personen, Kinderalter und Hotel für Verfügbarkeit und Endpreis."],
fr:["Si le détail exact n’est pas publié, nous le vérifierons auprès de l’opérateur.","Indiquez personnes, âges, hôtel et date pour tarif enfant, transfert, matériel ou conditions.","Indiquez date, voyageurs, âges des enfants et hôtel pour le prix et la disponibilité."],
es:["Si el detalle exacto no está publicado, lo confirmaremos con el operador sin inventar.","Indica personas, edades, hotel y fecha para tarifa infantil, recogida, equipo o requisitos.","Indica fecha, viajeros, edades de niños y hotel para precio y disponibilidad."],
it:["Se il dettaglio non è pubblicato lo confermeremo con l’operatore.","Indica persone, età, hotel e data per tariffa bambini, transfer, attrezzatura o requisiti.","Indica data, viaggiatori, età bambini e hotel per prezzo e disponibilità."],
pl:["Jeśli szczegół nie jest opublikowany, potwierdzimy go z organizatorem zamiast zgadywać.","Podaj osoby, wiek, hotel i datę dla cen dzieci, odbioru, sprzętu i warunków.","Podaj datę, osoby, wiek dzieci i hotel dla ceny i dostępności."],
cs:["Pokud detail není zveřejněn, ověříme jej u organizátora místo odhadu.","Uveďte osoby, věk, hotel a datum pro dětské ceny, odvoz, vybavení nebo podmínky.","Uveďte termín, hosty, věk dětí a hotel pro cenu a dostupnost."],
ru:["Если точная информация не опубликована, уточним её у оператора.","Укажите число гостей, возраст, отель и дату для детского тарифа, трансфера, снаряжения и условий.","Укажите дату, гостей, возраст детей и отель для цены и наличия."],
tr:["Kesin ayrıntı yayımlanmamışsa operatörle doğrularız.","Çocuk fiyatı, transfer, ekipman veya koşullar için kişi, yaş, otel ve tarihi belirtin.","Fiyat ve müsaitlik için tarih, kişi, çocuk yaşları ve oteli belirtin."]};
const cf=confirmFacts[lang]||confirmFacts.en;
const sectionWords={price:"price|prices|pricing|tarif|precio|prezzo|preise|cena|ceny|цены|fiyat|اسعار|سعر|الاسعار",includes:"included|includes|leistungen|compris|incluye|incluso|zawiera|zahrnuto|включено|dahil|المشمول|شامل",before:"before|booking|confirm|vor buchung|reservation|antes|prima|przed|pred|перед|onay|قبل الحجز",program:"programme|program|typical|duration|ablauf|durée|itinerario|programma|trwa|программа|programı|البرنامج|مده",equipment:"bring|equipment|mitbringen|apporter|llevar|portare|zabrac|vzit|взять|getirmek|ماذا تحضر|معدات",faq:"faq|frequently|questions|fragen|preguntas|domande|pytania|dotazy|вопросы|sorular|الاسئله الشائعه"};
function sectionMatch(s,key){return sectionWords[key].split('|').some(term=>norm(s.name).includes(norm(term)))}
function sourceParts(block){return (block?sections(block):[]).filter(x=>x.body.length)}
async function targetedTour(entry,q,kind){
 const page=await fetchDoc(entry.path), title=text(page.querySelector("h1"))||entry.title;
 const p=page.querySelector(".at-program[data-atl-pricing]"),prog=[...page.querySelectorAll(".at-program")].find(e=>!e.hasAttribute("data-atl-pricing")&&e.querySelector(".at-steps"))||page.querySelector(".tour-summary-box"),all=sourceParts(prog);
 const result=[title];const priceText=p?sourceParts(p).map(s=>s.name+": "+s.body.join("\n")).join("\n"):text(page.querySelector(".at-book .at-price"));
 const append=(s)=>{if(s&&!result.includes(s))result.push(s)};
 if(!kind||kind==="price"||kind==="child"||kind==="private"||kind==="includes")append(priceText.slice(0,950));
 const relevant=kind==="includes"?["includes","before"]:kind==="program"?["program","before"]:kind==="pickup"?["program","includes","before"]:kind==="equipment"?["equipment","includes","before"]:kind==="child"||kind==="private"?["before","faq"]:kind==="booking"?["before"]:["program","includes","before"];
 for(const k of relevant){for(const section of all.filter(s=>sectionMatch(s,k)).slice(0,1))append(section.name+": "+section.body.join("\n").slice(0,800))}
 // If the source uses a different structure, include its published trip summary rather than invent details.
 if(result.length===1||(!all.some(s=>relevant.some(k=>sectionMatch(s,k)))&&kind!=="price")){for(const s of all.slice(0,2))append(s.name+": "+s.body.join("\n").slice(0,550))}
 if(["booking","price","child","private"].includes(kind))append(cf[2]);
 if(["pickup","equipment","child","private","includes"].includes(kind))append(cf[1]);
 if(result.length===1)append(cf[0]);append(t[10]);
 return {text:result.join("\n\n"),links:[target(t[2]+" · "+title,entry.path),...(kind==="booking"||kind==="private"?[booking()]:[]),wa()],subject:entry};
}
async function targetedHotel(item,q,kind){
 const payload=await fetchDoc("/data/atlantis-hotels.json","json"),h=payload.hotels.find(x=>x.id===item.id);if(!h)return null;
 const p=h.profile||{},v=p.translations?.[lang]||(lang==="en"?p:null),result=[h.name];
 if(h.district)result.push(h.district);
 if(kind==="price"||kind==="booking"){result.push(t[6]);if(kind==="price"){if(hasSmart(q,diningWords+"|الكحول|كحوليه|المشروبات"))kind="dining";else if(hasSmart(q,facilityWords))kind="facilities";else if(hasSmart(q,roomWords))kind="rooms";}}
 if(v&&kind!=="price"&&kind!=="booking"){const mapping={rooms:["rooms"],dining:["dining"],facilities:["facilities"],location:["tips"],checkin:["tips"],restrictions:["tips"],child:["facilities","rooms"]};
 const keys=mapping[kind]||["rooms","facilities","dining","tips"];
 let found=0;
 for(const key of keys){let rows=(v[key]||[]).filter(r=>r.name&&r.detail);
 if(kind==="checkin")rows=rows.filter(r=>/check|arriv|depart|anreis|abreis|incheck|entrada|salida|zameld|wymeld|prijezd|odjezd|заезд|выезд|giriş|çıkış|الوصول|المغادره|تسجيل/i.test(norm(r.name+" "+r.detail)));
 if(kind==="location")rows=rows.filter(r=>/locat|airport|distanc|lage|flughafen|emplacement|aeroport|ubicacion|aeropuerto|posizione|aeroporto|lokalizacj|lotnisk|poloha|letist|район|аэропорт|konum|havaliman|موقع|مطار|مسافه/i.test(norm(r.name+" "+r.detail)));
 for(const r of rows.slice(0,keys.length===1?4:keys.length===2?2:1)){result.push(clean(r.name)+": "+clean(r.detail));found++}
 }
 if(!found)result.push(cf[0]);
 }else if(!v&&kind!=="price"&&kind!=="booking")result.push(cf[0]);
 if(["child","restrictions","checkin"].includes(kind))result.push(cf[0]);
 result.push(t[11]);return {text:[...new Set(result)].join("\n\n"),links:[target(t[2]+" · "+h.name,root+"hotels/"+h.id+".html"),...(kind==="booking"||kind==="price"?[booking()]:[]),wa()],subject:{hotel:h.id}};
}
const goods={
water:"مياه|ميه|ميه معدنيه|ماء|water|wasser|eau|agua|acqua|woda|voda|вода|su",milk:"لبن|حليب|milk|milch|lait|leche|latte|mleko|mleko|молоко|sut",bread:"عيش|خبز|bread|brot|pain|pan|pane|chleb|chleb|хлеб|ekmek",rice:"رز|ارز|rice|reis|riz|arroz|riso|ryz|ryze|рис|pirinc",sugar:"سكر|sugar|zucker|sucre|azucar|zucchero|cukier|cukr|сахар|seker",egg:"بيض|بيضه|egg|eggs|eier|oeufs|huevos|uova|jajka|vejce|яйца|yumurta",tomato:"طماطم|بندوره|tomato|tomaten|tomate|pomodoro|pomidor|rajce|помидор|domates",potato:"بطاطس|بطاطا|potato|kartoffel|pomme de terre|patata|ziemniak|brambor|картофель|patates",onion:"بصل|onion|zwiebel|oignon|cebolla|cipolla|cebula|cibule|лук|sogan",banana:"موز|banana|banane|platano|banan|банан|muz",apple:"تفاح|apple|apfel|pomme|manzana|mela|jablko|яблоко|elma",mango:"مانجو|مانجا|mango|манго",chicken:"فراخ|دجاج|chicken|huhn|poulet|pollo|kurczak|kure|курица|tavuk",beef:"لحم|لحمه|beef|rindfleisch|boeuf|carne|wołowina|hovezi|говядина|dana",falafel:"طعميه|فلافل|falafel|фалафель",koshary:"كشري|koshary|koshari|кошари",shawarma:"شاورما|shawarma|schawarma|шаурма",fins:"زعانف|زعنفة|fins|flossen|palmes|aletas|pinne|pletwy|плавники|palet",mask:"ماسك غوص|ماسك سنوركل|نظاره غوص|diving mask|snorkel mask|tauchmaske|masque plongee|mascara buceo|mask sub|маска для дайвинга",sunscreen:"واقي شمس|صن بلوك|sunblock|sunscreen|sonnencreme|creme solaire|protector solar|crema solare|солнцезащитный крем|gunes kremi",taxi:"تاكسي|تكسي|taxi|такси",tourist_sim:"شريحه سياحيه|tourist sim|sim tourist|touristen sim",yogurt:"زبادي|yogurt|joghurt|yaourt|yoghurt|jogurt|йогурт|yogurt",juice:"عصير|juice|saft|jus|zumo|succo|sok|сок|meyve suyu"};
async function itemPrices(q,bank){
 if(!smartContains(q,"كم")&&!any(q,priceWords)&&!(bank.signals.price||"").split("|").some(x=>smartContains(q,x)))return null;
 const choices=Object.entries(goods).map(([key,terms])=>({key,score:Math.max(0,...terms.split("|").map(x=>smartScore(q,x)))})).filter(x=>x.score).sort((a,b)=>b.score-a.score);if(!choices.length)return null;
 const doc=await fetchDoc(root+"hurghada-price-guide.html"),els=[...doc.querySelectorAll('tr[data-key]')].filter(e=>e.getAttribute("data-key")===choices[0].key);
 if(!els.length)return null;const out=[];for(const e of els.slice(0,4)){const name=text(e.querySelector('th[scope="row"]')),unit=text(e.querySelector(".unit")),price=text(e.querySelector(".price.original .price-value")||e.querySelector(".price.original")),when=text(e.querySelector(".source time"));
 if(price&&price!=="—")out.push([name,unit,price,when].filter(Boolean).join(" · "))}
 if(!out.length)return null;let row=bank.general[lang]?.prices||bank.general.en.prices;
 return {text:out.join("\n")+"\n\n"+row.answer,links:[target(t[2],root+"hurghada-price-guide.html"),wa()]};
}
function generalResult(row){return {text:row.answer,links:[target(t[2],root+row.path),...(row.path==="contact.html"?[]:[wa()]),...(row.path==="contact.html"?[wa()]:[])]}}
/* Suggest real published experiences when a visitor asks for ideas rather than an exact quote. */
const adviceCopy={
ar:["ممكن نرشح لك برامج حسب ذوقك، دي مجموعة من برامجنا المنشورة:","تحب البحر والجزر، المغامرات، الآثار، ولا برنامج عائلي؟ قول لي كام يوم معاك وعدد الأشخاص والميزانية التقريبية، وأرشح لك أنسب الاختيارات.","أورانج باي – يوم جزيرة وبحر","سنوركلينج البحر الأحمر – الشعاب المرجانية","سفاري الجيب – الصحراء","الأقصر – المعابد والآثار","القاهرة – الأهرامات","جولة الغردقة – المدينة","القارب الزجاجي وشبه الغواصة","هولا هولا – جزيرة","أبو دباب – سنوركلينج","غوص للمبتدئين","غوص للمعتمدين","نايل كروز – استفسر عن البرنامج","فنادق وإقامة","شاهد كل الرحلات","خطط لإجازتك"],
en:["Here are some of our published experiences to consider:","Would you prefer islands and sea, adventure, history, or family activities? Tell me your available days, group size and approximate budget so I can narrow it down.","Orange Bay island trip","Red Sea reef snorkeling","Jeep desert safari","Luxor temples and history","Cairo and pyramids","Hurghada city tour","Glass-bottom boat and semi-submarine","Hula Hula island","Abu Dabbab snorkeling","Introductory diving","Certified diver packages","Nile cruise programme enquiry","Hotels and stays","All experiences","Plan your holiday"],
de:["Hier sind einige unserer veröffentlichten Ausflüge:","Lieber Meer und Inseln, Abenteuer, Geschichte oder Familienaktivitäten? Nenne Reisetage, Personenzahl und ungefähres Budget.","Orange Bay Inselausflug","Schnorcheln am Roten Meer","Jeep-Wüstensafari","Luxor Tempel und Geschichte","Kairo und Pyramiden","Hurghada Stadtrundfahrt","Glasbodenboot und Halbtauchboot","Hula Hula Insel","Abu Dabbab Schnorcheln","Schnuppertauchen","Tauchen für Zertifizierte","Nilkreuzfahrt anfragen","Hotels und Aufenthalt","Alle Erlebnisse","Urlaub planen"],
fr:["Voici quelques expériences publiées sur notre site :","Vous préférez la mer, l'aventure, l'histoire ou les activités en famille ? Indiquez vos jours, le nombre de voyageurs et le budget approximatif.","Île Orange Bay","Snorkeling en mer Rouge","Safari en jeep","Temples de Louxor","Le Caire et les pyramides","Visite de Hurghada","Bateau à fond de verre","Île Hula Hula","Snorkeling à Abu Dabbab","Baptême de plongée","Plongée certifiée","Demande de croisière sur le Nil","Hôtels et séjours","Toutes les expériences","Planifier votre séjour"],
es:["Estas son algunas experiencias publicadas en nuestra web:","¿Prefieres mar e islas, aventura, historia o actividades familiares? Dime los días disponibles, cuántas personas y el presupuesto aproximado.","Isla Orange Bay","Snorkel en el mar Rojo","Safari en jeep","Templos de Luxor","El Cairo y pirámides","Visita de Hurghada","Barco de fondo de cristal","Isla Hula Hula","Snorkel en Abu Dabbab","Bautismo de buceo","Buceo para certificados","Consulta de crucero por el Nilo","Hoteles y estancias","Todas las experiencias","Planifica tus vacaciones"],
it:["Ecco alcune esperienze pubblicate sul nostro sito:","Preferisci mare e isole, avventura, storia o attività per famiglie? Indica giorni, numero di persone e budget indicativo.","Isola Orange Bay","Snorkeling nel Mar Rosso","Safari in jeep","Templi di Luxor","Il Cairo e piramidi","Tour di Hurghada","Barca con fondo di vetro","Isola Hula Hula","Snorkeling ad Abu Dabbab","Prima immersione","Immersioni per brevettati","Richiesta crociera sul Nilo","Hotel e soggiorni","Tutte le esperienze","Pianifica la vacanza"],
pl:["Oto kilka opublikowanych przez nas propozycji:","Wolisz morze i wyspy, przygodę, historię czy atrakcje rodzinne? Podaj liczbę dni, osób i przybliżony budżet.","Wyspa Orange Bay","Snorkeling w Morzu Czerwonym","Safari jeepem","Świątynie w Luksorze","Kair i piramidy","Zwiedzanie Hurghady","Łódź ze szklanym dnem","Wyspa Hula Hula","Snorkeling w Abu Dabbab","Nurkowanie próbne","Nurkowanie z certyfikatem","Zapytanie o rejs po Nilu","Hotele i pobyty","Wszystkie atrakcje","Zaplanuj wakacje"],
cs:["Zde je několik našich zveřejněných zážitků:","Dáváte přednost moři a ostrovům, dobrodružství, historii nebo rodinným aktivitám? Uveďte počet dní, hostů a přibližný rozpočet.","Ostrov Orange Bay","Šnorchlování v Rudém moři","Safari džípem","Chrámy v Luxoru","Káhira a pyramidy","Prohlídka Hurghady","Loď se skleněným dnem","Ostrov Hula Hula","Šnorchlování Abu Dabbab","Zkušební potápění","Potápění pro certifikované","Poptávka plavby po Nilu","Hotely a pobyty","Všechny zážitky","Naplánujte dovolenou"],
ru:["Вот несколько предложений из нашего каталога:","Что вам больше нравится: море и острова, приключения, история или семейный отдых? Укажите дни, число гостей и примерный бюджет.","Остров Оранж-Бей","Снорклинг в Красном море","Сафари на джипах","Храмы Луксора","Каир и пирамиды","Обзорная экскурсия по Хургаде","Лодка с прозрачным дном","Остров Хула-Хула","Снорклинг в Абу-Даббаб","Пробное погружение","Дайвинг для сертифицированных","Запрос круиза по Нилу","Отели и размещение","Все экскурсии","Спланируйте отпуск"],
tr:["Sitemizde yayımlanan bazı deneyim önerilerimiz:","Deniz ve adalar, macera, tarih veya aile etkinliklerinden hangisini tercih edersiniz? Gün sayısı, kişi sayısı ve yaklaşık bütçeyi belirtin.","Orange Bay ada turu","Kızıldeniz şnorkel turu","Cip çöl safarisi","Luksor tapınakları","Kahire ve piramitler","Hurgada şehir turu","Cam tabanlı tekne","Hula Hula adası","Abu Dabbab şnorkel","Deneme dalışı","Sertifikalı dalış","Nil turu talebi","Oteller ve konaklama","Tüm deneyimler","Tatilinizi planlayın"]};
const adviceSignal="افضل|احسن|ترشح|ترشحلي|ترشحولي|ترشحها|تنصح|تنصحني|تنصحوني|اقتراح|اقترح|اقترحلي|رشح|رشحلي|ننصح|ايه البرامج|ايه برنامج|ايه الرحلات|البرامج المتاحه|برامجكم|تقدمهالي|تقدموهالي|ممكن اعمل ايه|اعمل ايه في الغردقه|اروح فين|اماكن حلوه|عايز استمتع|عايز اتفسح|recommend|suggest|best trips|best tours|what to do|what can i do|what can you offer|what trips|any ideas|recommendations|empfehlen|empfehlung|beste ausfluge|was kann ich machen|was kann man machen|que recommandez|recommandez|conseillez|meilleures excursions|que faire|recomiendas|recomendar|recomienda|mejores excursiones|que hacer|consigli|consiglia|migliori escursioni|cosa fare|polecasz|polecacie|najlepsze wycieczki|co robic|doporucujete|doporucite|nejlepsi vylety|co delat|посоветуйте|рекомендуете|лучшие экскурсии|что делать|куда поехать|onerirsiniz|oneriyor|tavsiye|en iyi turlar|ne yapabilirim";
const adviceGroups=[
["sea","بحر|جزيره|جزر|شاطئ|بحريه|sea|island|beach|meer|insel|strand|mer|ile|plage|mar|isla|playa|mare|isola|spiaggia|morze|wyspa|plaza|more|ostrov|море|остров|пляж|deniz|ada|plaj",[0,1,7,8]],
["history","اثار|تاريخ|معابد|اهرامات|ثقافه|history|culture|pyramids|temples|geschichte|tempel|pyramiden|histoire|temples|pyramides|historia|piramides|templi|storia|historia|swiatynie|historie|chramy|история|храмы|пирамиды|tarih|piramitler|tapinak",[3,4,5,11]],
["family","عائله|عايله|عيله|عائليه|عائلات|اطفال|طفل|ولاد|اسره|family|children|kids|familie|kinder|famille|enfants|familia|ninos|famiglia|bambini|rodzina|dzieci|rodina|deti|семья|дети|aile|cocuk",[6,0,5]],
["desert","سفاري|مغامرات|صحراء|مغامره|desert|safari|adventure|wuste|abenteuer|desert|aventure|desierto|aventura|deserto|avventura|pustynia|przygoda|poust|dobrodruzstvi|пустыня|сафари|col|macera",[2,5]],
["dive","غوص|غطس|سنوركل|سنوركلينج|diving|snorkel|tauchen|schnorcheln|plongee|buceo|immersioni|nurkowanie|potapeni|дайвинг|снорклинг|dalis",[1,8,9,10]],
["stay","فنادق|فندق|اقامه|hotel|hotels|hebergement|alojamiento|albergo|hotele|ubytovani|отель|отели|otel",[12]],
["cruise","كروز|نايل|نيل|cruise|nile|nilkreuzfahrt|croisiere|crucero|crociera|rejs|plavba|круиз|nil",[11]]];
const advicePaths=["tours/orange-bay.html","tours/reef-snorkeling.html","tours/jeep-desert-safari.html","tours/luxor-day-trip.html","tours/cairo-day-trip.html","tours/hurghada-city-tour.html","tours/semi-submarine-and-glass-bottom-boat.html","tours/hula-hula-island.html","tours/abu-dabbab-bay.html","tours/intro-diving.html","tours/daily-diving.html","booking.html","hotels/index.html"];
function recommendation(q,last,g){
 const signal=hasSmart(q,adviceSignal);
 const group=adviceGroups.find(x=>hasSmart(q,x[1]));
 const continuation=last?.advice&&group&&words(q).length<=12;
 const broad=!g&&!any(q,priceWords)&&!hasSmart(q,"سعر|تكلفه|price|cost|tarif|precio|prezzo|preis|cena|цена|fiyat")&&(group||hasSmart(q,"برامج|برنامج|رحلات|تجارب|excursions|activities|ausfluge|excursiones|escursioni|wycieczki|vylety|экскурсии|turlar"));
 if(!signal&&!continuation&&!broad)return null;
 if(g&&["payment","cancel","contact","sim","language","wallet","arrival","weather","safety","transfer","prices"].includes(g.id)&&!group)return null;
 const a=adviceCopy[lang]||adviceCopy.en,ids=group?group[2]:[0,1,2,3,4,11,12];
 const selected=ids.map(i=>({label:a[i+2],url:root+advicePaths[i]}));
 return {text:a[0]+"\n\n"+selected.map(x=>"• "+x.label).join("\n")+"\n\n"+a[1]+"\n"+t[10],links:[...selected,...(g?.row?.path?[target(t[2],root+g.row.path)]:[]),target(a[15],root+"all-tours.html"),target(a[16],root+"booking.html")],subject:{advice:true}};
}

/* Conversational opening, general news and polite clarification in all site languages.
   No live news or availability claim without a published source. */
const talk={
ar:["أهلاً بيك! 😊 أنا مساعد أتلانتس. موجود عشان أساعدك تخطط لإجازتك في مصر. تحب نبدأ بالرحلات، الفنادق، النايل كروز، الغوص، ولا الانتقالات؟","أخبارنا حلوة إن شاء الله! 😊 عندنا برامج رحلات بحرية وجزر، غوص وسنوركلينج، سفاري، جولات الأقصر والقاهرة، فنادق ونايل كروز. تحب تشوف العروض المنشورة ولا أرشح لك برنامج مناسب لإجازتك؟ الأسعار والتوفر النهائي بنتأكد منهم قبل الحجز.","أكيد، تحت أمرك! قول لي إيه اللي بتدور عليه: رحلة، فندق، غوص، كروز، انتقالات، ولا برنامج إجازة كامل؟","العفو، أنا موجود في أي وقت. 😊 تحب أساعدك في حاجة تانية؟","مع السلامة، نتمنى لك إجازة جميلة في مصر! 🌴","فاهم إنك محتاج مساعدة. خلينا نحدد المطلوب: عايز معلومات عن رحلة معينة، فندق، سعر، كروز أو برنامج كامل؟ ممكن تكتب اسم المكان أو النشاط وأحاول أساعدك من البيانات المنشورة.","العروض المنشورة","كل الرحلات","الفنادق","خدمات أتلانتس"],
en:["Hello! 😊 I'm the Atlantis travel guide. Shall we start with excursions, hotels, Nile cruises, diving or transfers?","Welcome! We have island and sea trips, diving and snorkeling, desert safaris, Luxor and Cairo experiences, hotels and Nile cruise enquiries. Would you like to see our published offers or find a suitable holiday programme? Final rates and availability need confirmation.","Of course! Tell me what you're looking for: a trip, hotel, diving, cruise, transfer or a complete holiday plan?","You're welcome! 😊 Can I help with anything else?","Goodbye! We wish you a wonderful holiday in Egypt. 🌴","Let's narrow it down. Are you asking about a particular tour, hotel, price, cruise or holiday programme? Tell me the name or activity and I'll look for published details.","Published offers","All experiences","Hotels","Atlantis services"],
de:["Hallo! 😊 Ich bin der Atlantis-Reiseführer. Geht es um Ausflüge, Hotels, Nilkreuzfahrten, Tauchen oder Transfers?","Willkommen! Wir haben Insel- und Meerestouren, Schnorcheln, Tauchen, Wüstensafaris, Luxor, Kairo, Hotels und Nilkreuzfahrt-Anfragen. Möchtest du veröffentlichte Angebote sehen oder einen passenden Urlaubsplan? Preise und Verfügbarkeit müssen bestätigt werden.","Gern! Suchst du einen Ausflug, ein Hotel, Tauchen, eine Kreuzfahrt, einen Transfer oder einen ganzen Urlaubsplan?","Sehr gern! 😊 Kann ich noch weiterhelfen?","Auf Wiedersehen und einen schönen Urlaub in Ägypten! 🌴","Geht es um einen Ausflug, ein Hotel, einen Preis, eine Kreuzfahrt oder Urlaubsplanung? Nenne den Namen oder die Aktivität.","Veröffentlichte Angebote","Alle Erlebnisse","Hotels","Atlantis-Leistungen"],
fr:["Bonjour ! 😊 Je suis le guide Atlantis. Excursions, hôtels, croisières sur le Nil, plongée ou transferts ?","Bienvenue ! Nous proposons des excursions en mer et sur les îles, plongée, snorkeling, safari, visites de Louxor et du Caire, hôtels et demandes de croisière. Voulez-vous voir nos offres publiées ou un programme adapté ? Prix et disponibilité à confirmer.","Bien sûr ! Cherchez-vous une excursion, un hôtel, une plongée, une croisière, un transfert ou un séjour complet ?","Avec plaisir ! 😊 Puis-je vous aider autrement ?","Au revoir et bonnes vacances en Égypte ! 🌴","Pouvez-vous préciser : excursion, hôtel, prix, croisière ou programme ? Donnez le nom ou l'activité.","Offres publiées","Toutes les expériences","Hôtels","Services Atlantis"],
es:["¡Hola! 😊 Soy el guía Atlantis. ¿Excursiones, hoteles, cruceros por el Nilo, buceo o traslados?","¡Bienvenido! Tenemos excursiones de mar e islas, buceo y snorkel, safaris, Luxor, El Cairo, hoteles y consultas de cruceros. ¿Quieres ver las ofertas publicadas o un programa para tus vacaciones? Precios y disponibilidad por confirmar.","¡Claro! ¿Buscas una excursión, hotel, buceo, crucero, traslado o programa completo?","¡De nada! 😊 ¿Puedo ayudarte con algo más?","¡Hasta luego y felices vacaciones en Egipto! 🌴","¿Preguntas por una excursión, hotel, precio, crucero o plan de vacaciones? Dime el nombre o la actividad.","Ofertas publicadas","Todas las experiencias","Hoteles","Servicios Atlantis"],
it:["Ciao! 😊 Sono la guida Atlantis. Escursioni, hotel, crociere sul Nilo, immersioni o transfer?","Benvenuto! Abbiamo escursioni mare e isole, immersioni e snorkeling, safari, Luxor, Il Cairo, hotel e richieste crociere. Vuoi vedere le offerte pubblicate o un programma per la tua vacanza? Prezzi e disponibilità da confermare.","Certo! Cerchi un'escursione, hotel, immersione, crociera, transfer o programma completo?","Prego! 😊 Posso aiutarti ancora?","Arrivederci e buone vacanze in Egitto! 🌴","Puoi precisare? Escursione, hotel, prezzo, crociera o programma? Indica nome o attività.","Offerte pubblicate","Tutte le esperienze","Hotel","Servizi Atlantis"],
pl:["Cześć! 😊 Jestem przewodnikiem Atlantis. Wycieczki, hotele, rejsy po Nilu, nurkowanie czy transfery?","Witaj! Mamy wycieczki morskie i na wyspy, nurkowanie, snorkeling, safari, Luksor i Kair, hotele oraz zapytania o rejsy. Chcesz zobaczyć opublikowane oferty czy plan urlopu? Ceny i dostępność do potwierdzenia.","Jasne! Szukasz wycieczki, hotelu, nurkowania, rejsu, transferu czy pełnego planu?","Nie ma za co! 😊 W czym jeszcze pomóc?","Do widzenia i udanych wakacji w Egipcie! 🌴","Doprecyzuj: wycieczka, hotel, cena, rejs czy plan? Podaj nazwę lub aktywność.","Opublikowane oferty","Wszystkie atrakcje","Hotele","Usługi Atlantis"],
cs:["Dobrý den! 😊 Jsem průvodce Atlantis. Výlety, hotely, plavby po Nilu, potápění nebo transfery?","Vítejte! Nabízíme výlety k moři a na ostrovy, šnorchlování, potápění, safari, Luxor, Káhiru, hotely a poptávky plaveb. Chcete zveřejněné nabídky nebo plán dovolené? Ceny a dostupnost je nutné potvrdit.","Jistě! Hledáte výlet, hotel, potápění, plavbu, transfer nebo celý plán dovolené?","Rádo se stalo! 😊 Mohu ještě pomoci?","Na shledanou a krásnou dovolenou v Egyptě! 🌴","Upřesněte prosím: výlet, hotel, cena, plavba nebo plán? Napište název či aktivitu.","Zveřejněné nabídky","Všechny zážitky","Hotely","Služby Atlantis"],
ru:["Здравствуйте! 😊 Я путеводитель Atlantis. Экскурсии, отели, круизы по Нилу, дайвинг или трансферы?","Добро пожаловать! Есть морские экскурсии, острова, дайвинг, снорклинг, сафари, Луксор и Каир, отели и запросы круизов. Хотите увидеть опубликованные предложения или план отпуска? Цены и наличие уточняются.","Конечно! Ищете экскурсию, отель, дайвинг, круиз, трансфер или план отдыха?","Пожалуйста! 😊 Могу помочь ещё?","До свидания и прекрасного отдыха в Египте! 🌴","Уточните: экскурсия, отель, цена, круиз или план отдыха? Напишите название или занятие.","Опубликованные предложения","Все экскурсии","Отели","Услуги Atlantis"],
tr:["Merhaba! 😊 Ben Atlantis seyahat rehberiyim. Turlar, oteller, Nil turları, dalış veya transferlerle mi ilgileniyorsunuz?","Hoş geldiniz! Deniz ve ada turları, dalış, şnorkel, safari, Luksor ve Kahire, oteller ve Nil turu taleplerimiz var. Yayımlanan teklifleri görmek mi yoksa tatil planı mı istersiniz? Fiyat ve müsaitlik onaylanmalıdır.","Tabii! Tur, otel, dalış, gemi turu, transfer veya tüm tatil planı mı arıyorsunuz?","Rica ederim! 😊 Başka nasıl yardımcı olayım?","Hoşça kalın, Mısır'da harika tatiller! 🌴","Lütfen belirtin: tur, otel, fiyat, gemi turu veya tatil planı? İsim veya etkinliği yazın.","Yayımlanan teklifler","Tüm deneyimler","Oteller","Atlantis hizmetleri"]};
const talkPhrases=[
"اهلا|اهلين|السلام عليكم|صباح الخير|مساء الخير|ازيك|ازيكم|عامل ايه|عاملين ايه|كيف حالك|هاي|هلو|مرحبا|hello|hi|hey|good morning|good evening|how are you|hallo|guten morgen|guten abend|wie geht es dir|bonjour|salut|bonsoir|comment ca va|hola|buenos dias|buenas tardes|como estas|ciao|buongiorno|buonasera|come stai|czesc|dzien dobry|jak sie masz|ahoj|dobry den|jak se mas|привет|здравствуйте|доброе утро|как дела|merhaba|selam|gunaydin|nasilsin",
"اخبار|ايه الاخبار|الاخبار ايه|اخباركم ايه|ايه اخباركم|ايه الجديد|فيه جديد|في جديد|ايه الدنيا|ايه اخر الاخبار|جديدكم ايه|what s new|whats new|what s up|any news|latest news|what is new|was gibt es neues|was ist neu|quoi de neuf|des nouvelles|que hay de nuevo|que novedades|novita|cosa c e di nuovo|co nowego|jakies nowosci|co je noveho|что нового|какие новости|ne var ne yok|yenilikler",
"ممكن تساعدني|ساعدني|محتاج مساعده|محتاج مساعدتك|عايز مساعده|ممكن اسالك|عايز اسالك|عندي سؤال|can you help|help me|i need help|i have a question|hilf mir|kannst du mir helfen|ich habe eine frage|aidez moi|pouvez vous m aider|j ai une question|puedes ayudarme|necesito ayuda|tengo una pregunta|mi aiuti|ho una domanda|pomoz mi|mam pytanie|pomozte mi|mam dotaz|помогите|у меня вопрос|yardim et|sorum var",
"شكرا|تسلم|تمام شكرا|متشكر|مشكور|thank you|thanks|danke|merci|gracias|grazie|dziekuje|dekuji|спасибо|tesekkurler",
"مع السلامه|سلام|باي|اشوفك بعدين|goodbye|bye|see you|tschuss|auf wiedersehen|au revoir|adios|arrivederci|do widzenia|na shledanou|до свидания|gorusuruz|hosca kal"];
function conversation(q,g){
 const type=talkPhrases.findIndex((phrases,i)=>hasSmart(q,phrases)&&words(q).length<=(i===1?13:i===2?10:7));
 if(type<0)return null;
 // Specific service intents win over casual introductions; news and greetings are only for general questions.
 if(g&&!["services","thanks"].includes(g.id))return null;
 const v=talk[lang]||talk.en;
 return {text:v[type],links:type>=3?[]:type===1?[target(v[6],root+"offers.html"),target(v[7],root+"all-tours.html"),target(v[8],root+"hotels/index.html")]:[target(v[9],root+"index.html#atl-home-services"),target(v[7],root+"all-tours.html")]};
}

async function expandedAnswer(question,last){
 let bank;try{bank=await fetchDoc("/js/atlantis-faq-bank.json","json")}catch{return null}
 if(!bank?.entities||!bank?.general)return null;
 const q=norm(question),g=matchBankGeneral(q,bank);if(!q)return null;
 const locale=bank.general[lang]||bank.general.en,hr=rankedEntities(q,bank.entities.hotels,allHotelAliases),tr=rankedEntities(q,bank.entities.tours,alias);
 const h=pickEntity(hr),trip=pickEntity(tr);
 const transferIntent=g?.id==="transfer";
 const compare=any(q,"فرق|الفرق|قارن|مقارنه|اختار بين|احسن من|compare|difference|versus|vs|vergleich|unterschied|difference entre|comparer|diferencia|comparar|differenza|confronta|porownaj|roznica|porovnat|rozdil|сравнить|разница|karsilastir|fark");
 if(compare){const set=(hr.length>=2&&hr[1].score>=50)?hr.slice(0,2):tr.length>=2&&tr[1].score>=50?tr.slice(0,2):null;
 if(set){try{const useHotels=set[0].category===undefined;const result=await Promise.all(set.map(x=>useHotels?targetedHotel(x,q,questionType(q,bank,"hotel")):targetedTour({...x,path:root+"tours/"+x.id+".html"},q,questionType(q,bank,"tour")||"price")));if(result.every(Boolean))return {text:result.map(x=>x.text).join("\n\n"),links:[...result.flatMap(x=>x.links.filter(a=>!a.url.startsWith("https://wa.me/"))),wa()]};}catch{}}
 }
 if(trip&&(!h||transferIntent||trip.score>h.score+10)){try{return await targetedTour({...trip,path:root+"tours/"+trip.id+".html"},q,questionType(q,bank,"tour"))}catch{return null}}
 if(h){try{return await targetedHotel(h,q,questionType(q,bank,"hotel"))}catch{return null}}
 const suggestion=recommendation(q,last,g);if(suggestion)return suggestion;
 const chat=conversation(q,g);if(chat)return chat;
 // A short follow-up about price, rooms, meals, pickup etc. refers to the latest named service.
 const kt=questionType(q,bank,"tour"),kh=questionType(q,bank,"hotel");
 if(last&&words(q).length<=8&&!smartContains(q,"unknown")&&!smartContains(q,"غير معروف")&&!smartContains(q,"فندق")&&!smartContains(q,"hotel")&&(!g||['child','available','booking'].includes(g.id))){
  if(last.path&&kt){try{return await targetedTour(last,q,kt)}catch{}}
  if(last.hotel&&kh){try{return await targetedHotel({id:last.hotel},q,kh)}catch{}}
 }
 // Select a current, source-backed item when the customer asks for a local product price.
 try{const localPrice=await itemPrices(q,bank);if(localPrice)return localPrice}catch{}
 if(hr.length>=2&&hr[0].score===hr[1].score&&g?.id!=="compare"){const rows=hr.slice(0,3);return {text:locale.compare.answer,links:rows.map(x=>target(x.title,root+"hotels/"+x.id+".html"))}}
 if(g)return generalResult(g.row);
 if(any(q,hotelWords)){const result=generalResult(locale.hotels);if(any(q,priceWords))result.text=t[6]+"\n\n"+result.text;return result;}
 if(any(q,priceWords))return generalResult(locale.prices);
 return null;
}

/* Optional voice input/output. No recording by Atlantis; the browser may process audio or voice remotely. */
const voiceCopy={
ar:["🎙️ اتكلم","■ وقف المايك","🔊 اسمع الرد","■ وقف الصوت","جاري الاستماع… راجع الكلام قبل الإرسال.","المايك مش متاح هنا أو لم يتم السماح به. اكتب سؤالك عادي.","الصوت اختياري؛ المتصفح ممكن يستخدم خدمة صوت خارجية. لا تشارك معلومات حساسة.","قراءة الصوت مش متاحة على الجهاز ده."],
en:["🎙️ Speak","■ Stop mic","🔊 Listen","■ Stop audio","Listening… review the text before sending.","Microphone unavailable or permission denied. You can still type.","Voice is optional; your browser may use an external speech service. Don't share sensitive information.","Speech playback is unavailable on this device."],
de:["🎙️ Sprechen","■ Mikro stoppen","🔊 Anhören","■ Ton stoppen","Ich höre zu… Prüfe den Text vor dem Senden.","Mikrofon nicht verfügbar oder keine Erlaubnis. Du kannst schreiben.","Sprache optional; der Browser kann einen externen Sprachdienst nutzen. Keine sensiblen Daten teilen.","Sprachausgabe nicht verfügbar."],
fr:["🎙️ Parler","■ Arrêter le micro","🔊 Écouter","■ Arrêter l’audio","Écoute… vérifiez le texte avant envoi.","Micro indisponible ou refusé. Vous pouvez écrire.","Voix facultative : le navigateur peut utiliser un service vocal externe. Pas de données sensibles.","Lecture vocale indisponible."],
es:["🎙️ Hablar","■ Detener micro","🔊 Escuchar","■ Detener audio","Escuchando… revisa el texto antes de enviarlo.","Micrófono no disponible o sin permiso. Puedes escribir.","Voz opcional; el navegador puede usar un servicio de voz externo. No compartas datos sensibles.","Lectura de voz no disponible."],
it:["🎙️ Parla","■ Ferma microfono","🔊 Ascolta","■ Ferma audio","Ascolto… controlla il testo prima di inviare.","Microfono non disponibile o permesso negato. Puoi scrivere.","Voce facoltativa; il browser può usare un servizio vocale esterno. Non condividere dati sensibili.","Lettura vocale non disponibile."],
pl:["🎙️ Mów","■ Zatrzymaj mikrofon","🔊 Odsłuchaj","■ Zatrzymaj dźwięk","Słucham… sprawdź tekst przed wysłaniem.","Mikrofon niedostępny lub brak zgody. Możesz pisać.","Głos opcjonalny; przeglądarka może korzystać z zewnętrznej usługi. Nie podawaj danych wrażliwych.","Odtwarzanie głosu niedostępne."],
cs:["🎙️ Mluvte","■ Zastavit mikrofon","🔊 Poslechnout","■ Zastavit zvuk","Poslouchám… před odesláním zkontrolujte text.","Mikrofon není dostupný nebo povolený. Můžete psát.","Hlas volitelný; prohlížeč může využít externí hlasovou službu. Nesdílejte citlivé údaje.","Hlasové čtení není dostupné."],
ru:["🎙️ Говорить","■ Стоп микрофон","🔊 Прослушать","■ Стоп звук","Слушаю… проверьте текст перед отправкой.","Микрофон недоступен или нет разрешения. Можно писать.","Голос необязателен; браузер может использовать внешний речевой сервис. Не сообщайте конфиденциальные данные.","Озвучивание недоступно."],
tr:["🎙️ Konuş","■ Mikrofonu durdur","🔊 Dinle","■ Sesi durdur","Dinliyorum… göndermeden önce metni kontrol edin.","Mikrofon kullanılamıyor veya izin yok. Yazabilirsiniz.","Ses isteğe bağlıdır; tarayıcı harici ses hizmeti kullanabilir. Hassas veri paylaşmayın.","Sesli okuma kullanılamıyor."]};
const voiceLocale={ar:"ar-EG",en:"en-GB",de:"de-DE",fr:"fr-FR",es:"es-ES",it:"it-IT",pl:"pl-PL",cs:"cs-CZ",ru:"ru-RU",tr:"tr-TR"};
function installVoice(panel,form,input,status){
 const v=voiceCopy[lang]||voiceCopy.en, locale=voiceLocale[lang]||"en-GB", Rec=window.SpeechRecognition||window.webkitSpeechRecognition, synth=window.speechSynthesis;
 let rec=null,activeVoice=null,utterance=null;
 const row=document.createElement("div");row.className="atl-voice-controls";row.style.cssText="display:flex;align-items:center;gap:7px;flex-wrap:wrap;margin:6px 0";
 const mic=document.createElement("button");mic.type="button";mic.id="atl-voice-mic";mic.textContent=v[0];mic.setAttribute("aria-pressed","false");mic.style.cssText="min-height:40px;font-size:12px;flex:0 0 auto";
 const hint=document.createElement("small");hint.textContent=v[6];hint.style.cssText="font-size:10px;color:#c7dce0;flex:1 1 140px";
 if(Rec)row.append(mic);else{const unavailable=document.createElement("small");unavailable.textContent=v[5];unavailable.style.color="#c7dce0";row.append(unavailable)}
 row.append(hint);form.insertAdjacentElement("afterend",row);
 function resetMic(){rec=null;mic.textContent=v[0];mic.setAttribute("aria-pressed","false")}
 function endMic(){if(rec){const old=rec;resetMic();try{old.abort()}catch{}}}
 function stopSound(){if(activeVoice){activeVoice.textContent=v[2];activeVoice.setAttribute("aria-pressed","false")}activeVoice=null;utterance=null;try{synth?.cancel()}catch{}}
 mic.addEventListener("click",()=>{
 if(input.disabled)return;
 if(rec){try{rec.stop()}catch{endMic()}return}
 stopSound();let r;try{r=new Rec()}catch{status.textContent=v[5];return}
 rec=r;r.lang=locale;r.continuous=false;r.interimResults=false;r.maxAlternatives=1;
 r.onstart=()=>{if(rec!==r)return;mic.textContent=v[1];mic.setAttribute("aria-pressed","true");status.textContent=v[4]};
 r.onresult=e=>{if(rec!==r)return;let speech="";for(let i=e.resultIndex;i<e.results.length;i++)if(e.results[i].isFinal)speech+=e.results[i][0].transcript+" ";if(speech.trim()){input.value=(input.value.trim()+" "+speech.trim()).trim().slice(0,2000);input.dispatchEvent(new Event("input",{bubbles:true}));input.focus({preventScroll:true})}};
 r.onerror=()=>{if(rec===r){resetMic();status.textContent=v[5]}};
 r.onend=()=>{if(rec===r){resetMic();if(status.textContent===v[4])status.textContent=""}};
 try{r.start()}catch{resetMic();status.textContent=v[5]}
 });
 function speakButton(box,answer){
 if(!synth||!window.SpeechSynthesisUtterance)return;
 const b=document.createElement("button");b.type="button";b.className="atl-voice-listen";b.textContent=v[2];b.setAttribute("aria-pressed","false");b.style.cssText="min-height:36px;margin-top:8px";
 b.addEventListener("click",()=>{
 if(activeVoice===b){stopSound();return}
 endMic();stopSound();const u=new SpeechSynthesisUtterance(answer);u.lang=locale;u.rate=.96;
 const voices=synth.getVoices();const same=voices.filter(x=>x.lang.toLowerCase().split("-")[0]===locale.toLowerCase().split("-")[0]);
 const choice=same.find(x=>x.localService&&x.lang.toLowerCase()===locale.toLowerCase())||same.find(x=>x.localService)||same.find(x=>x.lang.toLowerCase()===locale.toLowerCase())||same[0];
 if(choice)u.voice=choice;else if(voices.length){status.textContent=v[7];return}
 activeVoice=b;utterance=u;b.textContent=v[3];b.setAttribute("aria-pressed","true");
 const finish=()=>{if(utterance===u){activeVoice=null;utterance=null;b.textContent=v[2];b.setAttribute("aria-pressed","false")}};
 u.onend=finish;u.onerror=()=>{if(utterance===u)status.textContent=v[7];finish()};
 try{synth.speak(u)}catch{finish();status.textContent=v[7]}
 });box.append(b)
 }
 const stop=()=>{endMic();stopSound()};
 panel.querySelector("#atl-ai-close")?.addEventListener("click",stop);
 document.querySelector("#atl-ai-float")?.addEventListener("click",()=>{if(!panel.hidden)stop()});
 document.addEventListener("visibilitychange",()=>{if(document.hidden)stop()});
 window.addEventListener("pagehide",stop);
 return {speakButton,stop,mic};
}

function init(){
 const panel=document.querySelector("#atl-ai"),form=document.querySelector("#atl-ai-form"),input=document.querySelector("#atl-ai-input"),send=document.querySelector("#atl-ai-send"),log=document.querySelector("#atl-ai-log"),status=document.querySelector("#atl-ai-status"),clear=document.querySelector("#atl-ai-clear");
 if(!panel||!form||!input||!send||!log||!clear||!status||form.dataset.localGuide)return;
 form.dataset.localGuide="1";let busy=false,cloudOnce=false,last=null;
 const header=document.querySelector("#atl-ai-title"), intro=panel.querySelector('[data-ai="intro"]');
 const privacy=panel.querySelector('[data-ai="privacy"]');
 const labels=localUI[lang]||localUI.en;
 function label(el,value){if(!el)return;el.removeAttribute("data-ai");el.textContent=value;}
 function formatUI(){label(header,t[0]);label(intro,t[1]);label(privacy,localPrivacy[lang]||localPrivacy.en);label(send,labels[0]);label(clear,labels[1]);label(document.querySelector("#atl-ai-float"),labels[2]);input.placeholder=t[12];input.setAttribute("aria-label",t[12]);panel.querySelectorAll("[data-question]").forEach((el,i)=>label(el,labels[i+3]||el.textContent));}
 formatUI();new MutationObserver(formatUI).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
 const cloud=document.createElement("button");cloud.type="button";cloud.textContent=t[3];cloud.style.cssText="margin-block:6px;min-height:38px;font-size:12px";form.insertAdjacentElement("afterend",cloud);
 const note=document.createElement("small");note.textContent=labels[6];note.style.cssText="display:block;margin:5px 0;line-height:1.4";cloud.insertAdjacentElement("afterend",note);
 const voice=installVoice(panel,form,input,status);
 const uiStyle=document.createElement("style");uiStyle.textContent="#atl-ai #atl-ai-title{color:#edf4f4!important;font-size:clamp(16px,4vw,20px)!important}#atl-ai-log .ai-msg{flex-shrink:0}#atl-ai .atl-voice-controls button{min-height:40px}#atl-ai .atl-voice-listen{color:#cbedf0}";document.head.append(uiStyle);
 function add(message,isUser=false){const box=document.createElement("div");box.className="ai-msg"+(isUser?" ai-user":"");box.dir="auto";box.style.whiteSpace="pre-line";box.textContent=message.text;if(message.links?.length){const nav=document.createElement("div");nav.style.cssText="display:flex;flex-wrap:wrap;gap:6px;margin-top:9px;white-space:normal";
 for(const link of message.links){const a=document.createElement("a");a.href=link.url;a.textContent=link.label;a.style.cssText="border:1px solid #79d5db;color:#cbedf0;background:#102b38;border-radius:7px;padding:7px 9px;font-size:12px;text-decoration:none";nav.append(a)}box.append(nav)}
 if(!isUser)voice.speakButton(box,message.text);
 log.append(box);log.scrollTop=log.scrollHeight;
 }
 const fallback=()=>({text:(talk[lang]||talk.en)[5]+"\n"+t[5],links:[target(t[7],root+"index.html#atl-home-services"),wa()]});
 async function answer(question){
  const enhanced=await expandedAnswer(question,last);if(enhanced)return enhanced;
  const q=norm(question);if(!q)return fallback();
  const special=intent(q);if(special)return special;
  const hotelLikely=any(q,hotelWords)||Object.values(hotelsAlias).some(v=>any(q,v));
  let tours=[],hotels=[];
  const quick=best(q,Object.keys(alias).map(id=>({id,title:id.replace(/-/g," "),path:root+"tours/"+id+".html"})),alias);
  if(quick){try{return await tourAnswer(quick,q)}catch{/* use current catalog if a route changed */}}
  if(!hotelLikely||Object.values(alias).some(v=>any(q,v))){const catalog=await fetchDoc(root+"all-tours.html");tours=[...catalog.querySelectorAll(".tour-card")].map(x=>({id:x.id.replace(/^tour-/,""),title:text(x.querySelector("h3")),summary:text(x.querySelector(".card-body p")),path:x.querySelector("a.tour-image")?.getAttribute("href")})).filter(x=>x.path&&x.path.startsWith(root+"tours/")&&x.title);}
  const trip=best(q,tours,alias);if(trip)return tourAnswer(trip,q);
 const island=any(q,"جزيره|جزر|island|islands|insel|inseln|isla|islas|ile|iles|isola|isole|wyspa|wyspy|ostrov|ostrovy|остров|острова|ada|adalar");
 const diving=any(q,"غوص|غطس|diving|tauchen|plongee|buceo|immersioni|nurkowanie|potapeni|дайвинг|dalis");
 const snorkel=any(q,"سنوركل|سنوركلينج|snorkeling|snorkelling|schnorcheln|snorkel|snorkelet|шнорклинг|snorkel");
 if(island||diving||snorkel){
 const ids=island?["orange-bay","hula-hula-island","paradise-island"]:diving?["intro-diving","daily-diving","open-water"]:["reef-snorkeling","abu-dabbab-bay"];
 const picks=ids.map(id=>tours.find(row=>row.id===id)).filter(Boolean);
 if(picks.length){const details=await Promise.all(picks.map(async r=>{try{const doc=await fetchDoc(r.path);return r.title+" · "+text(doc.querySelector(".at-book .at-price")||doc.querySelector("[data-atl-pricing] li"))+"\n"+r.summary}catch{return r.title+"\n"+r.summary}}));
 return {text:details.join("\n\n")+"\n\n"+t[10],links:[...picks.map(r=>target(r.title,r.path)),wa()]}}
 }

  if(hotelLikely||(!any(q,travelWords+"|"+priceWords+"|"+bookWords)&&q.split(" ").length>=2)){
    const payload=await fetchDoc("/data/atlantis-hotels.json","json");hotels=(payload.hotels||[]).filter(x=>x.id&&x.name).map(x=>({...x,title:x.name}));
    const h=best(q,hotels,hotelsAlias);if(h)return hotelAnswer(h,q)
  }
  if(!hotelLikely&&last?.path&&(any(q,priceWords)||any(q,"مشمول|المشمول|شامل|وشامل|includes|incluye|inklusive|inclus|w cenie|включено"))&&q.length<65)return tourAnswer(last,q);
  if(!hotelLikely&&last?.hotel&&(any(q,priceWords+"|"+diningWords+"|"+roomWords+"|"+facilityWords))&&q.length<75){if(!hotels.length){const payload=await fetchDoc("/data/atlantis-hotels.json","json");hotels=payload.hotels||[];}const h=hotels.find(x=>x.id===last.hotel);if(h)return hotelAnswer(h,q)}
  if(hotelLikely)return {text:t[6],links:[target(t[2],root+"hotels/index.html"),wa()]};
  if(any(q,bookWords))return {text:t[15],links:[booking(),wa()]};
  if(any(q,travelWords+"|"+priceWords+"|island|جزيره|جزر|isla|insel|ostrov|остров"))return {text:t[13],links:[target(t[7],root+"all-tours.html"),target(t[2],root+"price-list.html"),wa()]};
  return fallback();
 }
 cloud.addEventListener("click",()=>{if(busy||input.disabled)return;if(!input.value.trim()){status.textContent=t[12];input.focus();return}cloudOnce=true;form.requestSubmit(send)});
 clear.addEventListener("click",()=>{if(!busy){voice.stop();last=null;setTimeout(()=>{formatUI();log.replaceChildren();add({text:t[13]})},0)}});
 form.addEventListener("submit",async e=>{
 if(cloudOnce){cloudOnce=false;voice.stop();return}
 e.preventDefault();e.stopImmediatePropagation();
 const message=input.value.trim();if(!message||busy||input.disabled||message.length>2000)return;
 voice.stop();busy=true;voice.mic.disabled=true;send.disabled=true;clear.disabled=true;input.disabled=true;cloud.disabled=true;status.textContent=t[4];add({text:message},true);
 try{const result=await answer(message);last=result.subject||null;add(result)}catch{add(fallback())}
 finally{status.textContent="";input.value="";input.disabled=false;send.disabled=false;clear.disabled=false;cloud.disabled=false;voice.mic.disabled=false;busy=false;input.focus({preventScroll:true})}
 },true);
 log.replaceChildren();add({text:t[13]});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();
/* Atlantis home: one primary service picker, compact on-demand secondary content.
   Keep existing DOM nodes, anchors, URLs, price/booking functions and media intact.
   No change to the assistant, data, SEO metadata or inner page templates. */
;(() => {
  "use strict";
  const labels={
    ar:["تصفح المزيد من الرحلات","الفئات، الانتقالات وروابط الرحلات","أدوات وتفضيلات السفر","قارن الفنادق واعرف الأسعار","أفلام وحكايات أتلانتس","جولة في الموقع وأفلام مصر والبحر الأحمر","عن أتلانتس","مميزاتنا وطريقة عملنا"],
    en:["Explore more journeys","Categories, transfers and trip links","Travel tools & preferences","Compare hotels and prices","Atlantis films & stories","Website tour and films from Egypt and the Red Sea","About Atlantis","Our approach and travel highlights"],
    de:["Weitere Reisen entdecken","Kategorien, Transfers und Ausflugslinks","Reisetools & Einstellungen","Hotels und Preise vergleichen","Atlantis Filme & Geschichten","Website-Rundgang und Filme aus Ägypten","Über Atlantis","Unser Ansatz und Reisevorteile"],
    fr:["Découvrir d’autres voyages","Catégories, transferts et excursions","Outils et préférences","Comparer les hôtels et les prix","Films et histoires Atlantis","Visite du site et films d’Égypte","À propos d’Atlantis","Notre approche et nos services"],
    es:["Explora más viajes","Categorías, traslados y excursiones","Herramientas y preferencias","Comparar hoteles y precios","Películas e historias Atlantis","Visita de la web y películas de Egipto","Sobre Atlantis","Nuestro enfoque y ventajas"],
    it:["Esplora altri viaggi","Categorie, transfer e link alle escursioni","Strumenti e preferenze","Confronta hotel e prezzi","Film e storie Atlantis","Tour del sito e film dall’Egitto","Informazioni su Atlantis","Il nostro approccio e vantaggi"],
    pl:["Odkryj więcej wycieczek","Kategorie, transfery i linki do wycieczek","Narzędzia i ustawienia","Porównaj hotele i ceny","Filmy i historie Atlantis","Prezentacja strony i filmy z Egiptu","O Atlantis","Nasze podejście i zalety"],
    cs:["Objevte další výlety","Kategorie, transfery a odkazy na výlety","Nástroje a nastavení","Porovnejte hotely a ceny","Filmy a příběhy Atlantis","Prohlídka webu a filmy z Egypta","O Atlantis","Náš přístup a výhody"],
    ru:["Другие путешествия","Категории, трансферы и ссылки на экскурсии","Инструменты и настройки","Сравнить отели и цены","Фильмы и истории Atlantis","Обзор сайта и фильмы из Египта","Об Atlantis","Наш подход и преимущества"],
    tr:["Daha fazla yolculuk keşfet","Kategoriler, transferler ve tur bağlantıları","Seyahat araçları ve tercihler","Otelleri ve fiyatları karşılaştır","Atlantis filmleri ve hikâyeleri","Site turu ve Mısır filmleri","Atlantis hakkında","Yaklaşımımız ve avantajlarımız"]
  };
  const css=`
  html.atl-home-page.atl-clean-home #atlantis-brand-entrance{min-height:0!important;padding:clamp(28px,4vw,54px) 16px!important;margin:0!important}
  html.atl-home-page.atl-clean-home #atlantis-brand-entrance .atl-brand-center{gap:20px!important}
  html.atl-home-page.atl-clean-home #atlantis-brand-entrance .atl-brand-seal{width:clamp(144px,22vw,260px)!important}
  html.atl-home-page.atl-clean-home #atlantis-brand-entrance .atl-brand-seal::after{inset:-13px}
  html.atl-home-page.atl-clean-home #atlantis-brand-entrance .atl-brand-seal::before{inset:-7px}
  html.atl-home-page.atl-clean-home #atl-home-services{padding-block:clamp(20px,4vw,36px)!important}
  html.atl-home-page.atl-clean-home #atl-home-services .as-intro{margin-block:8px 16px!important;max-width:74ch}
  #atl-home-extra{max-width:1120px;width:calc(100% - 32px);margin:0 auto clamp(24px,5vw,48px);display:grid;gap:10px;box-sizing:border-box}
  #atl-home-extra>.atl-home-disclosure{min-width:0;border:1px solid var(--atl-border,#9ab8b8);border-radius:12px;background:var(--atl-panel,#f7f5ed);color:var(--atl-text,#173b46);overflow:hidden}
  #atl-home-extra>.atl-home-disclosure>summary{list-style:none;display:grid;grid-template-columns:minmax(0,1fr) 24px;gap:12px;align-items:center;padding:14px 16px;min-height:62px;box-sizing:border-box;cursor:pointer;color:inherit;text-align:start}
  #atl-home-extra>.atl-home-disclosure>summary::-webkit-details-marker{display:none}
  #atl-home-extra>.atl-home-disclosure>summary:focus-visible{outline:2px solid #d4ad57;outline-offset:-3px}
  #atl-home-extra>.atl-home-disclosure>summary strong{display:block;font:800 clamp(15px,2.1vw,18px)/1.35 inherit;font-weight:800;font-size:clamp(15px,2.1vw,18px);color:inherit}
  #atl-home-extra>.atl-home-disclosure>summary small{display:block;font-size:12px;line-height:1.5;opacity:.82;margin-top:3px}
  #atl-home-extra>.atl-home-disclosure>summary .atl-home-chevron{display:grid;place-items:center;font-size:22px;line-height:1;transition:transform .2s}
  #atl-home-extra>.atl-home-disclosure[open]>summary{border-bottom:1px solid var(--atl-border,#9ab8b8)}
  #atl-home-extra>.atl-home-disclosure[open]>summary .atl-home-chevron{transform:rotate(180deg)}
  #atl-home-extra .atl-home-disclosure-body{min-width:0;padding:4px 0 12px}
  #atl-home-extra .atl-home-disclosure-body>section{margin-block:0!important;padding-block:clamp(14px,2.5vw,22px)!important;scroll-margin-top:140px}
  #atl-home-extra .atl-home-disclosure-body>.atl-home-transfer .container{max-width:100%}
  #atl-home-extra .atl-home-disclosure-body>.atl-film-archive{margin-block:12px!important}
  #atl-home-extra .atl-home-disclosure-body>.benefits{border:none}
  #atl-home-extra .atl-home-disclosure-body>#about-atlantis .section-header{margin-block:0!important}
  #atl-home-extra .atl-home-disclosure-body>#about-atlantis p{margin-block:8px 12px!important}
  html.atl-home-page.atl-clean-home .why-grid{gap:12px!important}
  html.atl-home-page.atl-clean-home .why-box{display:grid!important;grid-template-columns:32px minmax(0,1fr);gap:4px 10px;align-items:start;text-align:start!important;padding:14px!important}
  html.atl-home-page.atl-clean-home .why-box .why-num{grid-column:1;grid-row:1/3;margin:0!important;font-size:20px!important;line-height:1.5}
  html.atl-home-page.atl-clean-home .why-box h3{grid-column:2;grid-row:1;margin:0!important;font-size:16px!important}
  html.atl-home-page.atl-clean-home .why-box p{grid-column:2;grid-row:2;margin:0!important;font-size:13px!important}
  html.atl-home-page.atl-clean-home .atl-footer-compact{min-width:0}
  html.atl-home-page.atl-clean-home .atl-footer-compact>summary{display:block;list-style:none;font-weight:800;margin-bottom:8px;cursor:pointer}
  html.atl-home-page.atl-clean-home .atl-footer-compact>*:not(summary){display:block}
  @media(max-width:700px){
    html.atl-home-page.atl-clean-home .atl-footer-compact>summary{display:block;list-style:none;cursor:pointer;border:1px solid var(--atl-border,#9ab8b8);border-radius:8px;padding:9px 12px;min-height:40px;font-weight:700}
    html.atl-home-page.atl-clean-home .atl-footer-compact>summary::-webkit-details-marker{display:none}
    html.atl-home-page.atl-clean-home .atl-footer-compact>summary::after{content:"⌄";float:inline-end}
    html.atl-home-page.atl-clean-home .atl-footer-compact:not([open])>*:not(summary){display:none}
    html.atl-home-page.atl-clean-home .atl-footer-compact[open] .footer-links{padding:5px 12px}
    html.atl-home-page.atl-clean-home footer .footer-grid{gap:8px!important}
  }
  html.atl-home-page.atl-clean-home section:has(>.container .why-grid){padding-block:clamp(20px,3vw,34px)!important}
  html.atl-home-page.atl-clean-home .cta{padding-block:clamp(24px,4vw,42px)!important}
  @media(max-width:700px){
    html.atl-home-page.atl-clean-home #atlantis-brand-entrance{padding:24px 12px!important}
    html.atl-home-page.atl-clean-home #atlantis-brand-entrance .atl-brand-seal{width:clamp(125px,36vw,185px)!important}
    html.atl-home-page.atl-clean-home #atlantis-brand-entrance .atl-brand-center{gap:15px!important}
    #atl-home-extra{width:calc(100% - 24px);gap:8px}
    #atl-home-extra>.atl-home-disclosure>summary{padding:11px 12px;min-height:58px}
  }
  @media(prefers-reduced-motion:reduce){#atl-home-extra .atl-home-chevron{transition:none}}
  `;
  function setup(){
    const html=document.documentElement,hero=document.getElementById("atlantis-brand-entrance"),primary=document.getElementById("atl-home-services");
    if(!html.classList.contains("atl-home-page")||!hero||!primary||document.getElementById("atl-home-extra"))return;
    const lang=(html.lang||"en").split("-")[0],t=labels[lang]||labels.en;
    const cat=document.querySelector(".cinematic-categories")?.closest("section");
    const transfer=document.querySelector(".atl-home-transfer"),discovery=document.querySelector(".atl-discovery-links");
    const plan=document.getElementById("plan-hurghada");
    const media=[document.getElementById("atlantis-website-tour"),document.getElementById("hear-egypt"),document.getElementById("atlantis-flagship-film"),document.getElementById("atlantis-red-sea-film"),document.querySelector(".atl-stories-archive")];
    const about=[document.querySelector("section.benefits"),document.getElementById("about-atlantis")];
    const groups=[[cat,transfer,discovery],[plan],media,about];
    // Preserve every existing node and all of its event handlers. Details is native keyboard/touch accessible.
    const container=document.createElement("section");container.id="atl-home-extra";container.setAttribute("aria-label",t[0]);
    groups.forEach((nodes,i)=>{
      const items=nodes.filter(Boolean);if(!items.length)return;
      const box=document.createElement("details");box.className="atl-home-disclosure";box.id="atl-home-extra-"+i;
      const summary=document.createElement("summary");
      const text=document.createElement("span"),title=document.createElement("strong"),desc=document.createElement("small");title.textContent=t[i*2];desc.textContent=t[i*2+1];text.append(title,desc);
      const chevron=document.createElement("span");chevron.className="atl-home-chevron";chevron.textContent="⌄";chevron.setAttribute("aria-hidden","true");
      summary.append(text,chevron);const body=document.createElement("div");body.className="atl-home-disclosure-body";box.append(summary,body);
      for(const item of items)body.append(item);
      // Stop audio/video when the customer closes the film collection.
      box.addEventListener("toggle",()=>{if(!box.open)box.querySelectorAll("video").forEach(v=>{try{v.pause()}catch{}})});
      container.append(box);
    });
    const style=document.createElement("style");style.id="atl-home-compact-css";style.textContent=css;document.head.append(style);
    primary.insertAdjacentElement("afterend",container);html.classList.add("atl-clean-home");
    // Footer links remain exactly as published; collapse groups on small screens.
    const responsive=matchMedia("(max-width:700px)"),footers=[];
    for(const row of document.querySelectorAll("footer .footer-grid > div")){
      const heading=row.querySelector(":scope > h3"),links=row.querySelector(":scope > .footer-links");
      if(!heading||!links)continue;
      const detail=document.createElement("details");detail.className="atl-footer-compact";
      const summary=document.createElement("summary");summary.textContent=heading.textContent.trim();
      detail.append(summary,links);row.replaceChild(detail,heading);footers.push(detail);
    }
    const footerLayout=()=>footers.forEach(d=>{d.open=!responsive.matches});
    footerLayout();responsive.addEventListener?.("change",footerLayout);
    // A bookmarked deep link must still show the target content.
    function revealHash(){
      let id;try{id=decodeURIComponent(location.hash.slice(1))}catch{return}
      if(!id)return;const target=document.getElementById(id);if(!target||!container.contains(target))return;
      let parent=target.closest("details");while(parent){parent.open=true;parent=parent.parentElement?.closest("details")}
      requestAnimationFrame(()=>target.scrollIntoView({block:"start"}));
    }
    addEventListener("hashchange",revealHash);revealHash();
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",setup,{once:true});else setup();
})();


/* Visible homepage preferences: move the actual localized controls, retaining install and theme behavior. */
;(() => {
  "use strict";
  const css = `
  html.atl-home-page .atl-shell>.atl-header-preferences {
    position:relative; z-index:2; display:grid; grid-template-columns:repeat(3,minmax(0,1fr));
    align-items:stretch; gap:8px; width:min(94%,540px); margin:0 auto; padding:0 0 8px;
    box-sizing:border-box; order:1;
  }
  html.atl-home-page .atl-shell.atl-compact-ready>.atl-compact-actions {order:2}
  html.atl-home-page .atl-shell.atl-compact-ready>.atl-quick {order:3}
  html.atl-home-page .atl-shell.atl-compact-ready>.atl-menu {order:4}
  html.atl-home-page .atl-header-preferences>.atl-home-theme {
    display:grid; grid-column:span 2; grid-template-columns:repeat(2,minmax(0,1fr));
    gap:8px; margin:0; min-width:0; align-items:stretch;
  }
  html.atl-home-page .atl-header-preferences:not(:has(>.atl-site-install:not([hidden])))>.atl-home-theme {grid-column:1/-1}
  html.atl-home-page .atl-header-preferences>.atl-site-install[hidden] {display:none!important}
  html.atl-home-page .atl-header-preferences>.atl-site-install:not([hidden]) {
    display:block; min-width:0; margin:0; padding:0; background:none; border:0; border-radius:0;
  }
  html.atl-home-page .atl-header-preferences>.atl-site-install details {height:100%; min-width:0}
  html.atl-home-page .atl-header-preferences :is(.atl-home-theme button,.atl-site-install summary) {
    box-sizing:border-box; display:flex; flex-wrap:wrap; justify-content:center; align-items:center; align-content:center;
    gap:4px; width:100%; min-width:0; height:100%; min-height:44px; padding:6px 5px;
    border:1px solid var(--atl-border,#42636e); border-radius:8px;
    background:var(--atl-panel2,#102f3d); color:var(--atl-text,#f3eee4);
    text-align:center; font:700 13px/1.35 inherit; font-family:inherit; font-size:13px; font-weight:700;
    line-height:1.35; white-space:normal; overflow-wrap:anywhere; cursor:pointer;
  }
  html.atl-home-page .atl-header-preferences .atl-home-theme button[aria-pressed="true"] {
    background:#e6bd71; border-color:#e6bd71; color:#0b2833;
  }
  html.atl-home-page .atl-header-preferences .atl-site-install summary {color:var(--atl-text,#f3eee4); border-color:var(--atl-gold,#d4ad57)}
  html.atl-home-page .atl-header-preferences .atl-site-install-help {
    position:absolute; top:100%; inset-inline:0; z-index:3; padding:14px;
    max-height:50vh; overflow:auto; background:var(--atl-panel,#102f3d); color:var(--atl-text,#f3eee4);
    border:1px solid var(--atl-border,#42636e); border-radius:10px; box-shadow:0 8px 24px #0003;
    text-align:start; font-size:13px; line-height:1.55;
  }
  html.atl-home-page .atl-header-preferences .atl-site-install-help>p {color:inherit;margin:0 0 8px}
  @media(display-mode:standalone){
    html.atl-home-page .atl-header-preferences>.atl-site-install{display:none!important}
    html.atl-home-page .atl-header-preferences>.atl-home-theme{grid-column:1/-1}
  }
  @media(max-width:360px){html.atl-home-page .atl-shell>.atl-header-preferences,html.atl-home-page .atl-header-preferences>.atl-home-theme{gap:5px}}
  `;
  function setup(){
    const root=document.documentElement, shell=document.querySelector("[data-atl-shell]");
    const brand=shell?.querySelector(".atl-brand-row");
    const theme=document.querySelector("#plan-hurghada .atl-home-theme");
    const install=document.querySelector("#plan-hurghada [data-atl-site-install]");
    if(!root.classList.contains("atl-home-page")||!brand||!theme||!install||document.querySelector(".atl-header-preferences"))return;
    const row=document.createElement("div");row.className="atl-header-preferences";
    const style=document.createElement("style");style.id="atl-header-preferences-css";style.textContent=css;document.head.append(style);
    const help=install.querySelector(".atl-site-install-help"), intro=install.querySelector(":scope > p");
    if(help&&intro)help.prepend(intro);
    row.append(theme,install);brand.insertAdjacentElement("afterend",row);
    const details=install.querySelector("details");
    document.addEventListener("click",event=>{if(details?.open&&!install.contains(event.target))details.open=false});
    document.addEventListener("keydown",event=>{if(event.key==="Escape"&&details?.open){details.open=false;details.querySelector("summary")?.focus()}});
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",setup,{once:true});else setup();
})();

/* Homepage enquiry: one visible journey, verified catalog and explicit manual draft.
   The old GET form remains a non-JavaScript fallback; no anonymous DB write. */
;(() => {
  "use strict";
  const W={
   en:["Search for a trip","Type a trip name…","Price on request","Confirm programme, availability and final price before booking.","Your name","Preferred contact","WhatsApp / phone","Email","Open WhatsApp request","Open email draft","I agree Atlantis may use my details to reply to this enquiry.","Optional details","Hotel / ship / accommodation","Questions or special requests","Review and send the draft yourself. No enquiry has been sent or booking confirmed here.","Copy request","Copied","Loading details…","Details unavailable; please ask us.","No matching experience"],
   ar:["ابحث عن رحلة","اكتب اسم الرحلة…","السعر عند الطلب","نؤكد البرنامج والتوفر والسعر النهائي قبل الحجز.","اسمك","طريقة التواصل","واتساب / الهاتف","البريد الإلكتروني","فتح طلب واتساب","فتح مسودة البريد","أوافق على استخدام أتلانتس بياناتي للرد على هذا الاستفسار.","تفاصيل اختيارية","الفندق / المركب / مكان الإقامة","أسئلة أو طلبات خاصة","راجع المسودة وأرسلها بنفسك. لم يُرسل أي طلب ولم يُؤكد أي حجز هنا.","نسخ الطلب","تم النسخ","جاري تحميل التفاصيل…","التفاصيل غير متاحة؛ اسألنا عنها.","لا توجد رحلة مطابقة"],
   de:["Ausflug suchen","Ausflugsnamen eingeben…","Preis auf Anfrage","Programm, Verfügbarkeit und Endpreis vor Buchung bestätigen.","Ihr Name","Kontaktweg","WhatsApp / Telefon","E-Mail","WhatsApp-Anfrage öffnen","E-Mail-Entwurf öffnen","Ich stimme zu, dass Atlantis meine Daten zur Beantwortung dieser Anfrage nutzt.","Weitere Angaben","Hotel / Schiff / Unterkunft","Fragen oder Wünsche","Prüfen und senden Sie den Entwurf selbst. Hier wurde keine Anfrage gesendet oder Buchung bestätigt.","Anfrage kopieren","Kopiert","Details werden geladen…","Details nicht verfügbar; bitte anfragen.","Kein passendes Erlebnis"],
   fr:["Rechercher une excursion","Saisissez le nom…","Prix sur demande","Programme, disponibilité et prix final à confirmer avant réservation.","Votre nom","Mode de contact","WhatsApp / téléphone","E-mail","Ouvrir la demande WhatsApp","Ouvrir le brouillon d’e-mail","J’accepte qu’Atlantis utilise mes coordonnées pour répondre à cette demande.","Détails facultatifs","Hôtel / bateau / hébergement","Questions ou souhaits","Vérifiez et envoyez vous-même le brouillon. Aucune demande n’a été envoyée ni réservation confirmée ici.","Copier la demande","Copié","Chargement des détails…","Détails indisponibles ; contactez-nous.","Aucune expérience correspondante"],
   it:["Cerca un’esperienza","Digita il nome…","Prezzo su richiesta","Programma, disponibilità e prezzo finale da confermare prima di prenotare.","Il tuo nome","Contatto preferito","WhatsApp / telefono","E-mail","Apri richiesta WhatsApp","Apri bozza e-mail","Acconsento all’uso dei dati da parte di Atlantis per rispondere a questa richiesta.","Dettagli facoltativi","Hotel / nave / alloggio","Domande o richieste","Controlla e invia tu la bozza. Nessuna richiesta è stata inviata o prenotazione confermata qui.","Copia richiesta","Copiato","Caricamento dettagli…","Dettagli non disponibili; contattaci.","Nessuna esperienza corrispondente"],
   es:["Buscar una excursión","Escribe el nombre…","Precio a consultar","Programa, disponibilidad y precio final a confirmar antes de reservar.","Tu nombre","Contacto preferido","WhatsApp / teléfono","Correo electrónico","Abrir consulta de WhatsApp","Abrir borrador de correo","Acepto que Atlantis use mis datos para responder a esta consulta.","Detalles opcionales","Hotel / barco / alojamiento","Preguntas o solicitudes","Revisa y envía tú el borrador. Aquí no se ha enviado ninguna consulta ni confirmado reserva.","Copiar consulta","Copiado","Cargando detalles…","Detalles no disponibles; consúltanos.","Ninguna experiencia coincide"],
   pl:["Znajdź wycieczkę","Wpisz nazwę…","Cena na zapytanie","Program, dostępność i cenę końcową potwierdzimy przed rezerwacją.","Twoje imię i nazwisko","Preferowany kontakt","WhatsApp / telefon","E-mail","Otwórz zapytanie WhatsApp","Otwórz szkic e-maila","Zgadzam się na wykorzystanie danych przez Atlantis w celu odpowiedzi na zapytanie.","Szczegóły opcjonalne","Hotel / statek / zakwaterowanie","Pytania lub prośby","Sprawdź i samodzielnie wyślij szkic. Nie wysłano tutaj zapytania ani nie potwierdzono rezerwacji.","Kopiuj zapytanie","Skopiowano","Ładowanie szczegółów…","Szczegóły niedostępne; zapytaj nas.","Brak pasujących atrakcji"],
   ru:["Найти экскурсию","Введите название…","Цена по запросу","Программа, доступность и окончательная цена подтверждаются до бронирования.","Ваше имя","Способ связи","WhatsApp / телефон","E-mail","Открыть запрос WhatsApp","Открыть черновик письма","Я согласен на использование моих данных Atlantis для ответа на запрос.","Дополнительные сведения","Отель / судно / размещение","Вопросы или пожелания","Проверьте и отправьте черновик сами. Здесь запрос не отправлен и бронирование не подтверждено.","Копировать запрос","Скопировано","Загрузка деталей…","Детали недоступны; свяжитесь с нами.","Нет подходящих вариантов"],
   cs:["Najít výlet","Napište název…","Cena na vyžádání","Program, dostupnost a konečnou cenu potvrdíme před rezervací.","Vaše jméno","Způsob kontaktu","WhatsApp / telefon","E-mail","Otevřít poptávku WhatsApp","Otevřít koncept e-mailu","Souhlasím s použitím údajů společností Atlantis k odpovědi na poptávku.","Volitelné údaje","Hotel / loď / ubytování","Dotazy nebo přání","Zkontrolujte a odešlete koncept sami. Zde nebyla odeslána poptávka ani potvrzena rezervace.","Zkopírovat poptávku","Zkopírováno","Načítání detailů…","Detaily nejsou dostupné; kontaktujte nás.","Žádný odpovídající zážitek"],
   tr:["Gezi ara","Gezi adını yazın…","Fiyat talep üzerine","Program, müsaitlik ve nihai fiyat rezervasyondan önce teyit edilir.","Adınız","İletişim tercihi","WhatsApp / telefon","E-posta","WhatsApp talebini aç","E-posta taslağını aç","Atlantis’in talebime yanıt vermek için bilgilerimi kullanmasını kabul ediyorum.","İsteğe bağlı ayrıntılar","Otel / gemi / konaklama","Sorular veya istekler","Taslağı kontrol edip kendiniz gönderin. Burada talep gönderilmedi veya rezervasyon onaylanmadı.","Talebi kopyala","Kopyalandı","Ayrıntılar yükleniyor…","Ayrıntılar mevcut değil; bize sorun.","Eşleşen deneyim yok"]
  };
  function setup(){
    const root=document.querySelector("#atl-quick-book"),form=root?.querySelector("form"),tour=form?.querySelector("#atl-qb-tour"),date=form?.querySelector("#atl-qb-date"),people=form?.querySelector("#atl-qb-people"),submit=form?.querySelector('button[type="submit"]');
    if(!root||!form||!tour||!date||!people||!submit||form.dataset.atlInline)return;
    const lang=document.documentElement.lang||"en",t=W[lang]||W.en;
    const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text)n.textContent=text;return n};
    const field=(id,label,type)=>{const wrap=el("div","atl-qb-inline-field"),l=el("label","",label),f=el(type==="textarea"?"textarea":type==="select"?"select":"input");f.id=id;l.htmlFor=id;if(f.tagName==="INPUT")f.type=type;wrap.append(l,f);return {wrap,f}};
    const search=field("atl-qb-search",t[0],"search");search.f.placeholder=t[1];search.f.autocomplete="off";
    // Keep the native accessible select, with a search that filters its existing trusted options.
    const original=[...tour.options].map(o=>o.cloneNode(true)),placeholder=original[0];
    const searchable=original.slice(1);
    const status=el("p","atl-qb-search-status");status.setAttribute("role","status");
    search.wrap.classList.add("atl-qb-search-wrap");search.wrap.append(status);
    form.insertBefore(search.wrap,tour.closest(".atl-qb-field"));
    const panel=el("section","atl-qb-inline-panel");panel.hidden=true;
    const price=el("strong","atl-qb-inline-price"), desc=el("p","atl-qb-inline-desc"), note=el("p","atl-qb-inline-note",t[3]);price.setAttribute("aria-live","polite");
    const service=field("atl-qb-service","", "select");service.wrap.hidden=true;
    const name=field("atl-qb-name",t[4],"text");name.f.autocomplete="name";name.f.maxLength=100;
    const method=field("atl-qb-method",t[5],"select");method.f.add(new Option("WhatsApp","WhatsApp"));method.f.add(new Option(t[7],"Email"));
    const contact=field("atl-qb-contact",t[6],"tel");contact.f.autocomplete="tel";contact.f.maxLength=180;
    const extras=el("details","atl-qb-extras"),extraSummary=el("summary","",t[11]),hotel=field("atl-qb-hotel",t[12],"text"),notes=field("atl-qb-notes",t[13],"textarea");hotel.f.maxLength=150;notes.f.maxLength=1000;notes.f.rows=2;extras.append(extraSummary,hotel.wrap,notes.wrap);
    const consentLabel=el("label","atl-qb-consent"),consent=el("input");consent.type="checkbox";consent.id="atl-qb-consent";consentLabel.htmlFor=consent.id;consentLabel.append(consent,el("span","",t[10]));
    const details=el("div","atl-qb-inline-contact");details.append(name.wrap,method.wrap,contact.wrap);
    const draftNote=el("p","atl-qb-inline-note",t[14]),copy=el("button","atl-qb-copy",t[15]);copy.type="button";copy.hidden=true;
    const output=el("textarea","atl-qb-copy-text");output.readOnly=true;output.hidden=true;output.rows=6;output.setAttribute("aria-label",t[15]);
    const feedback=el("p","atl-qb-inline-note");feedback.setAttribute("role","status");
    panel.append(price,desc,service.wrap,note,details,extras,consentLabel,submit,draftNote,copy,output,feedback);
    form.append(panel);form.dataset.atlInline="1";
    let selected=null,loader,sequence=0;
    const script=(path,ready)=>ready()?Promise.resolve():new Promise((res,rej)=>{const s=document.createElement("script");s.src=path;s.async=true;s.onload=()=>ready()?res():rej(Error(path));s.onerror=()=>{s.remove();rej(Error(path))};document.head.append(s)});
    function catalog(){if(!loader)loader=Promise.all([script("/js/tours-data.js",()=>Array.isArray(window.ATLANTIS_TOURS)),script("/js/tour-pricing-ui.js",()=>!!window.ATLANTIS_PRICE),lang==="en"?Promise.resolve():script("/js/atlantis-catalog-locales.js",()=>!!window.ATLANTIS_TOUR_LOCALES)]).catch(e=>{loader=null;throw e});return loader;}
    const normalize=x=>String(x||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").trim();
    search.f.addEventListener("input",()=>{const query=normalize(search.f.value),current=tour.value,items=searchable.filter(o=>normalize(o.text+" "+o.value).includes(query));tour.replaceChildren(placeholder.cloneNode(true),...items.map(o=>o.cloneNode(true)));if(items.some(o=>o.value===current))tour.value=current;else if(query&&items.length===1)tour.value=items[0].value;else tour.value="";status.textContent=items.length?"":t[19];if(tour.value!==current)refresh();});
    function syncContact(){const email=method.f.value==="Email";contact.wrap.querySelector("label").textContent=email?t[7]:t[6];contact.f.type=email?"email":"tel";contact.f.autocomplete=email?"email":"tel";contact.f.value="";submit.textContent=email?t[9]:t[8];}
    method.f.addEventListener("change",syncContact);syncContact();
    async function refresh(){
      const id=tour.value,turn=++sequence;selected=null;copy.hidden=true;output.hidden=true;feedback.textContent="";
      panel.hidden=!id;name.f.required=contact.f.required=consent.required=!!id;service.wrap.hidden=true;service.f.replaceChildren();
      if(!id)return;
      price.textContent=t[17];desc.textContent="";note.textContent=t[3];
      try{await catalog();if(turn!==sequence)return;
        const api=window.ATLANTIS_PRICE,record=api.bookingGet(id,id);
        selected=record||null;
        price.textContent=api.summary(record,lang)||t[2];
        const entry=window.ATLANTIS_TOUR_LOCALES?.[lang]?.[record?.id];
        desc.textContent=(entry?.[1]||(lang==="en"?record?.desc:"")||"").trim()||t[18];
        note.textContent=api.word("note",lang);
        const choices=api.luxorBookingChoices(record,lang);
        if(choices?.length){service.wrap.hidden=false;service.wrap.querySelector("label").textContent=api.word("heading",lang);for(const choice of choices)service.f.add(new Option(choice.label,choice.draft));}
        else if(record?.pricing?.vip){service.wrap.hidden=false;service.wrap.querySelector("label").textContent=api.word("heading",lang);service.f.add(new Option(api.word("standard",lang),"Standard"));service.f.add(new Option(api.premium(record,lang),api.premium(record,"en")));}
      }catch(e){if(turn!==sequence)return;price.textContent=t[2];desc.textContent=t[18];}
    }
    tour.addEventListener("change",refresh);tour.addEventListener("focus",()=>catalog().catch(()=>{}),{once:true});
    // Same-page service enquiries re-use the single existing form, never a second generic form.
    function showQuick(){root.scrollIntoView({block:"start",behavior:"auto"});tour.focus({preventScroll:true});}
    form.addEventListener("atl:quick-choice",event=>{const value=event.detail;if(!searchable.some(o=>o.value===value))return;search.f.value="";tour.replaceChildren(placeholder.cloneNode(true),...searchable.map(o=>o.cloneNode(true)));tour.value=value;status.textContent="";refresh();showQuick();});
    document.addEventListener("click",event=>{
      if(event.defaultPrevented||event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
      const a=event.target.closest("a[href]");if(!a||a.target==="_blank")return;
      let url;try{url=new URL(a.href,location.href)}catch(_){return}
      const expected="/"+(lang==="en"?"":lang+"/")+"booking.html";
      if(url.origin!==location.origin||url.pathname!==expected||url.search||url.hash)return;
      event.preventDefault();showQuick();
    });
    function message(){const label=tour.selectedOptions[0]?.textContent.trim()||tour.value, title=selected?.title||label,rate=window.ATLANTIS_PRICE?.summary(selected,"en")||"On request";return ["Hello Atlantis Tours and Experiences! I would like to make a travel enquiry.","Experience: "+title,"Preferred date: "+(date.value||"Flexible"),"Guests: "+people.value,"Estimated starting rate: "+rate,...(!service.wrap.hidden?["Service: "+service.f.value]:[]),"Name: "+name.f.value.trim(),method.f.value+": "+contact.f.value.trim(),"Preferred language: "+lang,"Hotel / ship / accommodation: "+(hotel.f.value.trim()||"Not provided"),"Special requests: "+(notes.f.value.trim()||"None"),"Please confirm availability and final price. Thank you!"].join("\n");}
    // Use the exact existing official enquiry destinations; no booking or database write.
    const destination=(method,text)=>method==="Email"?"mailto:info@atlantistoursegypt.com?subject="+encodeURIComponent("Travel enquiry | Atlantis Tours & Experiences")+"&body="+encodeURIComponent(text):"https://wa.me/201557745501?text="+encodeURIComponent(text);
    form.addEventListener("submit",e=>{e.preventDefault();if(!tour.value||!form.reportValidity())return;const draft=message();copy.hidden=false;output.value=draft;feedback.textContent=t[14];const a=el("a");a.href=destination(method.f.value,draft);a.target="_blank";a.rel="noopener noreferrer";document.body.append(a);a.click();a.remove();});
    copy.addEventListener("click",async()=>{if(!form.reportValidity())return;const draft=message();try{await navigator.clipboard.writeText(draft);feedback.textContent=t[16]}catch(_){output.value=draft;output.hidden=false;output.focus();output.select();}});
    const style=el("style");style.textContent=`
      html.atl-home-page #atl-quick-book form[data-atl-inline] {grid-template-columns:repeat(3,minmax(0,1fr))}
      #atl-quick-book .atl-qb-search-wrap {grid-column:1/-1}
      #atl-quick-book .atl-qb-inline-panel {grid-column:1/-1;border:1px solid #66848b;border-radius:10px;padding:12px;background:#0b2936;color:#f5f1e7;min-width:0}
      #atl-quick-book .atl-qb-inline-panel[hidden],#atl-quick-book .atl-qb-inline-field[hidden],#atl-quick-book .atl-qb-copy[hidden],#atl-quick-book .atl-qb-copy-text[hidden]{display:none!important}
      #atl-quick-book .atl-qb-inline-price{font-size:20px;color:#f0c879;display:block}
      #atl-quick-book .atl-qb-inline-desc{line-height:1.45;margin:4px 0 8px;font-size:14px}
      #atl-quick-book .atl-qb-inline-contact{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:10px 0}
      #atl-quick-book .atl-qb-inline-field{min-width:0}
      #atl-quick-book .atl-qb-inline-field textarea,#atl-quick-book .atl-qb-copy-text{box-sizing:border-box;width:100%;min-width:0;border-radius:6px;padding:8px;resize:vertical;background:white;color:#102d38}
      #atl-quick-book .atl-qb-extras{margin:8px 0;line-height:1.4}
      #atl-quick-book .atl-qb-extras summary{cursor:pointer;font-weight:600;color:#dfcf9b;min-height:28px}
      #atl-quick-book .atl-qb-consent{display:flex;align-items:flex-start;gap:8px;margin:9px 0;line-height:1.45}
      html.atl-home-page #atl-quick-book .atl-qb-consent input{width:18px!important;height:18px!important;min-height:18px!important;flex:0 0 18px;padding:0!important;margin-top:2px!important}
      #atl-quick-book .atl-qb-copy{border:1px solid #80989e;border-radius:6px;padding:7px 10px;background:transparent;color:#eff5f2;margin-top:8px}
      #atl-quick-book .atl-qb-search-status:empty{display:none}
      #atl-quick-book .atl-qb-inline-note{font-size:12px;line-height:1.4}
      #atl-quick-book #atl-qb-search{margin-bottom:5px!important}
      @media(max-width:700px){html.atl-home-page #atl-quick-book form[data-atl-inline]{grid-template-columns:minmax(0,1fr)}
       #atl-quick-book .atl-qb-inline-contact{grid-template-columns:1fr}
       #atl-quick-book .atl-qb-inline-panel{padding:10px}
      }
    `;document.head.append(style);refresh();
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",setup,{once:true});else setup();
})();
