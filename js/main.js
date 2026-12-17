// Sem vložte odkaz na rezervační systém. Dokud je prázdný, tlačítka vedou na ukázkovou rezervaci.
const REZERVACE_URL = '';

const najdi = (id) => document.getElementById(id);

/* ---------- Jazyky ---------- */

const JAZYKY = [
  { kod: 'cs', zkratka: 'CZ', nazev: 'Čeština', datum: 'cs-CZ' },
  { kod: 'en', zkratka: 'EN', nazev: 'English', datum: 'en-GB' },
  { kod: 'de', zkratka: 'DE', nazev: 'Deutsch', datum: 'de-DE' },
  { kod: 'uk', zkratka: 'UA', nazev: 'Українська', datum: 'uk-UA' },
  { kod: 'ru', zkratka: 'RU', nazev: 'Русский', datum: 'ru-RU' },
  { kod: 'es', zkratka: 'ES', nazev: 'Español', datum: 'es-ES' },
];

// Vlevo přesný český text z index.html, vpravo překlady v pořadí: en, de, uk, ru, es.
// Když český text v HTML změníte, upravte ho i tady, jinak zůstane v ostatních jazycích česky.
const PREKLADY = {
  // Hlavička a menu
  'Přeskočit na obsah': ['Skip to content', 'Zum Inhalt springen', 'Перейти до вмісту', 'Перейти к содержанию', 'Saltar al contenido'],
  'Hlavní menu': ['Main menu', 'Hauptmenü', 'Головне меню', 'Главное меню', 'Menú principal'],
  'Menu': ['Menu', 'Menü', 'Меню', 'Меню', 'Menú'],
  'Zavřít menu': ['Close menu', 'Menü schließen', 'Закрити меню', 'Закрыть меню', 'Cerrar menú'],
  'Jazyky': ['Languages', 'Sprachen', 'Мови', 'Языки', 'Idiomas'],
  'O podniku': ['About', 'Über uns', 'Про нас', 'О нас', 'Sobre nosotros'],
  'Váš barber': ['Your barber', 'Ihr Barber', 'Ваш барбер', 'Ваш барбер', 'Tu barbero'],
  'Ceník': ['Prices', 'Preise', 'Ціни', 'Цены', 'Precios'],
  'Hodnocení': ['Reviews', 'Bewertungen', 'Відгуки', 'Отзывы', 'Opiniones'],
  'Kontakt': ['Contact', 'Kontakt', 'Контакти', 'Контакты', 'Contacto'],
  // Úvod
  'Rezervovat se': ['Book now', 'Termin buchen', 'Записатися', 'Записаться', 'Reservar'],
  'Kde nás najdete': ['Where to find us', 'So finden Sie uns', 'Де нас знайти', 'Где нас найти', 'Dónde estamos'],
  'Naplánovat trasu': ['Get directions', 'Route planen', 'Прокласти маршрут', 'Проложить маршрут', 'Cómo llegar'],
  'Otevírací doba': ['Opening hours', 'Öffnungszeiten', 'Години роботи', 'Часы работы', 'Horario'],
  'Po–Pá': ['Mon–Fri', 'Mo–Fr', 'Пн–Пт', 'Пн–Пт', 'Lun–Vie'],
  'Sobota': ['Saturday', 'Samstag', 'Субота', 'Суббота', 'Sábado'],
  'Neděle': ['Sunday', 'Sonntag', 'Неділя', 'Воскресенье', 'Domingo'],
  'Zavřeno': ['Closed', 'Geschlossen', 'Зачинено', 'Закрыто', 'Cerrado'],
  'Ukázková data': ['Sample data', 'Beispieldaten', 'Приклад даних', 'Пример данных', 'Datos de ejemplo'],
  // O podniku a barber
  'Posadíte se, řeknete, co chcete, a o zbytek se postaráme.': ['Take a seat, tell us what you want, and we’ll take care of the rest.', 'Nehmen Sie Platz, sagen Sie uns, was Sie möchten, und wir kümmern uns um den Rest.', 'Сідайте, розкажіть, чого хочете, а про решту подбаємо ми.', 'Садитесь, расскажите, чего хотите, а об остальном позаботимся мы.', 'Siéntate, dinos qué quieres y nosotros nos encargamos del resto.'],
  'Když si nejste jistí, poradíme vám podle typu vlasů i podle toho, kolik času jim ráno chcete věnovat.': ['Not sure yet? We’ll suggest a cut based on your hair type and how much time you want to spend on it in the morning.', 'Noch unsicher? Wir beraten Sie passend zu Ihrem Haartyp und dazu, wie viel Zeit Sie morgens investieren möchten.', 'Не впевнені? Порадимо стрижку відповідно до типу волосся й того, скільки часу ви хочете приділяти йому вранці.', 'Не уверены? Посоветуем стрижку с учётом типа волос и того, сколько времени вы хотите уделять им утром.', '¿No lo tienes claro? Te aconsejamos según tu tipo de pelo y el tiempo que quieras dedicarle por la mañana.'],
  'Mullet, taper fade a další střihy z jeho křesla najdete na Instagramu.': ['See mullets, taper fades and other cuts from his chair on Instagram.', 'Mullets, Taper Fades und weitere Schnitte von ihm finden Sie auf Instagram.', 'Малети, тейпер-фейди та інші його стрижки дивіться в Instagram.', 'Маллеты, тейпер-фейды и другие его стрижки смотрите в Instagram.', 'Mullets, taper fades y otros de sus cortes, en Instagram.'],
  // Ceník
  'Ukázková data, skutečné služby a ceny doplníme.': ['Sample data, real services and prices coming soon.', 'Beispieldaten, echte Leistungen und Preise folgen.', 'Приклад даних, справжні послуги й ціни додамо.', 'Пример данных, настоящие услуги и цены добавим.', 'Datos de ejemplo, pronto añadiremos los servicios y precios reales.'],
  'Pánský střih': ['Men’s haircut', 'Herrenhaarschnitt', 'Чоловіча стрижка', 'Мужская стрижка', 'Corte de hombre'],
  'Střih a vousy': ['Haircut and beard', 'Haarschnitt und Bart', 'Стрижка й борода', 'Стрижка и борода', 'Corte y barba'],
  'Úprava vousů': ['Beard trim', 'Bartpflege', 'Догляд за бородою', 'Уход за бородой', 'Arreglo de barba'],
  'Holení břitvou': ['Straight razor shave', 'Messerrasur', 'Гоління бритвою', 'Бритьё бритвой', 'Afeitado a navaja'],
  'Dětský střih': ['Kids’ haircut', 'Kinderhaarschnitt', 'Дитяча стрижка', 'Детская стрижка', 'Corte infantil'],
  // Rezervace
  'Rezervace': ['Booking', 'Termine', 'Запис', 'Запись', 'Reservas'],
  'Vyberte si službu, den a čas. Zabere to chvilku.': ['Pick a service, day and time. It only takes a moment.', 'Wählen Sie Leistung, Tag und Uhrzeit. Das dauert nur einen Moment.', 'Виберіть послугу, день і час. Це займе хвилинку.', 'Выберите услугу, день и время. Это займёт минутку.', 'Elige servicio, día y hora. Es solo un momento.'],
  'Ukázka: termíny nejsou skutečné a rezervace se nikam neodešle.': ['Demo: the times are not real and no booking will be sent.', 'Demo: Die Termine sind nicht echt und es wird keine Buchung gesendet.', 'Демо: час не справжній, запис нікуди не надсилається.', 'Демо: время не настоящее, запись никуда не отправляется.', 'Demo: los horarios no son reales y no se enviará ninguna reserva.'],
  'Služba': ['Service', 'Leistung', 'Послуга', 'Услуга', 'Servicio'],
  'Den': ['Day', 'Tag', 'День', 'День', 'Día'],
  'Čas': ['Time', 'Uhrzeit', 'Час', 'Время', 'Hora'],
  'Nejdřív vyberte den.': ['Choose a day first.', 'Wählen Sie zuerst einen Tag.', 'Спершу виберіть день.', 'Сначала выберите день.', 'Elige primero un día.'],
  'Kontakt na vás': ['Your details', 'Ihre Kontaktdaten', 'Ваші контакти', 'Ваши контакты', 'Tus datos'],
  'Jméno': ['Name', 'Name', 'Ім’я', 'Имя', 'Nombre'],
  'Telefon': ['Phone', 'Telefon', 'Телефон', 'Телефон', 'Teléfono'],
  'Zadejte telefon, alespoň 9 číslic': ['Enter a phone number with at least 9 digits', 'Geben Sie eine Telefonnummer mit mindestens 9 Ziffern ein', 'Введіть номер телефону, щонайменше 9 цифр', 'Введите номер телефона, не менее 9 цифр', 'Introduce un teléfono de al menos 9 dígitos'],
  'Zatím nemáte vybraný termín.': ['You haven’t picked a time yet.', 'Sie haben noch keinen Termin gewählt.', 'Ви ще не вибрали час.', 'Вы ещё не выбрали время.', 'Aún no has elegido hora.'],
  'Potvrdit rezervaci': ['Confirm booking', 'Termin bestätigen', 'Підтвердити запис', 'Подтвердить запись', 'Confirmar reserva'],
  'Těšíme se na vás': ['See you soon', 'Wir freuen uns auf Sie', 'Чекаємо на вас', 'Ждём вас', 'Te esperamos'],
  '{jmeno}, máte vybráno: {sluzba}, {den} v {cas}.': ['{jmeno}, you picked: {sluzba}, {den} at {cas}.', '{jmeno}, Ihre Auswahl: {sluzba}, {den} um {cas} Uhr.', '{jmeno}, ви вибрали: {sluzba}, {den} о {cas}.', '{jmeno}, вы выбрали: {sluzba}, {den} в {cas}.', '{jmeno}, has elegido: {sluzba}, {den} a las {cas}.'],
  'Tohle byla ukázka, žádná rezervace nevznikla.': ['This was a demo, no booking was made.', 'Das war eine Demo, es wurde kein Termin gebucht.', 'Це було демо, запис не створено.', 'Это было демо, запись не создана.', 'Esto era una demo, no se ha hecho ninguna reserva.'],
  'Vybrat jiný termín': ['Pick another time', 'Anderen Termin wählen', 'Вибрати інший час', 'Выбрать другое время', 'Elegir otra hora'],
  // Interiér v sekci O podniku
  // Galerie
  'Demo Barber – cvičný web barbershopu': ['Demo Barber – practice barbershop website', 'Demo Barber – Übungswebsite eines Barbershops', 'Demo Barber – навчальний сайт барбершопу', 'Demo Barber – учебный сайт барбершопа', 'Demo Barber – web de práctica de una barbería'],
  'Demo Barber – cvičný web vymyšleného barbershopu. Ceník, otevírací doba i rezervace jsou jen ukázka.': ['Demo Barber – a practice website for a made-up barbershop. Prices, opening hours and booking are just a demo.', 'Demo Barber – Übungswebsite eines erfundenen Barbershops. Preise, Öffnungszeiten und Buchung sind nur eine Demo.', 'Demo Barber – навчальний сайт вигаданого барбершопу. Ціни, години роботи й запис лише для прикладу.', 'Demo Barber – учебный сайт вымышленного барбершопа. Цены, часы работы и запись только для примера.', 'Demo Barber – web de práctica de una barbería inventada. Precios, horario y reservas son solo un ejemplo.'],
  'Barber při stříhání zákazníka': ['Barber cutting a customer’s hair', 'Barber beim Haareschneiden', 'Барбер стриже клієнта', 'Барбер стрижёт клиента', 'Barbero cortando el pelo a un cliente'],
  'Moderní barbershop v centru Prahy.': ['A modern barbershop in the centre of Prague.', 'Ein moderner Barbershop im Zentrum von Prag.', 'Сучасний барбершоп у центрі Праги.', 'Современный барбершоп в центре Праги.', 'Una barbería moderna en el centro de Praga.'],
  '110 00 Praha 1': ['110 00 Prague 1', '110 00 Prag 1', '110 00 Прага 1', '110 00 Прага 1', '110 00 Praga 1'],
  'Vymyšlená adresa': ['Made-up address', 'Erfundene Adresse', 'Вигадана адреса', 'Вымышленный адрес', 'Dirección inventada'],
  'Otevřít mapu': ['Open map', 'Karte öffnen', 'Відкрити карту', 'Открыть карту', 'Abrir mapa'],
  'Mapa: Praha': ['Map: Prague', 'Karte: Prag', 'Карта: Прага', 'Карта: Прага', 'Mapa: Praga'],
  'Barber zastřihává zákazníkovi vousy strojkem': ['Barber trimming a customer’s beard with clippers', 'Barber trimmt einem Kunden den Bart mit der Maschine', 'Барбер підстригає клієнтові бороду машинкою', 'Барбер подстригает клиенту бороду машинкой', 'Barbero recortando la barba de un cliente con la máquina'],
  'Instagram (ukázka)': ['Instagram (demo)', 'Instagram (Demo)', 'Instagram (приклад)', 'Instagram (пример)', 'Instagram (ejemplo)'],
  'Cvičný projekt. Podnik je vymyšlený, fotky jsou z Pexels.': ['Practice project. The business is made up, photos are from Pexels.', 'Übungsprojekt. Der Laden ist erfunden, die Fotos stammen von Pexels.', 'Навчальний проєкт. Заклад вигаданий, фото з Pexels.', 'Учебный проект. Заведение вымышленное, фото с Pexels.', 'Proyecto de práctica. El negocio es inventado, las fotos son de Pexels.'],
  'Barbershop s řadou křesel před zrcadly': ['Barbershop with a row of chairs in front of mirrors', 'Barbershop mit einer Reihe von Stühlen vor Spiegeln', 'Барбершоп з рядом крісел перед дзеркалами', 'Барбершоп с рядом кресел перед зеркалами', 'Barbería con una fila de sillones frente a los espejos'],
  'Hnědá kožená barberská křesla a plášť na věšáku': ['Brown leather barber chairs and a cape on a hanger', 'Braune Barberstühle aus Leder und ein Umhang am Haken', 'Коричневі шкіряні барберські крісла й накидка на вішаку', 'Коричневые кожаные барберские кресла и накидка на вешалке', 'Sillones de barbero de cuero marrón y una capa colgada'],
  'Černé kožené barberské křeslo': ['Black leather barber chair', 'Schwarzer Barberstuhl aus Leder', 'Чорне шкіряне барберське крісло', 'Чёрное кожаное барберское кресло', 'Sillón de barbero de cuero negro'],
  'Krátký střih s přechodem a vyholenou linkou na boku': ['Short cut with a fade and a shaved line on the side', 'Kurzer Schnitt mit Fade und rasierter Linie an der Seite', 'Коротка стрижка з фейдом і виголеною лінією збоку', 'Короткая стрижка с фейдом и выбритой линией сбоку', 'Corte corto con degradado y una línea rapada en el lateral'],
  'Kudrnaté vlasy s přechodem na krku, barber pracuje strojkem': ['Curly hair with a fade at the neck, barber working with clippers', 'Locken mit Fade im Nacken, der Barber arbeitet mit der Maschine', 'Кучеряве волосся з фейдом на шиї, барбер працює машинкою', 'Кудрявые волосы с фейдом на шее, барбер работает машинкой', 'Pelo rizado con degradado en la nuca, el barbero usa la máquina'],
  'Přechod do ztracena na boku hlavy, barber dotahuje strojkem a hřebenem': ['Fade on the side of the head, barber finishing with clippers and a comb', 'Fade an der Kopfseite, der Barber arbeitet mit Maschine und Kamm nach', 'Фейд збоку голови, барбер доводить машинкою та гребінцем', 'Фейд сбоку головы, барбер доводит машинкой и расчёской', 'Degradado en el lateral, el barbero remata con máquina y peine'],
  'Vyčesaný střih s vysokým přechodem a upraveným plnovousem': ['Swept-up cut with a high fade and a groomed full beard', 'Hochgekämmter Schnitt mit High Fade und gepflegtem Vollbart', 'Зачесана догори стрижка з високим фейдом і доглянутою бородою', 'Зачёсанная вверх стрижка с высоким фейдом и ухоженной бородой', 'Peinado hacia arriba con degradado alto y barba arreglada'],
  'Klasický střih s přechodem na zátylku, pohled zezadu': ['Classic cut with a fade at the back, rear view', 'Klassischer Schnitt mit Fade am Hinterkopf, Ansicht von hinten', 'Класична стрижка з фейдом на потилиці, вигляд ззаду', 'Классическая стрижка с фейдом на затылке, вид сзади', 'Corte clásico con degradado en la nuca, vista trasera'],
  'Černobílá fotka: střih s pěšinkou a přechodem, barber s hřebenem': ['Black and white photo: side part with a fade, barber with a comb', 'Schwarzweißfoto: Seitenscheitel mit Fade, Barber mit Kamm', 'Чорно-біле фото: стрижка з проділом і фейдом, барбер із гребінцем', 'Чёрно-белое фото: стрижка с пробором и фейдом, барбер с расчёской', 'Foto en blanco y negro: raya al lado con degradado, barbero con peine'],
  'Kudrnaté vlasy s nízkým přechodem u ucha': ['Curly hair with a low fade by the ear', 'Locken mit Low Fade am Ohr', 'Кучеряве волосся з низьким фейдом біля вуха', 'Кудрявые волосы с низким фейдом у уха', 'Pelo rizado con degradado bajo junto a la oreja'],
  'Krátký střih s přechodem v tmavém světle, pohled z boku': ['Short cut with a fade in low light, side view', 'Kurzer Schnitt mit Fade im dunklen Licht, Seitenansicht', 'Коротка стрижка з фейдом у темному світлі, вигляд збоку', 'Короткая стрижка с фейдом в тёмном свете, вид сбоку', 'Corte corto con degradado en penumbra, vista lateral'],
  'Klasický delší střih upravovaný hřebenem a strojkem': ['Classic longer cut being shaped with a comb and clippers', 'Klassischer längerer Schnitt, geformt mit Kamm und Maschine', 'Класична довша стрижка, яку доводять гребінцем і машинкою', 'Классическая удлинённая стрижка, которую доводят расчёской и машинкой', 'Corte clásico más largo, arreglado con peine y máquina'],
  'Zobrazit všechny střihy ({pocet})': ['See all cuts ({pocet})', 'Alle Schnitte ansehen ({pocet})', 'Переглянути всі стрижки ({pocet})', 'Смотреть все стрижки ({pocet})', 'Ver todos los cortes ({pocet})'],
  'Zvětšená fotka': ['Enlarged photo', 'Vergrößertes Foto', 'Збільшене фото', 'Увеличенное фото', 'Foto ampliada'],
  'Zavřít fotku': ['Close photo', 'Foto schließen', 'Закрити фото', 'Закрыть фото', 'Cerrar foto'],
  'Předchozí fotka': ['Previous photo', 'Vorheriges Foto', 'Попереднє фото', 'Предыдущее фото', 'Foto anterior'],
  'Další fotka': ['Next photo', 'Nächstes Foto', 'Наступне фото', 'Следующее фото', 'Foto siguiente'],
  // Kontakt a patička
  'Vyberte si termín online, nebo napište na Instagram.': ['Book a time online or message us on Instagram.', 'Buchen Sie online einen Termin oder schreiben Sie uns auf Instagram.', 'Запишіться онлайн або напишіть нам в Instagram.', 'Запишитесь онлайн или напишите нам в Instagram.', 'Reserva en línea o escríbenos por Instagram.'],
  'Vybrat termín': ['Pick a time', 'Termin wählen', 'Вибрати час', 'Выбрать время', 'Elegir hora'],
  // Spodní lišta
  'Rychlá rezervace': ['Quick booking', 'Schnellbuchung', 'Швидкий запис', 'Быстрая запись', 'Reserva rápida'],
  'Dnes: {doba}': ['Today: {doba}', 'Heute: {doba}', 'Сьогодні: {doba}', 'Сегодня: {doba}', 'Hoy: {doba}'],
  'Dnes máme zavřeno': ['Closed today', 'Heute geschlossen', 'Сьогодні зачинено', 'Сегодня закрыто', 'Hoy cerrado'],
  'Dnes otevíráme v {cas}': ['Opens today at {cas}', 'Heute ab {cas} geöffnet', 'Сьогодні відчиняємо о {cas}', 'Сегодня открываемся в {cas}', 'Hoy abrimos a las {cas}'],
  'Otevřeno do {cas}': ['Open until {cas}', 'Geöffnet bis {cas}', 'Відчинено до {cas}', 'Открыто до {cas}', 'Abierto hasta las {cas}'],
  'Dnes už máme zavřeno': ['Closed for today', 'Heute schon geschlossen', 'Сьогодні вже зачинено', 'Сегодня уже закрыто', 'Hoy ya hemos cerrado'],
  '(ukázka)': ['(sample)', '(Beispiel)', '(приклад)', '(пример)', '(ejemplo)'],
};

