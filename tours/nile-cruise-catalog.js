(()=>{"use strict";const d=document.querySelector("dialog"),a=[...document.querySelectorAll("a.enlarge")];if(!d||!a.length||!d.showModal)return;let n=0,x=0;const p=d.querySelector("img"),s=d.querySelector("[aria-live]");function show(i){n=(i+a.length)%a.length;p.src=a[n].href;s.textContent=(n+1)+" / "+a.length;}a.forEach((el,i)=>el.addEventListener("click",e=>{e.preventDefault();show(i);d.showModal();}));d.querySelector("[data-prev]").onclick=()=>show(n-1);d.querySelector("[data-next]").onclick=()=>show(n+1);d.querySelector("[data-close]").onclick=()=>d.close();d.addEventListener("keydown",e=>{if(e.key==="ArrowRight")show(n+1);if(e.key==="ArrowLeft")show(n-1)});p.addEventListener("touchstart",e=>x=e.changedTouches[0].clientX,{passive:true});p.addEventListener("touchend",e=>{const dx=e.changedTouches[0].clientX-x;if(Math.abs(dx)>45)show(n+(dx<0?1:-1))},{passive:true});})();
/* Structured cruise enquiries. No payment, availability guarantee or automatic send. */
(()=>{"use strict";
const COPY={
  "en": [
    "Plan your Nile cruise",
    "Specify your wishes and review your message before sending. No payment; dates, cabins, price and availability require confirmation.",
    "Preferred ship",
    "Any ship / help me choose",
    "Preferred date (optional)",
    "Flexible",
    "Departure city preference",
    "Luxor",
    "Aswan",
    "Not sure / flexible",
    "Preferred duration",
    "3 nights",
    "4 nights",
    "7 nights",
    "Adults",
    "Children (under 18)",
    "Cabins requested",
    "Currency preference",
    "Any currency",
    "Child",
    "Age",
    "Prepare enquiry",
    "Review your WhatsApp message",
    "Open WhatsApp",
    "Nothing has been sent. Edit the details above or open WhatsApp and send the draft yourself.",
    "Hello Atlantis, I would like a Nile cruise quote and availability check.",
    "Please confirm the itinerary, inclusions and final price.",
    "Please enter a valid date and passenger details."
  ],
  "ar": [
    "خطط لرحلتك النيلية",
    "حدد اختياراتك وراجع رسالتك قبل إرسالها. لا يوجد دفع الآن؛ المواعيد والكابينات والسعر والتوافر تحتاج إلى تأكيد.",
    "المركب المفضل",
    "أي مركب / ساعدوني في الاختيار",
    "تاريخ السفر المفضل (اختياري)",
    "مرن",
    "مدينة الانطلاق المفضلة",
    "الأقصر",
    "أسوان",
    "غير محدد / مرن",
    "المدة المفضلة",
    "٣ ليالٍ",
    "٤ ليالٍ",
    "٧ ليالٍ",
    "البالغون",
    "الأطفال (أقل من ١٨ سنة)",
    "عدد الكابينات المطلوبة",
    "العملة المفضلة",
    "أي عملة",
    "الطفل",
    "العمر",
    "جهّز طلب السعر",
    "راجع رسالة واتساب",
    "فتح واتساب",
    "لم تُرسل أي رسالة. يمكنك تعديل التفاصيل أو فتح واتساب وإرسال المسودة بنفسك.",
    "مرحبًا أتلانتس، أود الاستفسار عن سعر وتوافر رحلة نيلية.",
    "يرجى تأكيد البرنامج والمشمولات والسعر النهائي.",
    "يرجى إدخال تاريخ صالح وتفاصيل المسافرين."
  ],
  "de": [
    "Planen Sie Ihre Nilkreuzfahrt",
    "Teilen Sie uns Ihre Wünsche mit und prüfen Sie Ihre Nachricht vor dem Senden. Keine Zahlung; Termine, Kabinen, Preise und Verfügbarkeit müssen bestätigt werden.",
    "Bevorzugtes Schiff",
    "Beliebiges Schiff / Beratung erwünscht",
    "Wunschtermin (optional)",
    "Flexibel",
    "Bevorzugter Abfahrtsort",
    "Luxor",
    "Assuan",
    "Unentschieden / flexibel",
    "Bevorzugte Dauer",
    "3 Nächte",
    "4 Nächte",
    "7 Nächte",
    "Erwachsene",
    "Kinder (unter 18)",
    "Gewünschte Kabinen",
    "Bevorzugte Währung",
    "Beliebige Währung",
    "Kind",
    "Alter",
    "Anfrage vorbereiten",
    "WhatsApp-Nachricht prüfen",
    "WhatsApp öffnen",
    "Es wurde nichts gesendet. Sie können die Angaben ändern oder WhatsApp öffnen und den Entwurf selbst senden.",
    "Hallo Atlantis, ich möchte ein Angebot und die Verfügbarkeit für eine Nilkreuzfahrt anfragen.",
    "Bitte bestätigen Sie Reiseverlauf, Leistungen und Endpreis.",
    "Bitte geben Sie ein gültiges Datum und gültige Gästedaten ein."
  ],
  "fr": [
    "Préparez votre croisière sur le Nil",
    "Indiquez vos préférences et relisez votre message avant de l’envoyer. Aucun paiement ; dates, cabines, tarifs et disponibilités sont à confirmer.",
    "Bateau préféré",
    "Tout bateau / conseillez-moi",
    "Date souhaitée (facultative)",
    "Flexible",
    "Ville de départ préférée",
    "Louxor",
    "Assouan",
    "Indécis / flexible",
    "Durée souhaitée",
    "3 nuits",
    "4 nuits",
    "7 nuits",
    "Adultes",
    "Enfants (moins de 18 ans)",
    "Cabines souhaitées",
    "Devise souhaitée",
    "Toute devise",
    "Enfant",
    "Âge",
    "Préparer ma demande",
    "Relisez votre message WhatsApp",
    "Ouvrir WhatsApp",
    "Rien n’a été envoyé. Modifiez vos choix ou ouvrez WhatsApp et envoyez vous-même le brouillon.",
    "Bonjour Atlantis, je souhaite un devis et une vérification des disponibilités pour une croisière sur le Nil.",
    "Merci de confirmer l’itinéraire, les prestations incluses et le prix final.",
    "Veuillez saisir une date valide et les informations des voyageurs."
  ],
  "ru": [
    "Спланируйте круиз по Нилу",
    "Укажите пожелания и проверьте сообщение перед отправкой. Оплата не требуется; даты, каюты, цены и наличие мест нужно подтвердить.",
    "Желаемое судно",
    "Любое судно / помогите выбрать",
    "Желаемая дата (необязательно)",
    "Гибкая дата",
    "Желаемый город отправления",
    "Луксор",
    "Асуан",
    "Не определено / гибко",
    "Желаемая продолжительность",
    "3 ночи",
    "4 ночи",
    "7 ночей",
    "Взрослые",
    "Дети (до 18 лет)",
    "Желаемое число кают",
    "Желаемая валюта",
    "Любая валюта",
    "Ребёнок",
    "Возраст",
    "Подготовить запрос",
    "Проверьте сообщение WhatsApp",
    "Открыть WhatsApp",
    "Ничего не отправлено. Измените данные или откройте WhatsApp и отправьте черновик самостоятельно.",
    "Здравствуйте, Atlantis! Хочу уточнить стоимость и доступность круиза по Нилу.",
    "Пожалуйста, подтвердите маршрут, включённые услуги и итоговую цену.",
    "Укажите действительную дату и данные гостей."
  ],
  "it": [
    "Organizza la tua crociera sul Nilo",
    "Indica le tue preferenze e rileggi il messaggio prima di inviarlo. Nessun pagamento; date, cabine, prezzi e disponibilità da confermare.",
    "Nave preferita",
    "Qualsiasi nave / aiutatemi a scegliere",
    "Data preferita (facoltativa)",
    "Flessibile",
    "Città di partenza preferita",
    "Luxor",
    "Assuan",
    "Indeciso / flessibile",
    "Durata preferita",
    "3 notti",
    "4 notti",
    "7 notti",
    "Adulti",
    "Bambini (sotto i 18 anni)",
    "Cabine richieste",
    "Valuta preferita",
    "Qualsiasi valuta",
    "Bambino",
    "Età",
    "Prepara la richiesta",
    "Controlla il messaggio WhatsApp",
    "Apri WhatsApp",
    "Non è stato inviato nulla. Puoi modificare i dati oppure aprire WhatsApp e inviare tu la bozza.",
    "Buongiorno Atlantis, vorrei un preventivo e una verifica della disponibilità per una crociera sul Nilo.",
    "Vi prego di confermare itinerario, servizi inclusi e prezzo finale.",
    "Inserisci una data valida e i dati dei viaggiatori."
  ],
  "es": [
    "Planifica tu crucero por el Nilo",
    "Indica tus preferencias y revisa el mensaje antes de enviarlo. No hay pago; fechas, camarotes, precios y disponibilidad deben confirmarse.",
    "Barco preferido",
    "Cualquier barco / ayúdenme a elegir",
    "Fecha preferida (opcional)",
    "Flexible",
    "Ciudad de salida preferida",
    "Lúxor",
    "Asuán",
    "Indeciso / flexible",
    "Duración preferida",
    "3 noches",
    "4 noches",
    "7 noches",
    "Adultos",
    "Menores de 18 años",
    "Camarotes solicitados",
    "Moneda preferida",
    "Cualquier moneda",
    "Menor",
    "Edad",
    "Preparar mi solicitud",
    "Revisa tu mensaje de WhatsApp",
    "Abrir WhatsApp",
    "No se ha enviado nada. Puedes editar los datos o abrir WhatsApp y enviar el borrador tú mismo.",
    "Hola Atlantis, quisiera un presupuesto y consultar disponibilidad para un crucero por el Nilo.",
    "Por favor, confirmen el itinerario, los servicios incluidos y el precio final.",
    "Introduce una fecha válida y los datos de los viajeros."
  ],
  "pl": [
    "Zaplanuj rejs po Nilu",
    "Podaj preferencje i sprawdź wiadomość przed wysłaniem. Bez płatności; terminy, kabiny, ceny i dostępność wymagają potwierdzenia.",
    "Preferowany statek",
    "Dowolny statek / pomóżcie wybrać",
    "Preferowany termin (opcjonalnie)",
    "Elastyczny",
    "Preferowane miasto wypłynięcia",
    "Luksor",
    "Asuan",
    "Nie wiem / elastycznie",
    "Preferowana długość rejsu",
    "3 noce",
    "4 noce",
    "7 nocy",
    "Dorośli",
    "Dzieci (poniżej 18 lat)",
    "Liczba kabin",
    "Preferowana waluta",
    "Dowolna waluta",
    "Dziecko",
    "Wiek",
    "Przygotuj zapytanie",
    "Sprawdź wiadomość WhatsApp",
    "Otwórz WhatsApp",
    "Nic nie wysłano. Możesz zmienić dane albo otworzyć WhatsApp i samodzielnie wysłać szkic.",
    "Dzień dobry Atlantis, proszę o ofertę i sprawdzenie dostępności rejsu po Nilu.",
    "Proszę o potwierdzenie trasy, świadczeń w cenie i ceny końcowej.",
    "Wpisz prawidłową datę i dane podróżnych."
  ],
  "cs": [
    "Naplánujte plavbu po Nilu",
    "Zadejte své preference a před odesláním zkontrolujte zprávu. Bez platby; termíny, kajuty, ceny a dostupnost je třeba potvrdit.",
    "Preferovaná loď",
    "Jakákoli loď / pomozte mi vybrat",
    "Preferovaný termín (nepovinné)",
    "Flexibilní",
    "Preferované město vyplutí",
    "Luxor",
    "Asuán",
    "Nevím / flexibilně",
    "Preferovaná délka plavby",
    "3 noci",
    "4 noci",
    "7 nocí",
    "Dospělí",
    "Děti (do 18 let)",
    "Požadovaný počet kajut",
    "Preferovaná měna",
    "Jakákoli měna",
    "Dítě",
    "Věk",
    "Připravit poptávku",
    "Zkontrolujte zprávu WhatsApp",
    "Otevřít WhatsApp",
    "Nic nebylo odesláno. Můžete změnit údaje nebo otevřít WhatsApp a koncept odeslat sami.",
    "Dobrý den, Atlantis, rád/a bych nabídku a ověření dostupnosti plavby po Nilu.",
    "Potvrďte prosím trasu, zahrnuté služby a konečnou cenu.",
    "Zadejte platné datum a údaje cestujících."
  ],
  "tr": [
    "Nil gemi turunuzu planlayın",
    "Tercihlerinizi girin ve göndermeden önce mesajı kontrol edin. Ödeme yoktur; tarihler, kabinler, fiyatlar ve müsaitlik teyit edilmelidir.",
    "Tercih edilen gemi",
    "Herhangi bir gemi / seçimde yardım",
    "Tercih edilen tarih (isteğe bağlı)",
    "Esnek",
    "Tercih edilen kalkış şehri",
    "Luksor",
    "Asvan",
    "Kararsızım / esnek",
    "Tercih edilen süre",
    "3 gece",
    "4 gece",
    "7 gece",
    "Yetişkinler",
    "Çocuklar (18 yaş altı)",
    "İstenen kabin sayısı",
    "Tercih edilen para birimi",
    "Herhangi bir para birimi",
    "Çocuk",
    "Yaş",
    "Talebimi hazırla",
    "WhatsApp mesajınızı inceleyin",
    "WhatsApp’ı aç",
    "Hiçbir mesaj gönderilmedi. Bilgileri düzenleyebilir veya WhatsApp’ı açıp taslağı kendiniz gönderebilirsiniz.",
    "Merhaba Atlantis, Nil gemi turu için fiyat teklifi ve müsaitlik bilgisi rica ediyorum.",
    "Lütfen güzergâhı, fiyata dahil hizmetleri ve son fiyatı teyit edin.",
    "Lütfen geçerli bir tarih ve yolcu bilgileri girin."
  ]
};
function localDate(d=new Date()){return [d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");}
function make(tag,text,cls){const el=document.createElement(tag);if(text!=null)el.textContent=text;if(cls)el.className=cls;return el;}
function init(){
 const main=document.querySelector("main"),t=COPY[document.documentElement.lang.split("-")[0]]||COPY.en;
 if(!main||document.getElementById("nile-quote"))return;
 const catalog=main.querySelector(".cards"),hero=main.querySelector("article.hero");
 const existing=main.querySelector('a.primary[href^="https://wa.me/201557745501?text="]');
 if(!existing||(!catalog&&!hero))return;
 const names=catalog?[...new Set([...catalog.querySelectorAll(".card-body h2")].map(h=>h.textContent.trim()).filter(Boolean))]:[(hero.querySelector("h1")?.textContent||"").split("·")[0].trim()||hero.querySelector("img")?.alt?.trim()];
 if(!names.length||!names.every(Boolean))return;
 const section=make("section",null,"panel nile-quote");section.id="nile-quote";section.setAttribute("aria-labelledby","nile-quote-title");
 const heading=make("h2",t[0]);heading.id="nile-quote-title";section.append(heading,make("p",t[1],"nile-quote-note"));
 const form=make("form");form.autocomplete="off";const grid=make("div",null,"nile-quote-grid");form.append(grid);
 function field(label,control,parent=grid){const wrapper=make("label",null,"nile-quote-field");wrapper.append(make("span",label),control);parent.append(wrapper);return control;}
 function select(label,items,parent=grid){const el=make("select");items.forEach(([value,caption])=>{const opt=make("option",caption);opt.value=value;el.append(opt);});return field(label,el,parent);}
 function number(label,min,max,value,parent=grid){const el=make("input");Object.assign(el,{type:"number",min:String(min),max:String(max),step:"1",value:String(value),required:true,inputMode:"numeric"});return field(label,el,parent);}
 const ship=select(t[2],[...(catalog?[["",t[3]]]:[]),...names.map(s=>[s,s])]);
 const day=make("input");day.type="date";day.min=localDate();field(t[4],day);
 const route=select(t[6],[["",t[9]],["luxor",t[7]],["aswan",t[8]]]);
 const nights=select(t[10],[["",t[9]],["3",t[11]],["4",t[12]],["7",t[13]]]);
 const adults=number(t[14],1,40,2),children=number(t[15],0,20,0),cabins=number(t[16],1,20,1);
 const currency=select(t[17],[["",t[18]],["EUR","EUR"],["USD","USD"],["EGP","EGP"],["GBP","GBP"]]);
 const ageGrid=make("div",null,"nile-quote-grid nile-quote-ages");ageGrid.hidden=true;form.append(ageGrid);
 let ageInputs=[];
 function updateAges(){const n=children.valueAsNumber;const count=Number.isInteger(n)&&n>=0&&n<=20?n:0;
   if(ageInputs.length===count)return;const prev=ageInputs.map(i=>i.value);ageGrid.replaceChildren();ageInputs=[];
   for(let i=0;i<count;i++)ageInputs.push(number(t[19]+" "+(i+1)+" · "+t[20],0,17,prev[i]??"",ageGrid));ageGrid.hidden=!count;}
 children.addEventListener("input",updateAges);
 const submit=make("button",t[21],"primary nile-quote-prepare");submit.type="submit";form.append(submit);
 const error=make("p",null,"nile-quote-error");error.hidden=true;error.setAttribute("role","status");form.append(error);
 const review=make("section",null,"nile-quote-review");review.hidden=true;const reviewHeading=make("h3",t[22]);reviewHeading.id="nile-quote-review-title";reviewHeading.tabIndex=-1;
 const draft=make("textarea");draft.readOnly=true;draft.rows=10;draft.setAttribute("aria-labelledby",reviewHeading.id);draft.dir="auto";
 const open=make("a",t[23],"primary");open.target="_blank";open.rel="noopener noreferrer";
 review.append(reviewHeading,draft,make("p",t[24],"nile-quote-note"),open);section.append(form,review);
 const selected=control=>control.selectedOptions[0]?.textContent||"";
 function reset(){review.hidden=true;open.removeAttribute("href");error.hidden=true;}
 form.addEventListener("input",reset);form.addEventListener("change",reset);
 form.addEventListener("submit",ev=>{
   ev.preventDefault();updateAges();day.min=localDate();
   if(!form.checkValidity()||(day.value&&day.value<day.min)){error.textContent=t[27];error.hidden=false;form.reportValidity();return;}
   const lines=[t[25],"",t[2]+": "+selected(ship),t[4]+": "+(day.value||t[5]),t[6]+": "+selected(route),t[10]+": "+selected(nights),t[14]+": "+adults.value,t[15]+": "+children.value];
   ageInputs.forEach((input,i)=>lines.push(t[19]+" "+(i+1)+" · "+t[20]+": "+input.value));
   lines.push(t[16]+": "+cabins.value,t[17]+": "+selected(currency),"",t[26]);
   draft.value=lines.join("\n");open.href="https://wa.me/201557745501?text="+encodeURIComponent(draft.value);review.hidden=false;error.hidden=true;reviewHeading.focus();
 });
 // Keep all original direct-message links and the gallery functioning without JS.
 const intro=main.querySelector(".intro");if(catalog&&intro)intro.after(section);else if(hero)hero.after(section);else catalog.before(section);
 if(hero){const quick=hero.querySelector('a.primary[href^="https://wa.me/201557745501?text="]');if(quick){const jump=make("a",t[0],"secondary nile-quote-jump");jump.href="#nile-quote";quick.before(jump);}}
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();

/* Bridge the 90 existing Nile catalogue/vessel pages into the same public shell.
   Move the real language anchors (and keep their exact relative URLs), preserve
   the breadcrumb, gallery, quote form and all existing enquiry handlers. */
;(()=>{
 "use strict";
 function bridge(){
 const root=document.documentElement;
 if(!/^\/tours\/nile-[a-z0-9-]+-(?:en|ar|de|fr|es|it|pl|cs|ru|tr)\.html$/.test(location.pathname))return;
 const old=document.querySelector("body>header"),brand=old?.querySelector(".brand"),legacy=old?.querySelector(".langs");
 const links=legacy?[...legacy.querySelectorAll("a[hreflang]")]:[];
 if(!old||!brand||links.length!==10||document.querySelector("[data-atl-shell]"))return;
 root.classList.add("atl-unified","atl-nile");
 const words={en:"English",ar:"العربية",de:"Deutsch",fr:"Français",es:"Español",it:"Italiano",pl:"Polski",cs:"Čeština",ru:"Русский",tr:"Türkçe"};
 const labels={en:"Choose language",ar:"اختر اللغة",de:"Sprache wählen",fr:"Choisir la langue",es:"Elegir idioma",it:"Scegli la lingua",pl:"Wybierz język",cs:"Zvolte jazyk",ru:"Выбрать язык",tr:"Dil seçin"};
 const lang=(root.lang||"en").split("-")[0],el=(tag,cls)=>{const n=document.createElement(tag);n.className=cls;return n;};
 const shell=el("div","atl-shell");shell.dataset.atlShell="1";shell.setAttribute("role","banner");
 const quick=el("div","atl-quick"),menu=el("nav","atl-menu"),row=el("div","atl-brand-row"),slot=el("div","atl-controls");
 slot.dataset.atlControls="1";
 brand.classList.add("atl-brand-link");row.append(brand,slot);
 const details=el("details","atl-language"),summary=document.createElement("summary"),list=document.createElement("ul");
 summary.textContent=lang.toUpperCase();summary.setAttribute("aria-label",labels[lang]||labels.en);
 for(const a of links){const code=a.hreflang;a.textContent=words[code]||a.textContent;a.dataset.atlLang=code;const li=document.createElement("li");li.append(a);list.append(li);}
 details.append(summary,list);row.append(details);shell.append(quick,row,menu);
 old.before(shell);legacy.remove();old.classList.add("atl-nile-trail");
 if(!document.querySelector('script[src*="/js/atlantis-unified.js"]')){
  const s=document.createElement("script");s.src="/js/atlantis-unified.js?v=20270102-appearance-v2";s.async=false;document.head.append(s);
 }
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',bridge,{once:true});else bridge();
 window.addEventListener('pageshow',bridge);
})();
