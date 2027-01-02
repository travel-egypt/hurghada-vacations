/* Atlantis enquiry v2: compose a request for the guest to review; never books or sends automatically. */
(function () {
  "use strict";
  const copy = {"en":["Open WhatsApp request","Open email draft","Review and send the request in WhatsApp. No booking is confirmed yet.","Review and send the email draft in your email app. No booking is confirmed yet.","Copy request","Request copied.","Select and copy the request below.","Hotel / cruise ship / accommodation","Hotel or ship name, if known","Dates, hotel or ship preference, adults and children’s ages, interests and other wishes…"],"ar":["فتح طلب واتساب","فتح مسودة البريد","راجع الطلب وأرسله بنفسك في واتساب. لم يتم تأكيد أي حجز بعد.","راجع المسودة وأرسلها بنفسك من تطبيق البريد. لم يتم تأكيد أي حجز بعد.","نسخ الطلب","تم نسخ الطلب.","حدد الطلب أدناه وانسخه.","الفندق / المركب / مكان الإقامة","اسم الفندق أو المركب إن كنت تعرفه","التواريخ، الفندق أو المركب المفضل، عدد البالغين وأعمار الأطفال، اهتماماتك وأي طلبات أخرى…"],"de":["WhatsApp-Anfrage öffnen","E-Mail-Entwurf öffnen","Prüfen und senden Sie die Anfrage in WhatsApp. Es ist noch keine Buchung bestätigt.","Prüfen und senden Sie den Entwurf in Ihrer E-Mail-App. Es ist noch keine Buchung bestätigt.","Anfrage kopieren","Anfrage kopiert.","Markieren und kopieren Sie die Anfrage unten.","Hotel / Schiff / Unterkunft","Hotel- oder Schiffsname, falls bekannt","Reisedaten, gewünschtes Hotel oder Schiff, Erwachsene und Kindesalter, Interessen und weitere Wünsche…"],"fr":["Ouvrir la demande WhatsApp","Ouvrir le brouillon d’e-mail","Vérifiez et envoyez la demande dans WhatsApp. Aucune réservation n’est encore confirmée.","Vérifiez et envoyez le brouillon dans votre messagerie. Aucune réservation n’est encore confirmée.","Copier la demande","Demande copiée.","Sélectionnez et copiez la demande ci-dessous.","Hôtel / bateau / hébergement","Nom de l’hôtel ou du bateau, si connu","Dates, hôtel ou bateau souhaité, adultes et âge des enfants, centres d’intérêt et autres souhaits…"],"es":["Abrir consulta de WhatsApp","Abrir borrador de correo","Revisa y envía la consulta en WhatsApp. Aún no hay ninguna reserva confirmada.","Revisa y envía el borrador en tu aplicación de correo. Aún no hay ninguna reserva confirmada.","Copiar consulta","Consulta copiada.","Selecciona y copia la consulta de abajo.","Hotel / barco / alojamiento","Nombre del hotel o barco, si lo sabes","Fechas, hotel o barco deseado, adultos y edades de los niños, intereses y otros deseos…"],"it":["Apri richiesta WhatsApp","Apri bozza e-mail","Controlla e invia la richiesta in WhatsApp. Nessuna prenotazione è ancora confermata.","Controlla e invia la bozza nell’app di posta. Nessuna prenotazione è ancora confermata.","Copia richiesta","Richiesta copiata.","Seleziona e copia la richiesta qui sotto.","Hotel / nave / alloggio","Nome dell’hotel o della nave, se noto","Date, hotel o nave preferiti, adulti ed età dei bambini, interessi e altre richieste…"],"pl":["Otwórz zapytanie WhatsApp","Otwórz szkic e-maila","Sprawdź i wyślij zapytanie w WhatsApp. Rezerwacja nie jest jeszcze potwierdzona.","Sprawdź i wyślij szkic w aplikacji pocztowej. Rezerwacja nie jest jeszcze potwierdzona.","Kopiuj zapytanie","Zapytanie skopiowane.","Zaznacz i skopiuj poniższe zapytanie.","Hotel / statek / zakwaterowanie","Nazwa hotelu lub statku, jeśli znana","Daty, preferowany hotel lub statek, dorośli i wiek dzieci, zainteresowania i inne życzenia…"],"cs":["Otevřít poptávku WhatsApp","Otevřít koncept e-mailu","Zkontrolujte a odešlete poptávku v WhatsApp. Rezervace zatím není potvrzena.","Zkontrolujte a odešlete koncept v e-mailové aplikaci. Rezervace zatím není potvrzena.","Kopírovat poptávku","Poptávka zkopírována.","Označte a zkopírujte poptávku níže.","Hotel / loď / ubytování","Název hotelu nebo lodi, pokud jej znáte","Termíny, preferovaný hotel nebo loď, dospělí a věk dětí, zájmy a další přání…"],"ru":["Открыть запрос WhatsApp","Открыть черновик письма","Проверьте и отправьте запрос в WhatsApp. Бронирование ещё не подтверждено.","Проверьте и отправьте черновик в почтовом приложении. Бронирование ещё не подтверждено.","Скопировать запрос","Запрос скопирован.","Выделите и скопируйте запрос ниже.","Отель / судно / размещение","Название отеля или судна, если известно","Даты, желаемый отель или судно, взрослые и возраст детей, интересы и другие пожелания…"],"tr":["WhatsApp talebini aç","E-posta taslağını aç","Talebi WhatsApp’ta kontrol edip gönderin. Henüz rezervasyon onaylanmadı.","Taslağı e-posta uygulamanızda kontrol edip gönderin. Henüz rezervasyon onaylanmadı.","Talebi kopyala","Talep kopyalandı.","Aşağıdaki talebi seçip kopyalayın.","Otel / gemi / konaklama","Biliniyorsa otel veya gemi adı","Tarihler, tercih edilen otel veya gemi, yetişkinler ve çocukların yaşları, ilgi alanları ve diğer istekler…"]};
  const WA = "https://wa.me/201557745501?text=";
  const EMAIL = "mailto:info@atlantistoursegypt.com?subject=";
  function destination(method,message) {
    return method==="Email"
      ? EMAIL+encodeURIComponent("Travel enquiry | Atlantis Tours & Experiences")+"&body="+encodeURIComponent(message)
      : WA+encodeURIComponent(message);
  }
  // A homepage handoff is already a selected experience, not another blank form.
  // Move (not clone) existing controls; their values, validation and listeners survive.
  const shortCopy={
    en:["Your selected experience","Edit trip or add optional details","More ways to contact us","Flexible date"],
    ar:["الرحلة التي اخترتها","تعديل الرحلة أو إضافة تفاصيل اختيارية","طرق أخرى للتواصل معنا","تاريخ مرن"],
    de:["Ihr gewähltes Erlebnis","Reise bearbeiten oder weitere Angaben ergänzen","Weitere Kontaktmöglichkeiten","Flexibles Datum"],
    fr:["Votre expérience sélectionnée","Modifier le voyage ou ajouter des précisions","Autres moyens de nous contacter","Date flexible"],
    it:["La tua esperienza selezionata","Modifica il viaggio o aggiungi dettagli","Altri modi per contattarci","Data flessibile"],
    es:["Tu experiencia seleccionada","Editar el viaje o añadir detalles","Otras formas de contactarnos","Fecha flexible"],
    pl:["Wybrane doświadczenie","Edytuj wyjazd lub dodaj szczegóły","Inne sposoby kontaktu","Elastyczny termin"],
    ru:["Выбранная поездка","Изменить поездку или добавить детали","Другие способы связи","Гибкая дата"],
    cs:["Váš vybraný zážitek","Upravit výlet nebo doplnit podrobnosti","Další možnosti kontaktu","Flexibilní termín"],
    tr:["Seçtiğiniz deneyim","Geziyi düzenleyin veya ayrıntı ekleyin","Diğer iletişim yolları","Esnek tarih"]
  };
  function compactQuickForm(form) {
    if(form.id!=="bookingForm" || form.dataset.atlCompactReady) return false;
    const params=new URLSearchParams(location.search);
    const tour=form.querySelector("#tour"), date=form.querySelector("#date"), people=form.querySelector("#people");
    const name=form.querySelector("#fullName"), hotel=form.querySelector("#hotel"), foot=form.querySelector(".form-foot");
    const fromHome=params.get("quickBooking")==="1";
    if(!params.get("tour") || !tour?.value || !people?.checkValidity() || !date?.checkValidity()) return false;
    if(fromHome&&(!/^(?:[1-9]|[1-9]\d|100)$/.test(params.get("people")||"") || people.value!==params.get("people")))return false;
    if(fromHome&&params.get("date") && date.value!==params.get("date"))return false;
    // Reject unmatched handoffs even where older favourite-selection logic provided a default.
    const chosen=tour.selectedOptions[0], norm=x=>String(x||"").trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/\s+/g," ");
    let aliases=[];try{aliases=JSON.parse(chosen.dataset.aliases||"[]");}catch{}
    if(![chosen.value,chosen.text,chosen.dataset.atlTour,...aliases].some(x=>norm(x)===norm(params.get("tour"))))return false;
    const tripGrid=tour.closest(".field-grid"), contactGrid=name?.closest(".field-grid"), hotelField=hotel?.closest(".field");
    const tripTitle=tripGrid?.previousElementSibling, contactTitle=contactGrid?.previousElementSibling;
    if(!tripGrid||!contactGrid||tripGrid===contactGrid||!hotelField||!foot||!tripTitle||!contactTitle||!tripTitle.matches(".section-label")||!contactTitle.matches(".section-label"))return false;
    const t=shortCopy[document.documentElement.lang]||shortCopy.en;
    const summary=document.createElement("section");summary.className="atl-quick-review";summary.setAttribute("aria-labelledby","atl-quick-review-title");
    const heading=document.createElement("h3");heading.id="atl-quick-review-title";heading.textContent=t[0];
    const selected=document.createElement("strong");selected.className="atl-quick-review-trip";
    const line=document.createElement("p");line.className="atl-quick-review-line";
    const originalIntro=document.querySelector("main>.hero .hero-inner>p");
    summary.append(heading,selected,line);
    if(originalIntro){const note=document.createElement("p");note.className="atl-quick-review-note";note.textContent=originalIntro.textContent;summary.append(note);}
    const pricing=form.querySelector("#atl-book-price");if(pricing)summary.append(pricing);
    form.insertBefore(summary,contactTitle);
    const details=document.createElement("details");details.className="atl-quick-edit";
    const toggle=document.createElement("summary");toggle.textContent=t[1];details.append(toggle);
    form.insertBefore(details,foot);
    details.append(tripTitle,tripGrid);
    tripGrid.append(hotelField);
    // A direct tour-detail link selects only the tour. Keep date and guests
    // visible until the guest supplies them; never silently hide default party size.
    if(!fromHome){const dateField=date.closest(".field"),peopleField=people.closest(".field");if(dateField&&peopleField)contactGrid.prepend(dateField,peopleField);}
    function syncSummary(){
      const option=tour.selectedOptions[0];
      selected.textContent=option?.value ? option.textContent.split(" · ")[0].trim():"";
      const label=form.querySelector('label[for="people"]')?.textContent.replace(/\s*\*\s*$/,"").trim()||"";
      line.textContent=fromHome?(date.value||t[3])+" · "+label+": "+people.value:"";
      line.hidden=!fromHome;
    }
    for(const field of [tour,date,people]){field.addEventListener("input",syncSummary);field.addEventListener("change",syncSummary);}
    // Native validation must be able to focus any invalid field inside closed details.
    form.addEventListener("invalid",e=>{if(details.contains(e.target))details.open=true;},true);
    syncSummary();
    const shell=form.closest(".booking-shell"), aside=shell?.querySelector(".side-column");
    if(aside){const methods=document.createElement("details");methods.className="atl-quick-more";const m=document.createElement("summary");m.textContent=t[2];methods.append(m);aside.before(methods);methods.append(aside);}
    const style=document.createElement("style");style.textContent=`
      html.atl-quick-booking-review main>.hero{display:none!important}
      html.atl-quick-booking-review .booking-shell{display:block!important;width:min(100% - 24px,740px)!important;margin:14px auto 28px!important;padding:0!important}
      html.atl-quick-booking-review .form-card{padding:clamp(14px,3vw,28px)!important}
      html.atl-quick-booking-review .form-heading{margin-bottom:12px!important}
      html.atl-quick-booking-review .secure-tag{display:none!important}
      html.atl-quick-booking-review #bookingForm .section-label{margin-block:14px 8px!important}
      html.atl-quick-booking-review #bookingForm .field-grid{gap:10px!important}
      .atl-quick-review{padding:14px;border:1px solid #577781;border-radius:12px;background:#102f3b;color:#f5f2e9;margin-bottom:12px}
      .atl-quick-review h3{margin:0 0 6px;color:#d8dede;font-size:13px}
      .atl-quick-review-trip{display:block;font-size:18px;overflow-wrap:anywhere}
      .atl-quick-review-line{margin:4px 0;color:#d7e6e8;font-size:14px}
      .atl-quick-review-note{margin:7px 0;color:#d7e6e8;font-size:12px;line-height:1.45}
      .atl-quick-review #atl-book-price{margin-top:8px!important}
      .atl-quick-review #atl-book-price small{display:block;font-size:11px;line-height:1.35}
      .atl-quick-edit,.atl-quick-more{margin:12px 0;border:1px solid #577781;border-radius:10px;padding:9px 12px}
      .atl-quick-edit>summary,.atl-quick-more>summary{min-height:34px;cursor:pointer;line-height:1.45;font-size:14px;font-weight:700}
      .atl-quick-more .side-column{margin-top:12px}
    `;document.head.append(style);
    document.documentElement.classList.add("atl-quick-booking-review");
    form.dataset.atlCompactReady="1";
    return true;
  }
  function setup(form, buildMessage) {
    const t=copy[document.documentElement.lang] || copy.en;
    const email=form.querySelector("#email"), phone=form.querySelector("#phone");
    const method=form.querySelector("#contactMethod"), tour=form.querySelector("#tour");
    const property=form.querySelector("#hotel"), propertyLabel=form.querySelector('label[for="hotel"]');
    const notes=form.querySelector("#notes");
    const normalPropertyLabel=propertyLabel.innerHTML, normalPropertyPlaceholder=property.placeholder, normalNotes=notes.placeholder;
    const optional=propertyLabel.querySelector(".optional")?.textContent || "";
    const button=form.querySelector('button[type="submit"]'), hint=form.querySelector("#atl-enquiry-hint");
    const copyButton=form.querySelector("#atl-copy-enquiry"), status=form.querySelector("#atl-copy-status"), fallback=form.querySelector("#atl-copy-fallback");
    const emailField=form.querySelector("#atl-email-field"), phoneField=form.querySelector("#atl-phone-field");
    function syncMethod() {
      const byEmail=method.value==="Email";
      emailField.hidden=!byEmail; email.required=byEmail; email.disabled=!byEmail;
      phoneField.hidden=byEmail; phone.required=!byEmail; phone.disabled=byEmail;
      button.replaceChildren(document.createTextNode(byEmail?t[1]:t[0]),Object.assign(document.createElement("span"),{textContent:"↗"}));
      hint.textContent=byEmail?t[3]:t[2];
      status.textContent=""; fallback.hidden=true; fallback.value="";
    }
    function syncType() {
      const kind=tour.selectedOptions[0]?.dataset.atlEnquiry;
      if(kind) {
        propertyLabel.replaceChildren(document.createTextNode(t[7]+" "),Object.assign(document.createElement("span"),{className:"optional",textContent:optional}));
        property.placeholder=t[8]; notes.placeholder=t[9];
      } else {
        propertyLabel.innerHTML=normalPropertyLabel; property.placeholder=normalPropertyPlaceholder; notes.placeholder=normalNotes;
      }
    }
    method.addEventListener("change",syncMethod);tour.addEventListener("change",syncType);
    window.addEventListener("pageshow",()=>{syncMethod();syncType();});
    syncMethod();syncType();
    compactQuickForm(form);
    button.disabled=false;copyButton.disabled=false;
    form.addEventListener("submit",function(event){
      event.preventDefault();
      if(!form.reportValidity())return;
      const message=buildMessage();
      window.location.assign(destination(method.value,message));
    });
    copyButton.addEventListener("click",async function(){
      if(!form.reportValidity())return;
      const message=buildMessage();
      try {
        if(!navigator.clipboard?.writeText)throw new Error("Clipboard unavailable");
        await navigator.clipboard.writeText(message);
        fallback.hidden=true;fallback.value="";status.textContent=t[5];
      } catch (_) {
        fallback.value=message;fallback.hidden=false;status.textContent=t[6];fallback.focus();fallback.select();
      }
    });
  }
  window.ATLANTIS_ENQUIRY_V2={setup,destination};
})();