let jazyk = JAZYKY[0];
const poZmeneJazyka = []; // funkce, které po přepnutí překreslí své texty

function preloz(cesky, hodnoty = {}) {
  const text = jazyk.kod === 'cs' ? cesky : PREKLADY[cesky]?.[JAZYKY.indexOf(jazyk) - 1] ?? cesky;
  return text.replace(/\{(\w+)\}/g, (_, klic) => hodnoty[klic]);
}

// Najde v HTML všechny texty a popisky, které mají překlad
const prekladane = [];
const textyStranky = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_TEXT);
while (textyStranky.nextNode()) {
  const uzel = textyStranky.currentNode;
  const cesky = uzel.data.trim();
  if (Object.hasOwn(PREKLADY, cesky)) {
    const puvodni = uzel.data;
    prekladane.push(() => { uzel.data = puvodni.replace(cesky, () => preloz(cesky)); });
  }
}
['alt', 'title', 'aria-label', 'content'].forEach((atribut) => {
  document.querySelectorAll(`[${atribut}]`).forEach((prvek) => {
    const cesky = prvek.getAttribute(atribut);
    if (Object.hasOwn(PREKLADY, cesky)) prekladane.push(() => prvek.setAttribute(atribut, preloz(cesky)));
  });
});

// Nabídka jazyků v hlavičce
const jazyky = najdi('jazyky');
const jazykTlacitko = najdi('jazyk');
const jazykSeznam = najdi('jazyky-seznam');

