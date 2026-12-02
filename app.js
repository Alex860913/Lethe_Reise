'use strict';
(function () {
  /* ---------- Konstanten ---------- */
  var KM_RATE = 0.30;
  var LOCALES = { de: 'de-DE', en: 'en-GB', ru: 'ru-RU' };
  var LANG_NAMES = { de: 'Deutsch', en: 'English', ru: 'Kyrillisch' };
  var TYPES = ['montage', 'befund', 'spesen', 'beleg', 'eigen', 'bew', 'km'];
  var FILE_NAMES = { spesen: 'Spesenabrechnung', beleg: 'Abrechnung_gegen_Beleg', km: 'KM-Abrechnung', eigen: 'Eigenbeleg', bew: 'Bewirtungsbeleg', befund: 'Service-Befundungsprotokoll', montage: 'Montagebericht' };
  var LIMITS = { bfa: 12, bewp: 12, meal: 20, other: 2, beleg: 17, km: 11, eigen: 12, mrow: 14 };
  var START = { bfa: 1, bewp: 4, meal: 6, other: 2, beleg: 8, km: 6, eigen: 12, mrow: 8 };
  var MAX_PHOTOS = 30, PHOTO_PX = 1600;
  var BF_COUNTS = [6, 2, 2, 2, 1, 1, 2], BF_MAX_X = 8, BF_PH = 10, BF_PH_ALL = 40;
  /* LETHE-Logo, direkt eingebettet, damit es ohne weitere Dateien angezeigt wird. */
  var LOGO = 'data:image/jpeg;base64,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';
  var BLANK = {
    meal: function () { return { date: '', std: '', b: '', l: '', d: '' }; },
    other: function () { return { period: '', text: '', amount: '' }; },
    beleg: function () { return { date: '', text: '', amount: '', kind: '' }; },
    km: function () { return { date: '', dest: '', km: '' }; },
    eigen: function () { return { date: '', text: '', amount: '' }; },
    bfa: function () {
      var sv = BF_COUNTS.map(function (n) {
        var r = { res: [], note: [], x: [] };
        for (var i = 0; i < n; i++) { r.res.push(''); r.note.push(''); }
        return r;
      });
      return { pos: '', bem: '', sv: sv, fres: ['', '', '', '', '', ''], fnote: ['', '', '', '', '', ''], fotos: [] };
    },
    bewp: function () { return { text: '' }; },
    mrow: function () { return { date: '', name: '', from: '', to: '', work: '', travel: '', extra: '' }; }
  };
  var PHOTO_RE = /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+\/=]+$/;
  var SIG_RE = /^data:image\/png;base64,[A-Za-z0-9+\/=]+$/;

  var topLogo = document.getElementById('top-logo');
  if (topLogo) topLogo.src = LOGO;

  /* ---------- Texte ---------- */
  var I18N = {
    de: {
      ui: {
        appTitle: 'Lethe-Vorlagen-Reise',
        privacy: 'Alle Eingaben bleiben auf diesem Gerät. Die Seite sendet nichts ins Netz.',
        footNote: 'Hinweis zur Berechnung der Std. im Montagebericht (erscheint nicht im PDF-Auszug und nicht in der gesicherten Datei): Std. = Endzeit minus Startzeit, abzüglich Pause. Gesamtzeit über 2:15 h = 15 min Pause, über 6:30 h = weitere 15 min, über 7:30 h = weitere 15 min (insgesamt höchstens 45 min).',
        stepLang: 'Sprache', stepType: 'Art der Vorlage', stepFill: 'Ausfüllen',
        stepSign: 'Unterschreiben', stepSave: 'Sichern',
        signHint: 'Unterschreiben Sie im Feld mit Maus, Finger oder Stift. Erst danach lässt sich speichern.',
        clear: 'Unterschrift löschen', addRow: 'Zeile hinzufügen', removeRow: 'Zeile entfernen',
        btnPdf: 'PDF-Auszug sichern', btnJson: 'Daten als Datei sichern', btnLoad: 'Gesicherte Daten laden',
        missing: 'Zum Sichern fehlt noch: ', ready: 'Bereit. Beim PDF-Auszug wählen Sie im Druckdialog „Als PDF speichern“.',
        fName: 'Name', fOccasion: 'Projektname / Vorgang', fSignature: 'Unterschrift',
        pick: 'Bitte wählen',
        loadOk: 'Daten geladen.', loadErr: 'Die Datei konnte nicht gelesen werden.',
        btnPdfAlt: 'Druckfertige Datei sichern',
        readyFile: 'Bereit. Die gesicherte Datei öffnen Sie im Browser und drucken sie dort als PDF (Strg+P).',
        saved: 'Gesichert.', saveErr: 'Das Sichern hat nicht geklappt.',
        fCustomer: 'Kunde', fSigTech: 'Unterschrift Monteur', fSigClient: 'Unterschrift Auftraggeber',
        padTech: 'Monteur', padClient: 'Auftraggeber',
        photosBusy: 'Fotos werden verarbeitet …', photosOk: 'Fotos hinzugefügt: ', photosMax: 'Es sind höchstens 30 Fotos möglich.',
        bfPhMax: 'Pro Anlage sind höchstens 10 Fotos möglich (insgesamt 40).',
        exTitle: 'Vor dem Export', exCheckH: 'Rechtschreib- und Satzprüfung', exNone: 'Keine Auffälligkeiten gefunden.',
        exFound: 'Auffälligkeiten: ', exFix: 'Einfache Fehler korrigieren', exFixed: 'Korrekturen angewendet: ', exMore: 'Weitere Hinweise werden nicht angezeigt.',
        exSpell: 'Geprüft werden typische Schreib- und Satzzeichenfehler. Eine vollständige Rechtschreibprüfung leistet zusätzlich Ihr Browser (rot unterstrichene Wörter in den Textfeldern).',
        exLangH: 'Exportsprache', exDe: 'Deutsch', exEn: 'Englisch', exBi: 'Zweisprachig (wie Vorlage)',
        exNote: 'Beschriftungen und Vertragstext erscheinen in der gewählten Sprache. Ihre eigenen Eingaben werden nicht übersetzt.',
        exBack: 'Zurück zum Bearbeiten', exGo: 'Exportieren', exField: 'Feld',
        mDouble: 'Wort doppelt: „%1“', mSpace2: 'Doppeltes Leerzeichen', mSpaceBefore: 'Leerzeichen vor dem Satzzeichen', mSpaceAfter: 'Leerzeichen nach dem Satzzeichen fehlt',
        mCapital: 'Satz beginnt mit Kleinbuchstaben', mNoEnd: 'Satz endet ohne Satzzeichen', mPunct: 'Satzzeichen doppelt', mBracket: 'Klammer oder Anführungszeichen nicht geschlossen',
        mTypo: 'Schreibweise: „%1“ → „%2“', mComma: 'Vor „%1“ fehlt vermutlich ein Komma', mLong: 'Sehr langer Satz (über 40 Wörter), besser teilen', mI: '„i“ als Wort bitte groß schreiben (I)',
        t: { spesen: 'Spesenabrechnung', beleg: 'Abrechnung gegen Beleg', km: 'KM-Abrechnung', eigen: 'Eigenbeleg', bew: 'Bewirtungsbeleg', befund: 'Service- / Befundungsprotokoll', montage: 'Montagebericht' }
      },
      f: {
        name: 'Name:', occasion: 'Projektname / Vorgang:', date: 'Datum', signature: 'Unterschrift Mitarbeiter',
        spTitle: 'Spesenabrechnung',
        spS1: '1.) pauschale Verpflegungsmehraufwendungen / Erstattung mit Lohnabrechnung',
        spS1Note: 'Erstattung nur innerhalb der ersten drei Monate auf neuer Werft',
        colDate: 'Datum', colTime: 'Uhrzeit', colFrom: 'von', colTo: 'bis', colHours: 'Anz. Std.', colPlace: 'Ort', colAmount: 'Betrag €',
        spS2: '2) Sonstige pauschale Kostenerstattungen',
        spS2Note: 'z.B. pauschale Erstattung von Telefonkosten, Unterkunft, etc.',
        bfTitle: 'Service- / Befundungsprotokoll', bfPos: 'Pos. / Anlage:', bfAdd: 'Anlage hinzufügen', bfName: 'Name des Prüfers:', bfKunde: 'Kunde:', bfOrt: 'Einsatzort / Objekt:', bfSec1: 'Sichtprüfung der Anlagen', bfSec2: 'Funktionsprüfung gemäß den am Bedienfeld verfügbaren Funktionen', bfCats: [{ t: 'Antrieb', i: ['Zahnriemen', 'Motor / Motorrolle', 'Umlenkrolle', 'Igguskette / Halter', 'Fahrwagen / Fahrwagenrollen', 'Abdruckschrauben / Verschraubungen'] }, { t: 'Führung', i: ['Führungsrollen', 'Abdruckschrauben / Verschraubungen'] }, { t: 'Verriegelung', i: ['Zylinder', 'Reedkontakte'] }, { t: 'Türblatt', i: ['Taster', 'Kontaktleisten'] }, { t: 'Dichtung', i: ['Sauberes Zusammenfalten'] }, { t: 'E-Komponente', i: ['J-Boxen'] }, { t: 'Pneumatik', i: ['P-Einheit', 'Schläuche'] }], bfI2: ['Normalbetrieb (alle Öffnungsweiten)', 'Sicherheitsleisten', 'Sicherheitssensoren', 'Nur Ausgang', 'Dauerhaft offen (alle Öffnungsweiten)', 'Abdichten'], bfAddX: 'Feld hinzufügen', bfXLabel: 'Bezeichnung', bfPhotos: 'Fotos', bfAddPhoto: 'Fotos hinzufügen', bfPhRem: 'Bemerkung zum Foto', bfPhRm: 'Foto entfernen', bfPoint: 'Prüfpunkt', bfRes: 'Ergebnis', bfNote: 'Bemerkung', bfOk: 'i.O.', bfBad: 'Mangel', bfNa: 'n.a.', bfRem: 'Befund / festgestellte Mängel', bfSign: 'Unterschrift Prüfer',
        bwTitle: 'Bewirtungskosten', bwIntro: 'Angaben zum Nachweis der Höhe und der geschäftlichen Veranlassung von Bewirtungsaufwendungen (§ 4 Abs. 5 Nr. 2 EStG).', bwTag: 'Tag der Bewirtung:', bwOrt: 'Ort der Bewirtung (Name, Anschrift):', bwName: 'Name des Gastgebers:', bwAnlass: 'Anlass der Bewirtung (Projektname / Vorgang):', bwPers: 'Bewirtete Personen', bwHoehe: 'Höhe der Aufwendungen lt. beigefügter Rechnung:', bwRech: 'Rechnungsbetrag', bwTip: 'Trinkgeld', bwSign: 'Unterschrift des Gastgebers',
        colStd: 'Std. ü. 14 / 24', std14: 'über 14 Std.', std24: 'über 24 Std.', colB: 'Frühstück je 20%', colL: 'Mittagessen je 40%', colD: 'Abendessen je 40%', colKind: 'Art', curLabel: 'Währung:', curEur: '€ (Euro)', curUsd: '$ (US-Dollar)', legTitle: 'Kürzel:', legFA: 'FA = Firmenausgaben', legPA: 'PA = Privatausgelegt', needDest: 'Bitte oben Ort / Land wählen, damit die Beträge berechnet werden.',
        colPeriod: 'Zeitraum', colText: 'Text',
        spTotal: 'Summe pauschale Kosten / Erstattung mit Lohnabrechnung:', spLa: 'LA 9976) stfr',
        beTitle: 'Abrechnung gegen Beleg', beSec: 'b.) Sonstiges / Auslagen', beSecNote: '(Original-Belege beigefügt):', bePay: 'Überweisung',
        kmTitle: 'KM-Abrechnung', kmIntro: 'Pauschale Kostenerstattung für Dienstfahrten im betrieblichen Auftrag',
        kmPlate: "poliz. Kennz. des priv. PKW's:", kmDest: 'Ziel der Fahrt (Firma, Ort)', kmCol: 'KM',
        kmSum: 'Summe gefahrene Kilometer:', kmEur: 'Summe in Euro:', kmUnit: 'KM', kmLa: 'LA 51)',
        destLabel: 'Ort / Land:', destHome: 'Deutschland (Inland)',
        rate14: 'Abwesenheit über 14 h', rate24: 'Abwesenheit über 24 h', rateNone: 'Inland: 14 € über 14 h, 28 € über 24 h.',
        eiTitle: 'Eigenbeleg', eiCol: 'Ausgaben ohne Beleg:', eiTotal: 'total', eiPlace: 'Ort:', eiDate: 'Datum:', eiSign: 'Unterschrift'
      }
    },
    en: {
      ui: {
        appTitle: 'Lethe-Vorlagen-Reise',
        privacy: 'Everything you enter stays on this device. This page sends nothing over the network.',
        footNote: 'Note on the calculation of hours in the assembly report (not part of the PDF extract or the saved file): hours = end time minus start time, less breaks. Total time over 2:15 h = 15 min break, over 6:30 h = a further 15 min, over 7:30 h = a further 15 min (45 min at most).',
        stepLang: 'Language', stepType: 'Type of form', stepFill: 'Fill in',
        stepSign: 'Sign', stepSave: 'Save',
        signHint: 'Sign in the box with a mouse, finger or pen. Saving is possible only after that.',
        clear: 'Clear signature', addRow: 'Add row', removeRow: 'Remove row',
        btnPdf: 'Save PDF extract', btnJson: 'Save data as file', btnLoad: 'Load saved data',
        missing: 'Still missing before saving: ', ready: 'Ready. For the PDF extract, choose “Save as PDF” in the print dialog.',
        fName: 'Name', fOccasion: 'Project name / reference', fSignature: 'Signature',
        pick: 'Please select',
        loadOk: 'Data loaded.', loadErr: 'The file could not be read.',
        btnPdfAlt: 'Save print-ready file',
        readyFile: 'Ready. Open the saved file in your browser and print it as PDF there (Ctrl+P).',
        saved: 'Saved.', saveErr: 'Saving did not work.',
        fCustomer: 'Customer', fSigTech: 'Signature of technician', fSigClient: 'Signature of client',
        padTech: 'Technician', padClient: 'Client',
        photosBusy: 'Processing photos …', photosOk: 'Photos added: ', photosMax: 'A maximum of 30 photos is possible.',
        bfPhMax: 'A maximum of 10 photos per system is possible (40 in total).',
        exTitle: 'Before exporting', exCheckH: 'Spelling and sentence check', exNone: 'No issues found.',
        exFound: 'Issues: ', exFix: 'Fix simple errors', exFixed: 'Corrections applied: ', exMore: 'Further hints are not shown.',
        exSpell: 'This checks typical spelling and punctuation errors. Your browser adds a full spell check (red underlined words in the text fields).',
        exLangH: 'Export language', exDe: 'German', exEn: 'English', exBi: 'Bilingual (as in the template)',
        exNote: 'Labels and contract text appear in the chosen language. Your own entries are not translated.',
        exBack: 'Back to editing', exGo: 'Export', exField: 'Field',
        mDouble: 'Word repeated: “%1”', mSpace2: 'Double space', mSpaceBefore: 'Space before punctuation mark', mSpaceAfter: 'Space after punctuation mark missing',
        mCapital: 'Sentence starts with a lowercase letter', mNoEnd: 'Sentence has no closing punctuation', mPunct: 'Punctuation repeated', mBracket: 'Bracket or quotation mark not closed',
        mTypo: 'Spelling: “%1” → “%2”', mComma: 'A comma may be missing before “%1”', mLong: 'Very long sentence (over 40 words), consider splitting', mI: 'The word “i” should be capitalised (I)',
        t: { spesen: 'Flat-rate allowances', beleg: 'Reimbursement against receipts', km: 'Mileage claim', eigen: 'Self-issued receipt', bew: 'Hospitality receipt', befund: 'Service / assessment protocol', montage: 'Assembly report' }
      },
      f: {
        name: 'Name:', occasion: 'Project name / reference:', date: 'Date', signature: 'Employee signature',
        spTitle: 'Allowance claim',
        spS1: '1.) Flat-rate meal allowances / reimbursed with payroll',
        spS1Note: 'Reimbursement only within the first three months at a new shipyard',
        colDate: 'Date', colTime: 'Time', colFrom: 'from', colTo: 'to', colHours: 'Hours', colPlace: 'Place', colAmount: 'Amount €',
        spS2: '2) Other flat-rate reimbursements',
        spS2Note: 'e.g. flat-rate reimbursement of phone costs, accommodation, etc.',
        bfTitle: 'Service / assessment protocol', bfPos: 'Item / system:', bfAdd: 'Add system', bfName: 'Name of inspector:', bfKunde: 'Customer:', bfOrt: 'Place of work / object:', bfSec1: 'Visual inspection of the systems', bfSec2: 'Function test according to the functions available on the control panel', bfCats: [{ t: 'Drive', i: ['Toothed belt', 'Motor / motor roller', 'Deflection pulley', 'Igus chain / holder', 'Carriage / carriage rollers', 'Jacking screws / screw connections'] }, { t: 'Guide', i: ['Guide rollers', 'Jacking screws / screw connections'] }, { t: 'Locking', i: ['Cylinder', 'Reed contacts'] }, { t: 'Door leaf', i: ['Push button', 'Contact strips'] }, { t: 'Seal', i: ['Clean folding'] }, { t: 'E-component', i: ['J-boxes'] }, { t: 'Pneumatics', i: ['P-unit', 'Hoses'] }], bfI2: ['Normal mode (all opening widths)', 'Safety strips', 'Safety sensors', 'Exit only', 'Permanently open (all opening widths)', 'Sealing'], bfAddX: 'Add field', bfXLabel: 'Description', bfPhotos: 'Photos', bfAddPhoto: 'Add photos', bfPhRem: 'Remark on photo', bfPhRm: 'Remove photo', bfPoint: 'Check point', bfRes: 'Result', bfNote: 'Remark', bfOk: 'OK', bfBad: 'Defect', bfNa: 'n/a', bfRem: 'Findings / defects found', bfSign: 'Signature of inspector',
        bwTitle: 'Hospitality expenses', bwIntro: 'Details proving the amount and the business reason of hospitality expenses (§ 4 para. 5 no. 2 German Income Tax Act).', bwTag: 'Date of hospitality:', bwOrt: 'Place of hospitality (name, address):', bwName: 'Name of the host:', bwAnlass: 'Occasion (project name / case):', bwPers: 'Persons entertained', bwHoehe: 'Amount according to the attached invoice:', bwRech: 'Invoice amount', bwTip: 'Tip', bwSign: 'Signature of the host',
        colStd: 'Hrs over 14 / 24', std14: 'over 14 hrs', std24: 'over 24 hrs', colB: 'Breakfast 20%', colL: 'Lunch 40%', colD: 'Dinner 40%', colKind: 'Type', curLabel: 'Currency:', curEur: '€ (euro)', curUsd: '$ (US dollar)', legTitle: 'Codes:', legFA: 'FA = company expenses', legPA: 'PA = paid privately', needDest: 'Please choose place / country above so the amounts can be calculated.',
        colPeriod: 'Period', colText: 'Description',
        spTotal: 'Total flat-rate costs / reimbursed with payroll:', spLa: 'LA 9976) tax-free',
        beTitle: 'Reimbursement against receipts', beSec: 'b.) Other / expenses', beSecNote: '(original receipts attached):', bePay: 'Bank transfer',
        kmTitle: 'Mileage claim', kmIntro: 'Flat-rate reimbursement for business trips in a private car',
        kmPlate: 'Licence plate of private car:', kmDest: 'Destination (company, place)', kmCol: 'KM',
        kmSum: 'Total kilometres driven:', kmEur: 'Total in euros:', kmUnit: 'KM', kmLa: 'LA 51)',
        destLabel: 'Place / country:', destHome: 'Germany (domestic)',
        rate14: 'Absence over 14 h', rate24: 'Absence over 24 h', rateNone: 'The list has no amounts for domestic trips.',
        eiTitle: 'Self-issued receipt', eiCol: 'Expenses without receipt:', eiTotal: 'total', eiPlace: 'Place:', eiDate: 'Date:', eiSign: 'Signature'
      }
    },
    ru: {
      ui: {
        appTitle: 'Lethe-Vorlagen-Reise',
        privacy: 'Все данные остаются на этом устройстве. Страница ничего не отправляет в сеть.',
        footNote: 'Примечание о расчёте часов в монтажном отчёте (не попадает в PDF и в сохранённый файл): часы = время окончания минус время начала за вычетом перерывов. Общее время свыше 2:15 ч = перерыв 15 мин, свыше 6:30 ч = ещё 15 мин, свыше 7:30 ч = ещё 15 мин (всего не более 45 мин).',
        stepLang: 'Язык', stepType: 'Тип формы', stepFill: 'Заполнить',
        stepSign: 'Подписать', stepSave: 'Сохранить',
        signHint: 'Распишитесь в поле мышью, пальцем или стилусом. Сохранить можно только после этого.',
        clear: 'Стереть подпись', addRow: 'Добавить строку', removeRow: 'Удалить строку',
        btnPdf: 'Сохранить выписку в PDF', btnJson: 'Сохранить данные в файл', btnLoad: 'Загрузить сохранённые данные',
        missing: 'Для сохранения ещё не хватает: ', ready: 'Готово. Для PDF в окне печати выберите «Сохранить как PDF».',
        fName: 'ФИО', fOccasion: 'Название проекта / дело', fSignature: 'Подпись',
        pick: 'Выберите',
        loadOk: 'Данные загружены.', loadErr: 'Не удалось прочитать файл.',
        btnPdfAlt: 'Сохранить файл для печати',
        readyFile: 'Готово. Откройте сохранённый файл в браузере и распечатайте его в PDF (Ctrl+P).',
        saved: 'Сохранено.', saveErr: 'Не удалось сохранить.',
        fCustomer: 'Заказчик', fSigTech: 'Подпись монтажника', fSigClient: 'Подпись заказчика',
        padTech: 'Монтажник', padClient: 'Заказчик',
        photosBusy: 'Фото обрабатываются …', photosOk: 'Добавлено фото: ', photosMax: 'Можно добавить не более 30 фото.',
        bfPhMax: 'Не более 10 фото на установку (всего 40).',
        exTitle: 'Перед экспортом', exCheckH: 'Проверка орфографии и предложений', exNone: 'Замечаний нет.',
        exFound: 'Замечания: ', exFix: 'Исправить простые ошибки', exFixed: 'Исправлений: ', exMore: 'Остальные замечания не показаны.',
        exSpell: 'Проверяются типичные ошибки написания и пунктуации. Полную проверку орфографии дополнительно выполняет браузер (слова с красным подчёркиванием).',
        exLangH: 'Язык экспорта', exDe: 'Немецкий', exEn: 'Английский', exBi: 'На двух языках (как в шаблоне)',
        exNote: 'Подписи и текст условий выводятся на выбранном языке. Ваши собственные записи не переводятся.',
        exBack: 'Вернуться к редактированию', exGo: 'Экспортировать', exField: 'Поле',
        mDouble: 'Слово повторяется: «%1»', mSpace2: 'Двойной пробел', mSpaceBefore: 'Пробел перед знаком препинания', mSpaceAfter: 'Нет пробела после знака препинания',
        mCapital: 'Предложение начинается со строчной буквы', mNoEnd: 'Предложение без знака в конце', mPunct: 'Знак препинания повторяется', mBracket: 'Скобка или кавычка не закрыта',
        mTypo: 'Написание: «%1» → «%2»', mComma: '', mLong: 'Очень длинное предложение (более 40 слов), лучше разделить', mI: '',
        t: { spesen: 'Суточные и пауш. расходы', beleg: 'Возмещение по чекам', km: 'Возмещение за километраж', eigen: 'Собственный документ (без чека)', bew: 'Чек на представительские расходы', befund: 'Сервисный протокол / протокол оценки', montage: 'Монтажный отчёт' }
      },
      f: {
        name: 'ФИО:', occasion: 'Название проекта / дело:', date: 'Дата', signature: 'Подпись сотрудника',
        spTitle: 'Отчёт о суточных расходах',
        spS1: '1.) Пауш. возмещение дополнительных расходов на питание / выплата с зарплатой',
        spS1Note: 'Выплата только в течение первых трёх месяцев на новой верфи',
        colDate: 'Дата', colTime: 'Время', colFrom: 'с', colTo: 'до', colHours: 'Кол-во ч.', colPlace: 'Место', colAmount: 'Сумма €',
        spS2: '2) Прочие пауш. возмещения расходов',
        spS2Note: 'напр. пауш. возмещение расходов на телефон, проживание и т. д.',
        bfTitle: 'Сервисный протокол / протокол оценки', bfPos: 'Поз. / установка:', bfAdd: 'Добавить установку', bfName: 'Имя проверяющего:', bfKunde: 'Клиент:', bfOrt: 'Место работ / объект:', bfSec1: 'Визуальный осмотр систем', bfSec2: 'Проверка функций, доступных на панели управления', bfCats: [{ t: 'Привод', i: ['Зубчатый ремень', 'Двигатель / приводной ролик', 'Обводной ролик', 'Цепь Igus / держатель', 'Каретка / ролики каретки', 'Отжимные винты / резьбовые соединения'] }, { t: 'Направляющая', i: ['Направляющие ролики', 'Отжимные винты / резьбовые соединения'] }, { t: 'Запирание', i: ['Цилиндр', 'Герконы'] }, { t: 'Дверное полотно', i: ['Кнопка', 'Контактные планки'] }, { t: 'Уплотнитель', i: ['Аккуратное складывание'] }, { t: 'Электрокомпонент', i: ['J-боксы'] }, { t: 'Пневматика', i: ['Пневмоблок', 'Шланги'] }], bfI2: ['Нормальный режим (все ширины открытия)', 'Защитные планки', 'Датчики безопасности', 'Только выход', 'Постоянно открыто (все ширины открытия)', 'Герметизация'], bfAddX: 'Добавить поле', bfXLabel: 'Название', bfPhotos: 'Фото', bfAddPhoto: 'Добавить фото', bfPhRem: 'Примечание к фото', bfPhRm: 'Удалить фото', bfPoint: 'Пункт проверки', bfRes: 'Результат', bfNote: 'Примечание', bfOk: 'в норме', bfBad: 'Дефект', bfNa: 'н/п', bfRem: 'Заключение / обнаруженные дефекты', bfSign: 'Подпись проверяющего',
        bwTitle: 'Представительские расходы', bwIntro: 'Данные для подтверждения размера и деловой причины представительских расходов (§ 4 абз. 5 п. 2 EStG).', bwTag: 'Дата мероприятия:', bwOrt: 'Место (название, адрес):', bwName: 'Имя принимающей стороны:', bwAnlass: 'Повод (проект / дело):', bwPers: 'Приглашённые лица', bwHoehe: 'Сумма согласно приложенному счёту:', bwRech: 'Сумма счёта', bwTip: 'Чаевые', bwSign: 'Подпись принимающей стороны',
        colStd: 'Ч. свыше 14 / 24', std14: 'свыше 14 ч', std24: 'свыше 24 ч', colB: 'Завтрак 20%', colL: 'Обед 40%', colD: 'Ужин 40%', colKind: 'Вид', curLabel: 'Валюта:', curEur: '€ (евро)', curUsd: '$ (доллар США)', legTitle: 'Обозначения:', legFA: 'FA = расходы компании', legPA: 'PA = оплачено из своих средств', needDest: 'Выберите место / страну выше, чтобы рассчитать суммы.',
        colPeriod: 'Период', colText: 'Текст',
        spTotal: 'Итого пауш. расходы / выплата с зарплатой:', spLa: 'LA 9976) не облагается налогом',
        beTitle: 'Возмещение расходов по чекам', beSec: 'б.) Прочее / расходы', beSecNote: '(оригиналы чеков приложены):', bePay: 'Банковский перевод',
        kmTitle: 'Отчёт о километраже', kmIntro: 'Пауш. возмещение расходов на служебные поездки по поручению предприятия',
        kmPlate: 'Гос. номер личного автомобиля:', kmDest: 'Цель поездки (фирма, город)', kmCol: 'КМ',
        kmSum: 'Всего пройдено километров:', kmEur: 'Сумма в евро:', kmUnit: 'км', kmLa: 'LA 51)',
        destLabel: 'Место / страна:', destHome: 'Германия (внутри страны)',
        rate14: 'Отсутствие более 14 ч', rate24: 'Отсутствие более 24 ч', rateNone: 'Для поездок по Германии в списке нет сумм.',
        eiTitle: 'Собственный документ (без чека)', eiCol: 'Расходы без чека:', eiTotal: 'итого', eiPlace: 'Место:', eiDate: 'Дата:', eiSign: 'Подпись'
      }
    }
  };

  /* ---------- Zustand ---------- */
  function pad2(n) { return String(n).padStart(2, '0'); }
  function localToday() {
    var d = new Date();
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }
  function makeRows(k) {
    var a = [];
    for (var i = 0; i < START[k]; i++) a.push(BLANK[k]());
    return a;
  }

  /* Nur in einer Umgebung ohne Druckdialog (z. B. Vorschau-Link) gesetzt: Sichern läuft dann über eine Datei. */
  var dl = null;

  var state = {
    lang: 'de', type: 'montage',
    name: '', occasion: '', dest: '', city: '', date: localToday(), sig: null, plate: '',
    meal: makeRows('meal'), other: makeRows('other'), beleg: makeRows('beleg'), km: makeRows('km'), eigen: makeRows('eigen'),
    cur: { beleg: 'EUR', eigen: 'EUR', bew: 'EUR' },
    mrow: makeRows('mrow'), bfa: makeRows('bfa'), bf: { kunde: '', ort: '' }, bewp: makeRows('bewp'), sigCust: null,
    bew: { tag: '', ort: '', rechnung: '', trinkgeld: '' },
    mo: { vorgang: '', kunde: '', ort: '', schiff: '', zeitraum: '', liefer: false, montage: true, arbeiten: '', bemerkung: '' },
    mofotos: []
  };

  /* ---------- Helfer ---------- */
  var $ = function (s) { return document.querySelector(s); };
  var paperEl = $('#paper');

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function T() { return I18N[state.lang]; }

  function parseNum(v) {
    var s = String(v == null ? '' : v).trim().replace(/[\s€]/g, '');
    if (!s) return 0;
    var lc = s.lastIndexOf(','), ld = s.lastIndexOf('.');
    if (lc > -1 && ld > -1) {
      s = lc > ld ? s.replace(/\./g, '').replace(',', '.') : s.replace(/,/g, '');
    } else {
      s = s.replace(',', '.');
    }
    var n = Number(s);
    return isFinite(n) && n > 0 ? n : 0;
  }
  function fmtEur(n) {
    return new Intl.NumberFormat(LOCALES[state.lang], { style: 'currency', currency: 'EUR' }).format(n);
  }
  function curCode() { return (state.cur && state.cur[state.type]) === 'USD' ? 'USD' : 'EUR'; }
  function curSym() { return curCode() === 'USD' ? '$' : '€'; }
  function fmtMoney(n) {
    return new Intl.NumberFormat(LOCALES[state.lang], { style: 'currency', currency: curCode() }).format(n);
  }
  function amtLabel() { return T().f.colAmount.replace('€', curSym()); }
  function curSelect() {
    var f = T().f;
    return '<label class="line cur-line"><span>' + esc(f.curLabel) + '</span><select data-k="cur" data-t="' + state.type + '" aria-label="' + esc(f.curLabel) + '">' +
      '<option value="EUR"' + (curCode() === 'EUR' ? ' selected' : '') + '>' + esc(f.curEur) + '</option>' +
      '<option value="USD"' + (curCode() === 'USD' ? ' selected' : '') + '>' + esc(f.curUsd) + '</option></select></label>';
  }
  function fmtNum(n, digits) {
    return new Intl.NumberFormat(LOCALES[state.lang], { minimumFractionDigits: 0, maximumFractionDigits: digits }).format(n);
  }
  function sum(list, field) {
    var t = 0;
    list.forEach(function (r) { t += parseNum(r[field]); });
    return Math.round(t * 100) / 100;
  }
  function hours(from, to) {
    if (!from || !to) return '';
    var a = from.split(':'), b = to.split(':');
    var m = (+b[0] * 60 + +b[1]) - (+a[0] * 60 + +a[1]);
    if (m < 0) m += 1440;
    return m / 60;
  }
  /* Arbeitszeit: Ende minus Start, davon Pausen abgezogen: über 2:15 h = 15 min, über 6:30 h = weitere 15 min, über 7:30 h = weitere 15 min. */
  function netHours(from, to) {
    if (!from || !to) return '';
    var a = from.split(':'), b = to.split(':');
    var m = (+b[0] * 60 + +b[1]) - (+a[0] * 60 + +a[1]);
    if (m < 0) m += 1440;
    var pause = (m > 135 ? 15 : 0) + (m > 390 ? 15 : 0) + (m > 450 ? 15 : 0);
    return (m - pause) / 60;
  }
  function setOut(id, text) {
    var el = paperEl.querySelector('#' + id);
    if (el) el.textContent = text;
  }

  /* ---------- Formular zeichnen ---------- */
  function rmCell(k, i) {
    return '<td class="noprint c-rm" data-c="rm"><button type="button" class="rm" data-rm="' + k + '" data-i="' + i + '" aria-label="' +
      esc(T().ui.removeRow) + '"' + (state[k].length <= 1 ? ' disabled' : '') + '>×</button></td>';
  }
  function addBtn(k, label) {
    return '<button type="button" class="add noprint" data-add="' + k + '"' +
      (state[k].length >= LIMITS[k] ? ' disabled' : '') + '>+ ' + esc(label || T().ui.addRow) + '</button>';
  }
  function cell(k, i, field, type, value, label, cls) {
    return '<input type="' + type + '" data-k="' + k + '" data-i="' + i + '" data-f="' + field + '"' +
      (cls ? ' class="' + cls + '"' : '') + (type === 'text' && cls === 'num' ? ' inputmode="decimal"' : '') +
      ' value="' + esc(value) + '" aria-label="' + esc(label) + '">';
  }

  /* ---------- Montagebericht: Beschriftungen (nach der Vorlage „Stundennachweis / Service Report“) ---------- */
  var MO = {
    de: { title: 'Stundennachweis', vorgang: 'Vorgangs-Nr.', kunde: 'Kunde', ort: 'Einsatzort', schiff: 'Projekt Schiff', zeitraum: 'Zeitraum',
      liefer: 'Lieferschein', montage: 'Montagebericht', cDate: 'Datum', cName: 'Name', cFrom: 'Startzeit', cTo: 'Endzeit', cHrs: 'Std.', cWork: 'Arbeitszeit', cTravel: 'Reisezeit', cExtra: 'Mehrarbeit',
      remarks: 'Bemerkung', activities: 'Ausgeführte Arbeiten', sigTech: 'Unterschrift Monteur', date: 'Datum', sigClient: 'Unterschrift Auftraggeber',
      tbar: 'Textformat', fBold: 'Fett', fItalic: 'Kursiv', fUnder: 'Unterstrichen', fStrike: 'Durchgestrichen', fUl: 'Aufzählung', fOl: 'Nummerierung', fClear: 'Formatierung entfernen',
      photos: 'Fotos', addPhoto: 'Fotos hinzufügen', photoRemark: 'Bemerkung zum Foto', rmPhoto: 'Foto entfernen',
      legal: ['Die Monteure sind angewiesen, die Arbeiten schnell und gewissenhaft durchzuführen. Samstags-, Sonn- und Feiertagsstunden sowie Überstundenzuschläge werden nach gültigem Tarif berechnet.',
        'Die Richtigkeit der Arbeitszeit und der Materialien wird bestätigt. Die aufgeführten Leistungen werden hiermit bescheinigt und abgenommen. Wegzeit zählt mit.',
        'Die Ware bleibt bis zur restlosen Bezahlung Eigentum der Lethe Exterior Doors GmbH.'] },
    en: { title: 'Service Report', vorgang: 'Case no.', kunde: 'Customer', ort: 'Place of work', schiff: 'Project vessel', zeitraum: 'Period',
      liefer: 'Delivery note', montage: 'Assembly report', cDate: 'Date', cName: 'Name', cFrom: 'Start time', cTo: 'End time', cHrs: 'Hrs', cWork: 'Time of work', cTravel: 'Travel time', cExtra: 'Extra work',
      remarks: 'Remarks', activities: 'Activities carried out', sigTech: 'Signature of technician', date: 'Date', sigClient: 'Signature of client',
      tbar: 'Text format', fBold: 'Bold', fItalic: 'Italic', fUnder: 'Underline', fStrike: 'Strikethrough', fUl: 'Bulleted list', fOl: 'Numbered list', fClear: 'Clear formatting',
      photos: 'Photos', addPhoto: 'Add photos', photoRemark: 'Remark on photo', rmPhoto: 'Remove photo',
      legal: ['Our technicians are advised to perform the work quick and precise. Working hours on weekends and official holidays as well as premium rates are calculated according to the tariff in force.',
        'Correctness of working times and materials is confirmed. Herewith the performed service is confirmed and approved. Travel times to be added. Unless fully paid the goods shall remain our property of Lethe Exterior Doors GmbH.'] },
    ru: { title: 'Табель рабочего времени', vorgang: 'Номер дела', kunde: 'Заказчик', ort: 'Место работ', schiff: 'Проект (судно)', zeitraum: 'Период',
      liefer: 'Накладная', montage: 'Монтажный отчёт', cDate: 'Дата', cName: 'Имя', cFrom: 'Начало', cTo: 'Конец', cHrs: 'Ч.', cWork: 'Время работы', cTravel: 'Время в пути', cExtra: 'Сверхурочные',
      remarks: 'Примечание', activities: 'Выполненные работы', sigTech: 'Подпись монтажника', date: 'Дата', sigClient: 'Подпись заказчика',
      tbar: 'Формат текста', fBold: 'Жирный', fItalic: 'Курсив', fUnder: 'Подчёркнутый', fStrike: 'Зачёркнутый', fUl: 'Маркированный список', fOl: 'Нумерованный список', fClear: 'Убрать форматирование',
      photos: 'Фото', addPhoto: 'Добавить фото', photoRemark: 'Примечание к фото', rmPhoto: 'Удалить фото', legal: null }
  };
  /* Beim Export gesetzt: 'de', 'en' oder 'bi' (zweisprachig). Sonst gilt die Sprache der Oberfläche. */
  var exportMode = null;
  function moMode() { return exportMode || state.lang; }
  function L(key) {
    var m = moMode();
    if (m === 'bi') return MO.de[key] + ' / ' + MO.en[key];
    return MO[m][key];
  }
  function legalHtml() {
    var m = moMode();
    var col = function (l) { return '<div>' + (MO[l].legal || MO.de.legal).map(function (x) { return '<p>' + esc(x) + '</p>'; }).join('') + '</div>'; };
    return '<div class="mo-legal' + (m === 'bi' ? '' : ' one') + '">' + (m === 'bi' ? col('de') + col('en') : col(m === 'en' ? 'en' : (m === 'ru' ? 'ru' : 'de'))) + '</div>';
  }

  /* Orte und Länder kommen aus orte.js. Gespeichert wird immer der deutsche Name. */
  var HOME = 'Deutschland (Inland)';
  function destList() {
    var out = [];
    (window.ORTE || []).forEach(function (e) {
      if (Array.isArray(e[1])) e[1].forEach(function (o) {
        out.push({ group: e[0], value: e[0] + ' – ' + o[0], label: e[0] + ' – ' + o[0], r24: o[1], r8: o[2] });
      });
      else out.push({ group: '', value: e[0], label: e[0], r24: e[1], r8: e[2] });
    });
    return out;
  }
  function destValid(v) {
    return v === HOME || destList().some(function (d) { return d.value === v; });
  }
  /* Zeigt die Beträge des gewählten Ortes: über 14 h = Spalte "mehr als 8 Stunden / An- und Abreisetag", über 24 h = Spalte "mindestens 24 Stunden". */
  function ratesHtml() {
    var f = T().f;
    if (!state.dest) return '';
    var hit = state.dest === HOME ? { r8: 14, r24: 28 } : destList().filter(function (d) { return d.value === state.dest; })[0];
    if (!hit) return '';
    return '<div><span>' + esc(f.rate14) + '</span><b>' + esc(fmtEur(hit.r8)) + '</b></div>' +
      '<div><span>' + esc(f.rate24) + '</span><b>' + esc(fmtEur(hit.r24)) + '</b></div>';
  }
  function updateRates() {
    var el = paperEl.querySelector('#dest-rates');
    if (el) el.innerHTML = ratesHtml();
  }

  function destSelect() {
    var f = T().f, ui = T().ui;
    var html = '<select id="f-dest" data-k="dest" aria-label="' + esc(f.destLabel) + '">' +
      '<option value="">' + esc(ui.pick) + '</option>' +
      '<option value="' + esc(HOME) + '"' + (state.dest === HOME ? ' selected' : '') + '>' + esc(f.destHome) + '</option>';
    var group = null;
    destList().forEach(function (d) {
      if (d.group !== group) {
        if (group) html += '</optgroup>';
        if (d.group) html += '<optgroup label="' + esc(d.group) + '">';
        group = d.group;
      }
      html += '<option value="' + esc(d.value) + '"' + (state.dest === d.value ? ' selected' : '') + '>' + esc(d.label) + '</option>';
    });
    if (group) html += '</optgroup>';
    return html + '</select>';
  }

  function headBlock(title, withDest) {
    var f = T().f;
    return '<div class="p-head"><h2 class="p-title">' + esc(title) + '</h2>' +
      '</div>' +
      '<div class="p-meta">' +
      '<label class="line"><span>' + esc(f.name) + '</span><input type="text" id="f-name" data-k="name" autocomplete="name" value="' + esc(state.name) + '"></label>' +
      '<label class="line"><span>' + esc(f.occasion) + '</span><input type="text" id="f-occasion" data-k="occasion" value="' + esc(state.occasion) + '"></label>' +
      (withDest ? '<label class="line"><span>' + esc(f.destLabel) + '</span>' + destSelect() + '</label>' +
        '<div class="rates" id="dest-rates" aria-live="polite">' + ratesHtml() + '</div>' : '') +
      '</div>';
  }

  function signBlock(withDate) {
    var f = T().f;
    var img = state.sig ? '<img src="' + esc(state.sig) + '" alt="">' : '';
    var date = withDate
      ? '<div class="sg sg-date"><div class="sg-top"><input type="date" id="f-date" data-k="date" value="' + esc(state.date) +
        '" aria-label="' + esc(f.date) + '"></div><div class="sg-line"></div><span>' + esc(f.date) + '</span></div>'
      : '';
    return '<div class="p-sign">' + date + '<div class="sg sg-sig"><div class="sg-top">' + img +
      '</div><div class="sg-line"></div><span>' + esc(f.signature) + '</span></div></div>';
  }

  /* Satz je Tag: Ort/Land und Auswahl (über 14 h oder über 24 h). Abzug je Mahlzeit in Prozent vom Betrag der Zeile. */
  var MEAL_PCT = { b: 20, l: 40, d: 40 };
  function destRates() {
    if (!state.dest) return null;
    if (state.dest === HOME) return { r8: 14, r24: 28 };
    return destList().filter(function (d) { return d.value === state.dest; })[0] || null;
  }
  function mealAmount(r) {
    var hit = destRates();
    if (!hit || (r.std !== '14' && r.std !== '24')) return null;
    var base = r.std === '24' ? hit.r24 : hit.r8;
    var cut = (r.b ? MEAL_PCT.b : 0) + (r.l ? MEAL_PCT.l : 0) + (r.d ? MEAL_PCT.d : 0);
    return Math.max(0, Math.round(base * (100 - cut)) / 100);
  }
  function mealCheck(i, field, label, checked) {
    return '<input type="checkbox" data-k="meal" data-i="' + i + '" data-f="' + field + '"' + (checked ? ' checked' : '') + ' aria-label="' + esc(label) + '">';
  }
  function paperSpesen() {
    var f = T().f;
    var meal = state.meal.map(function (r, i) {
      return '<tr class="r-meal"><td data-c="date" data-label="' + esc(f.colDate) + '">' + cell('meal', i, 'date', 'date', r.date, f.colDate) + '</td>' +
        '<td data-c="std" data-label="' + esc(f.colStd) + '"><select data-k="meal" data-i="' + i + '" data-f="std" aria-label="' + esc(f.colStd) + '">' +
        '<option value="">–</option>' +
        '<option value="14"' + (r.std === '14' ? ' selected' : '') + '>' + esc(f.std14) + '</option>' +
        '<option value="24"' + (r.std === '24' ? ' selected' : '') + '>' + esc(f.std24) + '</option></select></td>' +
        '<td class="ck" data-c="mb" data-label="' + esc(f.colB) + '">' + mealCheck(i, 'b', f.colB, r.b) + '</td>' +
        '<td class="ck" data-c="ml" data-label="' + esc(f.colL) + '">' + mealCheck(i, 'l', f.colL, r.l) + '</td>' +
        '<td class="ck" data-c="md" data-label="' + esc(f.colD) + '">' + mealCheck(i, 'd', f.colD, r.d) + '</td>' +
        '<td class="num" data-c="amount" data-label="' + esc(f.colAmount) + '"><output data-amt="' + i + '"></output></td>' + rmCell('meal', i) + '</tr>';
    }).join('');
    var other = state.other.map(function (r, i) {
      return '<tr class="r-other"><td data-c="period" data-label="' + esc(f.colPeriod) + '">' + cell('other', i, 'period', 'text', r.period, f.colPeriod) + '</td>' +
        '<td colspan="4" data-c="text" data-label="' + esc(f.colText) + '">' + cell('other', i, 'text', 'text', r.text, f.colText) + '</td>' +
        '<td data-c="amount" data-label="' + esc(f.colAmount) + '">' + cell('other', i, 'amount', 'text', r.amount, f.colAmount, 'num') + '</td>' + rmCell('other', i) + '</tr>';
    }).join('');
    var cg = '<colgroup><col class="s-date"><col class="s-std"><col class="s-ck"><col class="s-ck"><col class="s-ck"><col class="s-amt"><col class="noprint c-rm"></colgroup>';
    return headBlock(f.spTitle, true) +
      '<h3 class="p-sec">' + esc(f.spS1) + '</h3><p class="p-note">' + esc(f.spS1Note) + '</p>' +
      '<p class="p-note noprint need-dest" id="need-dest"' + (state.dest ? ' hidden' : '') + '>' + esc(f.needDest) + '</p>' +
      '<table class="grid">' + cg +
      '<thead><tr><th>' + esc(f.colDate) + '</th><th>' + esc(f.colStd) + '</th><th>' + esc(f.colB) + '</th><th>' + esc(f.colL) + '</th><th>' + esc(f.colD) +
      '</th><th>' + esc(f.colAmount) + '</th><th class="noprint c-rm"></th></tr></thead>' +
      '<tbody>' + meal + '</tbody>' +
      '<tfoot><tr><td colspan="5"></td><td class="sum"><output id="sum-meal"></output></td><td class="noprint"></td></tr></tfoot></table>' +
      addBtn('meal') +
      '<h3 class="p-sec">' + esc(f.spS2) + '</h3><p class="p-note">' + esc(f.spS2Note) + '</p>' +
      '<table class="grid">' + cg +
      '<thead><tr><th>' + esc(f.colPeriod) + '</th><th colspan="4">' + esc(f.colText) + '</th><th>' + esc(f.colAmount) + '</th><th class="noprint c-rm"></th></tr></thead>' +
      '<tbody>' + other + '</tbody></table>' + addBtn('other') +
      '<div class="p-total"><span>' + esc(f.spTotal) + '</span><output id="tot"></output><span class="la">' + esc(f.spLa) + '</span></div>' +
      signBlock(false);
  }

  function paperBeleg() {
    var f = T().f;
    var body = state.beleg.map(function (r, i) {
      return '<tr class="r-beleg"><td data-c="date" data-label="' + esc(f.colDate) + '">' + cell('beleg', i, 'date', 'date', r.date, f.colDate) + '</td>' +
        '<td data-c="text" data-label="' + esc(f.colText) + '">' + cell('beleg', i, 'text', 'text', r.text, f.colText) + '</td>' +
        '<td data-c="amount" data-label="' + esc(amtLabel()) + '">' + cell('beleg', i, 'amount', 'text', r.amount, amtLabel(), 'num') + '</td>' +
        '<td data-c="kind" data-label="' + esc(f.colKind) + '"><select data-k="beleg" data-i="' + i + '" data-f="kind" aria-label="' + esc(f.colKind) + '">' +
        '<option value="">–</option>' +
        '<option value="FA"' + (r.kind === 'FA' ? ' selected' : '') + '>FA</option>' +
        '<option value="PA"' + (r.kind === 'PA' ? ' selected' : '') + '>PA</option></select></td>' + rmCell('beleg', i) + '</tr>';
    }).join('');
    return headBlock(f.beTitle).replace(/<\/div>$/, curSelect() + '</div>') +
      '<h3 class="p-sec">' + esc(f.beSec) + ' <span class="norm">' + esc(f.beSecNote) + '</span></h3>' +
      '<table class="grid"><colgroup><col class="c-date"><col><col class="c-amt"><col class="c-kind"><col class="noprint c-rm"></colgroup>' +
      '<thead><tr><th>' + esc(f.colDate) + '</th><th>' + esc(f.colText) + '</th><th>' + esc(amtLabel()) + '</th><th>' + esc(f.colKind) + '</th><th class="noprint c-rm"></th></tr></thead>' +
      '<tbody>' + body + '</tbody></table>' + addBtn('beleg') +
      '<div class="p-total"><span>' + esc(f.bePay) + '</span><output id="tot"></output><span class="la"></span></div>' +
      '<div class="legend"><b>' + esc(f.legTitle) + '</b> ' +
      '<span>' + esc(f.legFA) + ': <output id="fa-sum"></output></span>' +
      '<span>' + esc(f.legPA) + ': <output id="pa-sum"></output></span></div>' +
      signBlock(true);
  }

  function bwBox(cls, label, inner) {
    return '<div class="bw-c ' + cls + '"><div class="bw-h">' + esc(label) + '</div>' + inner + '</div>';
  }
  function paperBew() {
    var f = T().f, b = state.bew, img = state.sig ? '<img src="' + esc(state.sig) + '" alt="">' : '';
    var money = function (field, label) {
      return '<div class="bw-m"><span>' + esc(label) + '</span><input type="text" class="num" inputmode="decimal" data-k="bew" data-f="' + field + '" value="' + esc(b[field]) +
        '" aria-label="' + esc(label) + '"><b>' + esc(curSym()) + '</b></div>';
    };
    var line = function (label, inner) { return '<label class="line"><span>' + esc(label) + '</span>' + inner + '</label>'; };
    var pers = state.bewp.map(function (r, i) {
      return '<tr class="r-bewp"><td data-c="text" data-label="' + esc(f.bwPers) + '">' + cell('bewp', i, 'text', 'text', r.text, f.bwPers) + '</td>' + rmCell('bewp', i) + '</tr>';
    }).join('');
    return '<h2 class="p-title">' + esc(f.bwTitle) + '</h2><p class="bw-intro">' + esc(f.bwIntro) + '</p>' +
      '<div class="p-meta">' +
      line(f.bwName, '<input type="text" id="f-name" data-k="name" autocomplete="name" value="' + esc(state.name) + '">') +
      line(f.bwTag, '<input type="date" data-k="bew" data-f="tag" value="' + esc(b.tag) + '">') +
      line(f.bwAnlass, '<input type="text" id="f-occasion" data-k="occasion" value="' + esc(state.occasion) + '">') +
      line(f.bwOrt, '<input type="text" data-k="bew" data-f="ort" value="' + esc(b.ort) + '">') +
      curSelect() + '</div>' +
      '<table class="grid"><colgroup><col><col class="noprint c-rm"></colgroup>' +
      '<thead><tr><th>' + esc(f.bwPers) + '</th><th class="noprint c-rm"></th></tr></thead><tbody>' + pers + '</tbody></table>' + addBtn('bewp') +
      '<div class="bw">' +
      bwBox('full', f.bwHoehe, '<div class="bw-money">' + money('rechnung', f.bwRech) + money('trinkgeld', f.bwTip) + '</div>') +
      '</div>' +
      '<div class="p-sign eb-sign">' +
      '<div class="sg sg-city"><div class="sg-top"><input type="text" id="f-city" data-k="city" value="' + esc(state.city) + '" aria-label="' + esc(f.eiPlace) + '"></div><div class="sg-line"></div><span>' + esc(f.eiPlace) + '</span></div>' +
      '<div class="sg sg-date"><div class="sg-top"><input type="date" id="f-date" data-k="date" value="' + esc(state.date) + '" aria-label="' + esc(f.eiDate) + '"></div><div class="sg-line"></div><span>' + esc(f.eiDate) + '</span></div>' +
      '<div class="sg sg-sig"><div class="sg-top">' + img + '</div><div class="sg-line"></div><span>' + esc(f.bwSign) + '</span></div></div>';
  }

  function bfSel(attrs, val, label) {
    var f = T().f;
    var opt = function (v, t) { return '<option value="' + v + '"' + (val === v ? ' selected' : '') + '>' + esc(t) + '</option>'; };
    return '<select ' + attrs + ' aria-label="' + esc(label) + '">' + opt('', '–') + opt('ok', f.bfOk) + opt('bad', f.bfBad) + opt('na', f.bfNa) + '</select>';
  }
  function bfInput(attrs, val, label) {
    return '<input type="text" ' + attrs + ' value="' + esc(val) + '" aria-label="' + esc(label) + '">';
  }
  function bfHead(sec) {
    var f = T().f;
    return '<h3 class="mo-bar">' + esc(sec) + '</h3>' +
      '<table class="grid bf"><colgroup><col class="bf-c1"><col class="bf-c2"><col></colgroup>' +
      '<thead><tr><th>' + esc(f.bfPoint) + '</th><th>' + esc(f.bfRes) + '</th><th>' + esc(f.bfNote) + '</th></tr></thead><tbody>';
  }
  /* Sichtprüfung: Kategorien mit festen Prüfpunkten und frei hinzufügbaren Feldern */
  function bfSicht(ai) {
    var f = T().f, r = state.bfa[ai];
    var html = bfHead(f.bfSec1);
    f.bfCats.forEach(function (cat, c) {
      var sv = r.sv[c];
      html += '<tr class="bf-cat"><td colspan="3" data-c="cat">' + esc(cat.t) + '</td></tr>';
      cat.i.forEach(function (label, n) {
        var at = 'data-k="bfsv" data-i="' + ai + '" data-c="' + c + '" data-n="' + n + '"';
        html += '<tr class="r-bf"><td class="bf-p" data-c="point">' + esc(label) + '</td>' +
          '<td data-c="res" data-label="' + esc(f.bfRes) + '">' + bfSel(at + ' data-f="res"', sv.res[n], cat.t + ' – ' + label) + '</td>' +
          '<td data-c="note" data-label="' + esc(f.bfNote) + '">' + bfInput(at + ' data-f="note"', sv.note[n], label + ': ' + f.bfNote) + '</td></tr>';
      });
      sv.x.forEach(function (x, n) {
        var at = 'data-k="bfx" data-i="' + ai + '" data-c="' + c + '" data-n="' + n + '"';
        html += '<tr class="r-bf r-bfx"><td class="bf-p bf-xl" data-c="point">' + bfInput(at + ' data-f="label"', x.label, cat.t + ': ' + f.bfXLabel) +
          '<button type="button" class="rm noprint" data-bfxrm="' + ai + ':' + c + ':' + n + '" aria-label="' + esc(T().ui.removeRow) + '">×</button></td>' +
          '<td data-c="res" data-label="' + esc(f.bfRes) + '">' + bfSel(at + ' data-f="res"', x.res, cat.t + ': ' + f.bfRes) + '</td>' +
          '<td data-c="note" data-label="' + esc(f.bfNote) + '">' + bfInput(at + ' data-f="note"', x.note, cat.t + ': ' + f.bfNote) + '</td></tr>';
      });
      html += '<tr class="bf-addrow noprint"><td colspan="3" data-c="addx"><button type="button" class="add" data-bfxadd="' + ai + ':' + c + '"' +
        (sv.x.length >= BF_MAX_X ? ' disabled' : '') + '>+ ' + esc(f.bfAddX) + ' (' + esc(cat.t) + ')</button></td></tr>';
    });
    return html + '</tbody></table>';
  }
  function bfFunktion(ai) {
    var f = T().f, r = state.bfa[ai];
    var html = bfHead(f.bfSec2);
    f.bfI2.forEach(function (label, n) {
      var at = 'data-k="bfa" data-i="' + ai + '" data-j="' + n + '"';
      html += '<tr class="r-bf"><td class="bf-p" data-c="point">' + esc(label) + '</td>' +
        '<td data-c="res" data-label="' + esc(f.bfRes) + '">' + bfSel(at + ' data-f="fres"', r.fres[n], label) + '</td>' +
        '<td data-c="note" data-label="' + esc(f.bfNote) + '">' + bfInput(at + ' data-f="fnote"', r.fnote[n], label + ': ' + f.bfNote) + '</td></tr>';
    });
    return html + '</tbody></table>';
  }
  function bfPhotos(ai) {
    var f = T().f, r = state.bfa[ai];
    var ph = r.fotos.map(function (p, j) {
      return '<div class="mo-ph"><img src="' + esc(p.src) + '" alt="' + esc(f.bfPhotos) + ' ' + (j + 1) + '">' +
        '<div class="mo-cap"><span class="mo-no">' + (j + 1) + '</span><textarea class="mo-area" data-k="bfph" data-i="' + ai + '" data-j="' + j + '" data-f="text" rows="2" spellcheck="true" lang="' + state.lang +
        '" aria-label="' + esc(f.bfPhRem + ' ' + (j + 1)) + '">' + esc(p.text) + '</textarea><div class="pt" aria-hidden="true"></div></div>' +
        '<button type="button" class="add noprint" data-bfphrm="' + ai + ':' + j + '">× ' + esc(f.bfPhRm) + '</button></div>';
    }).join('');
    return '<section class="mo-photos">' +
      '<h3 class="mo-bar' + (r.fotos.length ? '' : ' noprint') + '">' + esc(f.bfPhotos) + '</h3>' +
      '<label class="add noprint filebtn"><span>+ ' + esc(f.bfAddPhoto) + '</span><input type="file" class="bf-files" data-i="' + ai + '" accept="image/*" multiple></label>' +
      (ph ? '<div class="mo-grid">' + ph + '</div>' : '') + '</section>';
  }
  function bfBlock(ai) {
    var f = T().f, r = state.bfa[ai];
    return '<section class="bf-blk">' +
      '<div class="bf-pos"><label class="line"><span>' + esc(f.bfPos) + '</span><input type="text" data-k="bfa" data-i="' + ai + '" data-f="pos" value="' + esc(r.pos) + '"></label>' +
      '<button type="button" class="rm noprint" data-rm="bfa" data-i="' + ai + '" aria-label="' + esc(T().ui.removeRow) + '"' + (state.bfa.length <= 1 ? ' disabled' : '') + '>×</button></div>' +
      bfSicht(ai) + bfFunktion(ai) +
      '<h3 class="mo-bar">' + esc(f.bfRem) + '</h3>' + moArea('bfa', 'bem', ai, r.bem, f.bfRem, 3) +
      bfPhotos(ai) +
      '</section>';
  }
  function paperBefund() {
    var f = T().f, b = state.bf, img = state.sig ? '<img src="' + esc(state.sig) + '" alt="">' : '';
    var line = function (label, inner) { return '<label class="line"><span>' + esc(label) + '</span>' + inner + '</label>'; };
    return '<h2 class="p-title">' + esc(f.bfTitle) + '</h2>' +
      '<div class="p-meta">' +
      line(f.bfName, '<input type="text" id="f-name" data-k="name" autocomplete="name" value="' + esc(state.name) + '">') +
      line(f.occasion, '<input type="text" id="f-occasion" data-k="occasion" value="' + esc(state.occasion) + '">') +
      line(f.bfKunde, '<input type="text" data-k="bf" data-f="kunde" value="' + esc(b.kunde) + '">') +
      line(f.bfOrt, '<input type="text" data-k="bf" data-f="ort" value="' + esc(b.ort) + '">') +
      '</div>' +
      state.bfa.map(function (x, ai) { return bfBlock(ai); }).join('') +
      addBtn('bfa', f.bfAdd) +
      '<div class="p-sign eb-sign">' +
      '<div class="sg sg-city"><div class="sg-top"><input type="text" id="f-city" data-k="city" value="' + esc(state.city) + '" aria-label="' + esc(f.eiPlace) + '"></div><div class="sg-line"></div><span>' + esc(f.eiPlace) + '</span></div>' +
      '<div class="sg sg-date"><div class="sg-top"><input type="date" id="f-date" data-k="date" value="' + esc(state.date) + '" aria-label="' + esc(f.eiDate) + '"></div><div class="sg-line"></div><span>' + esc(f.eiDate) + '</span></div>' +
      '<div class="sg sg-sig"><div class="sg-top">' + img + '</div><div class="sg-line"></div><span>' + esc(f.bfSign) + '</span></div></div>';
  }

  function paperKm() {
    var f = T().f;
    var body = state.km.map(function (r, i) {
      return '<tr class="r-km"><td data-c="date" data-label="' + esc(f.colDate) + '">' + cell('km', i, 'date', 'date', r.date, f.colDate) + '</td>' +
        '<td data-c="dest" data-label="' + esc(f.kmDest) + '">' + cell('km', i, 'dest', 'text', r.dest, f.kmDest) + '</td>' +
        '<td data-c="km" data-label="' + esc(f.kmCol) + '">' + cell('km', i, 'km', 'text', r.km, f.kmCol, 'num') + '</td>' + rmCell('km', i) + '</tr>';
    }).join('');
    return headBlock(f.kmTitle) +
      '<h3 class="p-sec">' + esc(f.kmIntro) + '</h3>' +
      '<div class="plate"><div class="plate-h">' + esc(f.kmPlate) + '</div><input type="text" id="f-plate" data-k="plate" autocapitalize="characters" value="' + esc(state.plate) + '" aria-label="' + esc(f.kmPlate) + '"></div>' +
      '<table class="grid cyan gap"><colgroup><col class="c-date"><col><col class="c-km"><col class="noprint c-rm"></colgroup>' +
      '<thead><tr><th class="t-c">' + esc(f.colDate) + '</th><th>' + esc(f.kmDest) + '</th><th class="t-c">' + esc(f.kmCol) + '</th><th class="noprint c-rm"></th></tr></thead>' +
      '<tbody>' + body + '</tbody></table>' + addBtn('km') +
      '<div class="km-sums">' +
      '<div class="km-row"><span>' + esc(f.kmSum) + '</span><span></span><output class="box" id="km-sum"></output><span></span></div>' +
      '<div class="km-row"><span>' + esc(f.kmEur) + '</span><span class="rate">× ' + esc(fmtEur(KM_RATE)) + '</span><output class="eur" id="km-eur"></output><em>' + esc(f.kmLa) + '</em></div>' +
      '<div class="km-row strong"><span>' + esc(f.spTotal) + '</span><span></span><output class="eur" id="tot"></output><span></span></div>' +
      '</div>' + signBlock(true);
  }

  function paperEigen() {
    var f = T().f;
    var body = state.eigen.map(function (r, i) {
      return '<tr class="r-eigen"><td data-c="date" data-label="' + esc(f.colDate) + '">' + cell('eigen', i, 'date', 'date', r.date, f.colDate) + '</td>' +
        '<td data-c="text" data-label="' + esc(f.eiCol) + '">' + cell('eigen', i, 'text', 'text', r.text, f.eiCol) + '</td>' +
        '<td data-c="amount" data-label="' + esc(f.colAmount) + '">' + cell('eigen', i, 'amount', 'text', r.amount, f.colAmount, 'num') + '</td>' + rmCell('eigen', i) + '</tr>';
    }).join('');
    var img = state.sig ? '<img src="' + esc(state.sig) + '" alt="">' : '';
    return '<h2 class="p-title">' + esc(f.eiTitle) + '</h2>' +
      '<div class="p-meta">' +
      '<label class="line"><span>' + esc(f.name) + '</span><input type="text" id="f-name" data-k="name" autocomplete="name" value="' + esc(state.name) + '"></label>' +
      '<label class="line"><span>' + esc(f.occasion) + '</span><input type="text" id="f-occasion" data-k="occasion" value="' + esc(state.occasion) + '"></label>' +
      curSelect() +
      '</div>' +
      '<table class="grid eb"><colgroup><col class="c-date"><col><col class="c-amt"><col class="noprint c-rm"></colgroup>' +
      '<thead><tr><th>' + esc(f.colDate) + '</th><th>' + esc(f.eiCol) + '</th><th class="t-r">' + esc(curSym()) + '</th><th class="noprint c-rm"></th></tr></thead>' +
      '<tbody>' + body + '</tbody>' +
      '<tfoot><tr><td class="tl" colspan="2">' + esc(f.eiTotal) + '</td><td class="sum"><output id="tot"></output></td><td class="noprint"></td></tr></tfoot></table>' +
      addBtn('eigen') +
      '<div class="p-sign eb-sign">' +
      '<div class="sg sg-city"><div class="sg-top"><input type="text" id="f-city" data-k="city" value="' + esc(state.city) + '" aria-label="' + esc(f.eiPlace) + '"></div><div class="sg-line"></div><span>' + esc(f.eiPlace) + '</span></div>' +
      '<div class="sg sg-date"><div class="sg-top"><input type="date" id="f-date" data-k="date" value="' + esc(state.date) + '" aria-label="' + esc(f.eiDate) + '"></div><div class="sg-line"></div><span>' + esc(f.eiDate) + '</span></div>' +
      '<div class="sg sg-sig"><div class="sg-top">' + img + '</div><div class="sg-line"></div><span>' + esc(f.eiSign) + '</span></div></div>';
  }

  /* ---------- Montagebericht: Formular ---------- */
  function moLine(field, label, extra) {
    return '<label class="line"><span>' + esc(label) + '</span><input type="text" data-k="mo" data-f="' + field + '" value="' + esc(state.mo[field]) + '"' + (extra || '') + '></label>';
  }
  /* ---------- Formatierbarer Text (Fett, Kursiv, Unterstrichen, Listen) ---------- */
  var OKTAG = { B: 'b', STRONG: 'b', I: 'i', EM: 'i', U: 'u', S: 's', STRIKE: 's', DEL: 's', UL: 'ul', OL: 'ol', LI: 'li', BR: 'br', DIV: 'div', P: 'p' };
  function sanitizeHtml(html) {
    var doc = new DOMParser().parseFromString('<body>' + String(html == null ? '' : html) + '</body>', 'text/html');
    function walk(n) {
      var o = '';
      n.childNodes.forEach(function (c) {
        if (c.nodeType === 3) o += esc(c.nodeValue);
        else if (c.nodeType === 1) {
          var t = c.tagName;
          if (t === 'SCRIPT' || t === 'STYLE') return;
          var k = OKTAG[t];
          if (k === 'br') o += '<br>';
          else if (k) o += '<' + k + '>' + walk(c) + '</' + k + '>';
          else o += walk(c);
        }
      });
      return o;
    }
    return walk(doc.body).slice(0, 20000);
  }
  function htmlToText(html) {
    var doc = new DOMParser().parseFromString('<body>' + String(html || '') + '</body>', 'text/html'), out = '';
    function nl() { if (out && !/\n$/.test(out)) out += '\n'; }
    (function walk(n) {
      n.childNodes.forEach(function (c) {
        if (c.nodeType === 3) out += c.nodeValue;
        else if (c.nodeType === 1) {
          var t = c.tagName;
          if (t === 'BR') out += '\n';
          else if (t === 'LI') { nl(); out += '- '; walk(c); nl(); }
          else if (t === 'DIV' || t === 'P' || t === 'UL' || t === 'OL') { nl(); walk(c); nl(); }
          else walk(c);
        }
      });
    })(doc.body);
    return out.replace(/\n+$/, '');
  }
  function plainToHtml(t) { return esc(t).replace(/\r?\n/g, '<br>'); }
  function moRich(f, value, label) {
    var d = MO[state.lang] || MO.de;
    var btn = function (cmd, inner, name) {
      return '<button type="button" class="rtb" data-cmd="' + cmd + '" aria-label="' + esc(name) + '" title="' + esc(name) + '" aria-pressed="false">' + inner + '</button>';
    };
    return '<div class="rte-wrap"><div class="rte-bar noprint" role="toolbar" aria-label="' + esc(d.tbar) + '">' +
      btn('bold', '<b>B</b>', d.fBold) + btn('italic', '<i>I</i>', d.fItalic) + btn('underline', '<u>U</u>', d.fUnder) + btn('strikeThrough', '<s>S</s>', d.fStrike) +
      btn('insertUnorderedList', '•', d.fUl) + btn('insertOrderedList', '1.', d.fOl) + btn('removeFormat', '⌫', d.fClear) +
      '</div><div class="rte" contenteditable="true" role="textbox" aria-multiline="true" aria-label="' + esc(label) + '" data-k="mo" data-f="' + f +
      '" spellcheck="true" lang="' + state.lang + '">' + sanitizeHtml(value) + '</div><div class="pt rich" aria-hidden="true"></div></div>';
  }

  function moArea(k, f, i, value, label, rows) {
    var idx = i === null ? '' : ' data-i="' + i + '"';
    return '<textarea class="mo-area" data-k="' + k + '"' + idx + ' data-f="' + f + '" rows="' + rows + '" spellcheck="true" lang="' + state.lang +
      '" aria-label="' + esc(label) + '">' + esc(value) + '</textarea><div class="pt" aria-hidden="true"></div>';
  }
  /* Zeitraum = frühestes bis spätestes Datum der Zeittabelle */
  function zeitraumText() {
    var d = state.mrow.map(function (r) { return r.date; }).filter(function (x) { return /^\d{4}-\d{2}-\d{2}$/.test(x); }).sort();
    if (!d.length) return '';
    var fmt = function (iso) { return iso.slice(8, 10) + '.' + iso.slice(5, 7) + '.' + iso.slice(0, 4); };
    return d[0] === d[d.length - 1] ? fmt(d[0]) : fmt(d[0]) + ' – ' + fmt(d[d.length - 1]);
  }
  function paperMontage() {
    var m = state.mo, f = T().f;
    m.zeitraum = zeitraumText();
    var rows = state.mrow.map(function (r, i) {
      var ck = function (field, key, c) {
        return '<td class="ck" data-c="' + c + '" data-label="' + esc(L(key)) + '"><input type="checkbox" data-k="mrow" data-i="' + i + '" data-f="' + field + '"' +
          (r[field] ? ' checked' : '') + ' aria-label="' + esc(L(key)) + '"></td>';
      };
      return '<tr class="r-mrow">' +
        '<td data-c="date" data-label="' + esc(L('cDate')) + '">' + cell('mrow', i, 'date', 'date', r.date, L('cDate')) + '</td>' +
        '<td data-c="mname" data-label="' + esc(L('cName')) + '">' + cell('mrow', i, 'name', 'text', r.name, L('cName')) + '</td>' +
        '<td data-c="mfrom" data-label="' + esc(L('cFrom')) + '">' + cell('mrow', i, 'from', 'time', r.from, L('cFrom')) + '</td>' +
        '<td data-c="mto" data-label="' + esc(L('cTo')) + '">' + cell('mrow', i, 'to', 'time', r.to, L('cTo')) + '</td>' +
        '<td class="num" data-c="mhrs" data-label="' + esc(L('cHrs')) + '"><output data-mh="' + i + '"></output></td>' +
        ck('work', 'cWork', 'mwork') + ck('travel', 'cTravel', 'mtravel') + ck('extra', 'cExtra', 'mextra') + rmCell('mrow', i) + '</tr>';
    }).join('');
    var photos = state.mofotos.map(function (ph, i) {
      return '<div class="mo-ph"><img src="' + esc(ph.src) + '" alt="' + esc(L('photos')) + ' ' + (i + 1) + '">' +
        '<div class="mo-cap"><span class="mo-no">' + (i + 1) + '</span>' + moArea('mofotos', 'text', i, ph.text, L('photoRemark') + ' ' + (i + 1), 2) + '</div>' +
        '<button type="button" class="add noprint" data-rmphoto="' + i + '">× ' + esc(L('rmPhoto')) + '</button></div>';
    }).join('');
    var sigImg = function (d) { return d ? '<img src="' + esc(d) + '" alt="">' : ''; };
    return '<div class="mo-top"><div class="mo-main">' +
        moLine('vorgang', L('vorgang')) +
        '<h2 class="p-title mo-title">' + esc(moMode() === 'bi' ? MO.de.title + ' / ' + MO.en.title : MO[moMode()].title) + '</h2>' +
        moLine('kunde', L('kunde') + ':', ' autocomplete="off"') + moLine('ort', L('ort') + ':', ' autocomplete="off"') +
        moLine('schiff', L('schiff') + ':') + moLine('zeitraum', L('zeitraum') + ':', ' readonly id="mo-zeitraum" tabindex="-1"') +
      '</div></div>' +
      '<table class="grid mo"><colgroup><col class="mc-date"><col class="mc-name"><col class="mc-t"><col class="mc-t"><col class="mc-s"><col class="mc-h"><col class="mc-h"><col class="mc-h"><col class="noprint c-rm"></colgroup>' +
      '<thead><tr><th>' + esc(L('cDate')) + '</th><th>' + esc(L('cName')) + '</th><th>' + esc(L('cFrom')) + '</th><th>' + esc(L('cTo')) + '</th><th>' + esc(L('cHrs')) + '</th><th>' + esc(L('cWork')) + '</th><th>' + esc(L('cTravel')) + '</th><th>' + esc(L('cExtra')) +
      '</th><th class="noprint c-rm"></th></tr></thead><tbody>' + rows + '</tbody></table>' + addBtn('mrow') +
      '<h3 class="mo-bar">' + esc(L('remarks')) + '</h3>' + moRich('bemerkung', m.bemerkung, L('remarks')) +
      '<h3 class="mo-bar">' + esc(L('activities')) + '</h3>' + moRich('arbeiten', m.arbeiten, L('activities')) +
      legalHtml() +
      '<div class="mo-sign">' +
        '<div class="sg"><div class="sg-top">' + sigImg(state.sig) + '</div><div class="sg-line"></div><span>' + esc(L('sigTech')) + '</span></div>' +
        '<div class="sg"><div class="sg-top"><input type="date" id="f-date" data-k="date" value="' + esc(state.date) + '" aria-label="' + esc(L('date')) + '"></div><div class="sg-line"></div><span>' + esc(L('date')) + '</span></div>' +
        '<div class="sg"><div class="sg-top">' + sigImg(state.sigCust) + '</div><div class="sg-line"></div><span>' + esc(L('sigClient')) + '</span></div>' +
      '</div>' +
      '<section class="mo-photos' + (state.mofotos.length ? ' has' : '') + '">' +
        '<h3 class="mo-bar' + (state.mofotos.length ? '' : ' noprint') + '">' + esc(L('photos')) + '</h3>' +
        '<label class="add noprint filebtn"><span>+ ' + esc(L('addPhoto')) + '</span><input type="file" id="mo-files" accept="image/*" multiple></label>' +
        (photos ? '<div class="mo-grid">' + photos + '</div>' : '') +
      '</section>';
  }

  /* Textfelder werden im Druck als Text ausgegeben, damit nichts abgeschnitten wird. */
  function syncPrintText() {
    paperEl.querySelectorAll('textarea').forEach(function (t) {
      var d = t.nextElementSibling;
      if (d && d.classList.contains('pt')) d.textContent = t.value;
    });
    paperEl.querySelectorAll('.rte').forEach(function (r) {
      var d = r.nextElementSibling;
      if (d && d.classList.contains('pt')) d.innerHTML = sanitizeHtml(r.innerHTML);
    });
  }

  function shrink(file) {
    return new Promise(function (resolve) {
      var fr = new FileReader();
      fr.onerror = function () { resolve(null); };
      fr.onload = function () {
        var img = new Image();
        img.onerror = function () { resolve(null); };
        img.onload = function () {
          var k = Math.min(1, PHOTO_PX / Math.max(img.width, img.height));
          var c = document.createElement('canvas');
          c.width = Math.max(1, Math.round(img.width * k));
          c.height = Math.max(1, Math.round(img.height * k));
          c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
          resolve(c.toDataURL('image/jpeg', 0.8));
        };
        img.src = String(fr.result);
      };
      fr.readAsDataURL(file);
    });
  }
  function addBfPhotos(ai, list) {
    var ui = T().ui, r = state.bfa[ai];
    var files = Array.prototype.slice.call(list || []).filter(function (x) { return /^image\//.test(x.type); });
    if (!files.length || !r) return;
    var total = state.bfa.reduce(function (n, x) { return n + x.fotos.length; }, 0);
    var room = Math.min(BF_PH - r.fotos.length, BF_PH_ALL - total);
    if (files.length > room) { setStatus(ui.bfPhMax, false); files = files.slice(0, Math.max(0, room)); }
    if (!files.length) return;
    setStatus(ui.photosBusy, true);
    Promise.all(files.map(shrink)).then(function (res) {
      var n = 0;
      res.forEach(function (src) { if (src) { r.fotos.push({ src: src, text: '' }); n++; } });
      renderPaper();
      setStatus(ui.photosOk + n, true);
    });
  }
  function addPhotos(list) {
    var ui = T().ui;
    var files = Array.prototype.slice.call(list || []).filter(function (x) { return /^image\//.test(x.type); });
    if (!files.length) return;
    var room = MAX_PHOTOS - state.mofotos.length;
    if (files.length > room) { setStatus(ui.photosMax, false); files = files.slice(0, Math.max(0, room)); }
    if (!files.length) return;
    setStatus(ui.photosBusy, true);
    Promise.all(files.map(shrink)).then(function (res) {
      var n = 0;
      res.forEach(function (src) { if (src) { state.mofotos.push({ src: src, text: '' }); n++; } });
      renderPaper();
      setStatus(ui.photosOk + n, true);
    });
  }

  function renderPaper() {
    var build = { spesen: paperSpesen, beleg: paperBeleg, km: paperKm, eigen: paperEigen, bew: paperBew, befund: paperBefund, montage: paperMontage };
    paperEl.innerHTML = '<div class="p-logo"><img src="' + LOGO + '" alt="LETHE exterior doors"></div>' + build[state.type]();
    syncPrintText();
    calc();
  }

  /* ---------- Berechnung ---------- */
  function calc() {
    if (state.type === 'spesen') {
      var s1 = 0;
      state.meal.forEach(function (r, i) {
        var o = paperEl.querySelector('[data-amt="' + i + '"]');
        var a = mealAmount(r);
        if (a !== null) s1 += a;
        if (o) o.textContent = a === null ? '' : fmtEur(a);
      });
      s1 = Math.round(s1 * 100) / 100;
      var nd = document.getElementById('need-dest');
      if (nd) nd.hidden = !!state.dest;
      var s2 = sum(state.other, 'amount');
      setOut('sum-meal', fmtEur(s1));
      setOut('tot', fmtEur(Math.round((s1 + s2) * 100) / 100));
    } else if (state.type === 'beleg') {
      var fa = 0, pa = 0;
      state.beleg.forEach(function (r) {
        if (r.kind === 'FA') fa += parseNum(r.amount);
        else if (r.kind === 'PA') pa += parseNum(r.amount);
      });
      setOut('tot', fmtMoney(Math.round(pa * 100) / 100));
      setOut('fa-sum', fmtMoney(Math.round(fa * 100) / 100));
      setOut('pa-sum', fmtMoney(Math.round(pa * 100) / 100));
    } else if (state.type === 'eigen') {
      setOut('tot', fmtMoney(sum(state.eigen, 'amount')));
    } else if (state.type === 'montage') {
      state.mrow.forEach(function (r, i) {
        var o = paperEl.querySelector('[data-mh="' + i + '"]');
        var h = netHours(r.from, r.to);
        if (o) o.textContent = h === '' ? '' : fmtNum(h, 2);
      });
    } else if (state.type === 'km') {
      var km = sum(state.km, 'km');
      var eur = Math.round(km * KM_RATE * 100) / 100;
      setOut('km-sum', fmtNum(km, 1) + ' ' + T().f.kmUnit);
      setOut('km-eur', fmtEur(eur));
      setOut('tot', fmtEur(eur));
    }
  }

  /* ---------- Auswahl und Texte ---------- */
  function renderChoices() {
    var ui = T().ui;
    $('#choice-lang').innerHTML = Object.keys(LANG_NAMES).map(function (l) {
      return '<label><input type="radio" name="lang" value="' + l + '"' + (state.lang === l ? ' checked' : '') +
        '><span class="opt">' + esc(LANG_NAMES[l]) + '</span></label>';
    }).join('');
    $('#choice-type').innerHTML = TYPES.map(function (t) {
      var orig = I18N.de.ui.t[t];
      var sub = state.lang !== 'de' ? '<small>' + esc(orig) + '</small>' : '';
      return '<label><input type="radio" name="type" value="' + t + '"' + (state.type === t ? ' checked' : '') +
        '><span class="opt">' + esc(ui.t[t]) + sub + '</span></label>';
    }).join('');
  }
  function applyChrome() {
    var ui = T().ui;
    document.documentElement.lang = state.lang;
    document.title = ui.appTitle;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (ui[key] != null) el.textContent = ui[key];
    });
    var mont = state.type === 'montage';
    $('#pad').setAttribute('aria-label', mont ? ui.fSigTech : ui.fSignature);
    $('#pad2').setAttribute('aria-label', ui.fSigClient);
    $('#client-sign').hidden = !mont;
    var fn = $('#foot-note');
    fn.hidden = !mont;
    fn.textContent = ui.footNote;
    $('#lab-pad1').hidden = !mont;
    $('#lab-pad1').textContent = ui.padTech;
    $('#lab-pad2').textContent = ui.padClient;
    $('#clear-sig2').textContent = ui.clear;
  }

  /* ---------- Prüfung vor dem Sichern ---------- */
  function updateStatus() {
    var ui = T().ui, miss = [];
    if (state.type === 'montage') {
      if (!state.mo.kunde.trim()) miss.push(ui.fCustomer);
      if (!state.sig) miss.push(ui.fSigTech);
    } else {
      if (!state.name.trim()) miss.push(ui.fName);
      if (!state.occasion.trim()) miss.push(ui.fOccasion);
      if (!state.sig) miss.push(state.type === 'bew' ? T().f.bwSign : state.type === 'befund' ? T().f.bfSign : ui.fSignature);
    }
    $('#btn-pdf').disabled = miss.length > 0;
    $('#btn-json').disabled = miss.length > 0;
    var st = $('#status');
    st.className = 'status' + (miss.length ? '' : ' ok');
    st.textContent = miss.length ? ui.missing + miss.join(', ') : (dl ? ui.readyFile : ui.ready);
  }
  function setStatus(text, ok) {
    var st = $('#status');
    st.className = 'status' + (ok ? ' ok' : '');
    st.textContent = text;
  }

  function renderAll() {
    renderChoices();
    applyChrome();
    renderPaper();
    updateStatus();
  }

  /* ---------- Rechtschreib- und Satzprüfung (läuft vollständig auf dem Gerät) ---------- */
  var TYPO = {
    de: { standart: 'Standard', garnicht: 'gar nicht', vieleicht: 'vielleicht', villeicht: 'vielleicht', nähmlich: 'nämlich', desshalb: 'deshalb', obwol: 'obwohl',
      seperat: 'separat', aluminum: 'Aluminium', dannach: 'danach', entgültig: 'endgültig', gewehrleistung: 'Gewährleistung', regenrine: 'Regenrinne',
      abgedichted: 'abgedichtet', montirt: 'montiert', terasse: 'Terrasse', terassen: 'Terrassen', terassendach: 'Terrassendach', terassenüberdachung: 'Terrassenüberdachung',
      verschidene: 'verschiedene', ausgefürt: 'ausgeführt', durchgefürt: 'durchgeführt', fertiggestelt: 'fertiggestellt', defeckt: 'defekt', reklamazion: 'Reklamation',
      aufmas: 'Aufmaß', wiederspruch: 'Widerspruch', morgends: 'morgens', abens: 'abends', bischen: 'bisschen', nähmlichen: 'nämlichen', lehrer: 'Lehrer' },
    en: { recieve: 'receive', recieved: 'received', seperate: 'separate', occured: 'occurred', untill: 'until', definately: 'definitely', alot: 'a lot', teh: 'the',
      adress: 'address', sucessful: 'successful', instaled: 'installed', instalation: 'installation', mesurement: 'measurement', alluminium: 'aluminium',
      dont: "don't", cant: "can't", wich: 'which', thier: 'their', beleive: 'believe', recomend: 'recommend', completly: 'completely', finised: 'finished', finnished: 'finished' }
  };
  delete TYPO.de.lehrer;
  var ABBR = /^(z|b|d|h|u|a|o|v|s|e|g|i|m|ca|bzw|usw|ggf|inkl|zzgl|evtl|nr|tel|str|vgl|etc|max|min|mm|cm|km|dr|prof|sog|bspw|ff|fa|mo|di|mi|do|fr|sa|so|vs|no|approx|incl|pcs|dept)$/i;
  var FIXABLE = { mDouble: 1, mSpace2: 1, mSpaceBefore: 1, mSpaceAfter: 1, mCapital: 1, mTypo: 1 };
  var CONJ = /^(und|oder|sowie|sondern|aber|doch|bzw|auch|nur|nicht|schon|noch|selbst|gerade|vor|nach|mit|ohne|bis|seit|von)$/i;

  function matchCase(orig, rep) {
    var up = orig.charAt(0) !== orig.charAt(0).toLowerCase();
    if (rep.charAt(0) !== rep.charAt(0).toLowerCase()) return rep;
    return up ? rep.charAt(0).toUpperCase() + rep.slice(1) : rep;
  }
  function typoOf(word, lang) {
    var map = TYPO[lang];
    if (!map) return null;
    var low = word.toLowerCase();
    return Object.prototype.hasOwnProperty.call(map, low) ? matchCase(word, map[low]) : null;
  }
  function isAbbr(tok) {
    var t = tok.replace(/[.!?]+$/, '').replace(/^[("„“‚'\[]+/, '');
    return /\./.test(t) || /^\d+$/.test(t) || t.length <= 2 || ABBR.test(t);
  }
  function ctxOf(line, idx, len) {
    var a = Math.max(0, idx - 14), b = Math.min(line.length, idx + len + 14);
    return (a > 0 ? '…' : '') + line.slice(a, b) + (b < line.length ? '…' : '');
  }

  function scanText(text, lang) {
    var out = [], lines = String(text || '').split(/\r?\n/), prevEnd = true, m;
    var add = function (code, ctx, a, b) { out.push({ code: code, ctx: ctx, a: a, b: b }); };
    lines.forEach(function (raw) {
      var ln = raw;
      if (!ln.trim()) { prevEnd = true; return; }
      var listed = /^\s*(?:[-–•*]|\d+[.)])\s+/.test(ln);
      var body = ln.replace(/^\s*(?:[-–•*]|\d+[.)])\s+/, '');
      // doppelte Wörter
      var re = /(^|[^\p{L}\d'’])(\p{L}{2,})[ \t]+\2(?![\p{L}\d])/giu;
      while ((m = re.exec(ln))) {
        if (lang === 'en' && /^(that|had)$/i.test(m[2])) continue;
        add('mDouble', ctxOf(ln, m.index, m[0].length), m[2]);
      }
      if (/\S[ \t]{2,}\S/.test(body)) add('mSpace2', ctxOf(ln, ln.search(/\S[ \t]{2,}\S/), 4));
      if ((m = /[\p{L}\d][ \t]+[,;:!?]/u.exec(ln))) add('mSpaceBefore', ctxOf(ln, m.index, m[0].length));
      if ((m = /[\p{L}\d][ \t]+\.(?=\s|$)/u.exec(ln))) add('mSpaceBefore', ctxOf(ln, m.index, m[0].length));
      if ((m = /[,;!?](?=\p{L})/u.exec(ln)) || (m = /\p{Ll}{3,}\.(?=\p{Lu})/u.exec(ln))) add('mSpaceAfter', ctxOf(ln, m.index, m[0].length));
      if ((m = /([,;:])\1+|[!?]{2,}|(?<!\.)\.\.(?!\.)|\.{4,}|,\./.exec(ln))) add('mPunct', ctxOf(ln, m.index, m[0].length));
      var open = (ln.match(/\(/g) || []).length - (ln.match(/\)/g) || []).length;
      var q = (ln.match(/["„“]/g) || []).length;
      if (open !== 0 || (q % 2 === 1)) add('mBracket', ctxOf(ln, 0, Math.min(ln.length, 28)));
      // Satzanfang
      var cap = false;
      if (/^\p{Ll}/u.test(body) && (prevEnd || listed) && !isAbbr(body.split(/\s+/)[0])) { cap = true; add('mCapital', ctxOf(ln, ln.indexOf(body), Math.min(body.length, 20))); }
      var toks = body.split(/(\s+)/);
      for (var i = 0; i + 2 < toks.length; i += 2) {
        var w = toks[i], nx = toks[i + 2];
        if (/[.!?]$/.test(w) && /^\p{Ll}/u.test(nx) && !isAbbr(w)) add('mCapital', w + ' ' + nx);
      }
      // Wörter: Tippfehler, englisches „i“
      var wr = /\p{L}+/gu;
      while ((m = wr.exec(ln))) {
        var fixd = typoOf(m[0], lang);
        if (fixd) add('mTypo', ctxOf(ln, m.index, m[0].length), m[0], fixd);
        if (lang === 'en' && m[0] === 'i' && ln.charAt(m.index - 1) !== "'" && !/\d/.test(ln.charAt(m.index - 1) + ln.charAt(m.index + 1))) add('mI', ctxOf(ln, m.index, 1));
      }
      // Komma vor Nebensatz (Deutsch)
      if (lang === 'de') {
        var cr = /(^|[^,\s])\s+(dass|weil|obwohl|sodass)\b/giu;
        while ((m = cr.exec(ln))) {
          var before = (ln.slice(0, m.index + m[1].length).match(/\p{L}+$/u) || [''])[0];
          if (m[1] && !CONJ.test(before)) add('mComma', ctxOf(ln, m.index, m[0].length), m[2]);
        }
      }
      // Satzschluss und Länge
      var words = body.trim().split(/\s+/).length;
      if (words >= 6 && !/[.!?:;)"“]$/.test(body.trim())) add('mNoEnd', ctxOf(ln, Math.max(0, ln.length - 24), 24));
      body.split(/(?<=[.!?])\s+/).forEach(function (sn) { if (sn.trim().split(/\s+/).length > 40) add('mLong', sn.slice(0, 40) + '…'); });
      prevEnd = /[.!?:;]$/.test(body.trim());
    });
    return out;
  }

  function fixText(text, lang, ctx) {
    var lines = String(text || '').split(/\r?\n/), prevEnd = ctx ? ctx.prevEnd : true;
    var res = lines.map(function (ln) {
      if (!ln.trim()) { prevEnd = true; return ln; }
      var lead = (/^\s*(?:[-–•*]|\d+[.)])\s+/.exec(ln) || [''])[0];
      var body = ln.slice(lead.length);
      body = body.replace(/[ \t]+$/g, '').replace(/(\S)[ \t]{2,}(?=\S)/g, '$1 ');
      body = body.replace(/([\p{L}\d])[ \t]+([,;:!?])/gu, '$1$2').replace(/([\p{L}\d])[ \t]+\.(?=\s|$)/gu, '$1.');
      body = body.replace(/([,;!?])(?=\p{L})/gu, '$1 ').replace(/(\p{Ll}{3,})\.(?=\p{Lu})/gu, '$1. ');
      body = body.replace(/(^|[^\p{L}\d'’])(\p{L}{2,})([ \t]+)\2(?![\p{L}\d])/giu, function (all, pre, w) {
        return lang === 'en' && /^(that|had)$/i.test(w) ? all : pre + w;
      });
      body = body.replace(/\p{L}+/gu, function (w) { return typoOf(w, lang) || w; });
      var toks = body.split(/(\s+)/);
      if (toks.length && /^\p{Ll}/u.test(toks[0]) && (prevEnd || lead) && !isAbbr(toks[0])) toks[0] = toks[0].charAt(0).toUpperCase() + toks[0].slice(1);
      for (var i = 0; i + 2 < toks.length; i += 2) {
        if (/[.!?]$/.test(toks[i]) && /^\p{Ll}/u.test(toks[i + 2]) && !isAbbr(toks[i])) toks[i + 2] = toks[i + 2].charAt(0).toUpperCase() + toks[i + 2].slice(1);
      }
      body = toks.join('');
      prevEnd = /[.!?:;]$/.test(body.trim());
      return lead + body;
    });
    if (ctx) ctx.prevEnd = prevEnd;
    return res.join('\n');
  }
  function fixHtml(html, lang) {
    var doc = new DOMParser().parseFromString('<body>' + sanitizeHtml(html) + '</body>', 'text/html'), ctx = { prevEnd: true };
    (function walk(n) {
      n.childNodes.forEach(function (c) {
        if (c.nodeType === 3) {
          var m = /^(\s*)([\s\S]*?)(\s*)$/.exec(c.nodeValue);
          if (m[2]) c.nodeValue = m[1] + fixText(m[2], lang, ctx) + m[3];
        } else if (c.nodeType === 1) { if (c.tagName === 'LI') ctx.prevEnd = true; walk(c); }
      });
    })(doc.body);
    return sanitizeHtml(doc.body.innerHTML);
  }

  function checkFields() {
    var list = [];
    function rich(label, key) {
      return { label: label, text: function () { return htmlToText(state.mo[key]); }, fixIt: function (lang) { state.mo[key] = fixHtml(state.mo[key], lang); } };
    }
    list.push(rich(L('activities'), 'arbeiten'));
    list.push(rich(L('remarks'), 'bemerkung'));
    state.mofotos.forEach(function (ph, i) {
      list.push({ label: L('photos') + ' ' + (i + 1), text: function () { return ph.text; }, fixIt: function (lang) { ph.text = fixText(ph.text, lang); } });
    });
    return list;
  }
  var CHECK_LIMIT = 40;
  function collectFindings() {
    var lang = state.lang, all = [];
    checkFields().forEach(function (fl) {
      scanText(fl.text(), lang).forEach(function (x) { x.label = fl.label; all.push(x); });
    });
    return all;
  }
  function fillMsg(x) {
    var ui = T().ui, t = ui[x.code] || x.code;
    return t.replace('%1', x.a == null ? '' : x.a).replace('%2', x.b == null ? '' : x.b);
  }

  /* ---------- Export-Dialog ---------- */
  var exSel = 'de', exNotice = '';
  function dialogHtml() {
    var ui = T().ui, fnd = collectFindings(), fixable = fnd.filter(function (x) { return FIXABLE[x.code]; }).length;
    var mont = state.type === 'montage';
    var h = '<h2 id="dlg-title">' + esc(ui.exTitle) + '</h2>' + (mont ? '<h3>' + esc(ui.exCheckH) + '</h3>' : '');
    if (exNotice) h += '<p class="status ok">' + esc(exNotice) + '</p>';
    if (!mont) { /* keine Freitextfelder: keine Prüfung nötig */ }
    else if (!fnd.length) h += '<p class="status ok">' + esc(ui.exNone) + '</p>';
    else {
      h += '<p class="status">' + esc(ui.exFound + fnd.length) + '</p><ul class="fl">' +
        fnd.slice(0, CHECK_LIMIT).map(function (x) {
          return '<li><b>' + esc(x.label) + ':</b> ' + esc(fillMsg(x)) + (x.ctx ? ' <q>' + esc(x.ctx) + '</q>' : '') + '</li>';
        }).join('') + '</ul>' + (fnd.length > CHECK_LIMIT ? '<p class="hint">' + esc(ui.exMore) + '</p>' : '');
      if (fixable) h += '<p><button type="button" class="btn" data-dact="fix">' + esc(ui.exFix) + ' (' + fixable + ')</button></p>';
    }
    h += (mont ? '<p class="hint">' + esc(ui.exSpell) + '</p>' : '') + '<h3>' + esc(ui.exLangH) + '</h3><div class="seg" role="radiogroup" aria-label="' + esc(ui.exLangH) + '">' +
      [['de', 'exDe'], ['en', 'exEn'], ['bi', 'exBi']].filter(function (o) { return mont || o[0] !== 'bi'; }).map(function (o) {
        return '<label><input type="radio" name="exlang" value="' + o[0] + '"' + (exSel === o[0] ? ' checked' : '') + '><span class="opt">' + esc(ui[o[1]]) + '</span></label>';
      }).join('') + '</div><p class="hint">' + esc(ui.exNote) + '</p>' +
      '<div class="row"><button type="button" class="btn" data-dact="back">' + esc(ui.exBack) + '</button>' +
      '<button type="button" class="btn primary" data-dact="go">' + esc(ui.exGo) + '</button></div>';
    return h;
  }
  function openExport() {
    exSel = state.lang === 'en' ? 'en' : 'de';
    exNotice = '';
    var dlg = $('#dlg');
    $('#dlg-body').innerHTML = dialogHtml();
    if (typeof dlg.showModal === 'function') { if (!dlg.open) dlg.showModal(); } else dlg.setAttribute('open', '');
  }
  function closeDialog() {
    var dlg = $('#dlg');
    if (typeof dlg.close === 'function') dlg.close(); else dlg.removeAttribute('open');
  }
  $('#dlg').addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-dact]');
    if (!b) return;
    var a = b.getAttribute('data-dact');
    if (a === 'back') closeDialog();
    else if (a === 'go') { closeDialog(); doExport(exSel); }
    else if (a === 'fix') {
      var n = 0, lang = state.lang;
      checkFields().forEach(function (fl) {
        var before = scanText(fl.text(), lang).filter(function (x) { return FIXABLE[x.code]; }).length;
        fl.fixIt(lang);
        var after = scanText(fl.text(), lang).filter(function (x) { return FIXABLE[x.code]; }).length;
        n += Math.max(0, before - after);
      });
      exNotice = T().ui.exFixed + n;
      renderPaper();
      $('#dlg-body').innerHTML = dialogHtml();
    }
  });
  $('#dlg').addEventListener('change', function (e) {
    if (e.target.name === 'exlang') exSel = e.target.value;
  });

  /* ---------- Ereignisse ---------- */
  paperEl.addEventListener('input', function (e) {
    var el = e.target, k = el.dataset.k;
    if (!k) return;
    var v = el.value;
    if (el.type === 'checkbox' && k !== 'mo') v = el.checked ? '1' : '';
    if (el.classList && el.classList.contains('rte')) {
      v = sanitizeHtml(el.innerHTML);
      if (!htmlToText(v).trim()) v = '';
    }
    if (k === 'bfsv') state.bfa[+el.dataset.i].sv[+el.dataset.c][el.dataset.f][+el.dataset.n] = v;
    else if (k === 'bfx') state.bfa[+el.dataset.i].sv[+el.dataset.c].x[+el.dataset.n][el.dataset.f] = v;
    else if (k === 'bfph') state.bfa[+el.dataset.i].fotos[+el.dataset.j].text = v;
    else if (el.dataset.j !== undefined) state[k][+el.dataset.i][el.dataset.f][+el.dataset.j] = v;
    else if (el.dataset.i !== undefined) state[k][+el.dataset.i][el.dataset.f] = v;
    else if (k === 'bew') state.bew[el.dataset.f] = v;
    else if (k === 'bf') state.bf[el.dataset.f] = v;
    else if (k === 'cur') { state.cur[el.dataset.t] = v === 'USD' ? 'USD' : 'EUR'; renderPaper(); updateStatus(); return; }
    else if (k === 'mo') state.mo[el.dataset.f] = el.type === 'checkbox' ? el.checked : v;
    else state[k] = v;
    if (k === 'dest') updateRates();
    if (k === 'mrow' && el.dataset.f === 'date' && state.type === 'montage') {
      state.mo.zeitraum = zeitraumText();
      var zr = document.getElementById('mo-zeitraum');
      if (zr) zr.value = state.mo.zeitraum;
    }
    calc();
    updateStatus();
  });
  paperEl.addEventListener('click', function (e) {
    var btn = e.target.closest('button');
    if (!btn) return;
    var add = btn.getAttribute('data-add'), rm = btn.getAttribute('data-rm'), rp = btn.getAttribute('data-rmphoto');
    var bxa = btn.getAttribute('data-bfxadd'), bxr = btn.getAttribute('data-bfxrm'), bpr = btn.getAttribute('data-bfphrm');
    if (bxa !== null) {
      var pa = bxa.split(':').map(Number), xs = state.bfa[pa[0]].sv[pa[1]].x;
      if (xs.length < BF_MAX_X) { xs.push({ label: '', res: '', note: '' }); renderPaper(); }
    } else if (bxr !== null) {
      var pr = bxr.split(':').map(Number);
      state.bfa[pr[0]].sv[pr[1]].x.splice(pr[2], 1);
      renderPaper();
    } else if (bpr !== null) {
      var pp = bpr.split(':').map(Number);
      state.bfa[pp[0]].fotos.splice(pp[1], 1);
      renderPaper();
    } else if (rp !== null) {
      state.mofotos.splice(+rp, 1);
      renderPaper();
    } else if (add && state[add].length < LIMITS[add]) {
      state[add].push(BLANK[add]());
      renderPaper();
    } else if (rm && state[rm].length > 1) {
      state[rm].splice(+btn.getAttribute('data-i'), 1);
      renderPaper();
    }
  });
  paperEl.addEventListener('mousedown', function (e) {
    if (e.target.closest && e.target.closest('.rtb')) e.preventDefault();
  });
  paperEl.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.rtb');
    if (!b) return;
    var ed = b.closest('.rte-wrap').querySelector('.rte');
    if (document.activeElement !== ed) ed.focus();
    try { document.execCommand('styleWithCSS', false, false); } catch (x) { /* ältere Browser */ }
    document.execCommand(b.getAttribute('data-cmd'), false, null);
    ed.dispatchEvent(new Event('input', { bubbles: true }));
    updateToolbar();
  });
  paperEl.addEventListener('paste', function (e) {
    var ed = e.target.closest && e.target.closest('.rte');
    if (!ed) return;
    e.preventDefault();
    /* Eingefügt wird nur reiner Text. Fremde Formatierung (Word, Webseiten) wird nicht übernommen. */
    var cd = e.clipboardData || window.clipboardData, txt = cd ? cd.getData('text/plain') : '';
    if (txt) document.execCommand('insertText', false, txt);
  });
  function updateToolbar() {
    var ed = document.activeElement && document.activeElement.closest ? document.activeElement.closest('.rte') : null;
    paperEl.querySelectorAll('.rtb').forEach(function (b) {
      var on = false;
      if (ed && ed.parentNode === b.closest('.rte-wrap')) {
        try { on = /^(bold|italic|underline|strikeThrough|insertUnorderedList|insertOrderedList)$/.test(b.getAttribute('data-cmd')) && document.queryCommandState(b.getAttribute('data-cmd')); } catch (x) { on = false; }
      }
      b.classList.toggle('on', !!on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }
  document.addEventListener('selectionchange', updateToolbar);
  paperEl.addEventListener('change', function (e) {
    if (e.target.id === 'mo-files') { addPhotos(e.target.files); e.target.value = ''; }
    if (e.target.classList && e.target.classList.contains('bf-files')) { addBfPhotos(+e.target.dataset.i, e.target.files); e.target.value = ''; }
  });
  $('#choice-lang').addEventListener('change', function (e) {
    if (LANG_NAMES[e.target.value]) { state.lang = e.target.value; renderAll(); }
  });
  $('#choice-type').addEventListener('change', function (e) {
    if (TYPES.indexOf(e.target.value) > -1) { state.type = e.target.value; renderAll(); }
  });

  /* ---------- Unterschrift ---------- */
  function makePad(canvas, key, clearBtn) {
    var c = canvas.getContext('2d');
    c.lineWidth = 5; c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = '#111';
    var drawing = false, last = null, moved = false;
    function pos(e) {
      var r = canvas.getBoundingClientRect();
      return { x: (e.clientX - r.left) * canvas.width / r.width, y: (e.clientY - r.top) * canvas.height / r.height };
    }
    canvas.addEventListener('pointerdown', function (e) {
      drawing = true; moved = false; last = pos(e);
      canvas.setPointerCapture(e.pointerId);
      e.preventDefault();
    });
    canvas.addEventListener('pointermove', function (e) {
      if (!drawing) return;
      var q = pos(e);
      c.beginPath(); c.moveTo(last.x, last.y); c.lineTo(q.x, q.y); c.stroke();
      last = q; moved = true;
    });
    function end() {
      if (!drawing) return;
      drawing = false;
      if (moved) {
        state[key] = canvas.toDataURL('image/png');
        renderPaper();
        updateStatus();
      }
    }
    canvas.addEventListener('pointerup', end);
    canvas.addEventListener('pointercancel', end);
    clearBtn.addEventListener('click', function () {
      c.clearRect(0, 0, canvas.width, canvas.height);
      state[key] = null;
      renderPaper();
      updateStatus();
    });
    return {
      redraw: function () {
        c.clearRect(0, 0, canvas.width, canvas.height);
        if (!state[key]) return;
        var img = new Image();
        img.onload = function () { c.drawImage(img, 0, 0, canvas.width, canvas.height); };
        img.src = state[key];
      }
    };
  }
  var pad1 = makePad($('#pad'), 'sig', $('#clear-sig'));
  var pad2 = makePad($('#pad2'), 'sigCust', $('#clear-sig2'));
  function drawSigFromState() { pad1.redraw(); pad2.redraw(); }

  /* ---------- Sichern: PDF-Auszug (Druckdialog) und Datei ---------- */
  function slug(s) {
    return s.trim().replace(/[^\p{L}\p{N}-]+/gu, '_').replace(/^_+|_+$/g, '').slice(0, 40);
  }
  function fileBase() {
    if (state.type === 'montage') {
      /* Vorgang_Kunde_Projekt-Schiff_Datum */
      var mp = [slug(state.mo.vorgang), slug(state.mo.kunde), slug(state.mo.schiff), state.date || localToday()].filter(Boolean);
      if (mp.length === 1) mp.unshift(FILE_NAMES.montage);
      return mp.join('_');
    }
    var parts = [FILE_NAMES[state.type]];
    var n = slug(state.name);
    if (n) parts.push(n);
    parts.push(state.date || localToday());
    return parts.join('_');
  }

  function saveViaCapability(filename, data) {
    dl.save({ filename: filename, data: data }).then(function () {
      setStatus(T().ui.saved, true);
    }).catch(function (err) {
      if (err && err.code === 'declined') return;
      setStatus(T().ui.saveErr, false);
    });
  }

  /* Eigenständige HTML-Datei mit dem ausgefüllten Formular, die sich im Browser als PDF drucken lässt. */
  function printReadyHtml() {
    var live = paperEl.querySelectorAll('input');
    var copy = paperEl.cloneNode(true);
    copy.querySelectorAll('input').forEach(function (inp, i) {
      var src = live[i];
      if (inp.type === 'radio' || inp.type === 'checkbox') {
        if (src.checked) inp.setAttribute('checked', ''); else inp.removeAttribute('checked');
      } else {
        inp.setAttribute('value', src.value);
      }
    });
    var liveSel = paperEl.querySelectorAll('select');
    copy.querySelectorAll('select').forEach(function (sel, i) {
      Array.prototype.forEach.call(sel.options, function (o) {
        if (o.value === liveSel[i].value) o.setAttribute('selected', ''); else o.removeAttribute('selected');
      });
    });
    markEmpty(copy);
    copy.querySelectorAll('.noprint').forEach(function (n) { n.remove(); });
    var css = Array.prototype.map.call(document.querySelectorAll('style'), function (s) { return s.textContent; }).join('\n');
    return '<!doctype html><html lang="' + state.lang + '"><head><meta charset="utf-8">' +
      '<meta name="viewport" content="width=device-width, initial-scale=1"><title>' + esc(fileBase()) + '</title>' +
      '<style>' + css + '</style></head><body><main class="app"><section class="step"><div class="paper-scroll">' +
      copy.outerHTML + '</div></section></main></body></html>';
  }

  /* Leere Datums- und Zeitfelder sollen im Ausdruck keine Platzhalter zeigen. */
  function markEmpty(root) {
    root.querySelectorAll('input[type=date], input[type=time]').forEach(function (inp) {
      if (inp.value === '') inp.setAttribute('data-empty', ''); else inp.removeAttribute('data-empty');
    });
  }
  window.addEventListener('beforeprint', function () { markEmpty(paperEl); syncPrintText(); });

  /* Montagebericht: Beschriftungen in der Exportsprache ausgeben (de, en oder bi), danach zurück zur Oberflächensprache. */
  function doExport(mode) {
    var prevLang = state.lang;
    exportMode = mode;
    if (mode === 'de' || mode === 'en') state.lang = mode;
    renderPaper();
    var prev = document.title;
    document.title = fileBase();
    var done = function () { exportMode = null; state.lang = prevLang; document.title = prev; renderPaper(); };
    if (dl) { saveViaCapability(fileBase() + '.html', printReadyHtml()); done(); return; }
    window.addEventListener('afterprint', done, { once: true });
    window.print();
  }

  $('#btn-pdf').addEventListener('click', function () {
    openExport();
  });

  $('#btn-json').addEventListener('click', function () {
    var data = {
      version: 1, lang: state.lang, type: state.type,
      name: state.name, occasion: state.occasion, dest: state.dest, city: state.city, date: state.date, plate: state.plate,
      meal: state.meal, other: state.other, beleg: state.beleg, km: state.km, eigen: state.eigen,
      cur: state.cur, bew: state.bew, bewp: state.bewp, bfa: state.bfa, bf: state.bf, sig: state.sig,
      mrow: state.mrow, mo: state.mo, mofotos: state.mofotos, sigCust: state.sigCust
    };
    var json = JSON.stringify(data, null, 2);
    if (dl) { saveViaCapability(fileBase() + '.json', json); return; }
    var blob = new Blob([json], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url; a.download = fileBase() + '.json';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  });

  function str(v) { return typeof v === 'string' ? v.slice(0, 500) : ''; }
  function applyLoaded(d) {
    if (!d || typeof d !== 'object') throw new Error('invalid');
    if (LANG_NAMES[d.lang]) state.lang = d.lang;
    if (TYPES.indexOf(d.type) > -1) state.type = d.type;
    ['name', 'occasion', 'city', 'date', 'plate'].forEach(function (k) { state[k] = str(d[k]); });
    Object.keys(LIMITS).forEach(function (k) {
      if (k === 'bfa' || !Array.isArray(d[k])) return;
      var rows = d[k].slice(0, LIMITS[k]).map(function (r) {
        var b = BLANK[k]();
        Object.keys(b).forEach(function (f) { b[f] = str(r && r[f]); });
        return b;
      });
      state[k] = rows.length ? rows : [BLANK[k]()];
    });
    state.meal.forEach(function (r) {
      r.std = r.std === '14' || r.std === '24' ? r.std : '';
      ['b', 'l', 'd'].forEach(function (c) { r[c] = r[c] === '1' ? '1' : ''; });
    });
    state.beleg.forEach(function (r) { r.kind = r.kind === 'FA' || r.kind === 'PA' ? r.kind : ''; });
    var okRes = function (v) { return v === 'ok' || v === 'bad' || v === 'na' ? v : ''; };
    state.bfa = (Array.isArray(d.bfa) ? d.bfa : []).slice(0, LIMITS.bfa).map(function (x) {
      var b = BLANK.bfa();
      if (!x || typeof x !== 'object') return b;
      b.pos = str(x.pos);
      b.bem = typeof x.bem === 'string' ? x.bem.slice(0, 2000) : '';
      b.sv.forEach(function (c, ci) {
        var xc = x.sv && x.sv[ci] ? x.sv[ci] : {};
        for (var n = 0; n < c.res.length; n++) {
          c.res[n] = okRes(Array.isArray(xc.res) ? xc.res[n] : '');
          c.note[n] = str(Array.isArray(xc.note) ? xc.note[n] : '');
        }
        c.x = (Array.isArray(xc.x) ? xc.x : []).slice(0, BF_MAX_X).map(function (e) {
          return { label: str(e && e.label), res: okRes(e && e.res), note: str(e && e.note) };
        });
      });
      for (var n = 0; n < 6; n++) {
        b.fres[n] = okRes(Array.isArray(x.fres) ? x.fres[n] : '');
        b.fnote[n] = str(Array.isArray(x.fnote) ? x.fnote[n] : '');
      }
      b.fotos = (Array.isArray(x.fotos) ? x.fotos : []).slice(0, BF_PH).filter(function (ph) {
        return ph && typeof ph.src === 'string' && PHOTO_RE.test(ph.src);
      }).map(function (ph) { return { src: ph.src, text: typeof ph.text === 'string' ? ph.text.slice(0, 1000) : '' }; });
      return b;
    });
    if (!state.bfa.length) state.bfa = [BLANK.bfa()];
    var bfd = d.bf && typeof d.bf === 'object' ? d.bf : {};
    ['kunde', 'ort'].forEach(function (k) { state.bf[k] = str(bfd[k]); });
    var bw = d.bew && typeof d.bew === 'object' ? d.bew : {};
    ['tag', 'ort', 'rechnung', 'trinkgeld'].forEach(function (k) { state.bew[k] = str(bw[k]); });
    state.mrow.forEach(function (r) { ['work', 'travel', 'extra'].forEach(function (c) { r[c] = r[c] === '1' ? '1' : ''; }); });
    ['beleg', 'eigen', 'bew'].forEach(function (t) { state.cur[t] = d.cur && d.cur[t] === 'USD' ? 'USD' : 'EUR'; });
    state.dest = destValid(str(d.dest)) ? str(d.dest) : '';
    state.sig = typeof d.sig === 'string' && SIG_RE.test(d.sig) ? d.sig : null;
    state.sigCust = typeof d.sigCust === 'string' && SIG_RE.test(d.sigCust) ? d.sigCust : null;
    var mo = d.mo && typeof d.mo === 'object' ? d.mo : {};
    ['vorgang', 'kunde', 'ort', 'schiff', 'zeitraum'].forEach(function (k) { state.mo[k] = str(mo[k]); });
    state.mo.arbeiten = typeof mo.arbeiten === 'string' ? sanitizeHtml(/[<]/.test(mo.arbeiten) ? mo.arbeiten : plainToHtml(mo.arbeiten)) : '';
    state.mo.bemerkung = typeof mo.bemerkung === 'string' ? sanitizeHtml(/[<]/.test(mo.bemerkung) ? mo.bemerkung : plainToHtml(mo.bemerkung)) : '';
    state.mo.liefer = mo.liefer === true;
    state.mo.montage = mo.montage === true;
    state.mofotos = (Array.isArray(d.mofotos) ? d.mofotos : []).slice(0, MAX_PHOTOS).filter(function (ph) {
      return ph && typeof ph.src === 'string' && PHOTO_RE.test(ph.src);
    }).map(function (ph) { return { src: ph.src, text: typeof ph.text === 'string' ? ph.text.slice(0, 1000) : '' }; });
  }
  $('#file-load').addEventListener('change', function (e) {
    var file = e.target.files && e.target.files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        applyLoaded(JSON.parse(String(reader.result)));
        renderAll();
        drawSigFromState();
        setStatus(T().ui.loadOk, true);
      } catch (err) {
        setStatus(T().ui.loadErr, false);
      }
    };
    reader.onerror = function () { setStatus(T().ui.loadErr, false); };
    reader.readAsText(file);
    e.target.value = '';
  });

  renderAll();

  if (window.claude && typeof window.claude.use === 'function') {
    window.claude.use('downloads').then(function (d) {
      if (!d) return;
      dl = d;
      $('#btn-pdf').setAttribute('data-i18n', 'btnPdfAlt');
      applyChrome();
      updateStatus();
    }).catch(function () {});
  }

  /* App-Modus: speichert nur die eigenen Programmdateien, damit die Seite auch ohne Netz startet. */
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () {});
    });
  }
})();
