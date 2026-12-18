import type { Locale } from './locales';

const en = {
  meta: {
    title: 'Comraide — a self-hosted journal in Telegram',
    description: 'Comraide is a self-hosted personal journal that lives in your Telegram chat. Write freely, keep your data on your own server, and ask for lists and totals later.',
    imageAlt: 'Comraide, a self-hosted personal journal in Telegram',
  },
  nav: {
    skip: 'Skip to content',
    home: 'Comraide home',
    privacy: 'Privacy',
    install: 'Install',
    roadmap: 'Roadmap',
    github: 'GitHub',
    language: 'Language',
    mainNavigation: 'Main navigation',
  },
  installCommand: {
    label: 'Install command',
    copy: 'Copy command',
    copied: 'Copied',
    selected: 'Command selected',
  },
  hero: {
    eyebrow: 'A self-hosted journal in Telegram',
    lead: 'Write short messages about your life in Telegram, and Comraide understands them, files them away, and helps you look back later.',
    githubCta: 'Visit the GitHub repository',
    demoCta: 'Try the demo bot',
    chat: {
      subtitle: 'journal chat',
      badge: 'example',
      userStart: 'started a workout',
      botStart: 'Saved. I will keep new notes with this workout until you finish it.',
      finishAction: 'Finish workout',
      userRowing: '20 minutes of rowing',
      botRowing: 'Added to your workout: 20 minutes of rowing.',
      listResult: 'Today: workout · 20 minutes of rowing',
      caption: 'An invented example showing the kind of exchange Comraide supports.',
    },
  },
  how: {
    eyebrow: 'How it works',
    title: 'Write like a message. Remember like a journal.',
    intro: 'There is nothing to set up before you start. Tell the bot what happened, and it organizes the note for you.',
    write: {
      title: 'Write freely',
      text: 'Record a workout, a meal, a trip, or how you feel. Comraide understands the message, files it away, and confirms what it saved.',
    },
    categories: {
      title: 'No fixed categories',
      text: 'The bot invents tags as needed and reuses your own. Tracking something new needs no configuration.',
    },
    ask: {
      title: 'Ask later',
      beforeList: 'Ask for lists and totals with ',
      betweenCommands: ' and ',
      afterStats: '.',
    },
    context: {
      title: 'Context that stays useful',
      dates: 'Comraide understands dates relative to when you write, in your timezone. Measurements stay in their original units; they are never converted.',
      ongoingBefore: 'Write ',
      ongoingCommand: 'started a workout',
      ongoingAfter: ' and follow-up messages attach to that activity until you tap the finish button, write that it ended, or 8 hours pass.',
      memory: 'Stable facts such as your location, age, weight, occupation, or anything else are remembered with their last-updated time and given back to the model as context.',
    },
    shared: {
      title: 'Made for shared operation',
      users: 'Several people can share one installation, and each person sees only their own data. Access can be restricted to chosen Telegram user IDs.',
      admin: 'A web admin interface lets the person running the server browse users and transcripts and manage admin accounts.',
      interfacesBeforeRetry: 'The interface is available in English, Russian, and Spanish, and the bot answers in the language of the message. Commands include ',
      betweenRetryLanguage: ', ',
      betweenLanguageHelp: ', and ',
      afterHelp: '.',
    },
    limits: {
      title: 'Honest limits',
      text: 'Comraide is text only: photos, voice messages, and files are ignored. It does not draw charts, give advice, or convert units. Deleting a message in Telegram does not delete the local copy. It works in private chats only.',
    },
  },
  privacy: {
    eyebrow: 'Privacy',
    title: 'Your journal stays on your server.',
    intro: 'Comraide is self-hosted. Its privacy shape is simple enough to explain without small print.',
    database: {
      title: 'Your database',
      text: 'The journal lives only in the database on the server run by you or the person who installed it for you. Telegram transports the messages.',
    },
    ai: {
      title: 'Your AI choice',
      text: "The person running the server chooses the OpenAI-compatible endpoint. It receives the current message text, the user's timezone, recent tag names, and stored memory facts.",
    },
    telemetry: {
      title: 'No telemetry',
      text: 'There is no telemetry and no other outbound integration. The site itself has no analytics, tracking, or cookies.',
    },
    notReceived: {
      title: 'What the AI endpoint does not receive',
      text: "It never receives other messages, Telegram identifiers, or database credentials. Let's Encrypt sees only the admin domain name and contact email needed for automatic HTTPS.",
    },
  },
  install: {
    eyebrow: 'Installation',
    title: 'One command on a small server.',
    intro: 'The installer sets up Comraide with automatic HTTPS. You need four things before you begin.',
    documentationBeforeLink: 'Read the full documentation in the ',
    documentationLink: 'Comraide GitHub repository',
    documentationAfterLink: '.',
    steps: [
      {
        title: 'A small Linux VPS',
        text: 'It should have Docker installed.',
      },
      {
        title: 'A domain name',
        text: 'This is used for the web admin interface and automatic HTTPS.',
      },
      {
        title: 'A Telegram bot token',
        text: 'Create a bot with @BotFather in Telegram.',
      },
      {
        title: 'An AI endpoint',
        text: 'Choose an OpenAI-compatible endpoint and model.',
      },
    ],
  },
  roadmap: {
    eyebrow: 'Roadmap',
    title: 'Where Comraide is heading',
    intro: 'These are directions for the project, not promises.',
    items: [
      {
        title: 'Platform-agnostic',
        text: 'Run anywhere, eventually even locally on a phone.',
      },
      {
        title: 'End-to-end encryption',
        text: 'A journal no one but the user can read.',
      },
      {
        title: 'Privacy-respecting AI',
        text: 'Providers that do not track data, and local models.',
      },
      {
        title: 'User-facing analytics',
        text: 'A Telegram mini-app for exploring your journal.',
      },
    ],
  },
};

