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
    nile:A+"trip-covers/aswan-cover.webp",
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
    const prefix=key==="en"?"/":"/"+key+"/", path=p=>prefix+p;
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
      const entries=idx===0?hotelPhotos.map(([name,id,area,img])=>({title:name,path:"hotels/"+id+".html",img,desc:t[12][area]})):d.entries.map(v=>({title:t[11][v.n],path:v.path,img:v.img,desc:v.sub===null?null:t[v.sub]}));
      for(const v of entries.slice(0,5)){
        const li=el("li"),a=el("a","as-item");a.href=path(v.path);
        const label=el("span","as-item-title",v.title);if(idx===0)label.dir="auto";
        a.append(pic(v.img),label);if(v.desc)a.append(el("span","as-item-sub",v.desc));li.append(a);list.append(li);
      }
      panel.append(list);
      const actions=el("div","as-panel-actions");
      if(d.inquiry)actions.append(linkButton(t[8],d.inquiry));
      actions.append(linkButton(t[10][idx],d.more,!!d.inquiry));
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