function nastavJazyk(novy) {
  jazyk = novy;
  document.documentElement.lang = novy.kod;
  prekladane.forEach((prepis) => prepis());
  poZmeneJazyka.forEach((prekresli) => prekresli());
  najdi('jazyk-zkratka').textContent = novy.zkratka;
  jazykTlacitko.setAttribute('aria-label', `${preloz('Jazyky')}: ${novy.nazev}`);
  jazykSeznam.querySelectorAll('button').forEach((b) => b.setAttribute('aria-current', String(b.lang === novy.kod)));
}

function prepniNabidkuJazyku(otevrit) {
  jazyky.classList.toggle('otevrene', otevrit);
  jazykTlacitko.setAttribute('aria-expanded', String(otevrit));
}

jazykSeznam.append(...JAZYKY.map((j) => {
  const polozka = document.createElement('li');
  const tlacitko = document.createElement('button');
  const zkratka = document.createElement('span');
  tlacitko.type = 'button';
  tlacitko.lang = j.kod;
  zkratka.textContent = j.zkratka;
  zkratka.setAttribute('aria-hidden', 'true');
  tlacitko.append(j.nazev, zkratka);
  tlacitko.addEventListener('click', () => {
    nastavJazyk(j);
    try { localStorage.setItem('jazyk', j.kod); } catch { /* úložiště může být zakázané */ }
    prepniNabidkuJazyku(false);
    jazykTlacitko.focus();
  });
  polozka.append(tlacitko);
  return polozka;
}));