export type Translation = typeof en;

const ru: Translation = {
  meta: {
    title: 'Comraide — личный дневник на собственном сервере в Telegram',
    description: 'Comraide — это личный дневник на вашем собственном сервере, который живёт в чате Telegram. Пишите свободно, храните данные у себя и позже запрашивайте списки и итоги.',
    imageAlt: 'Comraide, личный дневник на собственном сервере в Telegram',
  },
  nav: {
    skip: 'Перейти к содержанию',
    home: 'Главная страница Comraide',
    privacy: 'Конфиденциальность',
    install: 'Установка',
    roadmap: 'Планы',
    github: 'GitHub',
    language: 'Язык',
    mainNavigation: 'Основная навигация',
  },
  installCommand: {
    label: 'Команда установки',
    copy: 'Копировать команду',
    copied: 'Скопировано',
    selected: 'Команда выделена',
  },
  hero: {
    eyebrow: 'Дневник на собственном сервере в Telegram',
    lead: 'Пишите короткие сообщения о своей жизни в Telegram, а Comraide разберёт их, сохранит и поможет позже вспомнить записанное.',
    githubCta: 'Открыть репозиторий на GitHub',
    demoCta: 'Открыть демо-бота',
    chat: {
      subtitle: 'чат дневника',
      badge: 'пример',
      userStart: 'начинаю тренировку',
      botStart: 'Сохранено. Новые заметки будут относиться к этой тренировке, пока вы её не завершите.',
      finishAction: 'Завершить тренировку',
      userRowing: '20 минут гребли',
      botRowing: 'Добавлено к вашей тренировке: 20 минут гребли.',
      listResult: 'Сегодня: тренировка · 20 минут гребли',
      caption: 'Выдуманный пример, показывающий тип диалога, который поддерживает Comraide.',
    },
  },
  how: {
    eyebrow: 'Как это работает',
    title: 'Пишите как в чате. Возвращайтесь к записям, как в дневнике.',
    intro: 'Ничего не нужно настраивать перед началом. Расскажите боту, что произошло, и он сам организует запись.',
    write: {
      title: 'Пишите свободно',
      text: 'Записывайте тренировку, еду, поездку или своё состояние. Comraide поймёт сообщение, сохранит его и подтвердит, что именно он сохранил.',
    },
    categories: {
      title: 'Без фиксированных категорий',
      text: 'Бот придумывает теги по мере необходимости и повторно использует ваши собственные. Для отслеживания чего-то нового не нужна настройка.',
    },
    ask: {
      title: 'Спросите позже',
      beforeList: 'Запрашивайте списки и итоги с помощью ',
      betweenCommands: ' и ',
      afterStats: '.',
    },
    context: {
      title: 'Контекст, который остаётся полезным',
      dates: 'Comraide понимает даты относительно момента, когда вы пишете, в вашем часовом поясе. Измерения остаются в исходных единицах и никогда не преобразуются.',
      ongoingBefore: 'Напишите ',
      ongoingCommand: 'начинаю тренировку',
      ongoingAfter: ', и следующие сообщения будут привязаны к этой активности, пока вы не нажмёте кнопку завершения, не напишете, что она закончилась, или пока не пройдёт 8 часов.',
      memory: 'Постоянные данные, например местоположение, возраст, вес, род занятий или что-то ещё, запоминаются с временем последнего обновления и передаются модели как контекст.',
    },
    shared: {
      title: 'Рассчитан на совместное использование',
      users: 'Одну установку могут использовать несколько человек, и каждый видит только свои данные. Доступ можно ограничить выбранными идентификаторами пользователей Telegram.',
      admin: 'Веб-интерфейс администратора позволяет человеку, который обслуживает сервер, просматривать пользователей и тексты диалогов, а также управлять учётными записями администраторов.',
      interfacesBeforeRetry: 'Интерфейс доступен на английском, русском и испанском языках, а бот отвечает на языке сообщения. Среди команд — ',
      betweenRetryLanguage: ', ',
      betweenLanguageHelp: ' и ',
      afterHelp: '.',
    },
    limits: {
      title: 'Честные ограничения',
      text: 'Comraide работает только с текстом: фотографии, голосовые сообщения и файлы игнорируются. Он не строит графики, не даёт советы и не преобразует единицы измерения. Удаление сообщения в Telegram не удаляет локальную копию. Он работает только в личных чатах.',
    },
  },
  privacy: {
    eyebrow: 'Конфиденциальность',
    title: 'Ваш дневник остаётся на вашем сервере.',
    intro: 'Comraide работает на вашем собственном сервере. Его модель конфиденциальности достаточно проста, чтобы объяснить её без мелкого шрифта.',
    database: {
      title: 'Ваша база данных',
      text: 'Дневник хранится только в базе данных на сервере, который обслуживаете вы или человек, установивший его для вас. Telegram передаёт сообщения.',
    },
    ai: {
      title: 'Ваш выбор ИИ',
      text: 'Человек, обслуживающий сервер, выбирает сервис ИИ, совместимый с OpenAI. Он получает текст текущего сообщения, часовой пояс пользователя, названия недавних тегов и сохранённые факты из памяти.',
    },
    telemetry: {
      title: 'Без телеметрии',
      text: 'Нет ни телеметрии, ни других исходящих интеграций. У самого сайта нет аналитики, отслеживания или файлов cookie.',
    },
    notReceived: {
      title: 'Что не получает ИИ-сервис',
      text: 'Он никогда не получает другие сообщения, идентификаторы Telegram или учётные данные базы данных. Let\'s Encrypt видит только доменное имя административного интерфейса и контактный адрес электронной почты, необходимые для автоматического HTTPS.',
    },
  },
  install: {
    eyebrow: 'Установка',
    title: 'Одна команда на небольшом сервере.',
    intro: 'Программа установки настраивает Comraide с автоматическим HTTPS. Перед началом вам понадобятся четыре вещи.',
    documentationBeforeLink: 'Полную документацию читайте в ',
    documentationLink: 'репозитории Comraide на GitHub',
    documentationAfterLink: '.',
    steps: [
      {
        title: 'Небольшой виртуальный сервер с Linux',
        text: 'На нём должен быть установлен Docker.',
      },
      {
        title: 'Доменное имя',
        text: 'Оно используется для веб-интерфейса администратора и автоматического HTTPS.',
      },
      {
        title: 'Токен бота Telegram',
        text: 'Создайте бота через @BotFather в Telegram.',
      },
      {
        title: 'ИИ-сервис',
        text: 'Выберите сервис, совместимый с OpenAI, и модель.',
      },
    ],
  },
  roadmap: {
    eyebrow: 'Планы',
    title: 'Куда движется Comraide',
    intro: 'Это направления развития проекта, а не обещания.',
    items: [
      {
        title: 'Независимость от платформы',
        text: 'Запускаться где угодно — со временем даже локально на телефоне.',
      },
      {
        title: 'Сквозное шифрование',
        text: 'Дневник, который может прочитать только его владелец.',
      },
      {
        title: 'ИИ, уважающий конфиденциальность',
        text: 'Поставщики, которые не отслеживают данные, и локальные модели.',
      },
      {
        title: 'Аналитика для пользователя',
        text: 'Мини-приложение Telegram для изучения вашего дневника.',
      },
    ],
  },
};

