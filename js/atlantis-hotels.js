(function(){
"use strict";
const KEY="atlantis-hotel-explorer-v1",LIMIT=3,CURRENCIES=["EUR","USD","EGP","GBP","PLN","CZK","TRY"];
function normalize(s){return String(s??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();}
// Shared interface strings for all ten published languages.
const UI={
 en:["Add a feature","All selected features must be listed","Sort by","Name A–Z","Published stars: high to low","Listed","No hotels selected yet","Remove filter"],
 de:["Merkmal hinzufügen","Alle gewählten Merkmale müssen aufgeführt sein","Sortieren nach","Name A–Z","Veröffentlichte Sterne: absteigend","Aufgeführt","Noch keine Hotels ausgewählt","Filter entfernen"],
 ru:["Добавить удобство","Все выбранные удобства должны быть указаны","Сортировка","Название А–Я","Звёзды: по убыванию","Указано","Отели пока не выбраны","Удалить фильтр"],
 fr:["Ajouter un équipement","Tous les équipements choisis doivent être indiqués","Trier par","Nom A–Z","Étoiles publiées : décroissant","Indiqué","Aucun hôtel sélectionné","Retirer le filtre"],
 pl:["Dodaj udogodnienie","Wszystkie wybrane udogodnienia muszą być wymienione","Sortuj według","Nazwa A–Z","Gwiazdki: malejąco","Wymieniono","Nie wybrano jeszcze hoteli","Usuń filtr"],
 it:["Aggiungi un servizio","Tutti i servizi scelti devono essere indicati","Ordina per","Nome A–Z","Stelle pubblicate: decrescente","Indicato","Nessun hotel selezionato","Rimuovi filtro"],
 es:["Añadir un servicio","Todos los servicios elegidos deben estar indicados","Ordenar por","Nombre A–Z","Estrellas publicadas: descendente","Indicado","Aún no hay hoteles seleccionados","Quitar filtro"],
 ar:["أضف ميزة","يجب أن تكون جميع المزايا المختارة مذكورة","الترتيب حسب","الاسم أبجديًا","التصنيف المنشور: الأعلى أولًا","مذكورة","لم تختر فنادق بعد","إزالة الفلتر"],
 cs:["Přidat vybavení","Všechno vybrané vybavení musí být uvedeno","Řadit podle","Název A–Z","Hvězdy: sestupně","Uvedeno","Zatím nejsou vybrány hotely","Odebrat filtr"],
 tr:["Özellik ekle","Seçili tüm özellikler belirtilmiş olmalıdır","Sırala","Ad A–Z","Yayımlanmış yıldız: azalan","Belirtilmiş","Henüz otel seçilmedi","Filtreyi kaldır"]
};
const SHARE={
 en:["Copy comparison link","Link copied","Choose a hotel to compare","Source"],
 de:["Vergleichslink kopieren","Link kopiert","Hotel zum Vergleich auswählen","Quelle"],
 ru:["Скопировать ссылку сравнения","Ссылка скопирована","Выберите отель для сравнения","Источник"],
 fr:["Copier le lien de comparaison","Lien copié","Choisir un hôtel à comparer","Source"],
 pl:["Kopiuj link do porównania","Link skopiowany","Wybierz hotel do porównania","Źródło"],
 it:["Copia il link del confronto","Link copiato","Scegli un hotel da confrontare","Fonte"],
 es:["Copiar enlace de comparación","Enlace copiado","Elige un hotel para comparar","Fuente"],
 ar:["انسخ رابط المقارنة","تم نسخ الرابط","اختار فندق للمقارنة","المصدر"],
 cs:["Zkopírovat odkaz na srovnání","Odkaz zkopírován","Vyberte hotel k porovnání","Zdroj"],
 tr:["Karşılaştırma bağlantısını kopyala","Bağlantı kopyalandı","Karşılaştırmak için otel seçin","Kaynak"]
};
// Hotel detail values and controls are localized consistently across the directory.
const DETAILS={
 en:["Show differences only","No different values found in the available data.","Beach type","Meal plan","Heated pool","Distance to Hurghada Marina","Guest policy","Private sandy beach","All-inclusive available","Family-friendly","Adults only","Hotel photos","Official hotel website","Photo","Resized for web","Some pools heated in winter","Private shallow sandy beach","Private beach lagoon"],
 ar:["اعرض الاختلافات بس","مفيش اختلافات ظاهرة في البيانات المتاحة.","نوع الشاطئ","نظام الوجبات","حمّام سباحة مدفّى","المسافة لمارينا الغردقة","مين يناسبه الفندق","شاطئ رملي خاص","إقامة شاملة متاحة","مناسب للعائلات","للكبار فقط","صور الفندق","الموقع الرسمي للفندق","صورة","مصغّرة للويب","بعض الحمّامات تُدفّى شتاءً","شاطئ رملي خاص بمياه ضحلة","لاجون بشاطئ خاص"],
 de:["Nur Unterschiede anzeigen","Keine unterschiedlichen Angaben gefunden.","Strandtyp","Verpflegung","Beheizter Pool","Entfernung zur Marina Hurghada","Gästeprofil","Privater Sandstrand","All-inclusive verfügbar","Familienfreundlich","Nur für Erwachsene","Hotelfotos","Offizielle Hotelwebsite","Foto","Für das Web verkleinert","Einige Pools im Winter beheizt","Privater, flacher Sandstrand","Private Strandlagune"],
 ru:["Только различия","В доступных данных различий нет.","Тип пляжа","Питание","Бассейн с подогревом","Расстояние до марины Хургады","Для кого","Частный песчаный пляж","Доступно «всё включено»","Для семей","Только для взрослых","Фото отеля","Официальный сайт отеля","Фото","Уменьшено для веба","Некоторые бассейны подогреваются зимой","Частный мелководный песчаный пляж","Лагуна с частным пляжем"],
 fr:["Afficher uniquement les différences","Aucune différence dans les données disponibles.","Type de plage","Formule de repas","Piscine chauffée","Distance de la marina d’Hurghada","Type de clientèle","Plage privée de sable","Tout compris disponible","Adapté aux familles","Réservé aux adultes","Photos de l’hôtel","Site officiel de l’hôtel","Photo","Redimensionnée pour le Web","Certaines piscines sont chauffées en hiver","Plage privée de sable peu profonde","Lagon avec plage privée"],
 pl:["Pokaż tylko różnice","Brak różnic w dostępnych danych.","Rodzaj plaży","Wyżywienie","Podgrzewany basen","Odległość do mariny w Hurghadzie","Dla kogo","Prywatna piaszczysta plaża","Dostępne all inclusive","Dla rodzin","Tylko dla dorosłych","Zdjęcia hotelu","Oficjalna strona hotelu","Zdjęcie","Zmniejszono do publikacji","Niektóre baseny są podgrzewane zimą","Prywatna piaszczysta plaża z płycizną","Laguna z prywatną plażą"],
 it:["Mostra solo le differenze","Nessuna differenza nei dati disponibili.","Tipo di spiaggia","Trattamento","Piscina riscaldata","Distanza dalla marina di Hurghada","Ospiti","Spiaggia privata di sabbia","All inclusive disponibile","Adatto alle famiglie","Solo adulti","Foto dell’hotel","Sito ufficiale dell’hotel","Foto","Ridimensionata per il web","Alcune piscine sono riscaldate in inverno","Spiaggia privata sabbiosa con fondale basso","Laguna con spiaggia privata"],
 es:["Ver solo diferencias","No se encontraron diferencias en los datos disponibles.","Tipo de playa","Régimen de comidas","Piscina climatizada","Distancia al puerto deportivo de Hurghada","Tipo de huésped","Playa privada de arena","Todo incluido disponible","Para familias","Solo adultos","Fotos del hotel","Sitio oficial del hotel","Foto","Redimensionada para la web","Algunas piscinas se climatizan en invierno","Playa privada de arena y poca profundidad","Laguna con playa privada"],
 cs:["Zobrazit pouze rozdíly","V dostupných údajích nejsou rozdíly.","Typ pláže","Stravování","Vyhřívaný bazén","Vzdálenost od mariny v Hurghadě","Pro koho","Soukromá písečná pláž","K dispozici all inclusive","Pro rodiny","Pouze pro dospělé","Fotografie hotelu","Oficiální web hotelu","Fotografie","Zmenšeno pro web","Některé bazény se v zimě vyhřívají","Soukromá mělká písečná pláž","Laguna se soukromou pláží"],
 tr:["Yalnızca farkları göster","Mevcut verilerde fark bulunamadı.","Plaj türü","Yemek konsepti","Isıtmalı havuz","Hurgada Marina’ya uzaklık","Misafir profili","Özel kum plaj","Her şey dahil seçeneği","Ailelere uygun","Yalnızca yetişkinler","Otel fotoğrafları","Otelin resmî sitesi","Fotoğraf","Web için küçültüldü","Bazı havuzlar kışın ısıtılır","Sığ sulu özel kum plaj","Özel plajlı lagün"]
};
const PRECISION={"en":["Private beach","Access to a private beach","Sandy beach","Full board available","Adults only (16+)","Heated children’s pool","Published meal plans may vary by room and travel dates. “Not confirmed” does not mean the feature is unavailable.","Adults only (18+)","Sandy beach by shuttle","Couples only (16+)","Seasonally heated pool"],"ar":["شاطئ خاص","دخول لشاطئ خاص","شاطئ رملي","إقامة كاملة متاحة","للكبار فقط (من ١٦ سنة)","حمّام أطفال مدفّى","نظام الوجبات ممكن يختلف حسب الغرفة وتاريخ السفر. «غير مؤكد» مش معناها إن الخدمة مش موجودة.","للكبار فقط (من ١٨ سنة)","شاطئ رملي بأتوبيس الفندق","للأزواج فقط (من ١٦ سنة)","حمّام يُدفّى حسب الموسم"],"de":["Privatstrand","Zugang zu einem Privatstrand","Sandstrand","Vollpension verfügbar","Nur für Erwachsene (ab 16)","Beheiztes Kinderbecken","Verpflegung kann je nach Zimmer und Reisedatum variieren. „Nicht bestätigt“ bedeutet nicht, dass die Leistung fehlt.","Nur für Erwachsene (ab 18)","Sandstrand per Shuttle","Nur für Paare (ab 16)","Saisonal beheizter Pool"],"ru":["Частный пляж","Доступ на частный пляж","Песчаный пляж","Доступен полный пансион","Только для гостей от 16 лет","Детский бассейн с подогревом","Питание может зависеть от номера и дат. «Не подтверждено» не означает, что услуги нет.","Только для гостей от 18 лет","До песчаного пляжа на шаттле","Только для пар от 16 лет","Бассейн с сезонным подогревом"],"fr":["Plage privée","Accès à une plage privée","Plage de sable","Pension complète disponible","Réservé aux 16 ans et plus","Piscine pour enfants chauffée","La formule peut varier selon la chambre et les dates. « Non confirmé » ne signifie pas indisponible.","Réservé aux 18 ans et plus","Plage de sable en navette","Réservé aux couples (16 ans et plus)","Piscine chauffée selon la saison"],"pl":["Prywatna plaża","Dostęp do prywatnej plaży","Piaszczysta plaża","Dostępne pełne wyżywienie","Tylko dla gości od 16 lat","Podgrzewany basen dla dzieci","Wyżywienie może zależeć od pokoju i dat. „Niepotwierdzone” nie znaczy, że usługa jest niedostępna.","Tylko dla gości od 18 lat","Dojazd busem na piaszczystą plażę","Tylko dla par (od 16 lat)","Basen podgrzewany sezonowo"],"it":["Spiaggia privata","Accesso a una spiaggia privata","Spiaggia di sabbia","Pensione completa disponibile","Solo ospiti dai 16 anni","Piscina riscaldata per bambini","Il trattamento può variare in base alla camera e alle date. «Non confermato» non significa indisponibile.","Solo ospiti dai 18 anni","Spiaggia di sabbia raggiungibile in navetta","Solo coppie (dai 16 anni)","Piscina riscaldata in stagione"],"es":["Playa privada","Acceso a una playa privada","Playa de arena","Pensión completa disponible","Solo huéspedes de 16 años o más","Piscina infantil climatizada","El régimen puede variar según la habitación y las fechas. «No confirmado» no significa que el servicio no exista.","Solo huéspedes de 18 años o más","Playa de arena con traslado","Solo parejas (16 años o más)","Piscina climatizada según la temporada"],"cs":["Soukromá pláž","Přístup na soukromou pláž","Písečná pláž","Plná penze k dispozici","Pouze pro hosty od 16 let","Vyhřívaný dětský bazén","Stravování se může lišit podle pokoje a termínu. „Nepotvrzeno“ neznamená, že služba není dostupná.","Pouze pro hosty od 18 let","Písečná pláž dostupná kyvadlovou dopravou","Pouze páry (od 16 let)","Bazén s vyhříváním podle sezóny"],"tr":["Özel plaj","Özel plaja erişim","Kum plaj","Tam pansiyon seçeneği","Yalnızca 16 yaş ve üzeri","Isıtmalı çocuk havuzu","Yemek planı odaya ve tarihe göre değişebilir. “Doğrulanmadı” bu hizmetin olmadığı anlamına gelmez.","Yalnızca 18 yaş ve üzeri","Servisle ulaşılan kum plaj","Yalnızca çiftler (16 yaş ve üzeri)","Sezonluk ısıtmalı havuz"]};
const MEALS_CONFIRMED={"en":"Meals included; check drinks","ar":"الوجبات مشمولة؛ اتأكد من المشروبات","de":"Mahlzeiten inklusive; Getränke prüfen","ru":"Питание включено; уточняйте напитки","fr":"Repas inclus ; vérifier les boissons","pl":"Posiłki w cenie; sprawdź napoje","it":"Pasti inclusi; verifica le bevande","es":"Comidas incluidas; consulta las bebidas","cs":"Jídlo v ceně; ověřte nápoje","tr":"Yemekler dahil; içecekleri kontrol edin"};
function visibleRows(rows,hotels,only){
 return only&&hotels.length>1?rows.filter(([,read])=>new Set(hotels.map(read)).size>1):rows;
}
function sharedComparison(url) {
 const value=new URL(url).searchParams.get("compare");
 return value===null?null:list(value.split(","),LIMIT);
}
function comparisonURL(dataURL,ids,lang="en") {
 const prefix=lang!=="en"&&Object.hasOwn(UI,lang)?lang+"/":"";
 const url=new URL("../"+prefix+"hotels/index.html",dataURL);
 url.searchParams.set("compare",list(ids,LIMIT).join(","));
 url.hash="ht-comparison";
 return url.href;
}
// The hotel quote handoff carries only a public catalog ID, never guest data.
const HOTEL_QUOTE_UI={"en":["Request a hotel quote","Add dates and guests to prepare your enquiry.","Add dates & guests","Prepare WhatsApp enquiry","Edit stay details","Save stay details","Choose a hotel first","Save your dates and guest details to enable the enquiry.","Review your saved details before opening WhatsApp.","No booking or payment is made. You choose whether to send the message."],"ar":["اطلب عرض سعر للفندق","أضف التواريخ وبيانات الضيوف لتجهيز الاستفسار.","أضف التواريخ والضيوف","جهّز الاستفسار على واتساب","عدّل تفاصيل الإقامة","احفظ تفاصيل الإقامة","اختار فندق الأول","احفظ التواريخ وبيانات الضيوف لتفعيل الاستفسار.","راجع التفاصيل المحفوظة قبل فتح واتساب.","ده مش حجز أو دفع. إنت اللي بتختار إذا كنت هتبعت الرسالة."],"de":["Hotelangebot anfragen","Reisedaten und Gäste angeben, um Ihre Anfrage vorzubereiten.","Reisedaten & Gäste angeben","WhatsApp-Anfrage vorbereiten","Aufenthaltsdaten ändern","Aufenthaltsdaten speichern","Zuerst ein Hotel auswählen","Speichern Sie Reisedaten und Gäste, um die Anfrage zu aktivieren.","Prüfen Sie Ihre gespeicherten Daten, bevor Sie WhatsApp öffnen.","Keine Buchung oder Zahlung. Sie entscheiden, ob Sie die Nachricht senden."],"fr":["Demander un devis hôtel","Ajoutez dates et voyageurs pour préparer votre demande.","Ajouter dates et voyageurs","Préparer la demande WhatsApp","Modifier le séjour","Enregistrer le séjour","Choisir d’abord un hôtel","Enregistrez les dates et voyageurs pour activer la demande.","Vérifiez les détails enregistrés avant d’ouvrir WhatsApp.","Aucune réservation ni paiement. Vous choisissez si vous envoyez le message."],"ru":["Запросить стоимость отеля","Укажите даты и гостей для подготовки запроса.","Указать даты и гостей","Подготовить запрос в WhatsApp","Изменить параметры проживания","Сохранить параметры","Сначала выберите отель","Сохраните даты и данные гостей, чтобы активировать запрос.","Проверьте сохранённые параметры перед открытием WhatsApp.","Бронирование и оплата не выполняются. Вы сами решаете, отправлять ли сообщение."],"pl":["Poproś o wycenę hotelu","Dodaj daty i gości, aby przygotować zapytanie.","Dodaj daty i gości","Przygotuj zapytanie WhatsApp","Zmień szczegóły pobytu","Zapisz szczegóły pobytu","Najpierw wybierz hotel","Zapisz daty i dane gości, by aktywować zapytanie.","Sprawdź zapisane dane pobytu przed otwarciem WhatsApp.","Bez rezerwacji ani płatności. Sam decydujesz, czy wysłać wiadomość."],"it":["Richiedi un preventivo hotel","Aggiungi date e ospiti per preparare la richiesta.","Aggiungi date e ospiti","Prepara richiesta WhatsApp","Modifica il soggiorno","Salva i dettagli del soggiorno","Scegli prima un hotel","Salva le date e i dati degli ospiti per attivare la richiesta.","Controlla i dati salvati prima di aprire WhatsApp.","Nessuna prenotazione o pagamento. Sei tu a scegliere se inviare il messaggio."],"es":["Solicita un presupuesto de hotel","Añade fechas y huéspedes para preparar la solicitud.","Añadir fechas y huéspedes","Preparar consulta por WhatsApp","Editar estancia","Guardar datos de estancia","Elige primero un hotel","Guarda las fechas y huéspedes para activar la consulta.","Revisa los datos guardados antes de abrir WhatsApp.","No se realiza ninguna reserva ni pago. Tú decides si envías el mensaje."],"cs":["Požádat o nabídku hotelu","Přidejte termín a hosty pro přípravu poptávky.","Přidat termín a hosty","Připravit dotaz přes WhatsApp","Upravit pobyt","Uložit údaje o pobytu","Nejprve vyberte hotel","Uložte termín a hosty pro aktivaci poptávky.","Před otevřením WhatsApp zkontrolujte uložené údaje.","Nejde o rezervaci ani platbu. Sami rozhodnete, zda zprávu pošlete."],"tr":["Otel için fiyat teklifi iste","Talep hazırlamak üzere tarih ve misafirleri ekleyin.","Tarih ve misafirleri ekle","WhatsApp talebini hazırla","Konaklamayı düzenle","Konaklama bilgilerini kaydet","Önce otel seçin","Talebi etkinleştirmek için tarih ve misafir bilgilerini kaydedin.","WhatsApp’ı açmadan önce kayıtlı konaklama bilgilerini kontrol edin.","Rezervasyon veya ödeme yapılmaz. Mesajı gönderip göndermemeye siz karar verirsiniz."]};
function quoteHotelFromURL(url){try{const id=new URL(url).searchParams.get("quoteHotel")||"";return /^[a-z0-9-]+$/.test(id)?id:"";}catch(_){return "";}}
function hotelQuotePlanURL(dataURL,id,lang="en"){const prefix=lang!=="en"&&Object.hasOwn(UI,lang)?lang+"/":"";const url=new URL("../"+prefix+"hotels/index.html",dataURL);if(/^[a-z0-9-]+$/.test(id||""))url.searchParams.set("quoteHotel",id);url.hash="ht-plan";return url.href;}
function localDay(now=new Date()){return String(now.getFullYear()).padStart(4,"0")+"-"+String(now.getMonth()+1).padStart(2,"0")+"-"+String(now.getDate()).padStart(2,"0");}
function validQuotePlan(p,today=localDay()){return valid(p)&&p.arrival>=today;}
function sameStayPlan(a,b){return valid(a)&&valid(b)&&["arrival","departure","adults","children","rooms","currency"].every(k=>a[k]===b[k])&&a.ages.every((n,i)=>n===b.ages[i]);}
function matches(h,filters){return (!filters.query||normalize(h.search).includes(normalize(filters.query)))&&(!filters.area||h.area===filters.area)&&(!filters.district||h.district===filters.district)&&(!filters.stars||String(h.stars)===filters.stars)&&(!filters.feature||h.features.includes(filters.feature))&&(!filters.features||filters.features.every(f=>h.features.includes(f)))&&(!filters.savedOnly||filters.saved.includes(h.id));}
function districtOptions(hotels,area,collator){
 return [...new Set(hotels.filter(h=>!area||h.area===area).map(h=>h.district).filter(Boolean))].sort(collator.compare);
}
// The default directory order prioritises documented profiles with a substantial, permissioned hotel gallery.
// Snapshot is only a first-paint fallback for static cards; live hotel data always supersedes it.
const GALLERY_SNAPSHOT={"arabia-azur":120,"bel-air-azur":87,"continental-hurghada":358,"jasmine-palace-hurghada":53,"kaisol-romance":106,"minamark-resort":84,"new-geisum-resort":51,"pharaoh-azur":33,"prima-life-makadi":10,"sea-star-beau-rivage":58,"serry-beach-resort":123,"shams-prestige-abu-soma":103,"sindbad-club":111,"stella-beach-makadi":179,"stella-gardens-makadi":72,"titanic-beach":97};
const GALLERY_SORT_LABEL={en:"Verified profiles with galleries first",ar:"الفنادق الموثقة بمعارض الصور أولًا",de:"Geprüfte Hotels mit Galerien zuerst",fr:"Hôtels vérifiés avec galeries en premier",es:"Hoteles verificados con galerías primero",it:"Hotel verificati con gallerie prima",pl:"Najpierw zweryfikowane hotele z galeriami",cs:"Nejprve ověřené hotely s galeriemi",ru:"Сначала проверенные отели с галереями",tr:"Önce doğrulanmış galerili oteller"};
function galleryPriority(h){
 if(!h)return 0;
 if(!Object.hasOwn(h,"details")&&!Object.hasOwn(h,"profile")&&!Object.hasOwn(h,"photos"))return GALLERY_SNAPSHOT[h.id]||0;
 if(!/^\d{4}-\d{2}-\d{2}$/.test(h.details?.reviewed||"")||!h.profile||!["rooms","facilities","dining","tips"].every(key=>profileEntries(h.profile,key,"en").items.length))return 0;
 const count=new Set((Array.isArray(h.photos)?h.photos:[]).filter(p=>isPropertyPhoto(h,p)&&/\b(?:permission|authori[sz]ed)\b/i.test(p.license)).map(p=>p.path)).size;
 return count>=5?count:0;
}
function compareHotels(x,y,mode,collator){
 const priority=mode==="gallery"?galleryPriority(y)-galleryPriority(x):0;
 return priority||(mode==="stars"?y.stars-x.stars:0)||collator.compare(x.name,y.name);
}
function list(x,max){return Array.isArray(x)?[...new Set(x.filter(v=>typeof v==="string"&&/^[a-z0-9-]+$/.test(v)))].slice(0,max):[];}
function dates(a,b){if(!/^\d{4}-\d{2}-\d{2}$/.test(a)||!/^\d{4}-\d{2}-\d{2}$/.test(b))return 0;const x=new Date(a+"T00:00:00Z"),y=new Date(b+"T00:00:00Z");if(!Number.isFinite(+x)||!Number.isFinite(+y)||x.toISOString().slice(0,10)!==a||y.toISOString().slice(0,10)!==b)return 0;return Math.max(0,(y-x)/86400000);}
function valid(p){return !!p&&dates(p.arrival,p.departure)>0&&Number.isInteger(p.adults)&&p.adults>=1&&p.adults<=20&&Number.isInteger(p.children)&&p.children>=0&&p.children<=8&&Number.isInteger(p.rooms)&&p.rooms>=1&&p.rooms<=10&&Array.isArray(p.ages)&&p.ages.length===p.children&&p.ages.every(n=>Number.isInteger(n)&&n>=0&&n<=17)&&CURRENCIES.includes(p.currency);}
function sanitize(o){o=o&&typeof o==="object"?o:{};const hotel=typeof o.hotel==="string"&&/^[a-z0-9-]+$/.test(o.hotel)?o.hotel:"";return {saved:list(o.saved,500),compare:list(o.compare,LIMIT),hotel,plan:valid(o.plan)?o.plan:null};}
function bookingURL(query,p){const u=new URL("https://www.booking.com/searchresults.html");u.searchParams.set("ss",query);if(valid(p)){for(const [k,v] of Object.entries({checkin:p.arrival,checkout:p.departure,group_adults:p.adults,group_children:p.children,no_rooms:p.rooms,selected_currency:p.currency}))u.searchParams.set(k,String(v));p.ages.forEach(age=>u.searchParams.append("age",String(age)));}return u.href;}
// Hotel enquiries stay with Atlantis; the customer chooses whether to send the WhatsApp message.
const HOTEL_CONTACT={
 en:["Ask Atlantis about availability","Hello Atlantis, I would like to ask about availability and a hotel quote for","Arrival","Departure","Adults","Children","Rooms","Ages","Currency","Photo credits","Information sources","Availability and room rates are not confirmed. Ask Atlantis for current options, inclusions and cancellation conditions."],
 ar:["استفسر من أتلانتس عن التوافر والسعر","مرحبًا أتلانتس، أريد الاستفسار عن التوافر والسعر لفندق","الوصول","المغادرة","البالغون","الأطفال","الغرف","الأعمار","العملة","حقوق الصور","مصادر المعلومات","التوافر والأسعار غير مؤكدة. اسأل أتلانتس عن الخيارات الحالية ونظام الوجبات وشروط الإلغاء."],
 de:["Atlantis nach Verfügbarkeit fragen","Hallo Atlantis, ich möchte nach der Verfügbarkeit und einem Hotelangebot fragen für","Anreise","Abreise","Erwachsene","Kinder","Zimmer","Alter","Währung","Bildnachweise","Informationsquellen","Verfügbarkeit und Zimmerpreise sind nicht bestätigt. Fragen Sie Atlantis nach aktuellen Optionen, Leistungen und Stornobedingungen."],
 fr:["Demander la disponibilité à Atlantis","Bonjour Atlantis, je souhaite connaître les disponibilités et obtenir un devis pour","Arrivée","Départ","Adultes","Enfants","Chambres","Âges","Devise","Crédits photos","Sources d’information","Disponibilités et tarifs non confirmés. Demandez à Atlantis les options, prestations et conditions d’annulation."],
 es:["Consultar disponibilidad con Atlantis","Hola Atlantis, quisiera consultar disponibilidad y solicitar un presupuesto para","Llegada","Salida","Adultos","Niños","Habitaciones","Edades","Moneda","Créditos de fotos","Fuentes de información","Disponibilidad y tarifas sin confirmar. Consulta con Atlantis las opciones, servicios y condiciones de cancelación."],
 it:["Chiedi disponibilità ad Atlantis","Ciao Atlantis, vorrei informazioni sulla disponibilità e un preventivo per","Arrivo","Partenza","Adulti","Bambini","Camere","Età","Valuta","Crediti fotografici","Fonti informative","Disponibilità e prezzi non confermati. Chiedi ad Atlantis le opzioni, i servizi e le condizioni di cancellazione."],
 pl:["Zapytaj Atlantis o dostępność","Dzień dobry Atlantis, proszę o dostępność i wycenę hotelu","Przyjazd","Wyjazd","Dorośli","Dzieci","Pokoje","Wiek","Waluta","Autorzy zdjęć","Źródła informacji","Dostępność i ceny nie są potwierdzone. Zapytaj Atlantis o aktualne opcje, świadczenia i warunki anulowania."],
 cs:["Zeptejte se Atlantis na dostupnost","Dobrý den Atlantis, rád/a bych se zeptal/a na dostupnost a cenu hotelu","Příjezd","Odjezd","Dospělí","Děti","Pokoje","Věk","Měna","Autorské údaje fotografií","Zdroje informací","Dostupnost a ceny nejsou potvrzené. Zeptejte se Atlantis na možnosti, služby a podmínky zrušení."],
 ru:["Узнать наличие у Atlantis","Здравствуйте, Atlantis! Хочу уточнить наличие номеров и стоимость отеля","Заезд","Выезд","Взрослые","Дети","Номера","Возраст","Валюта","Авторы фотографий","Источники информации","Наличие и тарифы не подтверждены. Уточните у Atlantis варианты, услуги и условия отмены."],
 tr:["Atlantis'ten müsaitlik bilgisi alın","Merhaba Atlantis, otel müsaitliği ve fiyat teklifi almak istiyorum:","Giriş","Çıkış","Yetişkin","Çocuk","Oda","Yaşlar","Para birimi","Fotoğraf kredileri","Bilgi kaynakları","Müsaitlik ve oda fiyatları kesinleşmemiştir. Güncel seçenekler ve iptal koşulları için Atlantis'e sorun."]
};
const CREDIT_PERMISSION={en:"Hotel-provided photos, used with permission",ar:"صور رسمية بإذن أصحابها",de:"Hotelbilder, mit Genehmigung",fr:"Photos fournies avec autorisation",es:"Fotos facilitadas con autorización",it:"Foto fornite con autorizzazione",pl:"Zdjęcia za zgodą właścicieli",cs:"Fotografie se souhlasem vlastníků",ru:"Фотографии с разрешения правообладателя",tr:"İzinli otel fotoğrafları"};
function hotelInquiryURL(hotel,plan,lang="en"){
 const i=HOTEL_CONTACT[lang]||HOTEL_CONTACT.en;
 const lines=[i[1]+" "+String(hotel||"")+"."];
 if(valid(plan)){
  lines.push(i[2]+": "+plan.arrival,i[3]+": "+plan.departure,i[4]+": "+plan.adults,i[5]+": "+plan.children,i[6]+": "+plan.rooms);
  if(plan.ages.length)lines.push(i[7]+": "+plan.ages.join(", "));
  lines.push(i[8]+": "+plan.currency);
 }
 return "https://wa.me/201557745501?text="+encodeURIComponent(lines.join("\n"));
}
function officialBookingSource(url){
 try{const u=new URL(url);return u.protocol==="https:"&&u.hostname==="www.booking.com"&&/^\/hotel\/eg\/[a-z0-9-]+\.html$/i.test(u.pathname)?u.origin+u.pathname:null;}catch(_){return null;}
}
const PROFILE_UI={
 en:["Independent hotel guide by Atlantis","Overview","Rooms & suites","Facilities","Dining","Before you book","Ask Atlantis on WhatsApp","Hotel photos are not yet available in this guide.","We only publish details we can verify. Check current room options, inclusions and availability with the provider.","This is an independent travel guide, not the hotel's official website. Atlantis can help with experiences and transfers.","Hotel photo","Close","Detailed information","View hotel"],
 ar:["دليل فنادق مستقل من أتلانتس","نظرة عامة","الغرف والأجنحة","المرافق","المطاعم والوجبات","قبل الحجز","اسأل أتلانتس على واتساب","صور الفندق مش متاحة في دليلنا لسه.","بنعرض المعلومات اللي قدرنا نتحقق منها بس. اتأكد من أنواع الغرف والخدمات المشمولة والتوافر الحالي مع المزوّد.","ده دليل سفر مستقل، مش الموقع الرسمي للفندق. أتلانتس ممكن تساعدك في الرحلات والانتقالات.","صورة الفندق","إغلاق","تفاصيل الإقامة","شوف الفندق"],
 de:["Unabhängiger Hotelführer von Atlantis","Überblick","Zimmer & Suiten","Ausstattung","Gastronomie","Vor der Buchung","Atlantis per WhatsApp fragen","In diesem Reiseführer sind noch keine Hotelfotos verfügbar.","Wir veröffentlichen nur überprüfbare Angaben. Bitte prüfen Sie verfügbare Zimmer, Leistungen und Termine beim Anbieter.","Dies ist ein unabhängiger Reiseführer, nicht die offizielle Hotelwebsite. Atlantis hilft bei Ausflügen und Transfers.","Hotelfoto","Schließen","Details zum Aufenthalt","Hotel ansehen"],
 ru:["Независимый путеводитель Atlantis","Обзор","Номера и люксы","Удобства","Питание","Перед бронированием","Спросить Atlantis в WhatsApp","В этом путеводителе пока нет фотографий отеля.","Мы публикуем только проверяемые сведения. Уточняйте доступность, категории номеров и включённые услуги у поставщика.","Это независимый путеводитель, а не официальный сайт отеля. Atlantis помогает с экскурсиями и трансферами.","Фото отеля","Закрыть","Подробности проживания","Посмотреть отель"],
 fr:["Guide hôtelier indépendant d’Atlantis","Aperçu","Chambres et suites","Équipements","Restauration","Avant de réserver","Écrire à Atlantis sur WhatsApp","Les photos de cet hôtel ne sont pas encore disponibles dans notre guide.","Nous publions uniquement des informations vérifiables. Vérifiez les chambres, les prestations et la disponibilité auprès du prestataire.","Ce guide est indépendant du site officiel de l’hôtel. Atlantis peut vous aider à organiser excursions et transferts.","Photo de l’hôtel","Fermer","Détails du séjour","Voir l’hôtel"],
 pl:["Niezależny przewodnik hotelowy Atlantis","Informacje ogólne","Pokoje i apartamenty","Udogodnienia","Wyżywienie","Przed rezerwacją","Zapytaj Atlantis na WhatsAppie","W przewodniku nie ma jeszcze zdjęć tego hotelu.","Publikujemy tylko informacje, które możemy zweryfikować. Sprawdź u dostawcy dostępność, kategorie pokoi i świadczenia.","To niezależny przewodnik, nie oficjalna strona hotelu. Atlantis może pomóc z wycieczkami i transferami.","Zdjęcie hotelu","Zamknij","Szczegóły pobytu","Zobacz hotel"],
 it:["Guida indipendente agli hotel di Atlantis","Panoramica","Camere e suite","Servizi","Ristorazione","Prima di prenotare","Chiedi ad Atlantis su WhatsApp","Le foto di questo hotel non sono ancora disponibili nella guida.","Pubblichiamo solo informazioni verificabili. Verifica camere, servizi inclusi e disponibilità con il fornitore.","Questa guida è indipendente e non è il sito ufficiale dell’hotel. Atlantis può aiutarti con escursioni e trasferimenti.","Foto dell’hotel","Chiudi","Dettagli del soggiorno","Vedi l’hotel"],
 es:["Guía hotelera independiente de Atlantis","Información general","Habitaciones y suites","Instalaciones","Restauración","Antes de reservar","Pregunta a Atlantis por WhatsApp","En esta guía aún no hay fotos del hotel.","Solo publicamos datos que podemos verificar. Consulta al proveedor las opciones de habitación, los servicios incluidos y la disponibilidad.","Esta guía es independiente; no es el sitio oficial del hotel. Atlantis puede ayudarte con excursiones y traslados.","Foto del hotel","Cerrar","Detalles de la estancia","Ver hotel"],
 cs:["Nezávislý hotelový průvodce Atlantis","Přehled","Pokoje a apartmá","Vybavení","Stravování","Před rezervací","Napište Atlantis přes WhatsApp","Fotografie tohoto hotelu v průvodci zatím nejsou.","Zveřejňujeme jen ověřitelné údaje. Pokoje, zahrnuté služby a dostupnost si ověřte u poskytovatele.","Toto je nezávislý průvodce, ne oficiální web hotelu. Atlantis vám může pomoci s výlety a transfery.","Fotografie hotelu","Zavřít","Podrobnosti pobytu","Zobrazit hotel"],
 tr:["Atlantis bağımsız otel rehberi","Genel bakış","Odalar ve süitler","Olanaklar","Yeme içme","Rezervasyondan önce","WhatsApp’ta Atlantis’e sorun","Bu otelin fotoğrafları henüz rehberde yok.","Yalnızca doğrulayabildiğimiz bilgileri yayınlıyoruz. Oda seçeneklerini, dahil olan hizmetleri ve müsaitliği sağlayıcıdan teyit edin.","Bu bağımsız bir gezi rehberidir, otelin resmî sitesi değildir. Atlantis, geziler ve transferler konusunda yardımcı olabilir.","Otel fotoğrafı","Kapat","Konaklama ayrıntıları","Oteli incele"]
};
const PROFILE_SECTIONS=["rooms","facilities","dining","tips"];
// Original locally licensed files predate the per-property naming convention.
const PROFILE_LEGACY_PHOTOS={
 "hurghada-marriott-beach":["marriott.webp","marriott-island.webp"],
 "jaz-aquamarine":["jaz.webp"],
 "sunrise-garden-beach":["garden.webp"],
 "sunrise-mamlouk-palace":["mamlouk.webp"]
};
function isPropertyPhoto(h,p){
 const prefix="/assets/images/hotels/";
 if(!p||typeof p.path!=="string"||!p.path.startsWith(prefix)||!/^https:\/\//.test(p.source)||!p.license)return false;
 const name=p.path.slice(prefix.length);
 return /^[a-z0-9-]+\.webp$/.test(name)&&(!p.hotelId||p.hotelId===h.id)&&(name.startsWith(h.id+"-")||(PROFILE_LEGACY_PHOTOS[h.id]||[]).includes(name));
}
function profileEntries(profile,key,lang) {
 const clean=items=>Array.isArray(items)?items.filter(item=>{
  if(!item||typeof item.name!=="string"||!item.name.trim())return false;
  const detail=typeof item.detail==="string"?item.detail.trim():"";
  return [...item.name.trim()].length>1||[...detail].length>1;
 }):[];
 const local=clean(profile?.translations?.[lang]?.[key]);
 return local.length?{items:local,lang}:{items:clean(profile?.[key]),lang:"en"};
}

const BOOKING_CHILD_POLICY={en:"Children & age policy",ar:"الأطفال وسياسة السن",de:"Kinder und Altersregeln",fr:"Enfants et conditions d’âge",es:"Niños y política de edad",it:"Bambini e limiti di età",pl:"Dzieci i zasady dotyczące wieku",cs:"Děti a pravidla pro věk",ru:"Дети и возрастные ограничения",tr:"Çocuklar ve yaş kuralları"};
const BOOKING_FIELDS=["beach","pools","kids","dining","meals"];
function bookingFacts(h,key,lang){
 const d=h?.bookingComparison;
 if(!d||typeof d.source!=="string"||!/^https:\/\/www\.booking\.com\/hotel\/eg\/[a-z0-9-]+\.html$/.test(d.source)||!BOOKING_FIELDS.includes(key))return null;
 const v=d.fields?.[key];
 if(typeof v?.[lang]==="string"&&v[lang].trim())return {value:v[lang],lang,source:d.source};
 return typeof v?.en==="string"&&v.en.trim()?{value:v.en,lang:"en",source:d.source}:null;
}
function bookingCount(h,lang){return BOOKING_FIELDS.slice(0,4).filter(k=>bookingFacts(h,k,lang)).length;}
function boot(doc,store,fetcher){
 const root=doc.getElementById("hotel-explorer"),config=doc.getElementById("ht-config");if(!root||!config)return;
 const c=JSON.parse(config.textContent),t=c.labels,$=id=>doc.getElementById(id);
 // Unknown values are not hotel facts. Leave missing fields out of the detail view.
 if(c.hotel){
  for(const row of root.querySelectorAll(".ht-detail-grid .ht-facts > div")){
   const value=row.querySelector("dd")?.textContent?.trim();
   if(!value||value===t.unknown||value==="—"||value==="–")row.remove();
  }
 }
 const ui=UI[c.lang]||UI.en, share=SHARE[c.lang]||SHARE.en, detail=DETAILS[c.lang]||DETAILS.en;
 const precise=PRECISION[c.lang]||PRECISION.en;
 const profileUI=PROFILE_UI[c.lang]||PROFILE_UI.en, contact=HOTEL_CONTACT[c.lang]||HOTEL_CONTACT.en;
 const quote=HOTEL_QUOTE_UI[c.lang]||HOTEL_QUOTE_UI.en;
 let planDirty=false,planHint,detailQuote,detailSummary,detailEdit,detailSend,heroQuote;
 const bookingSources=new Set();
 let onlyDifferences=false, differencesToggle;
 let state=sanitize(null),db=new Map(),visible=24,savedOnly=false,storageError=false;
 const selectedFeatures=new Set();
 const cardData=new Map();
 let sortMode="gallery",chips,compareJump,districtSelect,hotelSelect,copyButton,copyField;
 const collator=new Intl.Collator(c.lang||"en",{sensitivity:"base",numeric:true});
 const notice=doc.createElement("p");notice.className="ht-notice";notice.setAttribute("role","status");notice.hidden=true;root.prepend(notice);
 function message(str){notice.hidden=false;notice.textContent=str;}
 try{state=sanitize(JSON.parse(store.getItem(KEY)||"{}"));}catch(_){storageError=true;message(t.storage);}
 function persist(){try{store.setItem(KEY,JSON.stringify(state));}catch(_){storageError=true;message(t.storage);}}
 // Ignore repeat renderings of the same catalog ID; similarly named hotels are distinct.
 const seenHotelCards=new Set();
 const cards=Array.from(root.querySelectorAll("#ht-grid > .ht-card[data-hotel]")).filter(card=>{
  const id=card.dataset.hotel;
  if(!id||seenHotelCards.has(id)){card.remove();return false;}
  seenHotelCards.add(id);return true;
 });
 function fromCard(card){return {id:card.dataset.hotel,area:card.dataset.area,stars:+card.dataset.stars,features:card.dataset.features.split(",").filter(Boolean),district:card.dataset.district||"",search:card.dataset.search,name:card.querySelector("h3").textContent.trim()};}
 cards.forEach(card=>{let h=fromCard(card);db.set(h.id,h);cardData.set(card,h);});
 const requested=$("ht-comparison")?sharedComparison(doc.location.href):null;
 if(requested?.length){const available=requested.filter(id=>db.has(id));if(available.length)state.compare=available;}
 if(c.hotel){const h=root.querySelector("h1");if(h)db.set(c.hotel,{id:c.hotel,name:h.textContent.trim(),area:"",stars:0,features:[]});}
 const quoteRequested=$("ht-form")?quoteHotelFromURL(doc.location.href):"";
 const quoteEntry=!!quoteRequested&&db.has(quoteRequested);
 if(quoteEntry){state.hotel=quoteRequested;persist();}
 function quotePlanURL(id){return hotelQuotePlanURL(new URL(c.dataPath,doc.location.href),id,c.lang);}
 function savedQuotePlan(){return validQuotePlan(state.plan)?state.plan:null;}
 function clearQuoteParam(){try{const url=new URL(doc.location.href);if(url.searchParams.has("quoteHotel")){url.searchParams.delete("quoteHotel");doc.defaultView.history.replaceState(null,"",url.href);}}catch(_){}}
 const href=id=>c.prefix+"hotels/"+id+".html";
 function make(tag,s,cls){const el=doc.createElement(tag);if(s!==undefined)el.textContent=s;if(cls)el.className=cls;return el;}
 function anchor(id,label){const a=make("a",label,"ht-btn");a.href=href(id);return a;}
 function keepBookingSource(url){const source=officialBookingSource(url);if(source)bookingSources.add(source);}
 function sourceLink(url,label){const a=external(officialBookingSource(url),label);if(a)a.className="ht-source-link";return a;}
 function setupHotelLinks(){
  const hotelName=root.querySelector("h1")?.textContent?.trim()||"";
  for(const a of root.querySelectorAll("a[href]")){
   const raw=a.getAttribute("href");if(!/^https?:\/\//i.test(raw||""))continue;
   let url;try{url=new URL(raw);}catch(_){continue;}
   if(a.id==="ht-booking"){
    a.href=hotelInquiryURL(hotelName,savedQuotePlan(),c.lang);a.textContent=contact[0];a.dataset.atlHotelEnquiry="1";a.classList.add("ht-wa");continue;
   }
   if(url.hostname===doc.location.hostname||url.hostname==="atlantistoursegypt.com"||url.hostname==="wa.me"&&url.pathname==="/201557745501")continue;
   if(url.hostname==="commons.wikimedia.org"||url.hostname==="creativecommons.org")continue;
   // All property/provider search links become source-only references. Never redirect a customer to a hotel.
   keepBookingSource(raw);
   const parent=a.parentElement;a.remove();
   if(parent?.classList.contains("ht-actions")&&!parent.children.length)parent.remove();
  }
  const rates=$("ht-rates");if(rates){const para=rates.querySelector("p");if(para)para.textContent=contact[11];}
 }
 function appendBookingSources(){
  if(!bookingSources.size||!c.hotel)return;
  const details=make("details",undefined,"ht-source-note");details.id="ht-sources";
  details.append(make("summary",contact[10]));const refs=make("p");
  [...bookingSources].forEach((url,i)=>{if(i)refs.append(" · ");const a=sourceLink(url,"Booking.com");if(a)refs.append(a);});
  details.append(refs);root.append(details);
 }
 setupHotelLinks();
 function choiceButton(id){const b=make("button",t.selecthotel,"ht-btn ht-choose");b.type="button";b.dataset.choose=id;return b;}
 function renderFeatureChips(){
  if(!chips)return;
  chips.replaceChildren();
  for(const f of selectedFeatures){const b=make("button",c.features[f]+" ×","ht-btn ht-filter-chip");b.type="button";b.dataset.removeFeature=f;b.setAttribute("aria-label",ui[7]+": "+c.features[f]);chips.append(b);}
  const select=$("ht-feature");for(const o of select.options)if(o.value)o.disabled=selectedFeatures.has(o.value);
 }
 function option(value,label){const el=make("option",label);el.value=value;return el;}
 function comparisonControls(){
  const box=$("ht-compare-content");
  if(!box)return;
  const fields=make("div",undefined,"ht-fields"),label=make("label",share[2]);
  hotelSelect=make("select");label.append(hotelSelect);fields.append(label);
  hotelSelect.addEventListener("change",()=>{
   if(!hotelSelect.value||!db.has(hotelSelect.value)||state.compare.length>=LIMIT)return;
   state.compare.push(hotelSelect.value);persist();refresh();
  });
  const actions=make("div",undefined,"ht-actions");
  copyButton=make("button",share[0],"ht-btn");copyButton.type="button";actions.append(copyButton);
  copyField=make("input");copyField.type="url";copyField.readOnly=true;copyField.hidden=true;copyField.dir="ltr";
  copyField.setAttribute("aria-label",share[0]);fields.append(copyField);
  copyButton.addEventListener("click",async()=>{
   const url=comparisonURL(new URL(c.dataPath,doc.location.href),state.compare,c.lang);
   try{await doc.defaultView.navigator.clipboard.writeText(url);message(share[1]);}
   catch(_){copyField.value=url;copyField.hidden=false;copyField.focus();copyField.select();}
  });
  differencesToggle=make("button",detail[0],"ht-btn ht-differences");differencesToggle.type="button";differencesToggle.hidden=true;
  differencesToggle.setAttribute("aria-controls","ht-compare-content");differencesToggle.setAttribute("aria-pressed","false");
  differencesToggle.addEventListener("click",()=>{onlyDifferences=!onlyDifferences;differencesToggle.setAttribute("aria-pressed",String(onlyDifferences));renderCompare();});
  actions.append(differencesToggle);
  box.before(fields,actions);
 }
 function updateDistricts(){
  if(!districtSelect)return;
  const selected=districtSelect.value;
  const districts=districtOptions([...cardData.values()],$("ht-area")?.value||"",collator);
  districtSelect.replaceChildren(option("",t.all),...districts.map(d=>option(d,d)));
  districtSelect.value=districts.includes(selected)?selected:"";
  districtSelect.disabled=!districts.length;
 }
 function enhanceDirectory(){
  const filter=$("ht-filter"),feature=$("ht-feature");if(!filter||!feature||!$("ht-grid"))return;
  const comparison=$("ht-comparison"),more=$("ht-more");if(comparison&&more)more.after(comparison);
  feature.options[0].textContent=ui[0];
  const featureLabel=feature.closest("label");
  const hint=make("small",ui[1],"ht-filter-hint");hint.id="ht-feature-hint";feature.setAttribute("aria-describedby",hint.id);
  featureLabel.append(hint);
  chips=make("div",undefined,"ht-filter-chips");chips.setAttribute("role","group");chips.setAttribute("aria-label",t.features);featureLabel.parentElement.after(chips);
  const sortLabel=make("label",ui[2]),sort=make("select");sort.id="ht-sort";
  for(const [value,label] of [["gallery",GALLERY_SORT_LABEL[c.lang]||GALLERY_SORT_LABEL.en],["name",ui[3]],["stars",ui[4]]]){const option=make("option",label);option.value=value;sort.append(option);}
  sortLabel.append(sort);featureLabel.parentElement.append(sortLabel);
  if([...cardData.values()].some(h=>h.district)){
   const label=make("label",t.district);districtSelect=make("select");districtSelect.id="ht-district";
   label.append(districtSelect);featureLabel.parentElement.append(label);
   updateDistricts();
   districtSelect.addEventListener("change",()=>refreshCards(true));
  }
  compareJump=make("a",t.compare,"ht-btn ht-compare-jump");compareJump.href="#ht-comparison";compareJump.hidden=true;filter.querySelector(".ht-actions").append(compareJump);
  for(const card of cards){const actions=card.querySelector(".ht-actions");if(!actions)continue;actions.append(choiceButton(card.dataset.hotel));const link=make("a",t.compare,"ht-btn ht-card-compare-link");link.href="#ht-comparison";link.hidden=true;actions.append(link);}
  feature.addEventListener("change",()=>{if(feature.value&&c.features[feature.value])selectedFeatures.add(feature.value);feature.value="";renderFeatureChips();refreshCards(true);});
  sort.addEventListener("change",()=>{sortMode=sort.value;refreshCards(true);});
 }
 function refreshCards(reset){
  if(reset)visible=24;
  const grid=$("ht-grid");if(!grid)return;
  const list=cards.filter(card=>matches(cardData.get(card),{query:$("ht-search")?.value||"",area:$("ht-area")?.value||"",district:districtSelect?.value||"",stars:$("ht-stars")?.value||"",features:[...selectedFeatures],savedOnly,saved:state.saved}));
  const compare=(a,b)=>compareHotels(sortMode==="gallery"?(db.get(a.dataset.hotel)||cardData.get(a)):cardData.get(a),sortMode==="gallery"?(db.get(b.dataset.hotel)||cardData.get(b)):cardData.get(b),sortMode,collator);
  list.sort(compare);
  // Move only when the visible ordering actually changes.
  const shown=list.slice(0,visible),show=new Set(shown);
  cards.forEach(card=>{card.hidden=!show.has(card);});
  const current=Array.from(grid.children).filter(el=>show.has(el));
  if(current.some((card,i)=>card!==shown[i])){const fragment=doc.createDocumentFragment();shown.forEach(card=>fragment.append(card));grid.append(fragment);}
  $("ht-count").textContent=String(list.length);$("ht-empty").hidden=list.length!==0;$("ht-more").hidden=list.length<=visible;
 }
 function external(url,label){
  if(typeof url!=="string"||!url.startsWith("https://"))return null;
  const a=make("a",label);a.href=url;a.target="_blank";a.rel="noopener noreferrer";return a;
 }
 function photoCredits(photos,compact=false){
  const credit=make(compact?"figcaption":"div",undefined,"ht-photo-credits"),groups=new Map();
  for(const [i,p] of photos.entries()){
   const key=JSON.stringify([p.author,p.license,p.licenseUrl||"",p.year||""]);
   if(!groups.has(key))groups.set(key,{p,items:[]});
   groups.get(key).items.push({p,i});
  }
  if(!groups.size)return credit;
  credit.append(contact[9]+": ");
  for(const [index,{p,items}] of [...groups.values()].entries()){
   if(index)credit.append(" · ");
   credit.append((p.author||"")+(p.year?" ("+p.year+")":"")+" — ");
   const license=external(p.licenseUrl,p.license);
   if(license){license.className="ht-credit-legal";credit.append(license);credit.append(" ("+detail[14]+")");}
   else credit.append(/used with permission/i.test(p.license||"")?(CREDIT_PERMISSION[c.lang]||CREDIT_PERMISSION.en):p.license);
   // Creative Commons attribution retains links to the exact original and licence, not the hotel's booking website.
   if(p.licenseUrl){
    for(const item of items){const source=external(item.p.source,detail[13]+" "+(item.i+1));if(source){source.className="ht-credit-legal";credit.append(" · ",source);}}
   }
  }
  return credit;
 }
 function photo(h,p,withCredit=true,defer=false){
  if(!p||!/^\/assets\/images\/hotels\/[a-z0-9-]+\.webp$/.test(p.path))return null;
  const f=make("figure",undefined,"ht-hotel-photo"),img=make("img");img.loading="lazy";img.decoding="async";img.alt=p.alt||h.name;
  img.width=p.width;img.height=p.height;
  if(defer)img.dataset.htSrc=p.path;else img.src=p.path;
  img.addEventListener("error",()=>f.remove(),{once:true});f.append(img);
  if(withCredit)f.append(photoCredits([p],true));return f;
 }
 function specialFacts(h){
  const d=h.details||{}, policy=d.policy||(h.features?.includes("adult")?"adult":h.features?.includes("family")?"family":"");
  return [({"sandy-private":detail[7],"sandy-shallow":detail[16],"private-lagoon":detail[17],"private":precise[0],"private-access":precise[1],"sandy":precise[2]})[d.beach]||(/^shuttle-(600|900)$/.test(d.beach)?precise[8]+" · "+d.beach.slice(8)+" m":t.unknown),d.meals==="all-inclusive"?detail[8]:d.meals==="full-board"?precise[3]:d.meals==="meals-confirmed"?(MEALS_CONFIRMED[c.lang]||MEALS_CONFIRMED.en):t.unknown,d.heated==="winter"?detail[15]:d.heated==="seasonal"?precise[10]:d.heated==="kids"?precise[5]:d.heated===true?"✓ "+ui[5]:t.unknown,
   Number.isFinite(d.marinaKm)&&d.marinaKm>0?d.marinaKm+" km":t.unknown,policy==="adult16-couples"?precise[9]:policy==="adult16"?precise[4]:policy==="adult18"?precise[7]:policy==="adult"?detail[10]:policy==="family"?detail[9]:t.unknown];
 }
 function renderProfile(h,overview,panel){
  const hero=root.querySelector(".ht-hero.ht-hotel");
  const actions=hero?.querySelector(".ht-actions");
  if(!hero||!overview||!panel)return;
  root.classList.add("ht-profile");
  overview.id="ht-overview";
  hero.querySelector(".ht-kicker").textContent=profileUI[0];
  const disclosure=make("p",profileUI[9],"ht-profile-disclosure");
  hero.append(disclosure);
  const nav=make("nav",undefined,"ht-profile-nav");
  nav.setAttribute("aria-label",profileUI[12]);
  const link=(id,label)=>{
   const a=make("a",label);
   a.href="#"+id;
   nav.append(a);
  };
  const legacyGallery=root.querySelector("#ht-photos");
  const gallery=make("section",undefined,"ht-panel ht-profile-gallery");
  gallery.id="ht-photos";
  const images=make("div",undefined,"ht-hotel-gallery");
  const dialog=make("dialog",undefined,"ht-photo-dialog");
  dialog.setAttribute("aria-label",detail[11]);
  const galleryItems=[];
  // A browser's native lazy-loading margin can prefetch dozens of full-sized
  // photos on a long gallery. Defer only the profile grid until near the
  // viewport. Keep one observer per gallery; unsupported browsers retain
  // native lazy loading. The cover and lightbox always use the full image.
  const Observer=doc.defaultView?.IntersectionObserver;
  let galleryObserver=null;
  function activateGridImage(img){
   const path=img.dataset.htSrc;
   if(!path)return;
   img.src=path;delete img.dataset.htSrc;
   galleryObserver?.unobserve(img);
  }
  if(typeof Observer==="function"){
   try{galleryObserver=new Observer(entries=>{
    for(const entry of entries)if(entry.isIntersecting)activateGridImage(entry.target);
   },{rootMargin:"300px 0px"});}catch(_){galleryObserver=null;}
  }
  let activePhoto=0, touchStart=null;
  const navigationLabels=({en:["Previous photo","Next photo"],de:["Vorheriges Foto","Nächstes Foto"],ar:["الصورة السابقة","الصورة التالية"],fr:["Photo précédente","Photo suivante"],es:["Foto anterior","Foto siguiente"],it:["Foto precedente","Foto successiva"],ru:["Предыдущее фото","Следующее фото"],pl:["Poprzednie zdjęcie","Następne zdjęcie"],cs:["Předchozí fotografie","Další fotografie"],tr:["Önceki fotoğraf","Sonraki fotoğraf"]})[c.lang]||["Previous photo","Next photo"];
  const previous=make("button","‹","ht-btn"),next=make("button","›","ht-btn"),counter=make("span");
  previous.type=next.type="button";previous.setAttribute("aria-label",navigationLabels[0]);next.setAttribute("aria-label",navigationLabels[1]);counter.setAttribute("aria-live","polite");
  function selectPhoto(index){
   if(!galleryItems.length)return;
   activePhoto=(index+galleryItems.length)%galleryItems.length;
   const {f,img,path}=galleryItems[activePhoto];
   const figure=f.cloneNode(false),large=img.cloneNode();
   figure.hidden=false;figure.removeAttribute("hidden");
   large.removeAttribute("data-ht-src");large.loading="eager";large.src=path;
   large.style.touchAction="pan-y";
   figure.append(large);
   dialog.querySelector("figure")?.remove();dialog.append(figure);
   counter.textContent=(activePhoto+1)+" / "+galleryItems.length;
   previous.disabled=next.disabled=galleryItems.length<2;
  }
  if(typeof dialog.showModal==="function"){
   const close=make("button",profileUI[11],"ht-btn ht-photo-close");
   close.type="button";close.addEventListener("click",()=>dialog.close());
   const controls=make("div",undefined,"ht-actions");controls.append(previous,counter,next);
   previous.addEventListener("click",()=>selectPhoto(activePhoto-1));next.addEventListener("click",()=>selectPhoto(activePhoto+1));
   dialog.addEventListener("keydown",event=>{if(event.key==="ArrowLeft"||event.key==="ArrowRight"){event.preventDefault();selectPhoto(activePhoto+(event.key==="ArrowRight"?1:-1));}});
   dialog.addEventListener("touchstart",event=>{touchStart=event.touches.length===1&&event.target.tagName==="IMG"?{x:event.touches[0].clientX,y:event.touches[0].clientY}:null;},{passive:true});
   dialog.addEventListener("touchend",event=>{if(!touchStart||!event.changedTouches.length)return;const dx=event.changedTouches[0].clientX-touchStart.x,dy=event.changedTouches[0].clientY-touchStart.y;touchStart=null;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.4)selectPhoto(activePhoto+(dx<0?1:-1));},{passive:true});
   dialog.append(close,controls);root.append(dialog);
  }
  const approved=Array.isArray(h.photos)?h.photos.filter(p=>isPropertyPhoto(h,p)):[];
  // Sea Star's previously published, hotel-supplied beach/night gallery belongs in the same gallery.
  const legacyPhotos=[];
  if(h.id==="sea-star-beau-rivage"&&legacyGallery){
   for(const img of legacyGallery.querySelectorAll("figure img")){
    const path=img.getAttribute("src");
    if(!["/assets/images/hotels/sea-star-beach.webp","/assets/images/hotels/sea-star-hotel-night.webp"].includes(path))continue;
    legacyPhotos.push({path,width:img.width,height:img.height,alt:img.alt,author:"Sea Star Beau Rivage Hotel",license:"Official hotel photo, used with permission"});
   }
   approved.push(...legacyPhotos);
  }
  const paths=new Set(),shownPhotos=[];
  for(const [i,p] of approved.entries()){
   if(paths.has(p.path))continue;
   const f=photo(h,p,false,!!galleryObserver);if(!f)continue;paths.add(p.path);shownPhotos.push(p);
   const img=f.querySelector("img");img.alt=p.alt || h.name+" · "+profileUI[10]+" "+(i+1);
   if(dialog.isConnected){
    const index=galleryItems.length;galleryItems.push({f,img,path:p.path});
    const btn=make("button",undefined,"ht-photo-open");btn.type="button";img.replaceWith(btn);btn.append(img);
    btn.addEventListener("focus",()=>activateGridImage(img));
    btn.addEventListener("click",()=>{selectPhoto(index);dialog.showModal();});
   }
   images.append(f);
  }
  if(images.children.length){
   if(legacyGallery&&legacyPhotos.length)legacyGallery.remove();
   else if(legacyGallery)legacyGallery.id="ht-legacy-photos";
   const credits=photoCredits(shownPhotos);credits.id="ht-gallery-credits";gallery.setAttribute("aria-describedby",credits.id);
   gallery.append(make("h2",detail[11]),images,credits);
   // Keep every approved photo in the DOM/lightbox but show a concise initial preview.
   const galleryLabels=({en:["View all","Show fewer","photos"],ar:["عرض كل الصور","عرض صور أقل","صورة"],de:["Alle Fotos anzeigen","Weniger Fotos anzeigen","Fotos"],fr:["Voir toutes les photos","Voir moins de photos","photos"],es:["Ver todas las fotos","Ver menos fotos","fotos"],it:["Mostra tutte le foto","Mostra meno foto","foto"],pl:["Pokaż wszystkie zdjęcia","Pokaż mniej zdjęć","zdjęć"],cs:["Zobrazit všechny fotografie","Zobrazit méně fotografií","fotografií"],ru:["Показать все фотографии","Показать меньше фотографий","фото"],tr:["Tüm fotoğrafları göster","Daha az fotoğraf göster","fotoğraf"]})[c.lang]||["View all","Show fewer","photos"];
   const figures=[...images.children],initial=8;
   if(figures.length>initial){
    images.id="ht-gallery-grid";
    const toggle=make("button",undefined,"ht-btn ht-gallery-toggle");toggle.type="button";toggle.setAttribute("aria-controls",images.id);
    const setExpanded=open=>{
     figures.forEach((f,i)=>{f.hidden=!open&&i>=initial;});
     toggle.setAttribute("aria-expanded",String(open));
     toggle.textContent=open?galleryLabels[1]:galleryLabels[0]+" ("+figures.length+" "+galleryLabels[2]+")";
    };
    setExpanded(false);toggle.addEventListener("click",()=>setExpanded(toggle.getAttribute("aria-expanded")!=="true"));
    const bar=make("div",undefined,"ht-actions ht-gallery-preview-actions");bar.append(toggle);gallery.insertBefore(bar,images);
   }
   hero.after(gallery);
   if(galleryObserver){
    for(const pending of images.querySelectorAll("img[data-ht-src]"))galleryObserver.observe(pending);
   }
   const img=images.querySelector("img").cloneNode();
   img.removeAttribute("data-ht-src");
   img.alt="";
   img.loading="eager";
   img.fetchPriority="high";
   img.src=shownPhotos[0].path;
   img.className="ht-profile-cover";
   img.addEventListener("error",()=>{
    img.remove();
    hero.classList.remove("ht-profile-has-photo");
   },{once:true});
   hero.prepend(img);
   hero.classList.add("ht-profile-has-photo");
   link(gallery.id,detail[11]);
  }else{
   hero.classList.add("ht-profile-no-photo");
   const empty=make("p",profileUI[7],"ht-profile-photo-note");
   hero.append(empty);
  }
  link(overview.id,profileUI[1]);
  const populated=PROFILE_SECTIONS.map(key=>profileEntries(h.profile,key,c.lang));
  const sections=doc.createDocumentFragment();
  populated.forEach(({items,lang},i)=>{
   if(!items.length)return;
   const section=make("section",undefined,"ht-panel ht-profile-section");
   section.id="ht-profile-"+PROFILE_SECTIONS[i];
   section.append(make("h2",profileUI[2+i]));
   const list=make("ul",undefined,"ht-profile-items");
   list.lang=lang;
   list.dir=lang==="ar"?"rtl":"ltr";
   for(const item of items){
    const li=make("li",undefined,"ht-profile-item");
    li.append(make("strong",item.name));
    if(typeof item.detail==="string"&&item.detail.trim())li.append(make("p",item.detail));
    list.append(li);
   }
   section.append(list);
   sections.append(section);
   link(section.id,profileUI[2+i]);
  });
  panel.before(sections);
  link(panel.id,panel.querySelector("h2")?.textContent||profileUI[5]);
  hero.after(nav);
  // Keep the quote ahead of the photo gallery and navigation.
  if(detailQuote)hero.after(detailQuote);
 }
 function showHotelDetail(){
  if(!c.hotel)return;
  const h=db.get(c.hotel),panel=$("ht-rates");if(!h||!panel)return;
  if(h.details?.reviewed){
   const published=root.querySelector(".ht-detail-grid .ht-panel"),list=published?.querySelector(".ht-facts");
   const set=(label,value)=>{
    if(!value||!list)return;
    const row=[...list.children].find(el=>el.querySelector("dt")?.textContent===label);
    if(row){row.querySelector("dd").textContent=value;return;}
    const div=make("div");div.append(make("dt",label),make("dd",value));list.append(div);
   };
   set(t.district,h.district);
   set(t.stars,h.stars>0?h.stars+" ★":null);set(t.airport,h.airport>0?h.airport+" km":null);set(t.roomcount,h.rooms>0?String(h.rooms):null);
   const tags=published?.querySelector(".ht-tags");if(tags)tags.replaceChildren(...h.features.filter(f=>c.features[f]).map(f=>make("span",c.features[f])));
   const time=published?.querySelector("time");
   if(time){time.dateTime=h.details.reviewed;time.textContent=h.details.reviewed;}
   const heroSummary=root.querySelector(".ht-hero.ht-hotel > p");
   if(heroSummary&&h.district&&!heroSummary.hasAttribute('data-ht-verified-intro'))heroSummary.textContent=[h.district,h.stars>0?h.stars+" ★":""].filter(Boolean).join(" · ");

  }
  renderProfile(h,root.querySelector(".ht-detail-grid .ht-panel"),panel);
  const bookingLabels=[detail[2],c.features.pool,BOOKING_CHILD_POLICY[c.lang]||BOOKING_CHILD_POLICY.en,profileUI[4],detail[3]];
  const highlights=BOOKING_FIELDS.map(key=>bookingFacts(h,key,c.lang));
  const section=make("section",undefined,"ht-panel ht-profile-section"),list=make("dl",undefined,"ht-facts");
  const normalize=v=>String(v??"").trim().replace(/\s+/g," ").toLowerCase();
  const key=(label,value)=>normalize(label)+"|"+normalize(value);
  const seen=new Set([...root.querySelectorAll("#ht-overview .ht-facts > div")].map(row=>key(row.querySelector("dt")?.textContent,row.querySelector("dd")?.textContent)));
  function addFact(label,value,language){
   if(value==null||!String(value).trim())return;
   const k=key(label,value);if(seen.has(k))return;seen.add(k);
   const row=make("div"),dd=make("dd",value);if(language){dd.lang=language;dd.dir=language==="ar"?"rtl":"ltr"}
   row.append(make("dt",label),dd);list.append(row);
  }
  highlights.forEach((entry,i)=>{if(!entry)return;addFact(bookingLabels[i],entry.value,entry.lang);if(entry.source)keepBookingSource(entry.source);});
  specialFacts(h).forEach((value,i)=>{if(value!==t.unknown)addFact(detail[i+2],value);});
  for(const url of [h.source,h.details?.official,...(h.details?.sources||[]),h.bookingComparison?.source])keepBookingSource(url);
  if(list.children.length){section.append(make("h2",t.facts),list);$("ht-overview")?.after(section);}
  for(const a of panel.querySelectorAll("a[href$='#ht-plan']")){a.href=quotePlanURL(c.hotel);a.textContent=quote[4];}
  const comparisonLabel=({en:"Open comparison",ar:"افتح المقارنة",de:"Vergleich öffnen",fr:"Ouvrir la comparaison",es:"Abrir comparación",it:"Apri il confronto",pl:"Otwórz porównanie",cs:"Otevřít porovnání",ru:"Открыть сравнение",tr:"Karşılaştırmayı aç"})[c.lang]||"Open comparison";
  const compareLink=root.querySelector(".ht-hotel > p > a[href$='#ht-comparison']");
  if(compareLink)compareLink.textContent=comparisonLabel;
  appendBookingSources();
 }
 function renderCompare(){const box=$("ht-compare-content");if(!box)return;box.replaceChildren();if(!state.compare.length){box.append(make("p",ui[6]));return;}
 const wrap=make("div",undefined,"ht-table-wrap"),table=make("table",undefined,"ht-table"),thead=make("thead"),header=make("tr");header.append(make("th",t.facts));
 wrap.tabIndex=0;wrap.setAttribute("role","region");wrap.setAttribute("aria-label",t.compare);
 table.dataset.columns=String(state.compare.length);
 state.compare.forEach(id=>{const h=db.get(id);const th=make("th");th.scope="col";if(Array.isArray(h?.photos)){const f=photo(h,h.photos.find(p=>isPropertyPhoto(h,p)));if(f)th.append(f);}th.append(anchor(id,h?.name||id));header.append(th);});thead.append(header);table.append(thead);
 const tbody=make("tbody"), hotels=state.compare.map(id=>db.get(id)||{});
 const n=hotels.length, allReviewed=hotels.every(h=>bookingCount(h,c.lang)===4);
 const appendRow=(label,read)=>{
  const tr=make("tr"),th=make("th",label);th.scope="row";tr.append(th);
  hotels.forEach(h=>{const td=make("td"),entry=read(h);
   if(entry){td.textContent=entry.value;td.lang=entry.lang||c.lang;td.dir=td.lang==="ar"?"rtl":"ltr";}
   else td.textContent=t.unknown;
   tr.append(td);
  });tbody.append(tr);
 };
 if(!onlyDifferences||n<2||new Set(hotels.map(h=>h.area)).size>1)appendRow(t.area,h=>c.areas[h.area]?{value:c.areas[h.area],lang:c.lang}:null);
 const bookingLabels=[detail[2],c.features.pool,BOOKING_CHILD_POLICY[c.lang]||BOOKING_CHILD_POLICY.en,profileUI[4],detail[3]];
 const bookingRows=BOOKING_FIELDS.map((key,i)=>[bookingLabels[i],h=>bookingFacts(h,key,c.lang)]).filter(([,fn])=>hotels.some(h=>fn(h)));
 if(bookingRows.length){
  const caption=make("tr"),th=make("th",t.facts);th.colSpan=n+1;caption.append(th);tbody.append(caption);
  const shownBooking=bookingRows.filter(([,fn])=>!onlyDifferences||n<2||new Set(hotels.map(h=>fn(h)?.value||"")).size>1);
  for(const [label,fn] of shownBooking)appendRow(label,fn);
  const links=make("tr"),label=make("th",share[3]);label.scope="row";links.append(label);
  for(const h of hotels){
   const td=make("td"),r=BOOKING_FIELDS.map(k=>bookingFacts(h,k,c.lang)).find(Boolean);
   if(r){const a=sourceLink(r.source,"Booking.com");if(a)td.append(a);}
   else td.textContent=t.unknown;
   links.append(td);
  }
  tbody.append(links);
 }
 if(!allReviewed){
 if(bookingRows.length){const tr=make("tr"),th=make("th",t.facts);th.colSpan=n+1;tr.append(th);tbody.append(tr);}
 const rows=[];
 const facts=[[t.district,"district",String],[t.stars,"stars",v=>v+" ★"],[t.airport,"airport",v=>v+" km"],[t.roomcount,"rooms",String]];
 for(const [label,key,format] of facts)if(hotels.some(h=>h[key]))rows.push([label,h=>h[key]?format(h[key]):t.unknown]);
 for(let i=0;i<5;i++)rows.push([detail[i+2],h=>specialFacts(h)[i]]);
 const keyFeatures=["waterpark","kidsclub","pool","beach"];
 const features=Object.keys(c.features).filter(f=>keyFeatures.includes(f)||hotels.some(h=>h.features?.includes(f)));
 const count=f=>hotels.filter(h=>h.features?.includes(f)).length;
 features.sort((a,b)=>Number(selectedFeatures.has(b))-Number(selectedFeatures.has(a))||count(a)-count(b));
 for(const f of features)rows.push([c.features[f],h=>h.features?.includes(f)?"✓ "+ui[5]:t.unknown]);
 const knownRows=rows.filter(([,read])=>hotels.some(h=>read(h)!==t.unknown));
 const shown=visibleRows(knownRows,hotels,onlyDifferences);
 if(!shown.length){const tr=make("tr"),td=make("td",detail[1]);td.colSpan=hotels.length+1;tr.append(td);tbody.append(tr);}
 for(const [label,fn] of shown){const tr=make("tr");const th=make("th",label);th.scope="row";tr.append(th);state.compare.forEach(id=>tr.append(make("td",fn(db.get(id)||{}))));tbody.append(tr);}
 if(hotels.some(h=>h.source)){
  const tr=make("tr"),th=make("th",share[3]);th.scope="row";tr.append(th);
  for(const h of hotels){
   const td=make("td");
   const booking=[h.bookingComparison?.source,...(h.details?.sources||[]),h.source].find(officialBookingSource);
   const ref=sourceLink(booking,"Booking.com");if(ref)td.append(ref);else td.textContent=t.unknown;
   tr.append(td);
  }
  tbody.append(tr);
 }
 }
 const choose=make("tr");choose.append(make("th",t.plan));state.compare.forEach(id=>{const td=make("td");td.append(choiceButton(id));choose.append(td);});tbody.append(choose);
 const tr=make("tr");tr.append(make("th",t.remove));state.compare.forEach(id=>{const td=make("td"),b=make("button",t.remove,"ht-btn");b.type="button";b.dataset.compare=id;td.append(b);tr.append(td);});tbody.append(tr);table.append(tbody);wrap.append(table);box.append(make("p",precise[6],"ht-compare-note"),wrap);
 }
 function mountDetailQuote(){
  if(!c.hotel)return;const hero=root.querySelector(".ht-hero.ht-hotel");if(!hero)return;
  heroQuote=hero.querySelector(".ht-actions a[href$='#ht-plan']");
  if(heroQuote){heroQuote.textContent=quote[0];heroQuote.classList.add("ht-primary");}
  detailQuote=make("section",undefined,"ht-panel ht-quote-step");detailQuote.id="ht-hotel-quote";
  const title=make("h2",quote[0]);title.id="ht-hotel-quote-title";detailQuote.setAttribute("aria-labelledby",title.id);
  detailSummary=make("p",quote[1],"ht-quote-summary");detailSummary.setAttribute("aria-live","polite");
  const actions=make("div",undefined,"ht-actions");
  detailSend=make("a",quote[3],"ht-btn ht-wa");detailSend.target="_blank";detailSend.rel="noopener noreferrer";detailSend.hidden=true;
  detailEdit=make("a",quote[2],"ht-btn ht-primary");detailEdit.href=quotePlanURL(c.hotel);
  actions.append(detailSend,detailEdit);detailQuote.append(title,detailSummary,actions,make("p",contact[11]+" "+quote[9],"ht-quote-note"));
  hero.after(detailQuote);
  for(const a of root.querySelectorAll("#ht-rates a[href$='#ht-plan']")){a.href=quotePlanURL(c.hotel);a.textContent=quote[4];}
 }
 function updateDetailQuote(){
  if(!detailQuote)return;const plan=savedQuotePlan(),h=db.get(c.hotel);detailSend.hidden=!plan;
  if(plan){
   detailSummary.textContent=plan.arrival+" – "+plan.departure+" · "+dates(plan.arrival,plan.departure)+" "+t.nights+" · "+t.adults+": "+plan.adults+" · "+t.children+": "+plan.children+" · "+t.rooms+": "+plan.rooms+" · "+t.currency+": "+plan.currency+(plan.ages.length?" · "+t.age+": "+plan.ages.join(", "):"");
   detailSend.href=hotelInquiryURL(h?.name||root.querySelector("h1")?.textContent||"",plan,c.lang);
   detailEdit.textContent=quote[4];detailEdit.classList.remove("ht-primary");if(heroQuote)heroQuote.href="#ht-hotel-quote";
  }else{
   detailSummary.textContent=quote[1];detailSend.removeAttribute("href");
   detailEdit.textContent=quote[2];detailEdit.classList.add("ht-primary");if(heroQuote)heroQuote.href=quotePlanURL(c.hotel);
  }
 }
 function formStayPlan(){return {arrival:$("ht-in").value,departure:$("ht-out").value,adults:+$("ht-adults").value,children:+$("ht-children").value,rooms:+$("ht-rooms").value,currency:$("ht-currency").value,ages:Array.from($("ht-ages").querySelectorAll("input")).map(x=>x.value===""?NaN:+x.value)};}
 function updateQuoteLink(){
  const search=$("ht-plan-search");if(!search)return;
  const h=db.get(state.hotel),plan=savedQuotePlan(),ready=!!h&&!!plan&&!planDirty;
  search.hidden=!ready;search.textContent=quote[3];search.classList.add("ht-wa");
  if(ready)search.href=hotelInquiryURL(h.name,plan,c.lang);else search.removeAttribute("href");
  if(planHint){planHint.replaceChildren();if(!h){const link=make("a",quote[6]);link.href="#ht-filter";planHint.append(link);}else planHint.textContent=ready?quote[8]:quote[7];}
 }
 function trackPlanEdit(){planDirty=!sameStayPlan(formStayPlan(),state.plan);updateQuoteLink();}
 function mountPlanQuote(){
  const form=$("ht-form"),plan=$("ht-plan");if(!form||!plan)return;
  const submit=form.querySelector('button[type="submit"]');if(submit)submit.textContent=quote[5];
  const hero=root.querySelector(".ht-hero:not(.ht-hotel)"),link=hero?.querySelector('a[href="#ht-plan"]');if(link)link.textContent=quote[0];
  planHint=make("p",undefined,"ht-quote-hint");planHint.setAttribute("aria-live","polite");form.before(planHint);
  const search=$("ht-plan-search");if(search)search.parentElement.before(make("p",contact[11]+" "+quote[9],"ht-quote-note"));
  if(quoteEntry&&hero){hero.after(plan);plan.classList.add("ht-quote-step");}
  $("ht-in").min=localDay();$("ht-out").min=localDay();
  form.addEventListener("input",trackPlanEdit);form.addEventListener("change",trackPlanEdit);
 }
 function refresh(){
 if(hotelSelect){
  const available=[...db.values()].filter(h=>!state.compare.includes(h.id));
  const reviewed=h=>bookingCount(h,c.lang)===4;
  available.sort((a,b)=>Number(reviewed(b))-Number(reviewed(a))||collator.compare(a.name,b.name));
  hotelSelect.replaceChildren(option("",share[2]),...available.map(h=>option(h.id,h.name+" · "+(c.areas[h.area]||""))));
  hotelSelect.disabled=state.compare.length>=LIMIT;
  copyButton.hidden=state.compare.length<2;
  differencesToggle.hidden=state.compare.length<2;
  copyField.hidden=true;
 }
 renderCompare();root.querySelectorAll("[data-save]").forEach(b=>{const on=state.saved.includes(b.dataset.save);b.textContent=on?t.saved:t.save;b.setAttribute("aria-pressed",String(on));});
 root.querySelectorAll("[data-compare]").forEach(b=>{const on=state.compare.includes(b.dataset.compare);b.setAttribute("aria-pressed",String(on));});
 root.querySelectorAll("[data-choose]").forEach(b=>{const on=state.hotel===b.dataset.choose;b.textContent=on?t.chosen:t.selecthotel;b.setAttribute("aria-pressed",String(on));});
 if(compareJump){compareJump.hidden=!state.compare.length;compareJump.textContent=t.compare+" ("+state.compare.length+"/"+LIMIT+")";}
 for(const card of cards){const a=card.querySelector(".ht-card-compare-link");if(a){a.hidden=!state.compare.includes(card.dataset.hotel);a.textContent=t.compare+" ("+state.compare.length+"/"+LIMIT+")";}}
 const selected=$("ht-chosen");if(selected){selected.replaceChildren();if(state.hotel)selected.append(anchor(state.hotel,db.get(state.hotel)?.name||state.hotel));else selected.textContent=t.none;}
 updateQuoteLink();updateDetailQuote();
 if($("ht-detail-dates")){const plan=savedQuotePlan();$("ht-detail-dates").textContent=plan?plan.arrival+" – "+plan.departure+" · "+String(dates(plan.arrival,plan.departure))+" "+t.nights:"";}
 if(c.hotel){const h=db.get(c.hotel);for(const a of root.querySelectorAll("[data-atl-hotel-enquiry]"))a.href=hotelInquiryURL(h?.name||root.querySelector("h1")?.textContent,savedQuotePlan(),c.lang);}
 refreshCards(false);
 }
 function ageInputs(values){const target=$("ht-ages");if(!target)return;const amount=Math.min(8,Math.max(0,Math.floor(Number($("ht-children").value)||0)));const old=values||Array.from(target.querySelectorAll("input")).map(x=>x.value);
 target.replaceChildren();for(let i=0;i<amount;i++){const label=make("label",t.age+" "+String(i+1));const inp=make("input");inp.type="number";inp.min="0";inp.max="17";inp.required=true;inp.inputMode="numeric";inp.value=old[i]??"";label.append(inp);target.append(label);}
 }
 function restorePlan(){if(!$("ht-form"))return;planDirty=false;const p=state.plan;$("ht-in").value=p?.arrival||"";$("ht-out").value=p?.departure||"";$("ht-adults").value=p?.adults??2;$("ht-children").value=p?.children??0;$("ht-rooms").value=p?.rooms??1;$("ht-currency").value=p?.currency||"EUR";ageInputs(p?.ages||[]);$("ht-nights").textContent=p?String(dates(p.arrival,p.departure))+" "+t.nights:"";}
 root.addEventListener("click",event=>{const b=event.target.closest("button");if(!b)return;
  if(b.dataset.removeFeature){selectedFeatures.delete(b.dataset.removeFeature);renderFeatureChips();refreshCards(true);$("ht-feature")?.focus();return;}
  const id=b.dataset.save||b.dataset.compare||b.dataset.choose;if(id&&!db.has(id)&&!state.compare.includes(id)&&!state.saved.includes(id))return;
  if(b.dataset.save){state.saved=state.saved.includes(id)?state.saved.filter(x=>x!==id):[...state.saved,id].slice(0,500);persist();refresh();}
  if(b.dataset.compare){if(state.compare.includes(id))state.compare=state.compare.filter(x=>x!==id);else if(state.compare.length<LIMIT)state.compare.push(id);else{message(t.comparelimit);return;}persist();refresh();if(c.hotel&&!storageError)message(t.saved+" · "+t.compare);}
  if(b.dataset.choose){state.hotel=id;clearQuoteParam();persist();refresh();if(!storageError)message(t.chosen+" · "+t.plan);const plan=$("ht-plan");if(plan){plan.tabIndex=-1;plan.focus({preventScroll:true});plan.scrollIntoView({block:"start"});}}
 });
 for(const id of ["ht-search","ht-stars"])$(id)?.addEventListener(id==="ht-search"?"input":"change",()=>refreshCards(true));
 $("ht-area")?.addEventListener("change",()=>{updateDistricts();refreshCards(true);});
 $("ht-more")?.addEventListener("click",()=>{visible+=24;refreshCards(false);});
 $("ht-saved-only")?.addEventListener("click",()=>{savedOnly=!savedOnly;$("ht-saved-only").setAttribute("aria-pressed",String(savedOnly));refreshCards(true);});
 $("ht-reset")?.addEventListener("click",()=>{for(const id of ["ht-search","ht-area","ht-stars","ht-feature","ht-district"])if($(id)&&!$(id).disabled)$(id).value="";savedOnly=false;selectedFeatures.clear();renderFeatureChips();updateDistricts();sortMode="gallery";if($("ht-sort"))$("ht-sort").value="gallery";$("ht-saved-only").setAttribute("aria-pressed","false");refreshCards(true);});
 $("ht-clear-compare")?.addEventListener("click",()=>{state.compare=[];persist();refresh();});
 $("ht-children")?.addEventListener("change",()=>ageInputs());
 $("ht-clear-plan")?.addEventListener("click",()=>{state.plan=null;state.hotel="";clearQuoteParam();persist();restorePlan();refresh();$("ht-plan-status").textContent=t.clear;});
 $("ht-form")?.addEventListener("submit",event=>{event.preventDefault();const p=formStayPlan();
 if(!validQuotePlan(p)){planDirty=true;updateQuoteLink();$("ht-plan-status").textContent=t.invalid;return;}
 state.plan=p;planDirty=false;persist();refresh();$("ht-plan-status").textContent=storageError?t.storage:t.saved;$("ht-nights").textContent=String(dates(p.arrival,p.departure))+" "+t.nights;
 const send=$("ht-plan-search");if(send&&!send.hidden)send.focus({preventScroll:true});
 });
 enhanceDirectory();comparisonControls();mountDetailQuote();mountPlanQuote();restorePlan();refresh();
 // Revalidate the hotel directory on navigation. An HTTP 304 reuses the local
 // representation; fresh metadata/photos arrive without waiting for max-age.
 if(fetcher)fetcher(c.dataPath,{cache:"no-cache"}).then(r=>{if(!r.ok)throw Error();return r.json();}).then(data=>{if(data.version!==1||!Array.isArray(data.hotels))throw Error();for(const h of data.hotels)if(h&&typeof h.id==="string"&&typeof h.name==="string")db.set(h.id,h);state.saved=state.saved.filter(id=>db.has(id));state.compare=state.compare.filter(id=>db.has(id));if(state.hotel&&!db.has(state.hotel))state.hotel="";
 for(const card of cards){
  const h=db.get(card.dataset.hotel);if(!h)continue;
  const data=cardData.get(card);
  if(data&&Array.isArray(h.features)){
   data.features=h.features;data.stars=h.stars||0;
   const rating=card.querySelector(".ht-card-top [dir=ltr]");if(rating&&h.details?.reviewed&&h.stars>0)rating.textContent=h.stars+" ★";
   const tags=card.querySelector(".ht-tags");if(tags&&h.details?.reviewed)tags.replaceChildren(...h.features.filter(f=>c.features[f]).map(f=>make("span",c.features[f])));
  }
  if(Array.isArray(h.photos)){const f=photo(h,h.photos.find(p=>isPropertyPhoto(h,p)));if(f)card.prepend(f);}
  const profileLink=card.querySelector(".ht-actions a.ht-primary");
  if(profileLink)profileLink.textContent=profileUI[13];
 }
 refreshCards(false);
 showHotelDetail();refresh();}).catch(()=>{if(c.hotel&&!$("ht-sources"))appendBookingSources();});
}
if(typeof module!=="undefined"&&module.exports)module.exports={normalize,matches,dates,valid,sanitize,bookingURL,compareHotels,districtOptions,sharedComparison,comparisonURL,UI,DETAILS,visibleRows,isPropertyPhoto,profileEntries,bookingFacts,bookingCount,hotelInquiryURL,officialBookingSource,galleryPriority,GALLERY_SORT_LABEL,hotelQuotePlanURL,quoteHotelFromURL,validQuotePlan,sameStayPlan,HOTEL_QUOTE_UI};
if(typeof document!=="undefined"){let storage;try{storage=window.localStorage;}catch(_){}boot(document,storage,window.fetch?.bind(window));}
})();