jazykTlacitko.addEventListener('click', () => {
  prepniMenu(false);
  prepniNabidkuJazyku(!jazyky.classList.contains('otevrene'));
});
document.addEventListener('click', (e) => { if (!jazyky.contains(e.target)) prepniNabidkuJazyku(false); });
window.addEventListener('blur', () => prepniNabidkuJazyku(false)); // kliknutí do mapy
jazyky.addEventListener('focusout', (e) => { if (e.relatedTarget && !jazyky.contains(e.relatedTarget)) prepniNabidkuJazyku(false); });
jazyky.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    prepniNabidkuJazyku(false);
    jazykTlacitko.focus();
  }
});

// Odkaz s ?lang=en (de, uk, ru, es) otevře web rovnou v daném jazyce, jinak platí poslední volba návštěvníka
function vychoziJazyk() {
  let ulozeny = null;
  try { ulozeny = localStorage.getItem('jazyk'); } catch { /* úložiště může být zakázané */ }
  const podleKodu = (kod) => JAZYKY.find((j) => j.kod === kod);
  return podleKodu(new URLSearchParams(location.search).get('lang')) || podleKodu(ulozeny) || JAZYKY[0];
}

/* ---------- Rezervace ---------- */

if (REZERVACE_URL) {
  document.querySelectorAll('[data-rezervace]').forEach((odkaz) => { odkaz.href = REZERVACE_URL; });
  najdi('rezervace').remove();
} else {
  spustUkazkuRezervace();
}