const es: Translation = {
  meta: {
    title: 'Comraide — un diario personal autoalojado en Telegram',
    description: 'Comraide es un diario personal autoalojado que vive en tu chat de Telegram. Escribe libremente, conserva tus datos en tu propio servidor y pide listas y totales más tarde.',
    imageAlt: 'Comraide, un diario personal autoalojado en Telegram',
  },
  nav: {
    skip: 'Ir al contenido',
    home: 'Página principal de Comraide',
    privacy: 'Privacidad',
    install: 'Instalación',
    roadmap: 'Hoja de ruta',
    github: 'GitHub',
    language: 'Idioma',
    mainNavigation: 'Navegación principal',
  },
  installCommand: {
    label: 'Comando de instalación',
    copy: 'Copiar comando',
    copied: 'Copiado',
    selected: 'Comando seleccionado',
  },
  hero: {
    eyebrow: 'Un diario autoalojado en Telegram',
    lead: 'Escribe mensajes cortos sobre tu vida en Telegram, y Comraide los entiende, los archiva y te ayuda a repasar tu diario más tarde.',
    githubCta: 'Visitar el repositorio de GitHub',
    demoCta: 'Probar la demo del bot',
    chat: {
      subtitle: 'chat del diario',
      badge: 'ejemplo',
      userStart: 'empecé un entrenamiento',
      botStart: 'Guardado. Seguiré añadiendo notas nuevas a este entrenamiento hasta que lo finalices.',
      finishAction: 'Finalizar entrenamiento',
      userRowing: '20 minutos de remo',
      botRowing: 'Añadido a tu entrenamiento: 20 minutos de remo.',
      listResult: 'Hoy: entrenamiento · 20 minutos de remo',
      caption: 'Un ejemplo inventado que muestra el tipo de conversación que Comraide permite.',
    },
  },
  how: {
    eyebrow: 'Cómo funciona',
    title: 'Escribe como en un chat. Vuelve a tus notas como en un diario.',
    intro: 'No hay nada que configurar antes de empezar. Cuéntale al bot lo que ha pasado y organizará la nota por ti.',
    write: {
      title: 'Escribe libremente',
      text: 'Registra un entrenamiento, una comida, un viaje o cómo te sientes. Comraide entiende el mensaje, lo archiva y confirma lo que guardó.',
    },
    categories: {
      title: 'Sin categorías fijas',
      text: 'El bot inventa etiquetas según sea necesario y reutiliza las tuyas. Empezar a registrar algo nuevo no requiere configuración.',
    },
    ask: {
      title: 'Pregunta más tarde',
      beforeList: 'Pide listas y totales con ',
      betweenCommands: ' y ',
      afterStats: '.',
    },
    context: {
      title: 'Contexto que sigue siendo útil',
      dates: 'Comraide entiende las fechas en relación con el momento en que escribes, en tu zona horaria. Las medidas se mantienen en sus unidades originales; nunca se convierten.',
      ongoingBefore: 'Escribe ',
      ongoingCommand: 'empecé un entrenamiento',
      ongoingAfter: ' y los mensajes posteriores se adjuntarán a esa actividad hasta que pulses el botón de finalizar, escribas que terminó o pasen 8 horas.',
      memory: 'Los datos duraderos, como tu ubicación, edad, peso, ocupación o cualquier otra cosa, se recuerdan con la hora de su última actualización y se proporcionan al modelo como contexto.',
    },
    shared: {
      title: 'Diseñado para uso compartido',
      users: 'Varias personas pueden compartir una instalación, y cada una ve solo sus propios datos. El acceso puede restringirse a los identificadores de usuario de Telegram elegidos.',
      admin: 'Una interfaz web de administración permite a la persona que gestiona el servidor ver usuarios y transcripciones y administrar cuentas de administrador.',
      interfacesBeforeRetry: 'La interfaz está disponible en inglés, ruso y español, y el bot responde en el idioma del mensaje. Los comandos incluyen ',
      betweenRetryLanguage: ', ',
      betweenLanguageHelp: ' y ',
      afterHelp: '.',
    },
    limits: {
      title: 'Límites honestos',
      text: 'Comraide solo funciona con texto: las fotos, los mensajes de voz y los archivos se ignoran. No crea gráficos, no da consejos ni convierte unidades. Eliminar un mensaje en Telegram no elimina la copia local. Solo funciona en chats privados.',
    },
  },
  privacy: {
    eyebrow: 'Privacidad',
    title: 'Tu diario permanece en tu servidor.',
    intro: 'Comraide es autoalojado. Su enfoque de privacidad es lo bastante simple como para explicarlo sin letra pequeña.',
    database: {
      title: 'Tu base de datos',
      text: 'El diario vive solo en la base de datos del servidor gestionado por ti o por la persona que lo instaló para ti. Telegram transporta los mensajes.',
    },
    ai: {
      title: 'Tu elección de IA',
      text: 'La persona que gestiona el servidor elige el servicio de IA compatible con OpenAI. Este recibe el texto del mensaje actual, la zona horaria del usuario, los nombres de etiquetas recientes y los datos guardados en la memoria.',
    },
    telemetry: {
      title: 'Sin telemetría',
      text: 'No hay telemetría ni ninguna otra integración saliente. Este sitio tampoco tiene analítica, seguimiento ni cookies.',
    },
    notReceived: {
      title: 'Lo que el servicio de IA no recibe',
      text: 'Nunca recibe otros mensajes, identificadores de Telegram ni credenciales de la base de datos. Let\'s Encrypt solo ve el nombre de dominio de la interfaz de administración y el correo electrónico de contacto necesarios para el HTTPS automático.',
    },
  },
  install: {
    eyebrow: 'Instalación',
    title: 'Un comando en un servidor pequeño.',
    intro: 'El instalador configura Comraide con HTTPS automático. Necesitas cuatro cosas antes de empezar.',
    documentationBeforeLink: 'Lee la documentación completa en el ',
    documentationLink: 'repositorio de Comraide en GitHub',
    documentationAfterLink: '.',
    steps: [
      {
        title: 'Un VPS pequeño con Linux',
        text: 'Debe tener Docker instalado.',
      },
      {
        title: 'Un nombre de dominio',
        text: 'Se usa para la interfaz web de administración y el HTTPS automático.',
      },
      {
        title: 'Un token de bot de Telegram',
        text: 'Crea un bot con @BotFather en Telegram.',
      },
      {
        title: 'Un servicio de IA',
        text: 'Elige un servicio compatible con OpenAI y un modelo.',
      },
    ],
  },
  roadmap: {
    eyebrow: 'Hoja de ruta',
    title: 'Hacia dónde va Comraide',
    intro: 'Estas son direcciones del proyecto, no promesas.',
    items: [
      {
        title: 'Independiente de la plataforma',
        text: 'Ejecutarse en cualquier lugar, con el tiempo incluso localmente en un teléfono.',
      },
      {
        title: 'Cifrado de extremo a extremo',
        text: 'Un diario que solo pueda leer quien lo escribe.',
      },
      {
        title: 'IA que respeta la privacidad',
        text: 'Proveedores que no rastrean datos y modelos locales.',
      },
      {
        title: 'Analítica para usuarios',
        text: 'Una miniaplicación de Telegram para explorar tu diario.',
      },
    ],
  },
};

export const translations: Record<Locale, Translation> = {
  en,
  ru,
  es,
};
