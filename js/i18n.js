const I18N = {
  pl: {
    locale: 'pl-PL',
    ui: {
      skip: 'Przejdź do treści',
      menu: 'Menu'
    },
    nav: {
      services: 'Cennik',
      barbers: 'Barberzy',
      booking: 'Rezerwacja',
      visit: 'Kontakt'
    },
    cta: 'Zarezerwuj wizytę',
    hero: {
      plate: 'barber shop na Mokotowie',
      lead: 'Strzyżenie, broda i golenie brzytwą w spokojnym tempie. Bez czekania w kolejce, bo termin rezerwujesz online w minutę.',
      prices: 'Zobacz cennik'
    },
    status: {
      open: 'Otwarte do {time}',
      closed: 'Zamknięte, otwieramy {day} o {time}',
      today: 'dziś',
      tomorrow: 'jutro',
      days: ['w niedzielę', 'w poniedziałek', 'we wtorek', 'w środę', 'w czwartek', 'w piątek', 'w sobotę']
    },
    services: {
      title: 'Cennik',
      lead: 'Każda usługa obejmuje mycie głowy, stylizację i krótką konsultację. Płacisz na miejscu kartą, BLIKIEM lub gotówką.',
      book: 'Zarezerwuj',
      minutes: '{n} min',
      items: {
        cut: { name: 'Strzyżenie męskie', desc: 'Nożyczki, maszynka albo jedno i drugie. Dopasowane do kształtu głowy i tego, jak układasz włosy.' },
        combo: { name: 'Strzyżenie i broda', desc: 'Włosy, kontur brody i gorący ręcznik na koniec.' },
        beard: { name: 'Trymowanie brody', desc: 'Kształt, linia policzków i szyi, olejek pielęgnacyjny.' },
        shave: { name: 'Golenie brzytwą', desc: 'Klasyczne golenie na mokro z gorącymi kompresami.' },
        buzz: { name: 'Strzyżenie maszynką', desc: 'Jedna długość na całej głowie. Szybko i równo.' },
        kids: { name: 'Strzyżenie dziecięce', desc: 'Dla chłopców do 12 lat. Bez pośpiechu i z bajką na tablecie.' }
      }
    },
    barbers: {
      title: 'Barberzy',
      lead: 'Trzy osoby, trzy specjalności. Wybierz kogoś konkretnego albo pierwszy wolny termin.',
      book: 'Umów się do {name}',
      speaks: 'Mówi po: {langs}',
      langs: { pl: 'polsku', en: 'angielsku', ru: 'rosyjsku', ua: 'ukraińsku' },
      people: {
        kuba: { name: 'Kuba', role: 'Fade i krótkie formy', bio: 'Precyzyjne przejścia i ostre linie. Za fotelem od ośmiu lat.', to: 'Kuby' },
        ola: { name: 'Ola', role: 'Cięcia nożyczkami', bio: 'Dłuższe włosy i tekstura. Fryzury, które układają się same po myciu.', to: 'Oli' },
        artem: { name: 'Artem', role: 'Broda i brzytwa', bio: 'Brody każdej długości i pełny rytuał golenia na gorąco.', to: 'Artema' }
      }
    },
    booking: {
      title: 'Rezerwacja online',
      lead: 'Cztery kroki i gotowe. Potwierdzenie zobaczysz od razu na tej stronie.',
      steps: ['Usługa', 'Barber', 'Termin', 'Dane'],
      chooseService: 'Wybierz usługę',
      chooseBarber: 'Do kogo się zapisujesz?',
      chooseTime: 'Wybierz dzień i godzinę',
      yourDetails: 'Twoje dane',
      any: 'Dowolny barber',
      anyNote: 'Najwięcej wolnych godzin',
      today: 'Dziś',
      tomorrow: 'Jutro',
      noSlots: 'Tego dnia wszystkie godziny są zajęte. Wybierz inny dzień.',
      closed: 'W niedzielę jesteśmy zamknięci. Wybierz inny dzień.',
      name: 'Imię',
      phone: 'Telefon',
      note: 'Uwagi (opcjonalnie)',
      notePh: 'Np. chcę zostawić długość na górze',
      consent: 'Zgadzam się na kontakt telefoniczny w sprawie tej wizyty.',
      errName: 'Wpisz imię, żebyśmy wiedzieli, kogo zaprosić na fotel.',
      errPhone: 'Wpisz numer telefonu, np. 600 123 456.',
      errConsent: 'Zaznacz zgodę, żebyśmy mogli potwierdzić wizytę.',
      back: 'Wstecz',
      next: 'Dalej',
      confirm: 'Potwierdź rezerwację',
      summary: 'Twoja wizyta',
      sService: 'Usługa',
      sBarber: 'Barber',
      sWhen: 'Termin',
      sTotal: 'Płacisz na miejscu',
      empty: 'Wybierz usługę, żeby zacząć.',
      okTitle: 'Rezerwacja potwierdzona',
      okText: 'Czekamy na Ciebie {when}. Strzyże {barber}.',
      okCode: 'Numer rezerwacji',
      ics: 'Dodaj do kalendarza',
      again: 'Nowa rezerwacja',
      mine: 'Twoje wizyty',
      cancel: 'Odwołaj',
      cancelled: 'Wizyta {code} została odwołana.',
      at: '{date}, {time}'
    },
    reviews: {
      title: 'Opinie klientów',
      items: [
        { text: 'Pierwszy barber, u którego nie muszę trzy razy tłumaczyć, o co mi chodzi. Fade wychodzi równo za każdym razem.', who: 'Michał' },
        { text: 'Golenie brzytwą u Artema to mały rytuał. Gorący ręcznik, spokój i ani jednego zacięcia.', who: 'Dmytro' },
        { text: 'Zapisałem się o 7 rano na 9:30 tego samego dnia. Wszedłem punktualnie, bez czekania.', who: 'Paweł' }
      ]
    },
    visit: {
      title: 'Jak do nas trafić',
      addressLabel: 'Adres',
      address: 'ul. Przykładowa 7, 02-001 Warszawa',
      near: '5 minut pieszo od metra Pole Mokotowskie',
      phoneLabel: 'Telefon',
      hours: 'Godziny otwarcia',
      closed: 'zamknięte',
      map: 'Otwórz w Mapach Google'
    },
    faq: {
      title: 'Częste pytania',
      items: [
        { q: 'Jak odwołać albo przełożyć wizytę?', a: 'Kliknij „Odwołaj” przy wizycie w sekcji „Twoje wizyty” albo zadzwoń. Daj nam znać najpóźniej 3 godziny wcześniej.' },
        { q: 'Czy mogę przyjść bez rezerwacji?', a: 'Tak, jeśli ktoś ma wolne okienko. W piątki i soboty lepiej zarezerwować wcześniej.' },
        { q: 'Jak mogę zapłacić?', a: 'Kartą, BLIKIEM lub gotówką, po wizycie.' },
        { q: 'Czy strzyżecie długie włosy?', a: 'Tak. Ola specjalizuje się w dłuższych formach i pracy nożyczkami.' }
      ]
    },
    footer: {
      concept: 'Projekt koncepcyjny. Brzask Barbers to fikcyjna marka, a rezerwacje zapisują się wyłącznie w Twojej przeglądarce.',
      made: 'Projekt i kod'
    }
  },

  en: {
    locale: 'en-GB',
    ui: {
      skip: 'Skip to content',
      menu: 'Menu'
    },
    nav: {
      services: 'Prices',
      barbers: 'Barbers',
      booking: 'Booking',
      visit: 'Contact'
    },
    cta: 'Book a visit',
    hero: {
      plate: 'barber shop in Mokotów',
      lead: 'Haircuts, beards and straight razor shaves at a calm pace. No queue, because you book your slot online in a minute.',
      prices: 'See prices'
    },
    status: {
      open: 'Open until {time}',
      closed: 'Closed, opens {day} at {time}',
      today: 'today',
      tomorrow: 'tomorrow',
      days: ['on Sunday', 'on Monday', 'on Tuesday', 'on Wednesday', 'on Thursday', 'on Friday', 'on Saturday']
    },
    services: {
      title: 'Prices',
      lead: 'Every service includes a wash, styling and a short consultation. Pay on site by card, BLIK or cash.',
      book: 'Book',
      minutes: '{n} min',
      items: {
        cut: { name: 'Men’s haircut', desc: 'Scissors, clippers or both. Shaped to your head and the way you style your hair.' },
        combo: { name: 'Haircut and beard', desc: 'Hair, beard line-up and a hot towel to finish.' },
        beard: { name: 'Beard trim', desc: 'Shape, cheek and neck lines, conditioning oil.' },
        shave: { name: 'Straight razor shave', desc: 'Classic wet shave with hot compresses.' },
        buzz: { name: 'Buzz cut', desc: 'One length all over. Quick and even.' },
        kids: { name: 'Kids’ haircut', desc: 'For boys up to 12. No rush, with cartoons on a tablet.' }
      }
    },
    barbers: {
      title: 'Barbers',
      lead: 'Three people, three specialities. Pick someone you like or take the first free slot.',
      book: 'Book with {name}',
      speaks: 'Speaks {langs}',
      langs: { pl: 'Polish', en: 'English', ru: 'Russian', ua: 'Ukrainian' },
      people: {
        kuba: { name: 'Kuba', role: 'Fades and short cuts', bio: 'Precise blends and sharp lines. Behind the chair for eight years.', to: 'Kuba' },
        ola: { name: 'Ola', role: 'Scissor cuts', bio: 'Longer hair and texture. Cuts that fall into place after a wash.', to: 'Ola' },
        artem: { name: 'Artem', role: 'Beards and razor', bio: 'Beards of every length and the full hot shave ritual.', to: 'Artem' }
      }
    },
    booking: {
      title: 'Book online',
      lead: 'Four steps and you’re done. You’ll see the confirmation right on this page.',
      steps: ['Service', 'Barber', 'Time', 'Details'],
      chooseService: 'Choose a service',
      chooseBarber: 'Who would you like?',
      chooseTime: 'Pick a day and time',
      yourDetails: 'Your details',
      any: 'Any barber',
      anyNote: 'Most free slots',
      today: 'Today',
      tomorrow: 'Tomorrow',
      noSlots: 'Every slot is taken on this day. Try another day.',
      closed: 'We’re closed on Sundays. Try another day.',
      name: 'Name',
      phone: 'Phone',
      note: 'Notes (optional)',
      notePh: 'E.g. keep the length on top',
      consent: 'You may call me about this visit.',
      errName: 'Enter your name so we know who’s taking the chair.',
      errPhone: 'Enter a phone number, e.g. 600 123 456.',
      errConsent: 'Tick the box so we can confirm your visit.',
      back: 'Back',
      next: 'Next',
      confirm: 'Confirm booking',
      summary: 'Your visit',
      sService: 'Service',
      sBarber: 'Barber',
      sWhen: 'When',
      sTotal: 'Pay on site',
      empty: 'Choose a service to start.',
      okTitle: 'Booking confirmed',
      okText: 'See you {when}. Your barber is {barber}.',
      okCode: 'Booking number',
      ics: 'Add to calendar',
      again: 'New booking',
      mine: 'Your visits',
      cancel: 'Cancel',
      cancelled: 'Visit {code} has been cancelled.',
      at: '{date} at {time}'
    },
    reviews: {
      title: 'What clients say',
      items: [
        { text: 'The first barber I don’t have to explain things to three times. The fade comes out even every single time.', who: 'Michał' },
        { text: 'A razor shave with Artem is a small ritual. Hot towel, calm, not a single nick.', who: 'Dmytro' },
        { text: 'Booked at 7 am for 9:30 the same day. Walked in on time, no waiting.', who: 'Paweł' }
      ]
    },
    visit: {
      title: 'How to find us',
      addressLabel: 'Address',
      address: 'ul. Przykładowa 7, 02-001 Warsaw',
      near: '5 minutes’ walk from Pole Mokotowskie metro',
      phoneLabel: 'Phone',
      hours: 'Opening hours',
      closed: 'closed',
      map: 'Open in Google Maps'
    },
    faq: {
      title: 'Questions',
      items: [
        { q: 'How do I cancel or move my visit?', a: 'Press “Cancel” next to the visit under “Your visits”, or give us a call. Please let us know at least 3 hours ahead.' },
        { q: 'Can I walk in without booking?', a: 'Yes, if someone has a free slot. On Fridays and Saturdays it’s better to book ahead.' },
        { q: 'How can I pay?', a: 'Card, BLIK or cash, after your visit.' },
        { q: 'Do you cut long hair?', a: 'Yes. Ola specialises in longer styles and scissor work.' }
      ]
    },
    footer: {
      concept: 'Concept project. Brzask Barbers is a fictional brand, and bookings are stored only in your browser.',
      made: 'Design and code'
    }
  },

  ru: {
    locale: 'ru-RU',
    ui: {
      skip: 'Перейти к содержанию',
      menu: 'Меню'
    },
    nav: {
      services: 'Цены',
      barbers: 'Барберы',
      booking: 'Запись',
      visit: 'Контакты'
    },
    cta: 'Записаться',
    hero: {
      plate: 'барбершоп на Мокотуве',
      lead: 'Стрижка, борода и бритьё опасной бритвой без спешки. Без очереди: время выбираешь онлайн за минуту.',
      prices: 'Смотреть цены'
    },
    status: {
      open: 'Открыто до {time}',
      closed: 'Закрыто, откроемся {day} в {time}',
      today: 'сегодня',
      tomorrow: 'завтра',
      days: ['в воскресенье', 'в понедельник', 'во вторник', 'в среду', 'в четверг', 'в пятницу', 'в субботу']
    },
    services: {
      title: 'Цены',
      lead: 'В каждую услугу входят мытьё головы, укладка и короткая консультация. Оплата на месте картой, BLIK или наличными.',
      book: 'Записаться',
      minutes: '{n} мин',
      items: {
        cut: { name: 'Мужская стрижка', desc: 'Ножницы, машинка или и то и другое. Под форму головы и под то, как ты укладываешь волосы.' },
        combo: { name: 'Стрижка и борода', desc: 'Волосы, контур бороды и горячее полотенце в конце.' },
        beard: { name: 'Оформление бороды', desc: 'Форма, линия щёк и шеи, масло для ухода.' },
        shave: { name: 'Бритьё опасной бритвой', desc: 'Классическое влажное бритьё с горячими компрессами.' },
        buzz: { name: 'Стрижка машинкой', desc: 'Одна длина по всей голове. Быстро и ровно.' },
        kids: { name: 'Детская стрижка', desc: 'Для мальчиков до 12 лет. Без спешки и с мультиками на планшете.' }
      }
    },
    barbers: {
      title: 'Барберы',
      lead: 'Три человека, три специализации. Выбери конкретного мастера или ближайшее свободное время.',
      book: 'Записаться к {name}',
      speaks: 'Говорит на: {langs}',
      langs: { pl: 'польском', en: 'английском', ru: 'русском', ua: 'украинском' },
      people: {
        kuba: { name: 'Куба', role: 'Фейды и короткие стрижки', bio: 'Точные переходы и чёткие линии. В профессии восемь лет.', to: 'Кубе' },
        ola: { name: 'Оля', role: 'Стрижки ножницами', bio: 'Длинные волосы и текстура. Причёски, которые сами ложатся после мытья.', to: 'Оле' },
        artem: { name: 'Артём', role: 'Борода и бритва', bio: 'Бороды любой длины и полный ритуал горячего бритья.', to: 'Артёму' }
      }
    },
    booking: {
      title: 'Онлайн-запись',
      lead: 'Четыре шага, и готово. Подтверждение увидишь сразу на этой странице.',
      steps: ['Услуга', 'Барбер', 'Время', 'Данные'],
      chooseService: 'Выбери услугу',
      chooseBarber: 'К кому записываешься?',
      chooseTime: 'Выбери день и время',
      yourDetails: 'Твои данные',
      any: 'Любой барбер',
      anyNote: 'Больше всего свободного времени',
      today: 'Сегодня',
      tomorrow: 'Завтра',
      noSlots: 'В этот день всё занято. Выбери другой день.',
      closed: 'По воскресеньям мы закрыты. Выбери другой день.',
      name: 'Имя',
      phone: 'Телефон',
      note: 'Комментарий (необязательно)',
      notePh: 'Например, оставить длину сверху',
      consent: 'Согласен, чтобы мне позвонили по поводу этой записи.',
      errName: 'Введи имя, чтобы мы знали, кого ждать.',
      errPhone: 'Введи номер телефона, например 600 123 456.',
      errConsent: 'Отметь согласие, чтобы мы могли подтвердить запись.',
      back: 'Назад',
      next: 'Дальше',
      confirm: 'Подтвердить запись',
      summary: 'Твоя запись',
      sService: 'Услуга',
      sBarber: 'Барбер',
      sWhen: 'Когда',
      sTotal: 'Оплата на месте',
      empty: 'Выбери услугу, чтобы начать.',
      okTitle: 'Запись подтверждена',
      okText: 'Ждём тебя {when}. Тебя подстрижёт {barber}.',
      okCode: 'Номер записи',
      ics: 'Добавить в календарь',
      again: 'Новая запись',
      mine: 'Твои записи',
      cancel: 'Отменить',
      cancelled: 'Запись {code} отменена.',
      at: '{date} в {time}'
    },
    reviews: {
      title: 'Отзывы клиентов',
      items: [
        { text: 'Первый барбер, которому не нужно трижды объяснять, чего я хочу. Фейд каждый раз получается ровным.', who: 'Михал' },
        { text: 'Бритьё у Артёма — это маленький ритуал. Горячее полотенце, спокойствие и ни одного пореза.', who: 'Дмитрий' },
        { text: 'Записался в 7 утра на 9:30 того же дня. Зашёл ровно ко времени, без ожидания.', who: 'Павел' }
      ]
    },
    visit: {
      title: 'Как нас найти',
      addressLabel: 'Адрес',
      address: 'ul. Przykładowa 7, 02-001 Warszawa',
      near: '5 минут пешком от метро Pole Mokotowskie',
      phoneLabel: 'Телефон',
      hours: 'Часы работы',
      closed: 'выходной',
      map: 'Открыть в Google Картах'
    },
    faq: {
      title: 'Частые вопросы',
      items: [
        { q: 'Как отменить или перенести запись?', a: 'Нажми «Отменить» рядом с записью в разделе «Твои записи» или позвони нам. Предупреди минимум за 3 часа.' },
        { q: 'Можно прийти без записи?', a: 'Да, если у кого-то есть свободное окно. В пятницу и субботу лучше записаться заранее.' },
        { q: 'Как можно оплатить?', a: 'Картой, BLIK или наличными после визита.' },
        { q: 'Вы стрижёте длинные волосы?', a: 'Да. Оля специализируется на длинных стрижках и работе ножницами.' }
      ]
    },
    footer: {
      concept: 'Концептуальный проект. Brzask Barbers — вымышленный бренд, а записи сохраняются только в твоём браузере.',
      made: 'Дизайн и код'
    }
  }
};