// Ukázková rezervace: vše běží jen v prohlížeči, nic se neukládá ani neodesílá
function spustUkazkuRezervace() {
  const CASY = ['9:00', '9:45', '10:30', '11:15', '13:00', '13:45', '14:30', '15:15', '16:00', '16:45'];
  const POCET_DNU = 12;
  const formular = najdi('rez-formular');
  const hotovo = najdi('rez-hotovo');
  const sluzby = [...document.querySelectorAll('.cenik h3')]; // z ceníku, aby byly všude stejné
  const dny = [];

  function volba(skupina, hodnota, popis = '', obsazeno = false) {
    const label = document.createElement('label');
    label.className = 'volba';
    const input = document.createElement('input');
    Object.assign(input, { type: 'radio', name: skupina, value: hodnota, required: true, disabled: obsazeno });
    const text = document.createElement('span');
    text.textContent = popis;
    label.append(input, text);
    return label;
  }

  const datumText = (den, format) => den.toLocaleDateString(jazyk.datum, format);
  const celyDen = (den) => datumText(den, { weekday: 'long', day: 'numeric', month: 'long' }).replace(',', '');

  // Nejbližší dny od zítřka, bez nedělí
  const den = new Date();
  den.setHours(12, 0, 0, 0);
  while (dny.length < POCET_DNU) {
    den.setDate(den.getDate() + 1);
    if (den.getDay() !== 0) dny.push(new Date(den));
  }

  najdi('rez-sluzby').append(...sluzby.map((_, i) => volba('sluzba', i)));
  najdi('rez-dny').append(...dny.map((_, i) => volba('den', i)));

  function ukazCasy(vybranyDen) {
    najdi('rez-napoveda').hidden = true;
    const casy = vybranyDen.getDay() === 6 ? CASY.slice(0, 5) : CASY; // v sobotu jen do 14:00
    najdi('rez-casy').replaceChildren(...casy.map((cas, i) => volba('cas', cas, cas, (i * 7 + vybranyDen.getDate() * 3) % 5 < 2)));
  }

  function vyber() {
    const d = new FormData(formular);
    return {
      jmeno: d.get('jmeno'),
      sluzba: d.has('sluzba') ? sluzby[d.get('sluzba')].textContent : '',
      den: d.has('den') ? celyDen(dny[d.get('den')]) : '',
      cas: d.get('cas') || '',
    };
  }

  function obnovTexty() {
    const v = vyber();
    najdi('rez-souhrn').textContent = [v.sluzba, v.den, v.cas].filter(Boolean).join(', ') || preloz('Zatím nemáte vybraný termín.');
    if (!hotovo.hidden) {
      najdi('rez-potvrzeni').textContent = preloz('{jmeno}, máte vybráno: {sluzba}, {den} v {cas}.', v);
    }
  }

  poZmeneJazyka.push(() => {
    najdi('rez-sluzby').querySelectorAll('span').forEach((popis, i) => { popis.textContent = sluzby[i].textContent; });
    najdi('rez-dny').querySelectorAll('span').forEach((popis, i) => {
      const datum = document.createElement('b');
      const ciselne = ['cs', 'de'].includes(jazyk.kod); // 19. 12. místo 19 Dec
      datum.textContent = datumText(dny[i], { day: 'numeric', month: ciselne ? 'numeric' : 'short' });
      popis.replaceChildren(datumText(dny[i], { weekday: 'short' }), datum);
    });
    obnovTexty();
  });

  formular.addEventListener('change', (e) => {
    if (e.target.name === 'den') ukazCasy(dny[e.target.value]);
    obnovTexty();
  });

  formular.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!vyber().cas) return;
    formular.hidden = true;
    hotovo.hidden = false;
    obnovTexty();
    hotovo.focus({ preventScroll: true });
    najdi('rezervace').scrollIntoView();
  });

  najdi('rez-znovu').addEventListener('click', () => {
    formular.reset();
    najdi('rez-casy').replaceChildren();
    najdi('rez-napoveda').hidden = false;
    hotovo.hidden = true;
    formular.hidden = false;
    obnovTexty();
    najdi('rezervace').scrollIntoView();
    formular.querySelector('input').focus({ preventScroll: true });
  });
}

