/* Atlantis Intelligence V5 — 10 languages: en, ar, de, fr, it, es, pl, ru, cs, tr. */
const knowledge = [
  [
    [
      "hotel pickup|transfer|pickup|hotel transfer|pick me up|pick us up",
      "For our standard island boat trips, we pick you up from your hotel and bring you back afterwards. Confirm the exact time with our team."
    ],
    [
      "ترانسفير|توصيل|الفندق|هتاخدونا|هتاخدوني|هتاخدنا|بتاخدونا|من الفندق|توصيل الفندق",
      "في رحلات الجزر العادية هناخدك من الفندق ونرجعك تاني. معاد التحرك بالتحديد أكده مع الفريق."
    ],
    [
      "abholung|transfer|hotel|hotelabholung|hoteltransfer",
      "Bei unseren regulären Inselausflügen holen wir euch am Hotel ab und bringen euch zurück. Die genaue Uhrzeit bitte bestätigen lassen."
    ],
    [
      "transfert|hôtel|prise en charge",
      "Pour nos sorties classiques vers les îles, on vient vous chercher à l’hôtel et on vous y ramène. Confirmez l’heure avec l’équipe."
    ],
    [
      "transfer|hotel|ritiro in hotel",
      "Per le normali gite alle isole vi veniamo a prendere in hotel e vi riportiamo lì. Confermate l’orario con il team."
    ],
    [
      "traslado|hotel|recogida en hotel",
      "En nuestras excursiones habituales a las islas os recogemos en el hotel y os llevamos de vuelta. Confirmad la hora con el equipo."
    ],
    [
      "transfer|hotel|odbiór|odbior z hotelu",
      "Na standardowe wycieczki na wyspy odbieramy was z hotelu i odwozimy z powrotem. Potwierdźcie godzinę z zespołem."
    ],
    [
      "трансфер|отель|заберете из отеля",
      "На обычные поездки на острова забираем вас из отеля и привозим обратно. Время уточните у команды."
    ],
    [
      "vyzvednutí|vyzvednuti|transfer|odvoz|hotel|odvoz z hotelu|vyzvednutí v hotelu",
      "U našich standardních výletů lodí na ostrovy vás vyzvedneme v hotelu a po výletě vás zase přivezeme. Přesný čas potvrďte s naším týmem."
    ],
    [
      "transfer|otel|otelden alma|otelden alıyor musunuz|servis",
      "Standart ada tekne turlarımızda sizi otelinizden alır, tur sonunda otelinize geri bırakırız. Kesin saati ekibimizle teyit edin."
    ]
  ],
  [
    [
      "price|cost|how much|prices|trip price|ticket price",
      "Prices depend on the trip, date and guests. Tell our team the trip and children’s ages for a confirmed quote."
    ],
    [
      "سعر|اسعار|بكام|تكلفه|بكام الرحلة|سعر الرحله|تكلفة الرحلة",
      "السعر حسب الرحلة والتاريخ وعدد الناس. ابعت للفريق اسم الرحلة وأعمار الأطفال عشان تعرف السعر المؤكد."
    ],
    [
      "preis|preise|kosten|wieviel|ausflugspreis",
      "Der Preis hängt vom Ausflug, Datum und den Gästen ab. Nennt dem Team auch das Alter der Kinder."
    ],
    [
      "prix|tarif|combien coute|prix excursion",
      "Le prix dépend de la sortie, de la date et des participants. Indiquez aussi l’âge des enfants à l’équipe."
    ],
    [
      "prezzo|costo|quanto costa|prezzo escursione",
      "Il prezzo dipende da escursione, data e partecipanti. Comunicate al team anche l’età dei bambini."
    ],
    [
      "precio|cuánto|cuesta|precio excursion",
      "El precio depende de la excursión, la fecha y los participantes. Indicad también las edades de los niños."
    ],
    [
      "cena|koszt|ile kosztuje|cena wycieczki",
      "Cena zależy od wycieczki, daty i liczby osób. Podajcie zespołowi też wiek dzieci."
    ],
    [
      "цена|стоимость|сколько стоит|цена экскурсии",
      "Цена зависит от экскурсии, даты и участников. Укажите команде также возраст детей."
    ],
    [
      "cena|ceny|kolik stojí|kolik stojí výlet|ceník|kolik to stojí",
      "Cena závisí na výletu, datu a počtu hostů. Sdělte nám výlet a věk dětí, abychom vám potvrdili cenu."
    ],
    [
      "fiyat|fiyatlar|ücret|ne kadar|tur fiyatı|kaç para",
      "Fiyatlar tura, tarihe ve misafir sayısına göre değişir. Kesin fiyat için ekibimize turu ve çocukların yaşlarını bildirin."
    ]
  ],
  [
    [
      "lunch|food|drinks|buffet|beverages",
      "On our standard island boat trips, lunch is served on the boat and drinks are unlimited during the trip. Ask about dietary needs before booking."
    ],
    [
      "غدا|اكل|مشروبات|الغداء|غداء|الغدا|الاكل|الشرب|المشروبات",
      "في رحلات الجزر العادية الغدا على المركب والمشروبات طول الرحلة. لو عندك نظام أكل خاص قول للفريق قبل الحجز."
    ],
    [
      "essen|mittagessen|getränke|verpflegung",
      "Bei unseren regulären Inselausflügen gibt es Mittagessen an Bord und unbegrenzt Getränke. Besondere Essenswünsche bitte vorher klären."
    ],
    [
      "repas|déjeuner|boissons|boisson",
      "Sur nos sorties classiques vers les îles, le déjeuner est à bord et les boissons sont à volonté. Signalez vos besoins alimentaires avant de réserver."
    ],
    [
      "pranzo|cibo|bevande|bibite",
      "Nelle normali gite alle isole il pranzo è a bordo e le bevande sono illimitate. Segnalate prima eventuali esigenze alimentari."
    ],
    [
      "comida|almuerzo|bebidas|bebida",
      "En las excursiones habituales a las islas se come a bordo y las bebidas son ilimitadas. Avisad antes de reservar si tenéis necesidades alimentarias."
    ],
    [
      "obiad|jedzenie|napoje|posilek",
      "Na standardowych wycieczkach na wyspy obiad jest na łodzi, a napoje bez limitu. Zgłoście wcześniej potrzeby żywieniowe."
    ],
    [
      "обед|еда|напитки|питание",
      "На обычных поездках на острова обед на борту, напитки без ограничений. Особое питание согласуйте заранее."
    ],
    [
      "oběd|jídlo|nápoje|bufet|pití|strava",
      "U standardních výletů lodí na ostrovy je oběd podávaný na lodi a nápoje jsou během výletu neomezené. Před rezervací se zeptejte na dietní potřeby."
    ],
    [
      "öğle yemeği|yemek|içecek|büfe|içecekler",
      "Standart ada tekne turlarımızda öğle yemeği teknede servis edilir ve tur boyunca içecekler sınırsızdır. Rezervasyon öncesinde beslenme ihtiyaçlarınızı bildirin."
    ]
  ],
  [
    [
      "snorkeling|snorkelling|snorkel|snorkel stops",
      "Our standard island boat program includes two snorkeling stops, subject to sea conditions. You can stay aboard if you prefer."
    ],
    [
      "سنوركل|سنوركلينج|شعاب|سنوركلنج|سنوركلينغ|وقفتين",
      "برنامج رحلات الجزر العادي فيه وقفتين سنوركلينج حسب حالة البحر. ممكن تفضل على المركب لو حابب."
    ],
    [
      "schnorcheln|schnorchel|schnorchelstopps",
      "Bei unseren regulären Inselausflügen sind zwei Schnorchelstopps geplant, je nach Seegang. Ihr könnt auch an Bord bleiben."
    ],
    [
      "snorkeling|palmes|arrets snorkeling",
      "Deux arrêts snorkeling sont prévus sur nos sorties classiques, selon l’état de la mer. Vous pouvez rester à bord."
    ],
    [
      "snorkeling|maschera|soste snorkeling",
      "Sono previste due soste snorkeling nelle normali gite, secondo le condizioni del mare. Potete restare a bordo."
    ],
    [
      "snorkel|esnórquel|paradas snorkel",
      "En las excursiones habituales hay dos paradas de snorkel, según el estado del mar. Podéis quedaros a bordo."
    ],
    [
      "snorkeling|nurkowanie z maską|postoje snorkeling",
      "Na standardowych wycieczkach planujemy dwa postoje na snorkeling, zależnie od morza. Możecie zostać na łodzi."
    ],
    [
      "снорклинг|маска|остановки снорклинг",
      "На обычных поездках планируем две остановки для снорклинга, если позволяет море. Можно остаться на борту."
    ],
    [
      "šnorchlování|snorchlovani|šnorchl|šnorchlovací zastávka|šnorchlovací zastávky",
      "Standardní program výletu lodí na ostrovy zahrnuje dvě zastávky na šnorchlování podle podmínek na moři. Pokud chcete, můžete zůstat na palubě."
    ],
    [
      "şnorkel|şnorkelle yüzme|snorkel|şnorkel molası",
      "Standart ada tekne programımız deniz koşullarına bağlı olarak iki şnorkel molası içerir. İsterseniz teknede kalabilirsiniz."
    ]
  ],
  [
    [
      "orange bay|eden island|hula hula|mahmya|hula hula island|eden",
      "These are Red Sea island outing options. Ask our team to confirm the exact beach program, availability and price for your date."
    ],
    [
      "اورنج باي|عدن|هولا هولا|محمية|جزيرة عدن|جزيره عدن|هولا|محمية جفتون",
      "دي اختيارات رحلات جزر في البحر الأحمر. الفريق يقدر يأكد لك البرنامج والسعر والتوافر في يومك."
    ],
    [
      "orange bay|eden island|hula hula|mahmya|giftun inseln",
      "Das sind Ausflugsziele im Roten Meer. Das Team bestätigt euch Programm, Preis und Verfügbarkeit."
    ],
    [
      "orange bay|eden island|hula hula|mahmya|iles giftun",
      "Ce sont des destinations en mer Rouge. L’équipe peut confirmer le programme, le prix et les places."
    ],
    [
      "orange bay|eden island|hula hula|mahmya|isole giftun",
      "Sono mete nel Mar Rosso. Il team può confermare programma, prezzo e disponibilità."
    ],
    [
      "orange bay|eden island|hula hula|mahmya|islas giftun",
      "Son destinos del mar Rojo. El equipo puede confirmar programa, precio y disponibilidad."
    ],
    [
      "orange bay|eden island|hula hula|mahmya|wyspy giftun",
      "To cele wycieczek nad Morzem Czerwonym. Zespół potwierdzi program, cenę i dostępność."
    ],
    [
      "orange bay|eden island|hula hula|mahmya|остров эден",
      "Это направления на Красном море. Команда уточнит программу, цену и наличие мест."
    ],
    [
      "orange bay|eden island|hula hula|mahmya|eden",
      "Jde o možnosti výletů na ostrovy v Rudém moři. Přesný plážový program, dostupnost a cenu pro váš termín potvrďte s naším týmem."
    ],
    [
      "orange bay|eden island|hula hula|mahmya|eden",
      "Bunlar Kızıldeniz'deki ada gezisi seçenekleridir. Tarihiniz için plaj programını, uygunluğu ve fiyatı ekibimizle teyit edin."
    ]
  ],
  [
    [
      "weather|wind|waves",
      "I cannot check live weather offline. Check a current forecast and confirm sea conditions with the operator before departure."
    ],
    [
      "طقس|جو|رياح|موج",
      "مش بقدر أشوف الطقس اللحظي أوفلاين. راجع توقعات الجو وأكد حالة البحر مع المنظم قبل الرحلة."
    ],
    [
      "wetter|wind|wellen",
      "Offline kann ich kein aktuelles Wetter abrufen. Prüft die Vorhersage und fragt vor Abfahrt nach dem Seegang."
    ],
    [
      "météo|vent|vagues",
      "Je ne peux pas consulter la météo en direct hors ligne. Vérifiez les prévisions et l’état de la mer avant le départ."
    ],
    [
      "meteo|vento|onde",
      "Offline non posso controllare il meteo attuale. Verificate le previsioni e le condizioni del mare."
    ],
    [
      "tiempo|viento|olas",
      "Sin internet no puedo consultar el tiempo actual. Revisad el pronóstico y el estado del mar antes de salir."
    ],
    [
      "pogoda|wiatr|fale",
      "Offline nie sprawdzę aktualnej pogody. Sprawdźcie prognozę i warunki na morzu przed wypłynięciem."
    ],
    [
      "погода|ветер|волны",
      "Без интернета не могу проверить погоду. Уточните прогноз и состояние моря перед выходом."
    ],
    [
      "počasí|vítr|vlny|předpověď",
      "Bez internetu nemohu ověřit aktuální počasí. Podívejte se na aktuální předpověď a před odjezdem potvrďte stav moře s provozovatelem."
    ],
    [
      "hava durumu|rüzgâr|rüzgar|dalga|tahmin",
      "Çevrimdışıyken güncel hava durumunu kontrol edemem. Hareket etmeden önce güncel tahmini inceleyin ve deniz koşullarını tur işletmecisiyle teyit edin."
    ]
  ],
  [
    [
      "book|booking|reserve|availability|reservation|book a trip",
      "Send the Atlantis team your preferred trip, date and number of adults and children. This offline assistant cannot confirm a reservation."
    ],
    [
      "حجز|احجز|متاح|عايز احجز|عاوز احجز|احجز ازاي",
      "ابعت لفريق أتلانتس الرحلة والتاريخ وعدد الكبار والأطفال. المساعد الأوفلاين مش بيأكد الحجز بنفسه."
    ],
    [
      "buchen|buchung|verfügbarkeit|reservieren",
      "Schickt dem Team Ausflug, Datum und Anzahl der Erwachsenen und Kinder. Offline kann ich keine Buchung bestätigen."
    ],
    [
      "réserver|réservation|disponibilité|reserver",
      "Envoyez à l’équipe la sortie, la date et le nombre d’adultes et d’enfants. Je ne peux pas confirmer hors ligne."
    ],
    [
      "prenotare|prenotazione",
      "Inviate al team escursione, data e numero di adulti e bambini. Offline non posso confermare."
    ],
    [
      "reservar|reserva|reservacion",
      "Enviad al equipo excursión, fecha y número de adultos y niños. No puedo confirmar sin internet."
    ],
    [
      "rezerwacja|zarezerwować|rezerwuj",
      "Wyślijcie zespołowi nazwę wycieczki, datę i liczbę dorosłych oraz dzieci. Offline nie potwierdzę rezerwacji."
    ],
    [
      "бронь|бронирование|забронировать|записаться",
      "Сообщите команде экскурсию, дату и число взрослых и детей. Офлайн подтвердить бронь нельзя."
    ],
    [
      "rezervace|rezervovat|objednat|dostupnost|volná místa",
      "Pošlete týmu Atlantis vybraný výlet, datum a počet dospělých a dětí. Tento offline asistent nemůže potvrdit rezervaci."
    ],
    [
      "rezervasyon|rezervasyon yap|yer ayırt|müsaitlik|tur ayırt",
      "Atlantis ekibine tercih ettiğiniz turu, tarihi, yetişkin ve çocuk sayısını gönderin. Bu çevrimdışı asistan rezervasyonu onaylayamaz."
    ]
  ],
  [
    [
      "hello|hi|good morning|good evening|hey|good afternoon",
      "Hey! Welcome to Atlantis. What would you like to know?"
    ],
    [
      "اهلا|ازيك|صباح الخير|مساء الخير|السلام عليكم|سلام|هاي|ازيكم|ازيكوا|عامل ايه|عاملين ايه",
      "يا أهلاً وسهلاً! نورت أتلانتس. تحب تعرف إيه؟"
    ],
    [
      "hallo|guten morgen|guten abend|hi|servus",
      "Hallo! Schön, dass ihr da seid. Was möchtet ihr wissen?"
    ],
    [
      "bonjour|salut|bonsoir|coucou",
      "Salut ! Bienvenue chez Atlantis. Que veux-tu savoir ?"
    ],
    [
      "ciao|buongiorno|buonasera|salve",
      "Ciao! Benvenuti da Atlantis. Cosa volete sapere?"
    ],
    [
      "hola|buenos días|buenas tardes|buenas|buenas noches",
      "¡Hola! Bienvenidos a Atlantis. ¿Qué queréis saber?"
    ],
    [
      "cześć|dzień dobry|hej|czesc",
      "Cześć! Witamy w Atlantis. Co chcecie wiedzieć?"
    ],
    [
      "привет|здравствуйте|добрый день|добрый вечер",
      "Привет! Добро пожаловать в Atlantis. Что хотите узнать?"
    ],
    [
      "ahoj|dobrý den|dobré ráno|dobrý večer|zdravím",
      "Ahoj a vítejte v Atlantis! Co vás zajímá?"
    ],
    [
      "merhaba|selam|günaydın|iyi akşamlar|iyi günler",
      "Merhaba! Atlantis'e hoş geldiniz. Ne öğrenmek istersiniz?"
    ]
  ],
  [
    [
      "currency|money|cash|egyptian pound|exchange",
      "Egypt uses the Egyptian pound. Exchange rates change; use a bank or licensed exchange office."
    ],
    [
      "عمله|فلوس|جنيه|صرف|جنيه مصري|تغيير عمله",
      "العملة هنا الجنيه المصري. سعر الصرف بيتغير، والأفضل تبدل من بنك أو صرافة مرخصة."
    ],
    [
      "währung|geld|bargeld|wahrung|geld wechseln",
      "In Ägypten gilt das ägyptische Pfund. Wechselkurse ändern sich; nutze Banken oder zugelassene Wechselstuben."
    ],
    [
      "monnaie|argent|change argent",
      "La monnaie est la livre égyptienne. Les taux changent ; utilise une banque ou un bureau agréé."
    ],
    [
      "valuta|soldi|cambio soldi",
      "La valuta è la sterlina egiziana. Cambia presso banche o uffici autorizzati."
    ],
    [
      "moneda|dinero|cambiar dinero",
      "La moneda es la libra egipcia. Cambia en bancos u oficinas autorizadas."
    ],
    [
      "waluta|pieniądze|wymiana pieniedzy",
      "Walutą jest funt egipski. Korzystaj z banków lub licencjonowanych kantorów."
    ],
    [
      "валюта|деньги|обмен денег",
      "Валюта — египетский фунт. Меняйте деньги в банках или лицензированных обменниках."
    ],
    [
      "měna|peníze|hotovost|egyptská libra|směnárna|kurz",
      "V Egyptě se používá egyptská libra. Směnné kurzy se mění; využijte banku nebo licencovanou směnárnu."
    ],
    [
      "para|para birimi|nakit|mısır lirası|döviz|döviz kuru",
      "Mısır'da Mısır lirası kullanılır. Döviz kurları değişir; banka veya yetkili döviz bürosunu kullanın."
    ]
  ],
  [
    [
      "thanks|thank you",
      "You’re very welcome! Enjoy your time in Hurghada."
    ],
    [
      "شكرا|تسلم|متشكر",
      "العفو يا فندم! أتمنى لك وقت حلو في الغردقة."
    ],
    [
      "danke|vielen dank",
      "Sehr gerne! Viel Spaß in Hurghada."
    ],
    [
      "merci",
      "Avec plaisir ! Profitez bien de Hurghada."
    ],
    [
      "grazie",
      "Figurati! Buon soggiorno a Hurghada."
    ],
    [
      "gracias",
      "¡De nada! Disfrutad de Hurghada."
    ],
    [
      "dziękuję|dzięki|dziekuje|dzieki",
      "Nie ma za co! Miłego pobytu w Hurghadzie."
    ],
    [
      "спасибо",
      "Пожалуйста! Хорошего отдыха в Хургаде."
    ],
    [
      "děkuji|díky|mockrát děkuji",
      "Rádo se stalo! Užijte si pobyt v Hurghadě."
    ],
    [
      "teşekkürler|teşekkür ederim|sağ ol",
      "Rica ederim! Hurghada'daki tatilinizin tadını çıkarın."
    ]
  ],
  [
    [
      "orange bay|orange",
      "Orange Bay is a beach escape in the Giftun island area, with shallow turquoise water and time to relax."
    ],
    [
      "اورنج باي|اورانج|اورنج بي",
      "أورنج باي خروجة بحر وشاطئ في منطقة جزر الجفتون، حلوة للاسترخاء والمياه الفيروزي."
    ],
    [
      "orange bay",
      "Orange Bay ist ein Strandausflug im Giftun-Gebiet mit türkisblauem Wasser."
    ],
    [
      "orange bay",
      "Orange Bay est une escapade plage dans la région de Giftun, avec une eau turquoise."
    ],
    [
      "orange bay",
      "Orange Bay è una gita al mare nella zona di Giftun, con acqua turchese."
    ],
    [
      "orange bay",
      "Orange Bay es una escapada de playa en la zona de Giftun, con agua turquesa."
    ],
    [
      "orange bay",
      "Orange Bay to plażowy wypoczynek w rejonie Giftun, z turkusową wodą."
    ],
    [
      "оранж бей|orange bay",
      "Orange Bay — пляжный отдых в районе островов Гифтун с бирюзовой водой."
    ],
    [
      "orange bay|orange",
      "Orange Bay je plážový výlet v oblasti ostrovů Giftun s mělkou tyrkysovou vodou a časem na odpočinek."
    ],
    [
      "orange bay|orange",
      "Orange Bay, Giftun Adaları bölgesinde sığ turkuaz suları ve dinlenme zamanı sunan bir plaj gezisidir."
    ]
  ],
  [
    [
      "abu dabbab|turtle bay|dugong",
      "Abu Dabbab is known for seagrass and sea turtles. Wildlife sightings are never guaranteed."
    ],
    [
      "ابو دباب|ابو دبابه|سلحفاه|سلاحف|عروس البحر",
      "أبو دباب معروف بالحشائش البحرية والسلاحف. ممكن تشوفها بس ظهور الحيوانات مش مضمون."
    ],
    [
      "abu dabbab|schildkroten|seekuh",
      "Abu Dabbab ist für Seegras und Schildkröten bekannt. Sichtungen sind nicht garantiert."
    ],
    [
      "abu dabbab|tortues|dugong",
      "Abu Dabbab est connu pour ses herbiers et tortues. Les observations ne sont pas garanties."
    ],
    [
      "abu dabbab|tartarughe",
      "Abu Dabbab è nota per le praterie marine e le tartarughe. Gli avvistamenti non sono garantiti."
    ],
    [
      "abu dabbab|tortugas",
      "Abu Dabbab destaca por sus praderas marinas y tortugas. No se garantizan avistamientos."
    ],
    [
      "abu dabbab|zolwie",
      "Abu Dabbab słynie z traw morskich i żółwi. Nie ma gwarancji spotkania zwierząt."
    ],
    [
      "абу дабаб|черепахи",
      "Абу-Дабаб известен морской травой и черепахами. Встречи с животными не гарантированы."
    ],
    [
      "abu dabbab|želvy|mořské želvy|dugong|želví zátoka",
      "Abu Dabbab je známé mořskými trávami a mořskými želvami. Pozorování zvířat nelze zaručit."
    ],
    [
      "abu dabbab|deniz kaplumbağası|kaplumbağalar|dugong|kaplumbağa koyu",
      "Abu Dabbab deniz çayırları ve deniz kaplumbağalarıyla bilinir. Yabani hayvanları görmeniz garanti edilemez."
    ]
  ],
  [
    [
      "glass boat|non swimmer|cannot swim|cant swim",
      "A glass-bottom boat lets you see underwater life without swimming. On island trips you can also skip snorkeling."
    ],
    [
      "مركب زجاجي|مش بعرف اعوم|مش بيعرف يعوم|مش بتعرف تعوم|مش بعرف اسبح",
      "ولا يهمك، المركب الزجاجي بيخليك تشوف الحياة البحرية من غير سباحة. وفي رحلات الجزر ممكن متعملش سنوركلينج."
    ],
    [
      "glasbodenboot|nicht schwimmen",
      "Mit einem Glasbodenboot könnt ihr die Unterwasserwelt ohne Schwimmen sehen."
    ],
    [
      "bateau a fond de verre|pas nager",
      "Un bateau à fond de verre permet de voir les fonds marins sans nager."
    ],
    [
      "barca fondo di vetro|non nuotare",
      "Con una barca dal fondo di vetro puoi vedere il mare senza nuotare."
    ],
    [
      "fondo de cristal|no se nadar",
      "Un barco con fondo de cristal permite ver el mar sin nadar."
    ],
    [
      "szklane dno|nie umiem plywac",
      "Łódź ze szklanym dnem pozwala oglądać podwodny świat bez pływania."
    ],
    [
      "стеклянное дно|не умею плавать",
      "Лодка со стеклянным дном позволяет увидеть подводный мир без плавания."
    ],
    [
      "prosklené dno|loď s proskleným dnem|neumím plavat|neplavec",
      "Loď s proskleným dnem umožňuje pozorovat podmořský život bez plavání. Na ostrovních výletech můžete šnorchlování také vynechat."
    ],
    [
      "cam tabanlı tekne|cam tekne|yüzme bilmiyorum|yüzemiyorum",
      "Cam tabanlı tekne yüzmeden su altı yaşamını görmenizi sağlar. Ada turlarında şnorkelle yüzmeyi de atlayabilirsiniz."
    ]
  ],
  [
    [
      "cairo|pyramids|sphinx",
      "Cairo and Giza are great for ancient Egyptian history, including the pyramids and Sphinx. It is a long journey from Hurghada."
    ],
    [
      "القاهره|الاهرامات|ابو الهول|مصر القاهره",
      "القاهرة والجيزة حلوين لو بتحب التاريخ والأهرامات وأبو الهول. المشوار من الغردقة طويل فخد ده في حسابك."
    ],
    [
      "kairo|pyramiden",
      "Kairo und Gizeh bieten Pyramiden und die Sphinx. Die Anreise von Hurghada ist lang."
    ],
    [
      "caire|pyramides",
      "Le Caire et Gizeh offrent les pyramides et le Sphinx. Le trajet depuis Hurghada est long."
    ],
    [
      "cairo|piramidi",
      "Il Cairo e Giza offrono piramidi e Sfinge. Il viaggio da Hurghada è lungo."
    ],
    [
      "el cairo|piramides",
      "El Cairo y Guiza ofrecen pirámides y la Esfinge. El trayecto desde Hurghada es largo."
    ],
    [
      "kair|piramidy",
      "Kair i Giza to piramidy i Sfinks. Podróż z Hurghady jest długa."
    ],
    [
      "каир|пирамиды",
      "Каир и Гиза — пирамиды и Сфинкс. Дорога из Хургады долгая."
    ],
    [
      "káhira|pyramidy|sfinga",
      "Káhira a Gíza jsou skvělé pro poznávání historie starověkého Egypta včetně pyramid a Sfingy. Z Hurghady je to dlouhá cesta."
    ],
    [
      "kahire|piramitler|sfenks",
      "Kahire ve Gize, piramitler ve Sfenks dahil antik Mısır tarihini keşfetmek için idealdir. Hurghada'dan uzun bir yolculuktur."
    ]
  ],
  [
    [
      "luxor|karnak|valley of kings",
      "Luxor is ideal for ancient temples and tombs, including Karnak and the Valley of the Kings."
    ],
    [
      "الاقصر|الكرنك|وادي الملوك",
      "الأقصر اختيار ممتاز لو بتحب المعابد والتاريخ، زي الكرنك ووادي الملوك."
    ],
    [
      "luxor|karnak|tal der konige",
      "Luxor ist ideal für Tempel und Gräber wie Karnak und das Tal der Könige."
    ],
    [
      "louxor|karnak",
      "Louxor est idéal pour découvrir Karnak et la Vallée des Rois."
    ],
    [
      "luxor|karnak",
      "Luxor è ideale per Karnak e la Valle dei Re."
    ],
    [
      "luxor|karnak",
      "Luxor es ideal para Karnak y el Valle de los Reyes."
    ],
    [
      "luksor|karnak",
      "Luksor to Karnak i Dolina Królów."
    ],
    [
      "луксор|карнак",
      "Луксор — это Карнак и Долина царей."
    ],
    [
      "luxor|karnak|údolí králů",
      "Luxor je ideální pro návštěvu starověkých chrámů a hrobek včetně Karnaku a Údolí králů."
    ],
    [
      "luksor|luxor|karnak|krallar vadisi",
      "Luksor, Karnak ve Krallar Vadisi dahil antik tapınakları ve mezarları keşfetmek için idealdir."
    ]
  ],
  [
    [
      "water|tap water|drink water",
      "For drinking, choose sealed bottled water and stay hydrated in the heat."
    ],
    [
      "مياه الشرب|ميه الحنفيه|اشرب ميه|مياه الحنفيه",
      "للشرب خليك في المياه المعبأة المقفولة، واشرب مياه كفاية خصوصاً في الحر."
    ],
    [
      "leitungswasser|trinkwasser",
      "Trink am besten Wasser aus versiegelten Flaschen und achte bei Hitze auf genug Flüssigkeit."
    ],
    [
      "eau du robinet|eau potable",
      "Privilégie l’eau en bouteille scellée et hydrate-toi bien."
    ],
    [
      "acqua rubinetto|acqua potabile",
      "Preferisci acqua in bottiglia sigillata e bevi a sufficienza."
    ],
    [
      "agua grifo|agua potable",
      "Elige agua embotellada sellada y mantente hidratado."
    ],
    [
      "woda z kranu|woda pitna",
      "Wybieraj wodę w zamkniętych butelkach i pij regularnie."
    ],
    [
      "вода из крана|питьевая вода",
      "Для питья выбирайте воду в запечатанных бутылках и пейте достаточно."
    ],
    [
      "voda|pití vody|voda z kohoutku",
      "K pití vybírejte uzavřenou balenou vodu a v horku dbejte na dostatečnou hydrataci."
    ],
    [
      "su|musluk suyu|içme suyu",
      "İçmek için kapalı şişe suyu tercih edin ve sıcak havalarda yeterince su için."
    ]
  ],
  [
    [
      "company experience|years of experience|how long in business|team experience|company history",
      "The Atlantis team has long experience in tourism and excursions. The website is a newer channel. No specific number of years or founding date is provided."
    ],
    [
      "خبره|خبرة|سنين الخبرة|كام سنه في المجال|كام سنة ف المجال|بقالكم كام سنة|تاريخ الشركه",
      "فريق أتلانتس عنده خبرة طويلة في السياحة والرحلات. الموقع وسيلة تواصل أحدث. لا يوجد عدد سنوات أو تاريخ تأسيس محدد للنشر."
    ],
    [
      "erfahrung|wie lange im geschaft|seit wann|firmengeschichte",
      "Das Atlantis-Team hat langjährige Erfahrung im Tourismus und bei Ausflügen. Die Website ist ein neuerer Kontaktkanal. Keine konkrete Jahreszahl oder Gründungsangabe."
    ],
    [
      "experience equipe|annees experience|depuis combien de temps",
      "L’équipe Atlantis a une longue expérience du tourisme et des excursions. Le site est un canal plus récent. Aucun nombre précis d’années ni date de création."
    ],
    [
      "esperienza team|anni di esperienza|da quanti anni",
      "Il team Atlantis ha una lunga esperienza nel turismo e nelle escursioni. Il sito è un canale più recente. Nessun numero preciso di anni o data di fondazione."
    ],
    [
      "experiencia equipo|anos de experiencia|cuantos anos",
      "El equipo Atlantis tiene amplia experiencia en turismo y excursiones. La web es un canal más reciente. No se indica un número de años ni fecha de fundación."
    ],
    [
      "doswiadczenie|ile lat w branzy|historia firmy",
      "Zespół Atlantis ma wieloletnie doświadczenie w turystyce i wycieczkach. Strona jest nowszym kanałem kontaktu. Nie podano liczby lat ani daty założenia."
    ],
    [
      "опыт команды|сколько лет в туризме|история компании",
      "У команды Atlantis большой опыт в туризме и экскурсиях. Сайт — более новый канал связи. Точное число лет и дата основания не указаны."
    ],
    [
      "zkušenosti firmy|zkušenosti týmu|historie společnosti|jak dlouho působíte",
      "Tým Atlantis má dlouholeté zkušenosti s cestovním ruchem a výlety. Web je novějším kanálem. Přesný počet let ani datum založení nejsou uvedeny."
    ],
    [
      "şirket deneyimi|kaç yıllık deneyim|firma geçmişi|ekip deneyimi|ne zamandır faaliyet",
      "Atlantis ekibinin turizm ve geziler konusunda uzun deneyimi vardır. Web sitesi daha yeni bir kanaldır. Kesin yıl sayısı veya kuruluş tarihi belirtilmemiştir."
    ]
  ]
];
