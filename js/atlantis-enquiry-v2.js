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