najdi('rok').textContent = new Date().getFullYear();

/* ---------- Mobilní menu ---------- */

const menu = najdi('menu');
const menuTlacitko = document.querySelector('.menu-tlacitko');

function prepniMenu(otevrit) {
  menu.classList.toggle('otevrene', otevrit);
  menuTlacitko.setAttribute('aria-expanded', String(otevrit));
  menuTlacitko.textContent = otevrit ? '✕' : preloz('Menu');
  menuTlacitko.setAttribute('aria-label', preloz(otevrit ? 'Zavřít menu' : 'Menu'));
  document.body.style.overflow = otevrit ? 'hidden' : '';
}
poZmeneJazyka.push(() => prepniMenu(menu.classList.contains('otevrene')));

menuTlacitko.addEventListener('click', () => prepniMenu(!menu.classList.contains('otevrene')));
document.querySelectorAll('a[href^="#"]').forEach((odkaz) => odkaz.addEventListener('click', () => prepniMenu(false)));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu.classList.contains('otevrene')) {
    prepniMenu(false);
    menuTlacitko.focus();
  }
});
window.matchMedia('(min-width: 60rem)').addEventListener('change', () => prepniMenu(false));

/* ---------- Dnešní otevírací doba ve spodní liště ---------- */

function ukazStav() {
  const ted = new Date();
  const radek = [...document.querySelectorAll('.hodiny [data-dny]')]
    .find((r) => r.dataset.dny.split(',').includes(String(ted.getDay())));
  if (!radek) return;

  document.querySelectorAll('.hodiny .dnes').forEach((r) => r.classList.remove('dnes'));
  radek.classList.add('dnes');

  const { od, do: konec } = radek.dataset;
  const cas = ted.toTimeString().slice(0, 5);
  let text = preloz('Dnes: {doba}', { doba: radek.querySelector('dd').textContent });
  if ('zavreno' in radek.dataset) text = preloz('Dnes máme zavřeno');
  else if (od && konec) {
    if (cas < od) text = preloz('Dnes otevíráme v {cas}', { cas: od });
    else if (cas < konec) text = preloz('Otevřeno do {cas}', { cas: konec });
    else text = preloz('Dnes už máme zavřeno');
  }
  if (radek.closest('[data-ukazka]')) text += ` ${preloz('(ukázka)')}`;
  najdi('stav').textContent = text;
}
poZmeneJazyka.push(ukazStav);
setInterval(ukazStav, 60000);

/* ---------- Mapa: když je web vložený v jiné stránce, mapa se načíst nesmí, ukážeme odkaz ---------- */

const mapa = document.querySelector('.mapa iframe');
if (window.self !== window.top) {
  mapa?.remove();
  const odkazNaMapu = document.querySelector('.mapa-odkaz');
  if (odkazNaMapu) odkazNaMapu.hidden = false;
} else if (mapa) {
  mapa.src = mapa.dataset.src;
}

/* ---------- O podniku: fotky interiéru se střídají každé 3 s ---------- */

const interier = document.querySelector('.interier-okno');
if (interier) {
  const snimky = [...interier.querySelectorAll('img')];
  const tecky = document.createElement('div');
  tecky.className = 'interier-tecky';
  tecky.setAttribute('aria-hidden', 'true');
  snimky.forEach((s, i) => tecky.append(Object.assign(document.createElement('span'), { className: i ? '' : 'aktivni' })));
  interier.append(tecky);

  let snimek = 0;
  let casovac = null;
  const dalsiSnimek = () => {
    snimky[snimek].classList.remove('aktivni');
    tecky.children[snimek].classList.remove('aktivni');
    snimek = (snimek + 1) % snimky.length;
    snimky[snimek].classList.add('aktivni');
    tecky.children[snimek].classList.add('aktivni');
  };
  // Střídá se jen když je okénko vidět a stránka je otevřená
  let naObrazovce = false;
  const prepinej = () => {
    const bezet = naObrazovce && !document.hidden;
    if (bezet && !casovac) casovac = setInterval(dalsiSnimek, 3000);
    if (!bezet && casovac) { clearInterval(casovac); casovac = null; }
  };
  new IntersectionObserver(([z]) => { naObrazovce = z.isIntersecting; prepinej(); }).observe(interier);
  document.addEventListener('visibilitychange', prepinej);
}

/* ---------- Galerie Cuts: 3 okna, fotky se mění zleva doprava, kliknutím se zvětší ---------- */
// Fotky stačí přidávat do HTML. Bez JavaScriptu se ukážou všechny v mřížce.

const galerie = document.querySelector('.galerie');
const cutsFotky = [...galerie.querySelectorAll('img')];
const okna = [...galerie.querySelectorAll('.foto')].slice(0, 3);
galerie.querySelectorAll('.foto').forEach((foto, i) => { if (i >= okna.length) foto.remove(); });
galerie.classList.add('strida');

const prohlizec = najdi('prohlizec');
let aktualniFoto = 0;
let otevrelo = null; // prvek, na který se po zavření vrátí fokus

function ukazFoto(poradi) {
  aktualniFoto = (poradi + cutsFotky.length) % cutsFotky.length;
  najdi('prohlizec-foto').src = cutsFotky[aktualniFoto].src;
  najdi('prohlizec-foto').alt = cutsFotky[aktualniFoto].alt;
  najdi('prohlizec-pocet').textContent = `${aktualniFoto + 1} / ${cutsFotky.length}`;
}
function otevriFoto(poradi, odkud) {
  otevrelo = odkud;
  ukazFoto(poradi);
  prohlizec.showModal();
  document.body.style.overflow = 'hidden';
  cutsPrepinej();
}
okna.forEach((okno) => okno.addEventListener('click', () => otevriFoto(cutsFotky.indexOf(okno.lastElementChild), okno)));

const vsechnyCuts = Object.assign(document.createElement('button'), { type: 'button', className: 'cuts-vse odkryt' });
const popisVsechnyCuts = () => { vsechnyCuts.textContent = preloz('Zobrazit všechny střihy ({pocet})', { pocet: cutsFotky.length }); };
popisVsechnyCuts();
poZmeneJazyka.push(popisVsechnyCuts);
vsechnyCuts.addEventListener('click', () => otevriFoto(0, vsechnyCuts));
galerie.after(vsechnyCuts);

// Střídání: každých 2,2 s se vymění jedno okno, postupně levé, prostřední, pravé
let dalsiFoto = okna.length;
let dalsiOkno = 0;
let cutsCasovac = null;
let cutsVidet = false;
let cutsPauza = false;

function vymenOkno() {
  const okno = okna[dalsiOkno];
  const nova = cutsFotky[dalsiFoto];
  dalsiOkno = (dalsiOkno + 1) % okna.length;
  dalsiFoto = (dalsiFoto + 1) % cutsFotky.length;
  nova.loading = 'eager';
  nova.decode().catch(() => {}).then(() => {
    const stare = [...okno.querySelectorAll('img')];
    const uklid = () => { stare.forEach((s) => s.remove()); nova.classList.remove('prichazi'); };
    nova.classList.add('prichazi');
    okno.append(nova);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) uklid();
    else nova.addEventListener('animationend', uklid, { once: true });
  });
}
function cutsPrepinej() {
  const bezet = cutsVidet && !cutsPauza && !document.hidden && !prohlizec.open;
  if (bezet && !cutsCasovac) cutsCasovac = setInterval(vymenOkno, 2200);
  if (!bezet && cutsCasovac) { clearInterval(cutsCasovac); cutsCasovac = null; }
}
new IntersectionObserver(([z]) => {
  cutsVidet = z.isIntersecting;
  if (cutsVidet) cutsFotky.forEach((f) => { f.loading = 'eager'; }); // načíst dopředu, ať je výměna plynulá
  cutsPrepinej();
}).observe(galerie);
document.addEventListener('visibilitychange', cutsPrepinej);
// Pod myší nebo při ovládání klávesnicí se fotky nemění, aby neutekly pod rukama
galerie.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { cutsPauza = true; cutsPrepinej(); } });
galerie.addEventListener('pointerleave', () => { cutsPauza = false; cutsPrepinej(); });
galerie.addEventListener('focusin', (e) => { if (e.target.matches(':focus-visible')) { cutsPauza = true; cutsPrepinej(); } });
galerie.addEventListener('focusout', () => { cutsPauza = false; cutsPrepinej(); });

prohlizec.addEventListener('close', () => {
  document.body.style.overflow = '';
  otevrelo?.focus({ preventScroll: true });
  cutsPrepinej();
});
prohlizec.querySelector('.prohlizec-zavrit').addEventListener('click', () => prohlizec.close());
prohlizec.querySelector('.prohlizec-zpet').addEventListener('click', () => ukazFoto(aktualniFoto - 1));
prohlizec.querySelector('.prohlizec-dal').addEventListener('click', () => ukazFoto(aktualniFoto + 1));
prohlizec.addEventListener('click', (e) => { if (e.target === prohlizec) prohlizec.close(); }); // kliknutí mimo fotku
prohlizec.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') ukazFoto(aktualniFoto - 1);
  if (e.key === 'ArrowRight') ukazFoto(aktualniFoto + 1);
});

// Přejetí prstem na mobilu
let dotykX = null;
prohlizec.addEventListener('touchstart', (e) => { dotykX = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
prohlizec.addEventListener('touchend', (e) => {
  if (dotykX === null) return;
  const posun = e.changedTouches[0].clientX - dotykX;
  if (Math.abs(posun) > 50) ukazFoto(aktualniFoto + (posun < 0 ? 1 : -1));
  dotykX = null;
});

/* ---------- Objevování prvků při scrollování ---------- */

const odkryvac = new IntersectionObserver((zaznamy) => {
  zaznamy.forEach((z) => {
    if (z.isIntersecting) {
      z.target.classList.add('videt');
      odkryvac.unobserve(z.target);
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.odkryt').forEach((prvek) => odkryvac.observe(prvek));

/* ---------- Zvýraznění aktuální sekce v menu ---------- */

const hlidacSekci = new IntersectionObserver((zaznamy) => {
  zaznamy.forEach((z) => {
    const odkaz = menu.querySelector(`a[href="#${z.target.id}"]`);
    if (odkaz) odkaz.classList.toggle('aktivni', z.isIntersecting);
  });
}, { rootMargin: '-45% 0px -54% 0px' });
document.querySelectorAll('main section[id]').forEach((sekce) => hlidacSekci.observe(sekce));

nastavJazyk(vychoziJazyk());
