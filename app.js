(function(){
"use strict";
var TR = {
  en: {
    nav: {yourLearning:"YOUR LEARNING", home:"Home", mocks:"Mock tests", writing:"Writing", speaking:"Speaking", plan:"Study plan", vocab:"Vocabulary", games:"Games", tools:"Tools", results:"Results", settings:"Settings"},
    home: {kicker:"YOUR NEXT MILESTONE", title:"Make your next <em>band</em> happen.", desc:"Thoughtful practice, clear feedback, and a path that fits your goal.", explore:"Explore free mocks ↗", writing:"Open Writing studio →", welcomeBack:"Welcome back, {name}.", littleProgress:"A little progress, every day.", freePractice:"FREE IELTS-STYLE PRACTICE", yourTarget:"YOUR TARGET", ieltsBand:"IELTS band", everyStep:"Every focused practice brings the goal closer.", goodMorning:"Good {time}, {name}.", oneStep:"One focused session is a step forward.", fourSkills:"YOUR FOUR SKILLS", practiceProfile:"Practice profile", seeProgress:"See progress ↗", todayPath:"Today's path", chooseSkill:"Choose one skill", reviewAnswers:"Review your answers", startPractice:"Start free practice →", latestResult:"Latest result", attempts:"attempts", keepMomentum:"KEEP YOUR MOMENTUM", writingStudio:"Writing studio", writingSub:"Writing prompts · editor & timer", speakingRoom:"Speaking room", speakingSub:"Part 1, cue cards & practice", nextStep:"CHOOSE YOUR NEXT STEP", honesty:"Original IELTS-style practice. Not an official or copied exam."},
    mocks: {kicker:"IELTS PRACTICE LIBRARY", title:"Mocks that live here.", subtitle:"Full-length original practice papers, with a timer, answer review and estimated band.", libCount:"Full-length original mocks", noticeTitle:"Practice freely, right here.", noticeText:"Original IELTS-style papers; no GoPrep or official-site account needed. These are not official or copied exam questions.", noPaywall:"NO PAYWALL", builtFor:"BUILT FOR REAL PRACTICE", f1:"Timed attempts", f2:"40 questions", f3:"Explanations", f4:"Saved results", moreThan:"MORE THAN MULTIPLE CHOICE", writeSay:"Write it. Say it.<br><em>Get useful feedback.</em>", writingPrompts:"Original writing prompts and speaking cue cards.", openWriting:"Open Writing →", exploreSpeaking:"Explore Speaking ↗", library:"IELTS PRACTICE LIBRARY", freeOriginal:"FREE · ORIGINAL", questions:"questions", suggestedTime:"suggested time", bandEstimate:"band estimate", lastScore:"Last score · {band}", notAttempted:"Not attempted yet", practiseAgain:"Practise again", startMock:"Start mock", backToLibrary:"← Back to library", leaveConfirm:"Leave this mock? Unsubmitted answers may be lost.", timeLeft:"TIME LEFT", paperMap:"PAPER MAP", questions:"Questions", finishMock:"Finish mock →", timeComplete:"TIME COMPLETE", mockComplete:"MOCK COMPLETE", reviewAnswers2:"Learn from every answer", chooseAnother:"Choose another mock →", unofficialEstimate:"Unofficial practice estimate. Conversion varies by IELTS version; this original mock uses its own scale.", answerReview:"ANSWER REVIEW", q:"Q", yourAnswer:"Your answer:", notAnswered:"Not answered", correct:"Correct", incorrect:"Incorrect", readTranscript:"Read the practice transcript", section:"Section", originalPractice:"Original practice questions · score is an estimate."},
    writing: {kicker:"IELTS WRITING", title:"Writing studio.", subtitle:"Original timed prompts with a saved editor and optional AI criteria feedback.", prompts:"prompts", buildResponse:"BUILD A BETTER RESPONSE", purpose:"Practise with purpose.<br><em>Improve one step at a time.</em>", task1Visuals:"Task 1 visuals, letters and Task 2 essays.", task1:"TASK 1", task2:"TASK 2", searchPlaceholder:"Search prompts…", taskSwitch1:"Task 1 · {n} prompts", taskSwitch2:"Task 2 · {n} prompts", promptsCount:"prompts", yourResponse:"YOUR RESPONSE", timer:"Start {min} min timer", words:"words", target:"target", clear:"Clear", requestFeedback:"Request AI feedback →", aiEstimate:"A band estimate for writing requires working server-side AI evaluation; without it you get criteria checklists and self-review, never an invented score. Your text is sent to the server only when you request feedback.", atLeast:"At least {min} words · {min} minutes", taskAchievement:"Task Achievement", coherence:"Coherence & Cohesion", lexical:"Lexical Resource", grammar:"Grammar Range & Accuracy", originalPrompt:"Original practice prompt · not official IELTS", backToPrompts:"← Prompt library", backToPromptsShort:"← Prompts", minWords70:"Write at least 70 words before requesting feedback.", aiNotEnabled:"AI scoring is not enabled", aiSetup:"No band will be invented. Set OPENAI_API_KEY=your-key on the server, restart it and sign in to enable assessment.", sendConfirm:"Send your response for an unofficial AI assessment?", assessing:"Assessing…", estimatedTaskBand:"ESTIMATED TASK BAND", aiFeedback:"AI FEEDBACK · UNOFFICIAL ESTIMATE", strengths:"Strengths", nextSteps:"Next steps", myResults:"My results →", clearDraftConfirm:"Clear this draft?", writingTimeUp:"Writing time is up. Your draft is saved.", timerRunning:"Timer running", task1Label:"Task 1 · {n} prompts", task2Label:"Task 2 · {n} prompts"},
    speaking: {kicker:"IELTS SPEAKING", title:"Speaking room.", subtitle:"Practise Part 1, cue cards, Part 3 follow-ups and recorded responses.", cueCards:"original cue cards", part1:"01 · Part 1", part2:"02 · Part 2 + 3", full:"03 · Full practice", part1Topic:"PART 1 TOPIC", introduction:"INTRODUCTION & INTERVIEW", tip:"Answer in a few connected sentences. Add a reason or example.", part2LongTurn:"PART 2 · LONG TURN", prepare:"1 min prepare", speak:"up to 2 min speak", startPrep:"Start preparation →", part3:"PART 3 · FOLLOW-UP DISCUSSION", developTopic:"Develop the topic", yourSpeaking:"YOUR SPEAKING PRACTICE", record:"Record an answer", recordingReady:"Recording ready", micStarts:"Microphone starts only when you press Record. Audio stays in this tab until requested assessment.", recordingReady2:"Recording is ready in this tab.", record:"Record", stop:"Stop", discard:"Discard", requestFeedback2:"Request AI feedback →", audioEstimate:"A band estimate for speaking is available only when server-side AI evaluation is working. Without it, recordings stay in this tab for self-review — never an invented score.", cueLibrary:"CUE CARD LIBRARY", searchCue:"Search cue cards…", speakNaturally:"Speak naturally. Develop ideas instead of memorising a perfect answer.", part1Short:"Part 1", part2Short:"Part 2 + 3", fullShort:"Full practice", partX:"Part {x} / 3", interview:"Part 1 · interview questions", longTurn:"Part 2 · preparation and long turn", discussion:"Part 3 · discussion follow-ups", prevPart:"← Previous part", nextPart:"Next part →", speakingFeedback:"SPEAKING FEEDBACK · UNOFFICIAL", responseReviewed:"Your response, reviewed.", feedbackBased:"Feedback is based on your recording.", estimatedBand:"ESTIMATED BAND", fourCriteria:"FOUR IELTS CRITERIA", transcript:"Transcript", results2:"My results →", oneMinPrep:"One minute to prepare; then record your response.", micUnavailable:"Microphone unavailable. Check browser permissions.", notConfigured:"The recorder works, but no band or pronunciation feedback is fabricated.", sendAudioConfirm:"Send this audio for an unofficial IELTS speaking assessment?", preparingAudio:"Preparing the audio assessment…", assessmentFailed:"Assessment failed.", noBandReturned:"No estimated band returned.", speakingReviewed:"Your response, reviewed."},
    plan: {kicker:"YOUR STUDY PLAN", title:"Personalised daily plan.", subtitle:"We build a day-by-day plan from your exam date, focused on your weakest skill.", setGoal:"Set your target score and exam date to get your plan.", targetScore:"Target overall band", examDate:"Exam date", daysLeft:"days left until your exam", generatePlan:"Generate my plan", today:"Today", task:"Task", skill:"Skill", duration:"min", completed:"Completed", noPlan:"No plan yet. Set your goal and exam date in Profile.", weakSkill:"Focus on your weakest skill first.", streak:"streak", reminders:"Study reminders", reminderTime:"Reminder time", examCountdown:"Countdown to exam"},
    vocab: {kicker:"YOUR VOCABULARY", title:"Spaced-repetition flashcards.", subtitle:"Words come back for review on a schedule so they stick.", addWord:"Add word", word:"Word", translation:"Translation", example:"Example sentence", known:"Known", learning:"Learning", review:"Review", noWords:"No words yet. Add your first word.", saveWord:"Save word", deleteWord:"Delete", reviewMode:"Review mode", flip:"Flip card", correct:"I knew it", wrong:"I forgot it"},
    games: {kicker:"IELTS GAMES", title:"Train through play.", subtitle:"Short games to sharpen reading speed, listening and vocabulary.", runner:"IELTS Runner", runnerDesc:"Reading speed game — spot the correct word before time runs out.", speakOrDie:"Speak or Die", speakOrDieDesc:"Quick speaking drills on a timer.", speakingChallenge:"Speaking Challenge", speakingChallengeDesc:"Answer cue-card questions under pressure.", play:"Play"},
    tools: {kicker:"FREE IELTS TOOLS", title:"Band calculators & converters.", subtitle:"Work out your band score and compare it with other exams.", bandCalc:"IELTS band score calculator", bandCalcDesc:"Average your four skill bands.", listeningCalc:"Listening score calculator", listeningCalcDesc:"Get your Listening band from correct answers out of 40.", readingCalc:"Reading score calculator", readingCalcDesc:"Get your Academic Reading band from correct answers out of 40.", converter:"IELTS score converter", converterDesc:"Compare IELTS with TOEFL, Duolingo, PTE and CEFR.", correctAnswers:"Correct answers out of 40", calculate:"Calculate", estimatedBand:"Estimated band", overallBand:"Overall band", universityReqs:"University IELTS requirements", speakingTopics:"Speaking topic generator", writingTopics:"Writing topic generator"},
    results: {kicker:"YOUR PRACTICE DATA", title:"Progress, honestly shown.", subtitle:"Latest estimates and saved attempts; one result is never called your historical average.", practiceHistory:"Practice history", latestEstimate:"Latest estimate", noAssessedPractice:"No assessed practice", attemptsHistory:"attempts", aiEstimate:"Оценка band за письмо требует работающей серверной AI-проверки; без неё доступны чек-листы критериев и самопроверка, балл не выдумывается. Текст отправляется на сервер, только когда вы запрашиваете проверку.", emptyHistory:"Complete a mock or request AI feedback to see a result.", allScoresEstimate:"All scores are estimates, not official IELTS results.", skillUpper:"{skill} LATEST", latest:"Latest · {date}", noAssessed:"No assessed practice"},
    profile: {kicker:"YOUR LEARNING PROFILE", title:"Set your direction.", subtitle:"Your self-reported level is a personal estimate, not an IELTS assessment.", ieltsGoal:"YOUR IELTS GOAL", yourName:"Your name", targetBand:"Target band", englishLevel:"English level", examDate:"Exam date", dailyStudy:"Daily study time", saveProfile:"Save profile →", profileSaved:"Profile saved.", welcomeBack2:"Welcome back, {name}.", progressStarts:"Your progress starts here", completePractice:"Complete a practice to see your first result."},
    settings: {kicker:"PREFERENCES", title:"Make it comfortable.", subtitle:"Choose a colour theme and manage practice data.", colourTheme:"Colour theme", light:"Light", dark:"Dark", aiScoring:"AI scoring", aiConfigured:"Configured on server", aiNotConfigured:"Not configured. Set OPENAI_API_KEY on the server and restart node server.js. No bands are invented.", clearData:"Clear local data", clearDataBtn:"Clear this browser's profile and attempts", clearDataConfirm:"Clear this browser's profile, drafts and attempts?", dataCleared:"Local data cleared.", connected:"Synced ✓", saveSync:"Save & sync ↗", accountConnected:"Account connected", signedInAs:"Signed in as {email}. Your progress syncs with this server.", signOut:"Sign out", createAccount:"Create account", signIn:"Sign in", email:"Email", password:"Password (min 9 chars)", signInSync:"Sign in & sync →", createAccountSync:"Create account & sync →", connecting:"Connecting…", accountConnected2:"Account connected and progress synced.", localPractice:"Local browser practice remains available without an account.", aiHelpTitle:"Enable AI feedback", aiHelpText:"Alioth will not make up scores. To turn on writing and speaking estimates, add an API key to the server and restart the app.", setupSteps:"OPENAI_API_KEY=your-key", setupHint:"PowerShell: set $env:OPENAI_API_KEY before running node server.js. Keep the key server-side.", notConfiguredModal:"AI speaking scoring is not enabled", notConfiguredText:"The recorder works, but no band or pronunciation feedback is fabricated.", setApiKey:"Set OPENAI_API_KEY=your-key on the server and restart it. Your audio uploads only when you request assessment.", uploadOnly:"Your audio uploads only when you request assessment."},
    common: {save:"Save", cancel:"Cancel", close:"Close", back:"Back", next:"Next", previous:"Previous", submit:"Submit", finish:"Finish", skip:"Skip", or:"or", minutes:"min", word:"word", words:"words", question:"Question", section:"Section", part:"Part", free:"FREE", original:"ORIGINAL", estimate:"Estimate", unofficial:"Unofficial", official:"Official", yes:"Yes", no:"No", ok:"OK", loading:"Loading…", error:"Error", success:"Success", tryAgain:"Try again"}
  },
  ru: {
    nav: {yourLearning:"ВАШЕ ОБУЧЕНИЕ", home:"Главная", mocks:"Мок-тесты", writing:"Письмо", speaking:"Говорение", plan:"План занятий", vocab:"Словарь", games:"Игры", tools:"Инструменты", results:"Результаты", settings:"Настройки"},
    home: {kicker:"ВАША СЛЕДУЮЩАЯ ЦЕЛЬ", title:"Достигните следующего <em>балла</em>.", desc:"Продуманная практика, понятная обратная связь и путь, который подходит именно вам.", explore:"Открыть бесплатные тесты ↗", writing:"Открыть мастерскую письма →", welcomeBack:"С возвращением, {name}.", littleProgress:"Каждый день — маленький шаг вперед.", freePractice:"БЕСПЛАТНАЯ ПРАКТИКА В ФОРМАТЕ IELTS", yourTarget:"ВАША ЦЕЛЬ", ieltsBand:"Балл IELTS", everyStep:"Каждая сосредоточенная практика приближает к цели.", goodMorning:"Доброе {time}, {name}.", oneStep:"Одна сосредоточенная сессия — это шаг вперед.", fourSkills:"ЧЕТЫРЕ НАВЫКА", practiceProfile:"Ваш профиль практики", seeProgress:"См. прогресс ↗", todayPath:"Путь на сегодня", chooseSkill:"Выберите один навык", reviewAnswers:"Проверьте свои ответы", startPractice:"Начать бесплатную практику →", latestResult:"Последний результат", attempts:"попыток", keepMomentum:"СОХРАНИТЕ ИМПУЛЬС", writingStudio:"Мастер письма", writingSub:"Подсказки · редактор и таймер", speakingRoom:"Комната говорения", speakingSub:"Часть 1, карточки и практика", nextStep:"ВЫБЕРИТЕ СВОЙ СЛЕДУЮЩИЙ ШАГ", honesty:"Оригинальная практика в стиле IELTS. Не официальный и не скопированный экзамен."},
    mocks: {kicker:"БИБЛИОТЕКА ПРАКТИКИ IELTS", title:"Тесты, которые живут здесь.", subtitle:"Полноразмерные оригинальные пробные тесты с таймером, проверкой ответов и примерным баллом.", libCount:"Полноразмерные оригинальные тесты", noticeTitle:"Практикуйтесь бесплатно прямо здесь.", noticeText:"Оригинальные тесты в стиле IELTS; не нужен аккаунт GoPrep или официального сайта. Это не официальные или скопированные экзаменационные вопросы.", noPaywall:"БЕЗ ОПЛАТЫ", builtFor:"СОЗДАНО ДЛЯ РЕАЛЬНОЙ ПРАКТИКИ", f1:"Ограниченное по времени прохождение", f2:"40 вопросов", f3:"Разъяснения", f4:"Сохраненные результаты", moreThan:"БОЛЬШЕ ЧЕМ ТОЛЬКО ВЫБОР", writeSay:"Пишите. Говорите.<br><em>Получите полезную обратную связь.</em>", writingPrompts:"Оригинальные задания для письма и карточки для говорения.", openWriting:"Открыть письмо →", exploreSpeaking:"Исследовать говорение ↗", library:"БИБЛИОТЕКА ПРАКТИКИ IELTS", freeOriginal:"БЕСПЛАТНО · ОРИГИНАЛЬНО", questions:"вопросов", suggestedTime:"предполагаемое время", bandEstimate:"примерный балл", lastScore:"Последний балл · {band}", notAttempted:"Еще не пройдено", practiseAgain:"Пройти снова", startMock:"Начать тест", backToLibrary:"← Назад в библиотеку", leaveConfirm:"Выйти из теста? Незавершённые ответы могут потеряться.", timeLeft:"ВРЕМЯ ОСТАЛОСЬ", paperMap:"КАРТА БЛАНКА", questions:"Вопросы", finishMock:"Завершить тест →", timeComplete:"ВРЕМЯ ВЫШЛО", mockComplete:"ТЕСТ ЗАВЕРШЕН", reviewAnswers2:"Узнайте из каждого ответа", chooseAnother:"Выбрать другой тест →", unofficialEstimate:"Примерная оценка практики. Конвертация варьируется в зависимости от версии IELTS; этот оригинальный тест использует свою шкалу.", answerReview:"ПРОВЕРКА ОТВЕТОВ", q:"Вопрос ", yourAnswer:"Ваш ответ:", notAnswered:"Не отвечено", correct:"Правильно", incorrect:"Неправильно", readTranscript:"Прочитать транскрипт практики", section:"Раздел", originalPractice:"Оригинальные вопросы практики · балл является примерным."},
    writing: {kicker:"ПИСЬМО IELTS", title:"Мастер письма.", subtitle:"Оригинальные задания на время с сохраняющимся редактором и необязательной обратной связью по критериям AI.", prompts:"заданий", buildResponse:"СОЗДАЙТЕ ЛУЧШИЙ ОТВЕТ", purpose:"Практикуйтесь с целью.<br><em>Улучшайтесь шаг за шагом.</em>", task1Visuals:"Визуальные материалы Задания 1, письма и эссе Задания 2.", task1:"ЗАДАНИЕ 1", task2:"ЗАДАНИЕ 2", searchPlaceholder:"Поиск заданий…", taskSwitch1:"Задание 1 · {n} заданий", taskSwitch2:"Задание 2 · {n} заданий", promptsCount:"заданий", yourResponse:"ВАШ ОТВЕТ", timer:"Запустить таймер {min} мин", words:"слов", target:"цель", clear:"Очистить", requestFeedback:"Запросить обратную связь AI →", aiEstimate:"Yozuv bandi ishlayotgan server AI tekshiruvini talab qiladi; aks holda mezon ro‘yxatlari va o‘z tekshiruvi bor, ball to‘qib chiqarmaymiz. Matn faqat tekshiruv so‘raganingizda serverga yuboriladi.", atLeast:"Не менее {min} слов · {min} минут", taskAchievement:"Достижение задания", coherence:"Связность и логичность", lexical:"Лексический ресурс", grammar:"Грамматический охват и точность", originalPrompt:"Оригинальное задание для практики · не официальный IELTS", backToPrompts:"← Библиотека заданий", backToPromptsShort:"← Подсказки", minWords70:"Напишите не менее 70 слов перед запросом обратной связи.", aiNotEnabled:"Оценка AI не включена", aiSetup:"Никакой балл не будет изобретен. Установите OPENAI_API_KEY=your-key на сервере, перезапустите его и войдите, чтобы включить оценку.", sendConfirm:"Отправить ваш ответ для примерной оценки AI?", assessing:"Оценка…", estimatedTaskBand:"ПРИМЕРНЫЙ БАЛЛ ЗА ЗАДАНИЕ", aiFeedback:"ОБРАТНАЯ СВЯЗЬ AI · ПРИМЕРНАЯ ОЦЕНКА", strengths:"Сильные стороны", nextSteps:"Следующие шаги", myResults:"Мои результаты →", clearDraftConfirm:"Очистить этот черновик?", writingTimeUp:"Время на письмо истекло. Ваш черновик сохранен.", timerRunning:"Таймер запущен", task1Label:"Задание 1 · {n} заданий", task2Label:"Задание 2 · {n} заданий"},
    speaking: {kicker:"ГОВОРЕНИЕ IELTS", title:"Комната говорения.", subtitle:"Практикуйте Часть 1, карточки, Часть 3 уточняющие вопросы и записанные ответы.", cueCards:"оригинальных карточек", part1:"01 · Часть 1", part2:"02 · Часть 2 + 3", full:"03 · Полная практика", part1Topic:"ТЕМА ЧАСТИ 1", introduction:"ЗНАКОМСТВО И ИНТЕРВЬЮ", tip:"Отвечайте несколькими связанными предложениями. Добавьте причину или пример.", part2LongTurn:"ЧАСТЬ 2 · ДЛИТЕЛЬНЫЙ ОТВЕТ", prepare:"1 мин подготовка", speak:"до 2 мин ответ", startPrep:"Начать подготовку →", part3:"ЧАСТЬ 3 · УТОЧНЯЮЩИЙ ОБСУДЖЕНИЕ", developTopic:"Развить тему", yourSpeaking:"ВАША ПРАКТИКА ГОВОРЕНИЯ", record:"Записать ответ", recordingReady:"Запись готова", micStarts:"Микрофон включается только когда вы нажимаете Record. Аудио остается на этой вкладке до запроса оценки.", recordingReady2:"Запись готова на этой вкладке.", record:"Записать", stop:"Остановить", discard:"Отклонить", requestFeedback2:"Запросить обратную связь AI →", audioEstimate:"Оценка band за говорение доступна, только когда работает серверная AI-проверка. Без неё запись остаётся во вкладке для самопроверки — балл не выдумывается.", cueLibrary:"БИБЛИОТЕКА КАРТОЧЕК ПОДСКАЗОК", searchCue:"Поиск карточек…", speakNaturally:"Говорите естественно. Развивайте идеи, а не запоминайте идеальный ответ.", part1Short:"Часть 1", part2Short:"Часть 2 + 3", fullShort:"Полная практика", partX:"Часть {x} / 3", interview:"Часть 1 · вопросы интервью", longTurn:"Часть 2 · подготовка и длительный ответ", discussion:"Часть 3 · уточняющие вопросы обсуждения", prevPart:"← Предыдущая часть", nextPart:"Следующая часть →", speakingFeedback:"ОБРАТНАЯ СВЯЗЬ ПО ГОВОРЕНИЮ · НЕОФИЦИАЛЬНО", responseReviewed:"Ваш ответ просмотрен.", feedbackBased:"Обратная связь основана на вашей записи.", estimatedBand:"ПРИМЕРНЫЙ БАЛЛ", fourCriteria:"ЧЕТЫРЕ КРИТЕРИЯ IELTS", transcript:"Транскрипт", results2:"Мои результаты →", oneMinPrep:"Одна минута на подготовку; затем запишите свой ответ.", micUnavailable:"Микрофон недоступен. Проверьте разрешения браузера.", notConfigured:"Диктофон работает, но балл или обратная связь по произношению не выдумываются.", sendAudioConfirm:"Отправить это аудио для примерной оценки говорения IELTS?", preparingAudio:"Подготовка аудиооценки…", assessmentFailed:"Оценка не удалась.", noBandReturned:"Примерный балл не возвращен.", speakingReviewed:"Ваш ответ просмотрен."},
    plan: {kicker:"ВАШ ПЛАН ЗАНЯТИЙ", title:"Персонализированный дневной план.", subtitle:"Мы создаем план день за днем от даты вашего экзамена, ориентируясь на ваш слабейший навык.", setGoal:"Установите ваш целевой балл и дату экзамена, чтобы получить план.", targetScore:"Целевой общий балл", examDate:"Дата экзамена", daysLeft:"дней до вашего экзамена", generatePlan:"Создать мой план", today:"Сегодня", task:"Задание", skill:"Навык", duration:"мин", completed:"Завершено", noPlan:"Плана еще нет. Установите вашу цель и дату экзамена в Профиле.", weakSkill:"Сначала сосредоточьтесь на вашем слабейшем навыке.", streak:"серия", reminders:"Напоминания о занятиях", reminderTime:"Время напоминания", examCountdown:"Обратный отсчет до экзамена"},
    vocab: {kicker:"ВАШ СЛОВАРЬ", title:"Карточки с интервалом повторений.", subtitle:"Слова возвращаются на повторение по расписанию, чтобы закрепиться.", addWord:"Добавить слово", word:"Слово", translation:"Перевод", example:"Пример предложения", known:"Известно", learning:"Изучается", review:"Повторение", noWords:"Еще нет слов. Добавьте свое первое слово.", saveWord:"Сохранить слово", deleteWord:"Удалить", reviewMode:"Режим повторения", flip:"Перевернуть карточку", correct:"Я знал это", wrong:"Я забыл это"},
    games: {kicker:"ИГРЫ IELTS", title:"Тренируйтесь в игре.", subtitle:"Короткие игры для развития скорости чтения, слушания и словаря.", runner:"IELTS Runner", runnerDesc:"Игра на скорость чтения — найдите правильное слово до истечения времени.", speakOrDie:"Speak or Die", speakOrDieDesc:"Быстрые упражнения на говорение по таймеру.", speakingChallenge:"Speaking Challenge", speakingChallengeDesc:"Отвечайте на вопросы карточек под давлением.", play:"Играть"},
    tools: {kicker:"БЕСПЛАТНЫЕ ИНСТРУМЕНТЫ IELTS", title:"Калькуляторы и конвертеры баллов.", subtitle:"Рассчитайте свой балл и сравните его с другими экзаменами.", bandCalc:"Калькулятор балла IELTS", bandCalcDesc:"Усредните ваши четыре балла за навыки.", listeningCalc:"Калькулятор балла за аудирование", listeningCalcDesc:"Получите ваш балл за аудирование по правильным ответам из 40.", readingCalc:"Калькулятор балла за чтение", readingCalcDesc:"Получите ваш академический балл за чтение по правильным ответам из 40.", converter:"Конвертер баллов IELTS", converterDesc:"Сравните IELTS с TOEFL, Duolingo, PTE и CEFR.", correctAnswers:"Правильных ответов из 40", calculate:"Рассчитать", estimatedBand:"Примерный балл", overallBand:"Общий балл", universityReqs:"Требования университетов по IELTS", speakingTopics:"Генератор тем для говорения", writingTopics:"Генератор тем для письма"},
    results: {kicker:"ВАШИ ДАННЫЕ ПРАКТИКИ", title:"Прогресс, показан честно.", subtitle:"Последние оценки и сохраненные попытки; один результат никогда не называется вашим историческим средним.", practiceHistory:"История практики", latestEstimate:"Последняя оценка", noAssessedPractice:"Нет оцененной практики", attemptsHistory:"попыток", aiEstimate:"Оценка AI", emptyHistory:"Пройдите тест или запросите обратную связь AI, чтобы увидеть результат.", allScoresEstimate:"Все баллы являются примерными, не официальными результатами IELTS.", skillUpper:"{skill} ПОСЛЕДНИЙ", latest:"Последний · {date}", noAssessed:"Нет оцененной практики"},
    profile: {kicker:"ВАШ ПРОФИЛЬ ОБУЧЕНИЯ", title:"Задайте свое направление.", subtitle:"Ваш самооцененный уровень является личной оценкой, не оценкой IELTS.", ieltsGoal:"ВАША ЦЕЛЬ IELTS", yourName:"Ваше имя", targetBand:"Целевой балл", englishLevel:"Уровень английского", examDate:"Дата экзамена", dailyStudy:"Ежедневное время обучения", saveProfile:"Сохранить профиль →", profileSaved:"Профиль сохранен.", welcomeBack2:"С возвращением, {name}.", progressStarts:"Ваш прогресс начинается здесь", completePractice:"Пройдите практику, чтобы увидеть свой первый результат."},
    settings: {kicker:"ПРЕДПОЧТЕНИЯ", title:"Сделайте это комфортным.", subtitle:"Выберите цветовую тему и управляйте данными практики.", colourTheme:"Цветовая тема", light:"Светлая", dark:"Тёмная", aiScoring:"Оценка AI", aiConfigured:"Настроено на сервере", aiNotConfigured:"Не настроено. Установите OPENAI_API_KEY на сервере и перезапустите node server.js. Баллы не выдумываются.", clearData:"Очистить локальные данные", clearDataBtn:"Очистить профиль и попытки этого браузера", clearDataConfirm:"Очистить профиль, черновики и попытки этого браузера?", dataCleared:"Локальные данные очищены.", connected:"Синхронизировано ✓", saveSync:"Сохранить и синхронизировать ↗", accountConnected:"Аккаунт подключен", signedInAs:"Вы вошли как {email}. Ваш прогресс синхронизируется с этим сервером.", signOut:"Выйти", createAccount:"Создать аккаунт", signIn:"Войти", email:"Электронная почта", password:"Пароль (мин. 9 символов)", signInSync:"Войти & синхронизировать →", createAccountSync:"Создать аккаунт & синхронизировать →", connecting:"Подключение…", accountConnected2:"Аккаунт подключен и прогресс синхронизирован.", localPractice:"Локальная практика в браузере остается доступной без аккаунта.", aiHelpTitle:"Включить обратную связь AI", aiHelpText:"Alioth не будет выдумывать баллы. Чтобы включить примерные оценки для письма и говорения, добавьте ключ API на сервер и перезапустите приложение.", setupSteps:"OPENAI_API_KEY=your-key", setupHint:"PowerShell: установите $env:OPENAI_API_KEY перед запуском node server.js. Храните ключ на стороне сервера.", notConfiguredModal:"Оценка говорения AI не включена", notConfiguredText:"Диктофон работает, но балл или обратная связь по произношению не выдумываются.", setApiKey:"Установите OPENAI_API_KEY=your-key на сервере и перезапустите его. Ваше аудио загружается только когда вы запрашиваете оценку.", uploadOnly:"Ваше аудио загружается только когда вы запрашиваете оценку."},
    common: {save:"Сохранить", cancel:"Отмена", close:"Закрыть", back:"Назад", next:"Далее", previous:"Назад", submit:"Отправить", finish:"Завершить", skip:"Пропустить", or:"или", minutes:"мин", word:"слово", words:"слов", question:"Вопрос", section:"Раздел", part:"Часть", free:"БЕСПЛАТНО", original:"ОРИГИНАЛ", estimate:"Примерно", unofficial:"Неофициально", official:"Официально", yes:"Да", no:"Нет", ok:"ОК", loading:"Загрузка…", error:"Ошибка", success:"Успех", tryAgain:"Попробовать снова"}
  },
  uz: {
    nav: {yourLearning:"SIZNING O\u2018QISHINGIZ", home:"Bosh sahifa", mocks:"Mock testlar", writing:"Yozish", speaking:"Gapirish", plan:"O\u2018quv rejasi", vocab:"Lug\u2019at", games:"O\u2018yinlar", tools:"Vositalar", results:"Natijalar", settings:"Sozlamalar"},
    home: {kicker:"KEYINGI MARRAINGIZ", title:"Keyingi <em>ball</em>ingizni oling.", desc:"O\u2018ylangan mashq, aniq fikr-mulohaza va maqsadingizga mos yo\u2018l.", explore:"Bepul mocklarni ochish \u2197", writing:"Writing studiyani ochish \u2192", welcomeBack:"Xush kelibsiz, {name}.", littleProgress:"Har kun \u2014 kichik qadam.", freePractice:"BEPUL IELTS USLUBIDAGI MASHQ", yourTarget:"MAQSADINGIZ", ieltsBand:"IELTS balli", everyStep:"Har bir mashq maqsadni yaqinlashtiradi.", goodMorning:"{time} xayrli, {name}.", oneStep:"Bitta diqqatli mashq \u2014 oldinga qadam.", fourSkills:"TO\u2018RTTA KO\u2018NIKMA", practiceProfile:"Mashq profilingiz", seeProgress:"Taraqqiyotni ko\u2018rish \u2197", todayPath:"Bugungi yo\u2018l", chooseSkill:"Bitta ko\u2018nikmani tanlang", reviewAnswers:"Javoblaringizni tekshiring", startPractice:"Bepul mashqni boshlash \u2192", latestResult:"So\u2018nggi natija", attempts:"urinish", keepMomentum:"SUR\u2019ATNI SAQLANG", writingStudio:"Writing studiya", writingSub:"40 ta topshiriq \u00b7 muharrir va taymer", speakingRoom:"Speaking xona", speakingSub:"1-qism, kartochkalar va mashq", nextStep:"KEYINGI QADAMINGIZNI TANLANG", honesty:"Original IELTS uslubidagi mashq. Rasmiy yoki nusxalangan material emas."},
    mocks: {kicker:"IELTS MASHQ KUTUBXONASI", title:"Bu yerda yashaydigan mocklar.", subtitle:"Taymer, javoblar tekshiruvi va taxminiy ball bilan to\u2018liq original testlar.", libCount:"To'liq original mocklar", noticeTitle:"Bu yerda bepul mashq qiling.", noticeText:"Original IELTS uslubidagi testlar; alohida hisob shart emas. Bu rasmiy savollar emas.", noPaywall:"TO\u2018LOVSIZ", builtFor:"HAQIQIY MASHQ UCHUN", f1:"Vaqtli urinishlar", f2:"40 ta savol", f3:"Tushuntirishlar", f4:"Saqlangan natijalar", moreThan:"TANLASHDAN KO\u2018PROQ", writeSay:"Yozing. Gapiring.<br><em>Foydali fikr oling.</em>", writingPrompts:"40 ta writing topshirig\u2018i va 12 ta speaking kartochkasi.", openWriting:"Writingni ochish \u2192", exploreSpeaking:"Speakingni ochish \u2197", library:"IELTS MASHQ KUTUBXONASI", freeOriginal:"BEPUL \u00b7 ORIGINAL", questions:"savollar", suggestedTime:"tavsiya etilgan vaqt", bandEstimate:"taxminiy ball", lastScore:"So\u2018nggi ball \u00b7 {band}", notAttempted:"Hali urinish yo\u2018q", practiseAgain:"Yana urinish", startMock:"Mockni boshlash", backToLibrary:"\u2190 Kutubxonaga", leaveConfirm:"Testdan chiqishni xohlaysizmi? Yuborilmagan javoblar yo‘qolishi mumkin.", timeLeft:"QOLGAN VAQT", paperMap:"QOG\u2018OZ XARITA", finishMock:"Testni tugatish \u2192", timeComplete:"VAQT TUGADI", mockComplete:"TEST TUGADI", reviewAnswers2:"Har javobdan o\u2018rganing", chooseAnother:"Boshqa mock tanlash \u2192", unofficialEstimate:"Norasmiy taxminiy baho. IELTS versiyasiga qarab farq qiladi; bu mock o\u2018z shkalasidan foydalanadi.", answerReview:"JAVOBLAR TEKSHIRUVI", yourAnswer:"Sizning javobingiz:", notAnswered:"Javob berilmagan", correct:"To\u2018g\u2018ri", incorrect:"Noto\u2018g\u2018ri", readTranscript:"Mashq transkriptini o\u2018qish", section:"Bo\u2018lim", originalPractice:"Original mashq savollari \u00b7 ball taxminiy."},
    writing: {kicker:"IELTS WRITING", title:"Writing studiya.", subtitle:"Saqlanadigan muharrir va AI fikr bilan original vaqtli topshiriqlar.", prompts:"topshiriq", buildResponse:"YAXSHI JAVOB YOZING", purpose:"Maqsad bilan mashq qiling.<br><em>Har qadamda o\u2018sing.</em>", task1Visuals:"Task 1 grafiklari va Task 2 esselari.", task1:"TASK 1", task2:"TASK 2", searchPlaceholder:"Topshiriqlarni qidirish\u2026", taskSwitch1:"Task 1 \u00b7 {n} ta topshiriq", taskSwitch2:"Task 2 \u00b7 {n} ta topshiriq", promptsCount:"topshiriq", yourResponse:"SIZNING JAVOBINGIZ", timer:"{min} daqiqa taymerni boshlash", words:"so\u2018z", target:"maqsad", clear:"Tozalash", requestFeedback:"AI fikrini so\u2018rash \u2192", aiEstimate:"AI bahosi taxminiy. Javobingiz faqat so\u2018raganingizda yuboriladi.", atLeast:"Kamida {min} so\u2018z \u00b7 {min} daqiqa", taskAchievement:"Topshiriqni bajarish", coherence:"Mantiq va bog\u2018liqlik", lexical:"Leksik boylik", grammar:"Grammatika va aniqlik", originalPrompt:"Original mashq topshirig\u2018i", backToPrompts:"\u2190 Topshiriqlar kutubxonasi", backToPromptsShort:"\u2190 Topshiriqlar", minWords70:"AI fikridan oldin kamida 70 so\u2018z yozing.", aiNotEnabled:"AI baholash yoqilmagan", aiSetup:"Sozlamalarda shaxsiy OpenAI kalitingizni yozing yoki serverda OPENAI_API_KEY o\u2018rnating.", sendConfirm:"Javobingiz AI bahosiga yuborilsinmi?", assessing:"Baholanmoqda\u2026", estimatedTaskBand:"TAXMINIY BALL", aiFeedback:"AI FIKRI \u00b7 TAXMINIY", strengths:"Kuchli tomonlar", nextSteps:"Keyingi qadamlar", myResults:"Natijalarim \u2192", clearDraftConfirm:"Qoralama tozalansinmi?", writingTimeUp:"Vaqt tugadi. Qoralama saqlandi.", timerRunning:"Taymer ishlayapti", task1Label:"Task 1 \u00b7 {n} ta topshiriq", task2Label:"Task 2 \u00b7 {n} ta topshiriq"},
    speaking: {kicker:"IELTS SPEAKING", title:"Speaking xona.", subtitle:"1-qism, cue kartochkalar, 3-qism va yozib olingan javoblar.", cueCards:"original cue kartochka", part1:"01 \u00b7 1-qism", part2:"02 \u00b7 2-qism", full:"To\u2018liq mashq", part1Topic:"1-QISM MAVZUSI", introduction:"TANISHUV VA SUHBAT", tip:"Bir necha bog\u2018liq gapda javob bering. Sabab yoki misol qo\u2018shing.", part2LongTurn:"2-QISM \u00b7 UZUN JAVOB", prepare:"1 daqiqa tayyorlanish", speak:"2 daqiqagacha gapirish", startPrep:"Tayyorlanishni boshlash \u2192", part3:"3-QISM \u00b7 MUNOZARA", developTopic:"Mavzuni rivojlantiring", yourSpeaking:"SIZNING GAPIRISH MASHQINGIZ", record:"Javobni yozib olish", recordingReady:"Yozuv tayyor", micStarts:"Mikrofon faqat Record bosganingizda yoqiladi.", recordingReady2:"Yozuv tayyor.", stop:"To\u2019xtatish", discard:"Bekor qilish", requestFeedback2:"AI fikrini so\u2018rash \u2192", audioEstimate:"Gapirish bandi faqat server AI tekshiruvi ishlaganda mavjud. Aks holda yozuv o‘z tekshiruvi uchun shu varaqda qoladi — ball to‘qib chiqarmaymiz.", cueLibrary:"CUE KARTALAR KUTUBXONASI", searchCue:"Cue kartalarni qidirish\u2026", speakNaturally:"Tabiiy gapiring. Yodingizda saqlab olmang, fikrlarni rivojlantiring.", part1Short:"1-qism", part2Short:"2-qism", fullShort:"To\u2018liq mashq", partX:"{x} / 3 qism", interview:"1-qism \u00b7 suhbat savollari", longTurn:"2-qism \u00b7 tayyorlanish va uzun javob", discussion:"3-qism \u00b7 munozara", prevPart:"\u2190 Oldingi qism", nextPart:"Keyingi qism \u2192", speakingFeedback:"SPEAKING FIKRI \u00b7 NORASMIY", responseReviewed:"Javobingiz ko\u2018rib chiqildi.", feedbackBased:"Fikr yozuvingizga asoslanadi.", estimatedBand:"TAXMINIY BALL", fourCriteria:"TO\u2018RTTA IELTS MEZONI", transcript:"Transkript", results2:"Natijalarim \u2192", oneMinPrep:"Tayyorlanishga bir daqiqa; keyin yozib oling.", micUnavailable:"Mikrofon ishlamayapti. Ruxsatlarni tekshiring.", notConfigured:"Yozish ishlaydi, lekin sun\u2019iy ball yaratilmaydi.", sendAudioConfirm:"Audio AI bahosiga yuborilsinmi?", preparingAudio:"Audio baholanmoqda\u2026", assessmentFailed:"Baholash tugamadi.", noBandReturned:"Taxminiy ball qaytmadi.", speakingReviewed:"Javobingiz ko\u2018rib chiqildi."},
    plan: {kicker:"O\u2018QUV REJangiz", title:"Shaxsiy kunlik reja.", subtitle:"Imtihon sanasidan kunma-kun, eng zaif ko\u2018nikmaga e\u2019tibor bilan.", setGoal:"Reja uchun maqsad va sanani o\u2018rnating.", targetScore:"Maqsad ball", examDate:"Imtihon sanasi", daysLeft:"kun qoldi", generatePlan:"Rejani yaratish", today:"Bugun", task:"Topshiriq", skill:"Ko\u2018nikma", duration:"daq", completed:"Bajarildi", noPlan:"Reja yo\u2018q. Profilni to\u2018ldiring.", weakSkill:"Eng zaif ko\u2018nikmaga e\u2019tibor bering", streak:"ketma-ketlik", reminders:"Eslatmalar", reminderTime:"Eslatma vaqti", examCountdown:"Imtihonga hisob"},
    vocab: {kicker:"SIZNING LUG\u2019ATINGIZ", title:"Interval takrorlash kartalari.", subtitle:"So\u2018zlar yodda qolishi uchun rejali qaytadi.", addWord:"So\u2018z qo\u2018shish", word:"So\u2018z", translation:"Tarjima", example:"Misol gap", known:"Bilaman", learning:"O\u2018rganmoqda", review:"Takrorlash", noWords:"Hozircha so\u2018z yo\u2018q. Birinchi so\u2018zni qo\u2018shing.", saveWord:"Saqlash", deleteWord:"O\u2018chirish", reviewMode:"Takrorlash rejimi", flip:"Kartani aylantirish", correct:"Bilardim", wrong:"Uнутdim"},
    games: {kicker:"IELTS O\u2018YINLARI", title:"O\u2018yin orqali o\u2018rganing.", subtitle:"Tezlik, tinglash va lug\u2019atni mashq qiling.", runner:"IELTS Runner", runnerDesc:"Tez o\u2018qish o\u2018yini \u2014 to\u2018g\u2018ri so\u2018zni toping.", speakOrDie:"Speak or Die", speakOrDieDesc:"Taymerli tez gapirish mashqlari.", speakingChallenge:"Speaking Challenge", speakingChallengeDesc:"Cue savollariga bosim ostida javob bering.", play:"O\u2018ynash"},
    tools: {kicker:"BEPUL VOSITALAR", title:"Ball kalkulyatorlari.", subtitle:"BALLingizni hisoblang va boshqalar bilan solishtiring.", bandCalc:"IELTS ball kalkulyatori", bandCalcDesc:"To\u2018rtta ko\u2018nikma ballini o\u2018rtachalang.", listeningCalc:"Listening kalkulyatori", listeningCalcDesc:"40 tadan to\u2018g\u2018ri javobdan ball oling.", readingCalc:"Reading kalkulyatori", readingCalcDesc:"40 tadan to\u2018g\u2018ri javobdan ball oling.", converter:"Ball konvertori", converterDesc:"IELTS ni TOEFL va boshqalar bilan solishtiring.", correctAnswers:"40 tadan to\u2018g\u2018ri javob", calculate:"Hisoblash", estimatedBand:"Taxminiy ball", overallBand:"Umumiy ball", universityReqs:"Universitet talablari", speakingTopics:"Speaking mavzu generatori", writingTopics:"Writing mavzu generatori"},
    results: {kicker:"MASHQ MA\u2019LUMOTLARINGIZ", title:"Taraqqiyot halol ko\u2018rsatilgan.", subtitle:"So\u2018nggi taxminlar va saqlangan urinishlar.", practiceHistory:"Mashq tarixi", latestEstimate:"So\u2018nggi baho", noAssessedPractice:"Baholangan mashq yo\u2018q", attemptsHistory:"urinish", aiEstimate:"AI taxmini", emptyHistory:"Mockni tugating yoki AI fikrini so\u2018rang.", allScoresEstimate:"Barcha ballar taxminiy.", skillUpper:"{skill} SO\u2018NGGI", latest:"So\u2018nggi \u00b7 {date}", noAssessed:"Baholangan mashq yo\u2018q"},
    profile: {kicker:"O\u2018QUV PROFILINGIZ", title:"Yo\u2018nalishingizni belgilang.", subtitle:"O\u2018z baholashingiz \u2014 IELTS bahosi emas.", ieltsGoal:"IELTS MAQSADINGIZ", yourName:"Ismingiz", targetBand:"Maqsad ball", englishLevel:"Ingliz darajangiz", examDate:"Imtihon sanasi", dailyStudy:"Kunlik o\u2018qish vaqti", saveProfile:"Profilni saqlash \u2192", profileSaved:"Profil saqlandi.", welcomeBack2:"Xush kelibsiz, {name}.", progressStarts:"Taraqqiyotingiz shu yerdan boshlanadi", completePractice:"Birinchi natija uchun mashqni tugating."},
    settings: {kicker:"SOZLAMALAR", title:"Qulay qiling.", subtitle:"Rang mavzusini tanlang va ma\u2019lumotlarni boshqaring.", colourTheme:"Rang mavzusi", light:"Yorug\u2018 \u00b7 oq va marjon", dark:"To\u2018q \u00b7 grafit", aiScoring:"AI baholash", aiConfigured:"Serverda sozlangan", aiNotConfigured:"Sozlanmagan. Serverda OPENAI_API_KEY o\u2018rnating.", clearData:"Ma\u2019lumotlarni tozalash", clearDataBtn:"Profil va urinishlarni tozalash", clearDataConfirm:"Profil, qoralamalar va urinishlar tozalansinmi?", dataCleared:"Ma\u2019lumotlar tozalandi.", connected:"Sinxronlandi \u2713", saveSync:"Saqlash va sinxron \u2197", accountConnected:"Hisob ulangan", signedInAs:"{email} sifatida kirdingiz. Taraqqiyot server bilan sinxronlanadi.", signOut:"Chiqish", createAccount:"Hisob yaratish", signIn:"Kirish", email:"Email", password:"Parol (kamida 9 belgi)", signInSync:"Kirish va sinxron \u2192", createAccountSync:"Hisob yaratish \u2192", connecting:"Ulanish\u2026", accountConnected2:"Hisob ulandi va taraqqiyot sinxronlandi.", localPractice:"Hisobsiz ham brauzerda mashq qilish mumkin.", aiHelpTitle:"AI fikrini yoqish", aiHelpText:"To\u2018liq AI uchun shaxsiy kalit yozing yoki serverda OPENAI_API_KEY o\u2018rnating.", setupSteps:"OPENAI_API_KEY=your-key", setupHint:"PowerShell: $env:OPENAI_API_KEY o\u2018rnating.", notConfiguredModal:"AI speaking yoqilmagan", notConfiguredText:"Yozuv ishlaydi, lekin ball yaratilmaydi.", setApiKey:"OPENAI_API_KEY o\u2018rnating.", uploadOnly:"Audio faqat baho so\u2018raganingizda yuboriladi."},
    common: {save:"Saqlash", cancel:"Bekor qilish", close:"Yopish", back:"Orqaga", next:"Keyingi", previous:"Oldingi", submit:"Yuborish", finish:"Tugatish", skip:"O\u2018tkazib yuborish", or:"yoki", minutes:"daq", word:"so\u2018z", words:"so\u2018z", question:"Savol", section:"Bo\u2018lim", part:"Qism", free:"BEPUL", original:"ORIGINAL", estimate:"Taxminiy", unofficial:"Norasmiy", official:"Rasmiy", yes:"Ha", no:"Yo\u2018q", ok:"OK", loading:"Yuklanmoqda\u2026", error:"Xato", success:"Muvaffaqiyat", tryAgain:"Yana urinish"}
}
};
var EXTRA = {
  en: {home: {
    practiceSkills:"Practice by skill",
    sessionTitle:"Your 20-minute session",
    stepOneSub:"A timed mock or a writing prompt",
    stepTwoSub:"Understand why, not just what",
    stepThree:"Save your result",
    stepThreeSub:"Track your band over time",
    progressStarts:"Your progress starts here",
    completePractice:"Complete a practice to see your first result.",
    start:"Start",
    open:"Open"
  }},
  ru: {home: {
    practiceSkills:"Практика по навыкам",
    sessionTitle:"Ваша сессия на 20 минут",
    stepOneSub:"Тест на время или задание по письму",
    stepTwoSub:"Поймите почему, а не только что",
    stepThree:"Сохраните результат",
    stepThreeSub:"Следите за своим баллом",
    progressStarts:"Ваш прогресс начинается здесь",
    completePractice:"Пройдите практику, чтобы увидеть первый результат.",
    start:"Начать",
    open:"Открыть"
  }},
  uz: {home: {practiceSkills:"Ko\u2018nikma bo\u2018yicha mashq", sessionTitle:"20 daqiqalik sessiyangiz", stepOneSub:"Vaqtli mock yoki writing topshirig\u2018i", stepTwoSub:"Nima uchunligini tushuning", stepThree:"Natijani saqlash", stepThreeSub:"Ballni vaqt davomida kuzating", progressStarts:"Taraqqiyotingiz shu yerdan boshlanadi", completePractice:"Birinchi natija uchun mashqni tugating.", start:"Boshlash", open:"Ochish"}}
};
Object.keys(EXTRA).forEach(function(lang){
  Object.keys(EXTRA[lang]).forEach(function(group){
    TR[lang][group] = Object.assign(TR[lang][group] || {}, EXTRA[lang][group]);
  });
});
var EXTRA2={
  en:{nav:{more:"MORE",profile:"Profile"},homeV2:{
    firstWinKicker:"START IN 60 SECONDS",firstWinTitle:"Your first band, one step away.",firstWinSub:"No account needed. Pick a goal, take a short diagnostic, see where you stand.",
    step1:"Set your target band",step1Sub:"Takes 10 seconds in Profile",step2:"Take a timed mini-mock",step2Sub:"One section, clear explanations",step3:"Get your first estimate",step3Sub:"Honest practice band + next step",
    firstCta:"Start your first mock →",gapTitle:"Distance to your target",gapFrom:"Latest practice",gapTarget:"Target",gapNone:"Take one mock to see your gap",gapClosed:"You reached your target band",
    resumeCta:"Resume saved mock →",dueCta:"Review {n} due words →",weakCta:"Practise {skill} →",continueCta:"Continue practice →",nextStep:"RECOMMENDED NEXT STEP",todayNote:"A focused 20-minute session moves your band forward."
  }},
  ru:{nav:{more:"ДОПОЛНИТЕЛЬНО",profile:"Профиль"},homeV2:{
    firstWinKicker:"СТАРТ ЗА 60 СЕКУНД",firstWinTitle:"Первый балл — в одном шаге.",firstWinSub:"Без аккаунта: задайте цель, пройдите короткую диагностику и увидьте результат.",
    step1:"Укажите целевой банд",step1Sub:"10 секунд в Профиле",step2:"Пройдите короткий тест",step2Sub:"Один раздел и разбор ответов",step3:"Получите первую оценку",step3Sub:"Честный балл и следующий шаг",
    firstCta:"Начать первый тест →",gapTitle:"До целевого банда",gapFrom:"Последняя практика",gapTarget:"Цель",gapNone:"Пройдите один тест, чтобы увидеть разрыв",gapClosed:"Вы достигли целевого банда",
    resumeCta:"Продолжить тест →",dueCta:"Повторить {n} слов →",weakCta:"Практика: {skill} →",continueCta:"Продолжить практику →",nextStep:"РЕКОМЕНДУЕМЫЙ ШАГ",todayNote:"Одна сосредоточенная сессия на 20 минут двигает балл вперёд."
  }},
  uz:{nav:{more:"QO‘SHIMCHA",profile:"Profil"},mocks:{q:"Savol"},homeV2:{
    firstWinKicker:"60 SONIYADA BOSHLANG",firstWinTitle:"Birinchi ballingiz bir qadam uzoqda.",firstWinSub:"Hisob shart emas: maqsad belgilang, qisqa diagnostika olib, natijani ko‘ring.",
    step1:"Maqsad ballini belgilang",step1Sub:"Profil da 10 soniya",step2:"Qisqa mock yarating",step2Sub:"Bitta bo‘lim va tushuntirishlar",step3:"Birinchi bahoni oling",step3Sub:"Halol baho va keyingi qadam",
    firstCta:"Birinchi mockni boshlash →",gapTitle:"Maqsadgacha masofa",gapFrom:"So‘nggi natija",gapTarget:"Maqsad",gapNone:"Masofani ko‘rish uchun bitta mock qiling",gapClosed:"Maqsad balliga erishdingiz",
    resumeCta:"Saqlangan mockni davom ettirish →",dueCta:"{n} ta so‘zni takrorlash →",weakCta:"{skill} mashqi →",continueCta:"Mashqni davom ettirish →",nextStep:"TAVSIYA ETILGAN QADAM",todayNote:"20 daqiqalik mashq ballingizni oldinga suradi."
  }}
};
Object.keys(EXTRA2).forEach(function(lang){Object.keys(EXTRA2[lang]).forEach(function(g){TR[lang][g]=Object.assign(TR[lang][g]||{},EXTRA2[lang][g]);});});
var EXTRA3={"en":{"status":{"localOnly":"Local only","synced":"Synced","localTip":"Stored in this browser only · last saved","cloudTip":"Synced to your account · last saved","savedAt":"Last saved","notYet":"not yet","export":"Export JSON","import":"Import JSON","exportDone":"Backup downloaded.","importDone":"Backup restored.","importBad":"Invalid Alioth backup file.","backupNote":"Local data stays in this browser only — export a backup before clearing browser storage.","cloudNote":"Your progress is stored on your account and synced across devices.","localChip":"Local storage · this browser","localAccChip":"Local account · this browser","cloudChip":"Cloud sync · connected","leaveMock":"Leave this mock? Unsubmitted answers may be lost."},"chrome":{"breadcrumb":"Your IELTS practice space","yourProfile":"Your profile","setGoal":"Set your IELTS goal","targetBand":"Target band","profileShort":"Profile","verified":"Verified account"},"settingsV2":{"accountsServer":"Accounts server","accountsText":"When the Alioth server is reachable, sign-ups and results sync across devices. Paste your deployed API URL below, or leave it empty for local-only use.","serverUrl":"API server URL","saveUrl":"Save server URL","useLocal":"Use local only","usingApi":"Using API","usingLocal":"Local-only mode. Sign in when a server is available to sync across devices.","yourData":"Your data","colourTheme":"Colour theme","light":"Light","dark":"Dark","accent":"Accent colour","language":"Language","aiScoring":"AI scoring (optional)","aiConfigured":"Configured on server","aiText":"The built-in checker works offline. For full AI feedback, add a personal OpenAI key (stored only in this browser) or set OPENAI_API_KEY on the server.","apiKey":"Personal OpenAI API key","saveKey":"Save key","removeKey":"Remove key","keySaved":"AI key saved in this browser.","keyRemoved":"AI key removed.","clearData":"Clear local data","clearBtn":"Clear this browser's profile and attempts","clearConfirm":"Clear this browser's profile, drafts and attempts? Export a backup first if you need them."},"accountV2":{"connected":"Account connected","cloudBody":"Signed in as","cloudNote":"Your progress is synced with this server.","localTitle":"Local account","localBody":"This account exists only in this browser. Sign in to the Alioth server for cross-device sync — your results stay saved here either way.","saveTitle":"Save & sync your progress","saveLead":"Your practice is saved locally right away. Sign in when the Alioth server is reachable to sync across devices.","signIn":"Sign in","createAcc":"Create account","email":"Email","password":"Password (min 9 characters)","signInSync":"Sign in & sync →","createSync":"Create account & sync →","signOut":"Sign out","localRemains":"Local-only practice remains available without an account."},"profileV2":{"yourIeltsGoal":"YOUR IELTS GOAL","name":"Your name","nameHint":"Shown on your dashboard and personal plan.","target":"Target band","targetHint":"Sets your goal and study plan direction.","level":"Current level","levelHint":"Where you are starting from.","chooseLevel":"Choose your level","examDate":"Exam date","dateOpt":"Optional — we count down to your exam.","dateToday":"Exam is today — good luck!","dateDays":"{n} days left until your exam.","daily":"Daily study time","dailyHint":"≈ {h} hours per week","save":"Save profile →","saveNote":"You can change these anytime.","saved":"Profile saved.","atAGlance":"AT A GLANCE","snapshot":"Your profile in numbers","daysLeft":"Days until exam","perWeek":"Study per week","snapshotNote":"These details shape your daily plan and mock-test recommendations.","account":"ACCOUNT","backup":"Backup & sync"},"ui":{"micDenied":"Microphone unavailable. Check browser permissions.","micUnsupported":"Recording is not supported in this browser.","recFailed":"Recording failed. Please try again.","wordAdded":"Saved.","noWords":"No words yet. Add your first word.","startMock":"Start mock →","answerSaved":"Answers saved automatically."}},"ru":{"status":{"localOnly":"Только локально","synced":"Синхронизировано","localTip":"Хранится только в этом браузере · последнее сохранение","cloudTip":"Синхронизировано с аккаунтом · последнее сохранение","savedAt":"Последнее сохранение","notYet":"ещё не сохранялось","export":"Экспорт JSON","import":"Импорт JSON","exportDone":"Резервная копия скачана.","importDone":"Резервная копия восстановлена.","importBad":"Неверный файл резервной копии Alioth.","backupNote":"Данные хранятся только в этом браузере — перед очисткой сделайте резервную копию.","cloudNote":"Прогресс хранится в аккаунте и синхронизируется между устройствами.","localChip":"Локальное хранилище · этот браузер","localAccChip":"Локальный аккаунт · этот браузер","cloudChip":"Облачная синхронизация · подключено","leaveMock":"Выйти из теста? Незавершённые ответы могут потеряться."},"chrome":{"breadcrumb":"Ваше пространство подготовки к IELTS","yourProfile":"Ваш профиль","setGoal":"Укажите цель IELTS","targetBand":"Целевой банд","profileShort":"Профиль","verified":"Подтверждённый аккаунт"},"settingsV2":{"accountsServer":"Сервер аккаунтов","accountsText":"Когда сервер Alioth доступен, аккаунты и результаты синхронизируются между устройствами. Укажите адрес API или оставьте пустым для локального режима.","serverUrl":"Адрес API-сервера","saveUrl":"Сохранить адрес","useLocal":"Только локально","usingApi":"Используется API","usingLocal":"Локальный режим. При доступном сервере войдите для синхронизации.","yourData":"Ваши данные","colourTheme":"Цветовая тема","light":"Светлая","dark":"Тёмная","accent":"Акцентный цвет","language":"Язык","aiScoring":"AI-оценка (необязательно)","aiConfigured":"Настроено на сервере","aiText":"Встроенная проверка работает офлайн. Для полной AI-оценки добавьте личный ключ OpenAI (только в этом браузере) или задайте OPENAI_API_KEY на сервере.","apiKey":"Личный ключ OpenAI","saveKey":"Сохранить ключ","removeKey":"Удалить ключ","keySaved":"Ключ сохранён в этом браузере.","keyRemoved":"Ключ удалён.","clearData":"Очистить локальные данные","clearBtn":"Очистить профиль и попытки этого браузера","clearConfirm":"Очистить профиль, черновики и попытки? Сначала экспортируйте резервную копию."},"accountV2":{"connected":"Аккаунт подключён","cloudBody":"Вы вошли как","cloudNote":"Прогресс синхронизируется с этим сервером.","localTitle":"Локальный аккаунт","localBody":"Этот аккаунт существует только в этом браузере. Для синхронизации войдите на сервер Alioth — результаты всё равно сохраняются здесь.","saveTitle":"Сохранить и синхронизировать","saveLead":"Практика сразу сохраняется локально. Когда доступен сервер Alioth, войдите для синхронизации между устройствами.","signIn":"Войти","createAcc":"Создать аккаунт","email":"Email","password":"Пароль (мин. 9 символов)","signInSync":"Войти и синхронизировать →","createSync":"Создать аккаунт и синхронизировать →","signOut":"Выйти","localRemains":"Локальная практика доступна и без аккаунта."},"profileV2":{"yourIeltsGoal":"ВАША ЦЕЛЬ IELTS","name":"Ваше имя","nameHint":"Показывается на главной и в персональном плане.","target":"Целевой банд","targetHint":"Задаёт цель и направление плана.","level":"Текущий уровень","levelHint":"С какого уровня вы начинаете.","chooseLevel":"Выберите уровень","examDate":"Дата экзамена","dateOpt":"Необязательно — посчитаем дни до экзамена.","dateToday":"Экзамен сегодня — удачи!","dateDays":"До экзамена {n} дн.","daily":"Время в день","dailyHint":"≈ {h} часов в неделю","save":"Сохранить профиль →","saveNote":"Можно изменить в любое время.","saved":"Профиль сохранён.","atAGlance":"КОРОТКО О ВАС","snapshot":"Ваш профиль в цифрах","daysLeft":"Дней до экзамена","perWeek":"Занятий в неделю","snapshotNote":"Эти данные используются в ежедневном плане и подборе мок-тестов.","account":"АККАУНТ","backup":"Резервная копия и синхронизация"},"ui":{"micDenied":"Микрофон недоступен. Проверьте разрешения браузера.","micUnsupported":"Запись не поддерживается этим браузером.","recFailed":"Не удалось записать. Попробуйте ещё раз.","wordAdded":"Сохранено.","noWords":"Пока нет слов. Добавьте первое слово.","startMock":"Начать тест →","answerSaved":"Ответы сохраняются автоматически."}},"uz":{"status":{"localOnly":"Faqat lokal","synced":"Sinxronlangan","localTip":"Faqat shu brauzerda saqlanadi · oxirgi saqlash","cloudTip":"Hisob bilan sinxron · oxirgi saqlash","savedAt":"Oxirgi saqlash","notYet":"hali saqlanmagan","export":"JSON eksport","import":"JSON import","exportDone":"Zaxira nusxasi yuklab olindi.","importDone":"Zaxira nusxasi tiklandi.","importBad":"Alioth zaxira fayli noto‘g‘ri.","backupNote":"Maʼlumotlar faqat shu brauzerda — tozalashdan oldin zaxira oling.","cloudNote":"Natijalaringiz hisobda saqlanadi va qurilmalar orasida sinxronlanadi.","localChip":"Lokal xotira · shu brauzer","localAccChip":"Lokal hisob · shu brauzer","cloudChip":"Bulutli sinxron · ulangan","leaveMock":"Testdan chiqishni xohlaysizmi? Yuborilmagan javoblar yo‘qolishi mumkin."},"chrome":{"breadcrumb":"IELTS mashq maydoni","yourProfile":"Profilingiz","setGoal":"IELTS maqsadini belgilang","targetBand":"Maqsad ball","profileShort":"Profil","verified":"Tasdiqlangan hisob"},"settingsV2":{"accountsServer":"Hisoblar serveri","accountsText":"Alioth serveri mavjud bo‘lsa, hisoblar va natijalar qurilmalar orasida sinxronlanadi. API manzilini kiriting yoki lokal rejim uchun bo‘sh qoldiring.","serverUrl":"API server manzili","saveUrl":"Manzilni saqlash","useLocal":"Faqat lokal","usingApi":"API ishlatilmoqda","usingLocal":"Lokal rejim. Sinxron uchun server mavjud bo‘lganda kiring.","yourData":"Maʼlumotlaringiz","colourTheme":"Rang mavzusi","light":"Yorug‘","dark":"To‘q","accent":"Aksent rangi","language":"Til","aiScoring":"AI baholash (ixtiyoriy)","aiConfigured":"Serverda sozlangan","aiText":"Ichki tekshiruv oflayn ishlaydi. To‘liq AI uchun shaxsiy OpenAI kalitini kiriting yoki serverda OPENAI_API_KEY o‘rnating.","apiKey":"Shaxsiy OpenAI kaliti","saveKey":"Kalitni saqlash","removeKey":"Kalitni o‘chirish","keySaved":"Kalit shu brauzerda saqlandi.","keyRemoved":"Kalit o‘chirildi.","clearData":"Lokal maʼlumotlarni tozalash","clearBtn":"Bu brauzerning profili va natijalarini tozalash","clearConfirm":"Profil, qoralamalar va natijalar tozalansinmi? Avval zaxira oling."},"accountV2":{"connected":"Hisob ulangan","cloudBody":"Sifatida kirdingiz","cloudNote":"Natijalar ushbu server bilan sinxronlanadi.","localTitle":"Lokal hisob","localBody":"Bu hisob faqat shu brauzerda mavjud. Qurilmalararo sinxron uchun Alioth serveriga kiring.","saveTitle":"Natijani saqlash va sinxronlash","saveLead":"Mashqingiz darhol lokal saqlanadi. Server mavjud bo‘lganda kiring va qurilmalararo sinxronlang.","signIn":"Kirish","createAcc":"Hisob yaratish","email":"Email","password":"Parol (kamida 9 belgi)","signInSync":"Kirish va sinxron →","createSync":"Hisob yaratish va sinxron →","signOut":"Chiqish","localRemains":"Hisobsiz ham lokal mashq mavjud."},"profileV2":{"yourIeltsGoal":"IELTS MAQSADINGIZ","name":"Ismingiz","nameHint":"Bosh sahifa va shaxsiy rejada ko‘rsatiladi.","target":"Maqsad ball","targetHint":"Maqsad va reja yo‘nalishini belgilaydi.","level":"Joriy daraja","levelHint":"Qaysi darajadan boshlayotganingiz.","chooseLevel":"Darajangizni tanlang","examDate":"Imtihon sanasi","dateOpt":"Ixtiyoriy — imtihongacha kunlarni hisoblaymiz.","dateToday":"Imtihon bugun — omad!","dateDays":"Imtihongacha {n} kun qoldi.","daily":"Kunlik mashq vaqti","dailyHint":"≈ {h} soat haftasiga","save":"Profilni saqlash →","saveNote":"Istalgan vaqtda o‘zgartirishingiz mumkin.","saved":"Profil saqlandi.","atAGlance":"QISQACHA","snapshot":"Profil raqamlarda","daysLeft":"Imtihongacha kun","perWeek":"Haftalik mashq","snapshotNote":"Bu maʼlumotlar kunlik reja va mock tavsiyalarida ishlatiladi.","account":"HISOB","backup":"Zaxira va sinxron"},"ui":{"micDenied":"Mikrofon mavjud emas. Brauzer ruxsatlarini tekshiring.","micUnsupported":"Yozib olish bu brauzerda qo‘llab-quvvatlanmaydi.","recFailed":"Yozib olish muvaffaqiyatsiz. Qayta urining.","wordAdded":"Saqlandi.","noWords":"Hozircha so‘z yo‘q. Birinchi so‘zni qo‘shing.","startMock":"Mockni boshlash →","answerSaved":"Javoblar avtomatik saqlanadi."}}};
Object.keys(EXTRA3).forEach(function(lang){Object.keys(EXTRA3[lang]).forEach(function(g){TR[lang][g]=Object.assign(TR[lang][g]||{},EXTRA3[lang][g]);});});
var EXTRA4={"en":{"data":{"title":"Data & backup","status":"Storage status","account":"Account & sign in","reset":"Reset / clear local data","resetConfirm":"Clear this browser's profile, drafts, attempts and vocabulary? Export a backup first."},"guard":{"writing":"Leave the Writing editor? Your draft is saved locally, but the timer will stop.","speaking":"Leave while a Speaking recording is in progress? The recording will be discarded."},"misc":{"footer":"Alioth (@alioth by selvaro) · Original IELTS-style practice","listen":"Listen to word","dueNow":"due now","newWord":"new","days":"d","day":"Day","min":"min","total":"total","provenanceDet":"Deterministic key-based estimate · not an official IELTS score","provenanceAi":"AI estimate · unofficial, never an official IELTS score","sampleCompare":"Band 6 vs Band 7 — sample comparison","sampleCompareNote":"Illustrative phrasing only, not a model answer to this exact prompt.","sample6":"Band 6: 'Many people think technology is good because it helps people a lot in daily life.' (clear but general)","sample7":"Band 7: 'While digital tools save time in routine tasks, over-reliance can erode face-to-face communication.' (extended, precise, balanced)","backLibrary":"← Mock library","reviewLead":"Review your answers and use the explanations to choose what to practise next."}},"ru":{"data":{"title":"Данные и резервная копия","status":"Статус хранения","account":"Аккаунт и вход","reset":"Сбросить / очистить данные","resetConfirm":"Очистить профиль, черновики, попытки и словарь этого браузера? Сначала экспортируйте копию."},"guard":{"writing":"Выйти из редактора Writing? Черновик сохранён локально, но таймер остановится.","speaking":"Выйти во время записи Speaking? Запись будет удалена."},"misc":{"footer":"Alioth (@alioth by selvaro) · Оригинальная практика в стиле IELTS","listen":"Прослушать слово","dueNow":"повторить","newWord":"новое","days":"д","day":"День","min":"мин","total":"итого","provenanceDet":"Детерминированная оценка по ключам · не официальный балл IELTS","provenanceAi":"AI-оценка · неофициальная, не является официальным баллом IELTS","sampleCompare":"Band 6 vs Band 7 — сравнение образцов","sampleCompareNote":"Иллюстративные формулировки, не образец ответа на это задание.","sample6":"Band 6: «Многие считают технологию полезной, потому что она очень помогает в жизни» (ясно, но обще)","sample7":"Band 7: «Хотя цифровые инструменты экономят время в рутинных задачах, чрезмерная зависимость может ослабить живое общение» (развито, точно, сбалансировано)","backLibrary":"← Библиотека тестов","reviewLead":"Проверьте ответы и используйте объяснения, чтобы выбрать, что практиковать дальше."}},"uz":{"data":{"title":"Maʼlumot va zaxira","status":"Saqlash holati","account":"Hisob va kirish","reset":"Tozalash / qayta boshlash","resetConfirm":"Bu brauzerning profili, qoralamalari, natijalari va lugʼati tozalansinmi? Avval zaxira oling."},"guard":{"writing":"Writing muharriridan chiqishni xohlaysizmi? Qoralama lokal saqlanadi, lekin taymer to‘xtaydi.","speaking":"Speaking yozuvi davomida chiqishni xohlaysizmi? Yozuv o‘chiriladi."},"misc":{"footer":"Alioth (@alioth by selvaro) · Original IELTS uslubidagi mashq","listen":"So‘zni tinglash","dueNow":"takrorlash","newWord":"yangi","days":"к","day":"Kun","min":"daq","total":"jami","provenanceDet":"Kalit asosidagi taxminiy baho · rasmiy IELTS balli emas","provenanceAi":"AI taxmini · norasmiy, rasmiy IELTS balli emas","sampleCompare":"Band 6 vs Band 7 — namuna taqqoslash","sampleCompareNote":"Faqat namunali iboralar, ushbu topshiriqqa tayyor javob emas.","sample6":"Band 6: «Ko‘pchilik texnologiyani foydali deb hisoblaydi, chunki u kundalik hayotda yordam beradi» (aniq, lekin umumiy)","sample7":"Band 7: «Raqamli vositalar kundalik ishlarda vaqtni tejasa-da, ularga haddan tashqari tayanish yuzma-yuz muloqotni zaiflashtirishi mumkin» (kengaytirilgan, aniq, muvozanatli)","backLibrary":"← Mock kutubxonasi","reviewLead":"Javoblaringizni tekshiring va tushuntirishlar asosida keyingi mashqni tanlang."}}};
Object.keys(EXTRA4).forEach(function(lang){Object.keys(EXTRA4[lang]).forEach(function(g){TR[lang][g]=Object.assign(TR[lang][g]||{},EXTRA4[lang][g]);});});
var EXTRA5={"en":{"oauth":{"continueGoogle":"Continue with Google","continueApple":"Continue with Apple","or":"or","signingIn":"Connecting…","welcome":"Signed in with {provider} ✓","failed":"Could not sign in with {provider}. Check the provider configuration.","notConfigured":"Google and Apple sign-in need public Client IDs. Add them in Settings → Sign-in providers.","setupTitle":"Sign-in providers (OAuth)","setupText":"Enter the public Client ID from Google Cloud Console and the Services ID from your Apple Developer account. Your account and progress then sync across devices via the Alioth server.","googleId":"Google Client ID","appleId":"Apple Services ID","save":"Save provider IDs","clear":"Remove provider IDs","saved":"Provider IDs saved.","cleared":"Provider IDs removed.","hint":"Google: Authorized JavaScript origin https://selavroco.github.io · Apple: Return URL https://selavroco.github.io/alioth/","googleLabel":"Google","appleLabel":"Apple"}},"ru":{"oauth":{"continueGoogle":"Продолжить через Google","continueApple":"Продолжить через Apple","or":"или","signingIn":"Подключаемся…","welcome":"Вход через {provider} выполнен ✓","failed":"Не удалось войти через {provider}. Проверьте настройки входа.","notConfigured":"Для входа через Google и Apple нужны публичные Client ID. Добавьте их в Настройки → Вход через провайдеров.","setupTitle":"Вход через провайдеров (OAuth)","setupText":"Укажите публичный Client ID из Google Cloud Console и Services ID из Apple Developer. После этого аккаунт и прогресс синхронизируются через сервер Alioth.","googleId":"Google Client ID","appleId":"Apple Services ID","save":"Сохранить ID провайдеров","clear":"Удалить ID провайдеров","saved":"ID провайдеров сохранены.","cleared":"ID провайдеров удалены.","hint":"Google: разрешённый источник https://selavroco.github.io · Apple: Return URL https://selavroco.github.io/alioth/","googleLabel":"Google","appleLabel":"Apple"}},"uz":{"oauth":{"continueGoogle":"Google bilan davom etish","continueApple":"Apple bilan davom etish","or":"yoki","signingIn":"Ulanmoqda…","welcome":"{provider} orqali kirildi ✓","failed":"{provider} orqali kirish muvaffaqiyatsiz. Sozlamalarni tekshiring.","notConfigured":"Google va Apple kirishi uchun ommaviy Client ID kerak. Sozlamalar → Kirish provayderlariga kiriting.","setupTitle":"Kirish provayderlari (OAuth)","setupText":"Google Cloud Console dan ommaviy Client ID va Apple Developer dan Services ID kiriting. Hisob va natijalar Alioth serveri orqali sinxronlanadi.","googleId":"Google Client ID","appleId":"Apple Services ID","save":"Provayder ID larini saqlash","clear":"ID larni o‘chirish","saved":"Provayder ID lari saqlandi.","cleared":"Provayder ID lari o‘chirildi.","hint":"Google: ruxsat etilgan origin https://selavroco.github.io · Apple: Return URL https://selavroco.github.io/alioth/","googleLabel":"Google","appleLabel":"Apple"}}};
Object.keys(EXTRA5).forEach(function(lang){Object.keys(EXTRA5[lang]).forEach(function(g){TR[lang][g]=Object.assign(TR[lang][g]||{},EXTRA5[lang][g]);});});
var EXTRA6={"en":{"hub":{"fullMocks":"full mocks","prompts":"prompts","cueCards":"cue cards","promptsDesc":"Task 1 & Task 2 · timed editor","speakingDesc":"Part 1 interview, Part 2 cue cards and Part 3 follow-ups.","writingTitle":"Writing studio","writingDesc":"Timed Task 1/2 editor, word counter and criteria feedback.","speakingTitle":"Speaking room","openStudio":"Open studio →","openRoom":"Open room →","examMode":"Exam mode · one playback","reviewMode":"Review mode · transcript & replay","replaySection":"▶ Replay Section","again":"Again","hard":"Hard","good":"Good","easy":"Easy","studyPlan":"Study plan","total":"total","day":"Day"}},"ru":{"hub":{"fullMocks":"полных тестов","prompts":"заданий","cueCards":"карточек","promptsDesc":"Задание 1 и 2 · редактор на время","speakingDesc":"Часть 1, карточки Части 2 и вопросы Части 3.","writingTitle":"Мастер письма","writingDesc":"Редактор Задания 1/2 на время, счётчик слов и разбор по критериям.","speakingTitle":"Комната говорения","openStudio":"Открыть мастерскую →","openRoom":"Открыть комнату →","examMode":"Режим экзамена · один проигрыш","reviewMode":"Режим разбора · транскрипт и повтор","replaySection":"▶ Повторить раздел","again":"Снова","hard":"Трудно","good":"Хорошо","easy":"Легко","studyPlan":"План занятий","total":"итого","day":"День"}},"uz":{"hub":{"fullMocks":"to‘liq mock","prompts":"topshiriq","cueCards":"kartochka","promptsDesc":"Task 1 va 2 · vaqtli muharrir","speakingDesc":"1-qism, 2-qism kartochkalari va 3-qism savollari.","writingTitle":"Writing studiya","writingDesc":"Vaqtli Task 1/2 muharriri, so‘z hisoblagich va mezonlar bo‘yicha fikr.","speakingTitle":"Speaking xona","openStudio":"Studiyani ochish →","openRoom":"Xonani ochish →","examMode":"Imtihon rejimi · bir marta tinglash","reviewMode":"Tahlil rejimi · transkript va qayta tinglash","replaySection":"▶ Bo‘limni qayta tinglash","again":"Yana","hard":"Qiyin","good":"Yaxshi","easy":"Oson","studyPlan":"O‘quv rejasi","total":"jami","day":"Kun"}}};
Object.keys(EXTRA6).forEach(function(lang){Object.keys(EXTRA6[lang]).forEach(function(g){TR[lang][g]=Object.assign(TR[lang][g]||{},EXTRA6[lang][g]);});});
var EXTRA7={"en":{"syncUI":{"syncing":"Saving…","synced":"Synced","local":"Local only","offline":"Offline · saved locally","conflict":"Sync conflict","error":"Sync error","keepLocal":"Keep this device","useServer":"Use server version","conflictText":"This device and the server both changed since the last sync. Choose which copy to keep — attempts from both are merged either way.","diag":"Download diagnostics"}},"ru":{"syncUI":{"syncing":"Сохраняем…","synced":"Синхронизировано","local":"Только локально","offline":"Офлайн · сохранено локально","conflict":"Конфликт синхронизации","error":"Ошибка синхронизации","keepLocal":"Оставить этот прибор","useServer":"Взять серверную версию","conflictText":"Это устройство и сервер менялись с последней синхронизации. Выберите копию — попытки с обоих устройств всё равно объединятся.","diag":"Скачать диагностику"}},"uz":{"syncUI":{"syncing":"Saqlanmoqda…","synced":"Sinxronlangan","local":"Faqat lokal","offline":"Oflayn · lokal saqlandi","conflict":"Sinxron ziddiyati","error":"Sinxron xatosi","keepLocal":"Shu qurilmani qoldirish","useServer":"Server versiyasini olish","conflictText":"Bu qurilma va server oxirgi sinxrondan beri o‘zgardi. Qaysi nusxani saqlashni tanlang — urinishlar baribir birlashadi.","diag":"Diagnostikani yuklash"}}};
Object.keys(EXTRA7).forEach(function(lang){Object.keys(EXTRA7[lang]).forEach(function(g){TR[lang][g]=Object.assign(TR[lang][g]||{},EXTRA7[lang][g]);});});
var BUILD_ID="2027.01.02-7";
var EXTRA8={"en":{"mvp":{"preliminary":"Preliminary estimate","preliminaryShort":"Preliminary","vsPrevious":"vs previous"}},"ru":{"mvp":{"preliminary":"Предварительная оценка","preliminaryShort":"Предварительно","vsPrevious":"к предыдущей"}},"uz":{"mvp":{"preliminary":"Dastlabki baho","preliminaryShort":"Dastlabki","vsPrevious":"oldingisiga nisbatan"}}};
Object.keys(EXTRA8).forEach(function(lang){Object.keys(EXTRA8[lang]).forEach(function(g){TR[lang][g]=Object.assign(TR[lang][g]||{},EXTRA8[lang][g]);});});
var EXTRA9={"en": {"nav": {"blitz": "Blitz", "todayShort": "Today", "today": "Daily session", "xray": "Essay X-Ray", "moreShort": "More", "essay": "Essay"}, "mocks": {"title": "Mock tests", "subtitle": "Listening and Reading with a timer, explanations and an estimated band."}, "writing": {"title": "Writing", "subtitle": "Pick a task, write against the clock, then see every error the X-Ray can find."}, "speaking": {"title": "Speaking", "subtitle": "Record an answer and check your pace, fillers and grammar."}, "vocab": {"title": "Vocabulary", "subtitle": "Words come back for review just before you forget them."}, "results": {"title": "Your results", "subtitle": "Your latest scores and everything you have done."}, "profile": {"title": "Profile", "subtitle": "Your goal and exam date shape the plan."}, "plan": {"title": "Study plan", "subtitle": "A day-by-day plan up to your exam, built around your weakest skill.", "scheduleTitle": "Your schedule"}, "games": {"title": "Games", "subtitle": "Short rounds for reading speed and vocabulary."}, "tools": {"title": "Band calculator", "subtitle": "Turn correct answers into a band."}, "settings": {"title": "Settings", "subtitle": "Language, theme and your data."}, "settingsV2": {"cleared": "Local data cleared."}, "hub": {"fullMocks": "tests"}}, "ru": {"nav": {"blitz": "Блиц", "todayShort": "Сегодня", "today": "Занятие дня", "xray": "Рентген эссе", "moreShort": "Ещё", "essay": "Эссе"}, "mocks": {"title": "Пробные тесты", "subtitle": "Listening и Reading с таймером, разбором ответов и примерным баллом."}, "writing": {"title": "Writing", "subtitle": "Выберите задание, напишите ответ на время и посмотрите, какие ошибки найдёт рентген."}, "speaking": {"title": "Speaking", "subtitle": "Запишите ответ и проверьте темп, слова-паразиты и грамматику."}, "vocab": {"title": "Словарь", "subtitle": "Слова возвращаются на повторение, пока не запомнятся."}, "results": {"title": "Ваши результаты", "subtitle": "Последние баллы и все ваши попытки."}, "profile": {"title": "Профиль", "subtitle": "Цель и дата экзамена определяют план."}, "plan": {"title": "План занятий", "subtitle": "План по дням до экзамена с упором на самый слабый навык.", "scheduleTitle": "Ваше расписание"}, "games": {"title": "Игры", "subtitle": "Короткие раунды на скорость чтения и словарный запас."}, "tools": {"title": "Калькулятор балла", "subtitle": "Переведите верные ответы в балл IELTS."}, "settings": {"title": "Настройки", "subtitle": "Язык, тема и ваши данные."}, "settingsV2": {"cleared": "Локальные данные удалены."}, "hub": {"fullMocks": "тестов"}}, "uz": {"nav": {"blitz": "Blits", "todayShort": "Bugun", "today": "Kunlik mashg‘ulot", "xray": "Insho X-Ray", "moreShort": "Yana", "essay": "Insho"}, "mocks": {"title": "Mock testlar", "subtitle": "Taymer, javoblar tahlili va taxminiy ball bilan Listening va Reading."}, "writing": {"title": "Writing", "subtitle": "Topshiriq tanlang, vaqtga yozing va X-Ray topgan xatolarni ko‘ring."}, "speaking": {"title": "Speaking", "subtitle": "Javobni yozib oling, tezlik, ortiqcha so‘zlar va grammatikani tekshiring."}, "vocab": {"title": "Lug‘at", "subtitle": "So‘zlar yodda qolguncha takrorlash uchun qaytadi."}, "results": {"title": "Natijalaringiz", "subtitle": "So‘nggi ballar va barcha urinishlaringiz."}, "profile": {"title": "Profil", "subtitle": "Maqsad va imtihon sanasi rejani belgilaydi."}, "plan": {"title": "O‘quv rejasi", "subtitle": "Imtihongacha kunma-kun reja, eng zaif ko‘nikmaga urg‘u bilan.", "scheduleTitle": "Jadvalingiz"}, "games": {"title": "O‘yinlar", "subtitle": "O‘qish tezligi va lug‘at uchun qisqa raundlar."}, "tools": {"title": "Ball kalkulyatori", "subtitle": "To‘g‘ri javoblarni IELTS balliga o‘tkazing."}, "settings": {"title": "Sozlamalar", "subtitle": "Til, mavzu va ma’lumotlaringiz."}, "settingsV2": {"cleared": "Mahalliy ma’lumotlar o‘chirildi."}, "hub": {"fullMocks": "test"}}};
Object.keys(EXTRA9).forEach(function(lang){Object.keys(EXTRA9[lang]).forEach(function(g){TR[lang][g]=Object.assign(TR[lang][g]||{},EXTRA9[lang][g]);});});
var CURRENT_LANG = localStorage.getItem('fp.lang') || (/^(ru|uz)/i.exec(navigator.language||'')||['en'])[0].toLowerCase();
function t(path, vars){
  var parts = path.split('.');
  function look(lang){ var o = TR[lang]; for(var i=0;i<parts.length;i++){ if(!o || o[parts[i]]===undefined) return undefined; o = o[parts[i]]; } return o; }
  var obj = look(CURRENT_LANG);
  if(typeof obj !== 'string') obj = look('en');
  if(typeof obj !== 'string') return path;
  if(vars){ for(var k in vars) obj = obj.replace(new RegExp('\\{'+k+'\\}','g'), vars[k]); }
  return obj;
}
function tr(path,vars){return t(path,vars);}
function setLang(lang){ CURRENT_LANG = lang; localStorage.setItem('fp.lang', lang); render(); }
function applyLangToNodes(){
  document.querySelectorAll('[data-i18n]').forEach(function(el){
    var val = t(el.dataset.i18n); if(!val) return;
    var label = null;
    for(var i=0;i<el.children.length;i++){
      var c = el.children[i];
      if(c.tagName === 'SPAN' && !c.classList.contains('nav-icon') && !c.classList.contains('nav-count')){ label = c; break; }
    }
    if(label){ label.textContent = val; } else { el.innerHTML = val; }
  });
}
var C=window.FP_CONTENT||{},tests=C.tests||[],app=document.getElementById("view"),root=document.getElementById("modalRoot"),KEY="fluentpath.local.v3";
function fresh(){return {mockDrafts:{},mistakes:[],profile:null,settings:{theme:"light",accent:"sage",dailyGoal:20,reminders:false,reminderTime:"19:00"},attempts:[],drafts:{},vocab:[],plan:{target:"",date:"",days:[]},memo:{}};}
function fnv1a(str){var h=0x811c9dc5;for(var i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,0x01000193)>>>0;}return ("0000000"+h.toString(16)).slice(-8);}
function stateChecksum(obj){var c=JSON.parse(JSON.stringify(obj||{}));if(c.meta)delete c.meta.checksum;return fnv1a(JSON.stringify(c));}
function validState(x){return !!(x&&typeof x==="object"&&Array.isArray(x.attempts));}
function parseStored(raw){
  if(!raw)return null;
  var x=JSON.parse(raw);
  if(!validState(x))return null;
  if(x.meta&&x.meta.checksum&&x.meta.checksum!==stateChecksum(x))return null;
  return x;
}
function ensureMeta(){
  S.meta=S.meta||{};
  S.meta.schemaVersion=4;
  if(!S.meta.deviceId){try{S.meta.deviceId=localStorage.getItem('fp.deviceId')||("d_"+fnv1a(String(Date.now())+Math.random()));localStorage.setItem('fp.deviceId',S.meta.deviceId);}catch(e){S.meta.deviceId="d_local";}}
  if(typeof S.meta.rev!=="number")S.meta.rev=0;
}
function withDefaults(x){
  x=x||fresh();
  x.settings=Object.assign({theme:"light",accent:"violet",dailyGoal:20,reminders:false,reminderTime:"19:00"},x.settings||{});
  x.attempts=Array.isArray(x.attempts)?x.attempts:[];
  x.drafts=x.drafts||{};x.mockDrafts=x.mockDrafts||{};x.mistakes=Array.isArray(x.mistakes)?x.mistakes:[];
  x.vocab=Array.isArray(x.vocab)?x.vocab:[];x.plan=x.plan||{target:"",date:"",days:[]};x.memo=x.memo||{};x.days=x.days||{};x.drill=x.drill||{};x.xrayErr=x.xrayErr||{};x.fixed=Number(x.fixed)||0;
  x.meta=Object.assign({schemaVersion:4,rev:0,updatedAt:null,deviceId:""},x.meta||{});
  return x;
}
function load(){
  try{
    var x=parseStored(localStorage.getItem(KEY));
    if(!x){
      var o=null;try{o=JSON.parse(localStorage.getItem("fluentpath.local.v2")||"null");}catch(e){}
      if(o&&validState(o)){x=fresh();x.profile=o.profile||null;x.attempts=(o.attempts||[]).filter(function(a){return a.skill&&a.estimatedBand;});}
    }
    if(!x){
      x=parseStored(localStorage.getItem('fp.state.bak1'))||parseStored(localStorage.getItem('fp.state.bak2'));
      if(x)setTimeout(function(){try{toast(L("Restored from backup copy.","Восстановлено из резервной копии.","Zaxira nusxadan tiklandi."));}catch(e){}},1200);
    }
    return withDefaults(x||fresh());
  }catch(e){return withDefaults(fresh());}
}

var listenPrep={active:false,sec:0,timer:null},examSheet="questions";
var S=load(),page="home",run=null,server=false,csrf="",account="",admin=false,ai=false,wp=null,wf="task1",wq="",wcat="All",ci=0,mode="cue",fullStep=0,cq="",ccat="All",rec=null,stream=null,parts=[],blob=null,blobUrl="",recSec=0,lastTranscript="",recog=null,examTick,recTick,writeInt=null,writeLeft=0,authKind="login",mockFilter="All",game=null,gameTick=null,pricingTick=null,planLoadTick=null,saleTick=null,pendingPhoto=null,audioSeqN=0,audioMidTimer=null,audioPreTimer=null;
/* Test content changed in rev 2 (answer order, Not Given items): saved option indexes no longer point at the same options. */
function migrateContent(){
  if(!S.meta||S.meta.contentRev===2)return;
  Object.keys(S.mockDrafts||{}).forEach(function(id){var tt=tests.find(function(x){return x.id===id;}),d=S.mockDrafts[id];if(tt&&d&&d.answers)d.answers=d.answers.map(function(v,i){return tt.questions[i]&&tt.questions[i].type==="fill"?v:null;});});
  (S.mistakes||[]).forEach(function(m){if(m.qi!=null)return;var tt=tests.find(function(x){return x.id===m.testId;});if(!tt)return;var i=tt.questions.findIndex(function(q){return q.q===m.q;});if(i>=0){m.qi=i;m.kind=tt.questions[i].kind;}else delete m.testId;});
  S.meta.contentRev=2;
}
function bandOf(a){var n=a&&a.estimatedBand!=null&&a.source!=="Built-in checker"?Number(a.estimatedBand):NaN;return Number.isFinite(n)?n:null;}
function aiOn(){return !!((csrf&&ai)||personalKey());}
function nextInterval(level){ var levels=[1,3,7,14,30]; return levels[Math.min(level,levels.length-1)]||1; }
function reviewWord(id,grade){
  var w=S.vocab.find(function(x){return x.id===id;});if(!w)return;
  var now=Date.now();w.ease=Number(w.ease)||2.2;w.interval=Number(w.interval)||0;w.reviews=(Number(w.reviews)||0)+1;
  if(grade===0){w.level=0;w.ease=Math.max(1.3,w.ease-0.2);w.interval=0.006;}
  else if(grade===1){w.level=Math.max(0,w.level);w.ease=Math.max(1.3,w.ease-0.1);w.interval=Math.max(1,w.interval||1);}
  else if(grade===2){w.level=Math.min(5,w.level+1);w.interval=Math.max(1,Math.round((w.interval||1)*w.ease));}
  else{w.level=Math.min(5,w.level+2);w.ease=Math.min(3.0,w.ease+0.15);w.interval=Math.max(3,Math.round((w.interval||2)*w.ease*1.3));}
  w.nextReview=now+w.interval*86400000;w.lastReview=now;save();
}
function esc(v){return String(v==null?"":v).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function wc(v){return String(v||"").trim()?String(v).trim().split(/\s+/).length:0;}
function localeTag(){return CURRENT_LANG==='ru'?'ru-RU':CURRENT_LANG==='uz'?'uz-UZ':'en-GB';}
function date(v){
  var d=new Date(v||Date.now());
  if(CURRENT_LANG==="uz"){var mn=["yan","fev","mar","apr","may","iyn","iyl","avg","sen","okt","noy","dek"];return d.getDate()+" "+mn[d.getMonth()]+" "+d.getFullYear();}
  return new Intl.DateTimeFormat(localeTag(),{month:"short",day:"numeric"}).format(d);
}
function fmtToday(){
  var d=new Date();
  if(CURRENT_LANG==="uz"){
    var wd=["yakshanba","dushanba","seshanba","chorshanba","payshanba","juma","shanba"];
    var mo=["yanvar","fevral","mart","aprel","may","iyun","iyul","avgust","sentabr","oktabr","noyabr","dekabr"];
    return wd[d.getDay()]+", "+d.getDate()+" "+mo[d.getMonth()];
  }
  return new Intl.DateTimeFormat(localeTag(),{weekday:"long",month:"long",day:"numeric"}).format(d);
}
function fmtMin(m){
  m=Math.round(Number(m)||0);
  if(m<60)return m+" "+L("min","мин","daq");
  var h=Math.floor(m/60),r=m%60;
  return h+" "+L("h","ч","soat")+(r?" "+r+" "+L("min","мин","daq"):"");
}
function fmtHours(m){var h=(Number(m||0)*7/60);return (Math.round(h*10)/10)+" "+L("h/week","ч/нед","soat/hafta");}
function clock(v){return String(Math.floor(v/60)).padStart(2,"0")+":"+String(v%60).padStart(2,"0");}
function toast(s){var x=document.getElementById("toast");x.textContent=s;x.classList.add("show");clearTimeout(toast.t);toast.t=setTimeout(function(){x.classList.remove("show");},3200);}
var saveT,essaySaveT,searchT;
var DEFAULT_PUBLIC_API="https://fluentpath-api.onrender.com";
function apiBase(){
  var b=(localStorage.getItem('fp.apiBase')||"").trim();
  if(b)return b.replace(/\/+$/,"");
  if(/\.github\.io$/i.test(location.hostname))return DEFAULT_PUBLIC_API;
  return location.protocol==="http:"||location.protocol==="https:"?"":null;
}
async function serverFetch(path,opts){
  var base=apiBase();
  if(base===null)throw new Error("offline");
  opts=opts||{};
  opts.credentials=opts.credentials||"include";
  return fetch(base+path,opts);
}
async function serverAvailable(){
  if(apiBase()===null)return false;
  try{var r=await serverFetch("/api/health");return r.ok;}catch(e){return false;}
}
var syncStatus="local-only",syncRetryT=null,serverPending=null;
function renderSyncPill(){
  var ab=document.getElementById("accountButton");if(!ab)return;
  var labels={"syncing":t('syncUI.syncing'),"synced":t('syncUI.synced'),"local-only":t('syncUI.local'),"offline":t('syncUI.offline'),"conflict":t('syncUI.conflict'),"error":t('syncUI.error')};
  var dots={"syncing":"#f59e0b","synced":"#16a34a","local-only":"#f59e0b","offline":"#ef4444","conflict":"#dc2626","error":"#dc2626"};
  ab.innerHTML='<span class="status-dot" style="background:'+(dots[syncStatus]||"#f59e0b")+'"></span>'+(labels[syncStatus]||labels["local-only"]);
  ab.title=(syncStatus==="synced"?t('status.cloudTip'):syncStatus==="local-only"?t('status.localTip'):labels[syncStatus])+" · "+t('status.savedAt')+": "+savedLabel();
  ab.dataset.sync=syncStatus;
}
function setSync(st){syncStatus=st;renderSyncPill();}
function save(){
  ensureMeta();
  try{
    S.meta.rev=(S.meta.rev||0)+1;S.meta.updatedAt=new Date().toISOString();
    delete S.meta.checksum;S.meta.checksum=stateChecksum(S);
    var raw=JSON.stringify(S);
    try{
      var cur=localStorage.getItem(KEY);
      if(cur){var b1=localStorage.getItem('fp.state.bak1');if(b1)localStorage.setItem('fp.state.bak2',b1);localStorage.setItem('fp.state.bak1',cur);}
    }catch(e){}
    localStorage.setItem(KEY,raw);
    localStorage.setItem("fp.lastSaved",S.meta.updatedAt);
    var ls=document.getElementById("lastSavedText");if(ls)ls.textContent=savedLabel();
  }catch(e){try{logError("save: "+e.message);}catch(err){}}
  if(server&&csrf){
    setSync("syncing");
    clearTimeout(saveT);
    saveT=setTimeout(function(){
      serverFetch("/api/data",{method:"PUT",headers:{"Content-Type":"application/json","X-CSRF-Token":csrf},body:JSON.stringify(S)})
        .then(function(r){if(!r.ok)throw new Error("sync");
          try{localStorage.setItem('fp.lastSyncRev',String(S.meta.rev));}catch(e){}
          setSync("synced");})
        .catch(function(){
          setSync("offline");
          clearTimeout(syncRetryT);
          syncRetryT=setTimeout(function(){if(server&&csrf)save();},30000);
        });
    },400);
  }else if(syncStatus!=="conflict"){setSync("local-only");}
}
function mergeServerState(srv,force){
  srv=withDefaults(srv);
  var localRev=(S.meta&&S.meta.rev)||0,srvRev=(srv.meta&&srv.meta.rev)||0;
  var lastSync=Number(localStorage.getItem('fp.lastSyncRev')||0);
  if(!force&&srvRev>lastSync&&localRev>lastSync&&srvRev!==localRev&&srv.meta&&S.meta&&srv.meta.deviceId&&S.meta.deviceId&&srv.meta.deviceId!==S.meta.deviceId){
    serverPending=srv;setSync("conflict");logError("sync conflict local rev "+localRev+" server rev "+srvRev);return false;
  }
  var byId={};
  (srv.attempts||[]).concat(S.attempts||[]).forEach(function(a){byId[a.id]=a;});
  var mergedAttempts=Object.values(byId).sort(function(a,b){return new Date(b.date||0)-new Date(a.date||0);});
  var vById={};
  (srv.vocab||[]).forEach(function(w){vById[w.id]=w;});
  (S.vocab||[]).forEach(function(w){var ex=vById[w.id];if(!ex||(w.lastReview||0)>=(ex.lastReview||0))vById[w.id]=w;});
  var mByKey={};
  (srv.mistakes||[]).concat(S.mistakes||[]).forEach(function(m){mByKey[m.testId+"|"+m.q+"|"+m.date]=m;});
  var srvNewer=srv.meta&&S.meta&&String(srv.meta.updatedAt||"")>String(S.meta.updatedAt||"");
  var keepProfile=S.profile,loc=S;
  S=srv;
  if(!srvNewer)S.settings=loc.settings;
  Object.keys(loc.drafts||{}).forEach(function(k){var a=loc.drafts[k],b=S.drafts[k];if(!b||String(a.updated||"")>=String(b.updated||""))S.drafts[k]=a;});
  Object.keys(loc.mockDrafts||{}).forEach(function(k){var a=loc.mockDrafts[k],b=S.mockDrafts[k];if(!b||(a.saved||0)>=(b.saved||0))S.mockDrafts[k]=a;});
  Object.keys(loc.days||{}).forEach(function(k){var a=loc.days[k],b=S.days[k];if(!b||a.n>b.n)S.days[k]=a;});
  Object.keys(loc.drill||{}).forEach(function(k){var a=loc.drill[k],b=S.drill[k];if(!b||(a.next||0)>=(b.next||0))S.drill[k]=a;});
  Object.keys(loc.xrayErr||{}).forEach(function(k){S.xrayErr[k]=Math.max(S.xrayErr[k]||0,loc.xrayErr[k]);});
  S.fixed=Math.max(S.fixed||0,loc.fixed||0);S.xp=Math.max(S.xp||0,loc.xp||0);if(loc.blitz&&(!S.blitz||loc.blitz.best>S.blitz.best))S.blitz=loc.blitz;
  S.attempts=mergedAttempts;S.vocab=Object.values(vById);S.mistakes=Object.values(mByKey).slice(0,200);
  if(!srvNewer&&keepProfile&&(keepProfile.target||keepProfile.name))S.profile=keepProfile;
  if((!S.plan||!S.plan.days||!S.plan.days.length)&&keepProfile){/* keep server plan if any */}
  withDefaults(S);ensureMeta();
  S.meta.rev=Math.max(localRev,srvRev);
  try{localStorage.setItem(KEY,JSON.stringify(S));localStorage.setItem('fp.lastSyncRev',String(S.meta.rev));}catch(e){}
  setSync("synced");
  return true;
}
function flushSave(){if(!(server&&csrf))return Promise.resolve(true);clearTimeout(saveT);return serverFetch("/api/data",{method:"PUT",headers:{"Content-Type":"application/json","X-CSRF-Token":csrf},body:JSON.stringify(S)}).then(function(r){return r.ok;}).catch(function(){return false;});}
function nav(p){if(!guardLeave())return;document.querySelectorAll(".burst,.xp-float").forEach(function(x){x.remove();});stopAudio(true);miniStopAudio();if(p==="xray"){xr.ctx=null;xr.view="edit";}if(p==="today"&&ses&&ses.end)ses=null;
  try{var rt=sessionStorage.getItem('fp.returnTo');if(rt){var rp=rt.slice(1);if(["mocks","writing","speaking","vocab","results","plan"].indexOf(rp)>=0){sessionStorage.removeItem('fp.returnTo');p=rp;}}}catch(e){}page=p;run=null;clearInterval(examTick);clearInterval(gameTick);clearInterval(writeInt);clearInterval(recTick);clearInterval(pricingTick);clearInterval(planLoadTick);clearInterval(saleTick);if(rec&&rec.state==="recording")stopRec();location.hash=p;render();window.scrollTo(0,0);}
function exportBackup(){
  var env={app:"Alioth (@alioth by selvaro)",version:2,schemaVersion:4,build:BUILD_ID,exported:new Date().toISOString(),checksum:stateChecksum(S),data:S};
  var blob=new Blob([JSON.stringify(env,null,2)],{type:"application/json"});
  var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="alioth-backup-"+new Date().toISOString().slice(0,10)+".json";a.click();setTimeout(function(){URL.revokeObjectURL(a.href);},1000);toast(t('status.exportDone'));
}
function importBackup(file){
  var r=new FileReader();r.onload=function(){try{
    var j=JSON.parse(String(r.result||"")),d=j&&j.data?j.data:j;
    if(!d||typeof d!=="object"||!Array.isArray(d.attempts))throw new Error("bad");
    if(j.checksum&&stateChecksum(d)!==j.checksum)throw new Error("checksum");
    var cur=localStorage.getItem(KEY);if(cur)localStorage.setItem('fp.state.preImport',cur);
    S=withDefaults(d);ensureMeta();
    save();render();toast(t('status.importDone'));
  }catch(e){toast(t('status.importBad'));} };r.readAsText(file);
}
function savedLabel(){var ts=localStorage.getItem("fp.lastSaved");return ts?new Intl.DateTimeFormat(undefined,{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}).format(new Date(ts)):t("status.notYet");}
function modal(t,h){root.innerHTML='<div class="modal-backdrop" data-action="close"><section class="modal"><button class="modal-x" data-action="close" aria-label="Close">×</button><p class="eyebrow">ALIOTH · BY SELVARO</p><h2>'+esc(t)+'</h2><div class="modal-body">'+h+'</div></section></div>';}
function heading(k,t,s,x){return '<div class="page-heading"><div><h1 class="page-title">'+t+'</h1><p class="page-subtitle">'+s+'</p></div>'+(x||"")+'</div>';}
function latest(s){return S.attempts.filter(function(a){return a.skill===s&&bandOf(a)!==null;}).sort(function(a,b){return new Date(b.date)-new Date(a.date);})[0]||null;}
function chrome(){var ts=document.getElementById("tpStreak"),tx=document.getElementById("tpXp");if(ts){var sn=streak();ts.innerHTML=FLAME+"<b>"+sn+"</b>";ts.title=L("Day streak","Дней подряд","Ketma-ket kunlar");ts.setAttribute("aria-label",ts.title+": "+sn);ts.classList.toggle("lit",!!(S.days||{})[dayKey()]);}if(tx){var lv=level();tx.innerHTML=STAR+"<b>"+L("Lv ","Ур. ","D. ")+lv.n+"</b>";tx.title=(S.xp||0)+" XP";}var mc=document.querySelector('meta[name="theme-color"]');if(mc)mc.content=document.body.classList.contains("in-funnel")?"#0b1033":S.settings.theme==="dark"?"#080c24":"#ffffff";var defName=t('chrome.yourProfile'),n=S.profile&&S.profile.name?S.profile.name:defName;(document.getElementById("sidebarName")||{}).innerHTML=esc(n)+(isVerified()?' <span class="verified-tick" title="'+esc(t('chrome.verified'))+'">\u2713</span>':"");(document.getElementById("sidebarGoal")||{}).textContent=S.profile&&S.profile.target?t('chrome.targetBand')+" "+S.profile.target:t('chrome.setGoal');var avHtml=avatarInner(S.profile||{name:defName});(document.getElementById("avatarInitial")||{}).innerHTML=avHtml;document.getElementById("topAvatar").innerHTML=avHtml;document.getElementById("topName").textContent=n===defName?t('chrome.profileShort'):n.split(" ")[0];document.getElementById("todayDate").textContent=fmtToday();var bf=document.getElementById("appBuild");if(bf)bf.textContent="Build "+BUILD_ID;document.body.classList.toggle("theme-dark",S.settings.theme==="dark");applyAccent();document.documentElement.lang=CURRENT_LANG;document.getElementById("themeToggle").innerHTML=S.settings.theme==="dark"?'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6L19 19M5 19l1.4-1.4M17.6 6.4L19 5"/></svg>':'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.500 10.500z"/></svg>';renderSyncPill();document.querySelectorAll("[data-page]").forEach(function(b){b.classList.toggle("active",b.dataset.page===page);});document.querySelectorAll(".lang-btn").forEach(function(b){b.classList.toggle("active",b.dataset.value===CURRENT_LANG);});applyLangToNodes();}
function L(en,ru,uz){return CURRENT_LANG==="uz"?(uz||ru||en):CURRENT_LANG==="ru"?ru:en;}
function greeting(n){
  var h=new Date().getHours();
  if(CURRENT_LANG==="uz"){var gu=h<12?"Xayrli tong":h<18?"Xayrli kun":"Xayrli kech";return n==="there"?gu+"!":gu+", "+n+".";}
  if(CURRENT_LANG==="ru"){
    var g=h<12?"Доброе утро":h<18?"Добрый день":"Добрый вечер";
    return n==="there"?g+"!":g+", "+n+".";
  }
  var e=h<12?"morning":h<18?"afternoon":"evening";
  return "Good "+e+(n==="there"?".":", "+n+".");
}
function timeOfDay(){var h=new Date().getHours(); return h<12?"morning":h<18?"afternoon":"evening";}
/* ================= Coach: band leaks, daily session, Essay X-Ray ================= */
var X=window.AliothXray;
var KIND_TIPS={
  "Matching headings":["Read the paragraph first, say its main idea in your own words, then look at the headings. A heading that only repeats one detail is a trap.","Сначала прочитайте абзац и своими словами назовите главную мысль, потом смотрите заголовки. Заголовок, который повторяет одну деталь, — ловушка.","Avval xatboshini o‘qib, asosiy fikrni o‘z so‘zingiz bilan ayting, keyin sarlavhalarga qarang. Faqat bitta detalni takrorlagan sarlavha — tuzoq."],
  "True / False / Not Given":["False means the text says the opposite. If you cannot point to the sentence that contradicts it, the answer is Not Given.","False — текст говорит обратное. Если не можете показать предложение, которое противоречит, ответ — Not Given.","False — matn teskarisini aytadi. Zid gapni ko‘rsata olmasangiz, javob — Not Given."],
  "Yes / No / Not Given":["Look for the writer’s opinion, not facts. No opinion on that exact point means Not Given.","Ищите мнение автора, а не факты. Если по этому пункту мнения нет — Not Given.","Faktlarni emas, muallif fikrini izlang. Aynan shu nuqtada fikr bo‘lmasa — Not Given."],
  "Sentence completion · choose a word":["Decide which part of speech fits before you open the word list, then check the meaning in the text.","Сначала решите, какая часть речи нужна, и только потом открывайте список слов. Смысл сверьте с текстом.","Avval qaysi so‘z turkumi kerakligini aniqlang, keyin ro‘yxatga qarang va ma’noni matn bilan solishtiring."],
  "Completion · write your answer":["Copy the word exactly as you see or hear it. Most lost marks are spelling, a missing -s or going over the word limit.","Переписывайте слово точно. Чаще всего теряют балл на орфографии, пропущенном -s и лишних словах.","So‘zni aynan ko‘chiring. Ball ko‘pincha imlo, tushib qolgan -s yoki ortiqcha so‘z tufayli ketadi."],
  "Multiple choice":["Cross out what is clearly wrong first. An option that reuses words from the text is often the distractor.","Сначала вычеркните явно неверное. Вариант, который повторяет слова текста, часто и есть ловушка.","Avval aniq noto‘g‘risini o‘chiring. Matndagi so‘zlarni takrorlagan variant ko‘pincha tuzoq bo‘ladi."],
  "Matching information":["Underline the unusual word in each statement and scan for its paraphrase. Do this task last.","Подчеркните редкое слово в утверждении и ищите его перефраз. Делайте это задание последним.","Har bir gapdagi noodatiy so‘zni belgilab, uning parafrazasini izlang. Bu topshiriqni oxirida bajaring."],
  "Matching sentence endings":["The ending must fit both the grammar and the text. Check the grammar first: it removes half of the options.","Окончание должно подходить и по грамматике, и по тексту. Грамматика сразу убирает половину вариантов.","Gap oxiri grammatika va matnga mos bo‘lsin. Grammatika variantlarning yarmini chiqarib tashlaydi."],
  "Matching speakers":["Write the initials of who says what while you listen. Speakers often agree at the end, not at the start.","Во время прослушивания помечайте, кто что говорит. Согласие часто звучит в конце, а не в начале.","Tinglayotganda kim nima deyayotganini belgilang. Kelishuv ko‘pincha oxirida bo‘ladi."],
  "Map labeling":["Find the start point and the compass before the audio begins, then follow the directions with your pencil.","До начала записи найдите точку старта и стороны света, потом ведите карандашом по маршруту.","Audio boshlanishidan oldin boshlang‘ich nuqta va yo‘nalishlarni toping, keyin qalam bilan kuzating."],
  "Choose TWO answers":["Both answers must be right to get the mark. Keep listening after the first one.","Балл дают только за оба ответа. Услышали первый — слушайте дальше.","Ball ikkala javob uchun beriladi. Birinchisini eshitgach, tinglashda davom eting."]
};
function kindTip(k){var x=KIND_TIPS[k];return x?L(x[0],x[1],x[2]):"";}
function dayKey(d){d=d||new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");}
function streak(){
  var n=0,d=new Date(),days=S.days||{};
  if(!days[dayKey(d)])d.setDate(d.getDate()-1);
  while(days[dayKey(d)]){n++;d.setDate(d.getDate()-1);}
  return n;
}
function daysToExam(){var p=S.profile||{};if(!p.date)return null;var n=Math.ceil((new Date(p.date+"T00:00:00")-new Date())/86400000);return n<0?null:n;}
function plural(n,en1,en2,ru1,ru2,ru5,uz){
  if(CURRENT_LANG==="uz")return n+" "+uz;
  if(CURRENT_LANG==="ru"){var a=n%10,b=n%100;return n+" "+(a===1&&b!==11?ru1:a>=2&&a<=4&&(b<12||b>14)?ru2:ru5);}
  return n+" "+(n===1?en1:en2);
}
/* Marks lost by question type in the latest mock of each skill, and what the same paper would score without them. */
function leaks(){
  var out=[];
  ["Listening","Reading"].forEach(function(sk){
    var a=S.attempts.filter(function(x){return x.skill===sk&&x.kinds&&x.rawScore!=null;})[0];if(!a)return;
    var tt=tests.find(function(x){return x.id===a.testId;});if(!tt)return;
    Object.keys(a.kinds).forEach(function(k){var v=a.kinds[k];if(v.w)out.push({skill:sk,kind:k,w:v.w,n:v.n,raw:a.rawScore,band:band(tt,a.rawScore),to:band(tt,a.rawScore+v.w)});});
  });
  out.forEach(function(x){x.gain=x.to-x.band;});
  return out.sort(function(a,b){return b.gain-a.gain||b.w-a.w;});
}
function mistakesOf(kind,all){
  var now=Date.now();
  return (S.mistakes||[]).filter(function(m){
    if(!m.testId||m.qi==null||(kind&&m.kind!==kind))return false;
    return all||(m.next||0)<=now;
  });
}
function leaksHTML(max){
  var ls=leaks();
  if(!ls.length)return "";
  return '<section class="lk surface"><div class="section-head"><div><h2>'+L("Where your band leaks","Где вы теряете балл","Ball qayerda yo‘qolyapti")+'</h2><p class="lk-sub">'+L("Marks lost in your latest mocks, by question type.","Потерянные баллы в последних тестах, по типам вопросов.","Oxirgi testlarda yo‘qotilgan ballar, savol turlari bo‘yicha.")+'</p></div></div>'
    +ls.slice(0,max||3).map(function(x,i){
      var pct=Math.round(x.w/x.n*100),has=mistakesOf(x.kind,true).length;
      return '<div class="lk-row"><div class="lk-main"><b>'+esc(x.kind)+'</b><small>'+x.skill+' · '+L("wrong ","ошибок ","xato ")+x.w+' / '+x.n+'</small><div class="lk-bar"><i style="width:'+pct+'%"></i></div>'+(i===0?'<p>'+esc(kindTip(x.kind))+'</p>':'')+'</div>'
        +'<div class="lk-side"><strong>'+(x.gain>0?x.band.toFixed(1)+' → '+x.to.toFixed(1):'−'+x.w)+'</strong><small>'+(x.gain>0?L("the same mock without them","тот же тест без этих ошибок","shu xatolarsiz o‘sha test"):L("marks","баллов","ball"))+'</small>'
        +(has?'<button class="btn btn-outline btn-sm" data-action="today-kind" data-kind="'+esc(x.kind)+'">'+L("Fix these","Исправить","Tuzatish")+'</button>':'')+'</div></div>';
    }).join("")+'</section>';
}

/* ---------- Game layer: XP, levels, sound, the Big Dipper week, Blitz duels ---------- */
var FLAME='<svg class="ic" viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M13 2c.6 3.600-1 5.400-2.700 7.300C8.700 11.100 7 13 7 15.800A5.100 5.100 0 0 0 12 21a5.100 5.100 0 0 0 5.200-5.200c0-2-.9-3.600-1.900-4.900-.3 1.300-.9 2.200-1.900 2.800.6-4.100-.2-8.600-.4-11.700z"/></svg>';
var STAR='<svg class="ic" viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M12 1c1.300 6.800 4.200 9.700 11 11-6.800 1.300-9.700 4.200-11 11-1.300-6.800-4.200-9.700-11-11 6.800-1.300 9.700-4.200 11-11z"/></svg>';
var SKICO=(function(){var w=function(d){return '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+d+'"/></svg>';};
  return {Listening:w("M4 15v-3a8 8 0 0 1 16 0v3M4 15h3v5H5a1 1 0 0 1-1-1zM20 15h-3v5h2a1 1 0 0 0 1-1z"),Reading:w("M12 6c-2-1.500-5-2-9-2v14c4 0 7 .5 9 2 2-1.500 5-2 9-2V4c-4 0-7 .5-9 2zM12 6v14"),Writing:w("M4 20h4L19 9l-4-4L4 16zM13 7l4 4"),Speaking:w("M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5 11a7 7 0 0 0 14 0M12 18v3")};})();
var installEvt=null;window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();installEvt=e;});
function calm(){return !!(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches);}
function level(){var x=Math.max(0,Number(S.xp)||0),n=Math.floor(Math.sqrt(x/50))+1,lo=50*(n-1)*(n-1),hi=50*n*n;return {n:n,xp:x,left:hi-x,pct:Math.round((x-lo)/(hi-lo)*100)};}
function levelHTML(target){var l=level();return '<div class="lvl"><b>'+L("Level ","Уровень ","Daraja ")+l.n+'</b><div class="lvl-bar"><i style="width:'+l.pct+'%"></i></div><span>'+L(l.left+" XP to level "+(l.n+1),"ещё "+l.left+" XP до уровня "+(l.n+1),(l.n+1)+"-darajagacha "+l.left+" XP")+'</span>'+(target!==undefined?'<button data-page="profile">'+(target?L("Target ","Цель ","Maqsad ")+target.toFixed(1):L("Set a target","Указать цель","Maqsad qo‘yish"))+'</button>':'')+'</div>';}
/* seven stars of the Big Dipper, Monday to Sunday; the app is named after the third */
var DIP=[[22,92],[74,52],[118,58],[168,70],[178,120],[262,126],[276,64]];
function starPath(x,y,r){var q=r*.16;return "M"+x+" "+(y-r)+"Q"+(x+q)+" "+(y-q)+" "+(x+r)+" "+y+"Q"+(x+q)+" "+(y+q)+" "+x+" "+(y+r)+"Q"+(x-q)+" "+(y+q)+" "+(x-r)+" "+y+"Q"+(x-q)+" "+(y-q)+" "+x+" "+(y-r)+"z";}
function weekDays(){var n=new Date(),m=(n.getDay()+6)%7,out=[];for(var i=0;i<7;i++){var d=new Date(n.getFullYear(),n.getMonth(),n.getDate()-m+i);out.push({on:!!(S.days||{})[dayKey(d)],now:i===m,past:i<m});}return out;}
function skyHTML(big){
  var w=weekDays(),names=L("Mo Tu We Th Fr Sa Su","Пн Вт Ср Чт Пт Сб Вс","Du Se Ch Pa Ju Sh Ya").split(" "),lit=w.filter(function(x){return x.on;}).length;
  var seg=[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,3]].map(function(p){var a=DIP[p[0]],b=DIP[p[1]];return '<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" class="'+(w[p[0]].on&&w[p[1]].on?"on":"")+'"/>';}).join("");
  var st=w.map(function(d,i){var p=DIP[i],down=i===4||i===5||i===0;return '<g class="'+(d.on?"on":"")+(d.now?" now":"")+'">'+(d.now&&!d.on?'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="13" class="ring"/>':'')+(d.on?'<path d="'+starPath(p[0],p[1],d.now?19:15)+'"/>':'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="4.500"/>')+'<text x="'+p[0]+'" y="'+(p[1]+(down?32:-22))+'" text-anchor="middle">'+names[i]+'</text></g>';}).join("");
  return '<figure class="sky'+(big?" big":"")+'"><svg viewBox="0 14 298 150" role="img" aria-label="'+L("Days practised this week: ","Дней с занятиями на этой неделе: ","Shu haftadagi mashq kunlari: ")+lit+' / 7">'+seg+st+'</svg><figcaption>'+(lit===7?L("The whole Big Dipper is lit.","Вся Большая Медведица горит.","Katta Ayiq to‘liq yondi."):L(lit+" of 7 stars this week","Звёзд на этой неделе: "+lit+" из 7","Shu hafta: 7 yulduzdan "+lit+" tasi"))+'</figcaption></figure>';
}
var AC=null;
function snd(kind,n){
  if(S.settings&&S.settings.sound===false)return;
  try{
    AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==="suspended")AC.resume();
    var seq=kind==="ok"?[[520*Math.pow(1.0595,Math.min((n||1)-1,10)*2),0,.09],[780*Math.pow(1.0595,Math.min((n||1)-1,10)*2),.07,.14]]:kind==="no"?[[190,0,.16],[140,.09,.2]]:kind==="win"?[[523,0,.14],[659,.11,.14],[784,.22,.14],[1047,.33,.4]]:[[900,0,.04]];
    seq.forEach(function(x){var o=AC.createOscillator(),g=AC.createGain(),t0=AC.currentTime+x[1];o.type=kind==="no"?"square":"triangle";o.frequency.value=x[0];g.gain.setValueAtTime(0.0001,t0);g.gain.exponentialRampToValueAtTime(kind==="no"?.035:.11,t0+.012);g.gain.exponentialRampToValueAtTime(.0001,t0+x[2]);o.connect(g);g.connect(AC.destination);o.start(t0);o.stop(t0+x[2]+.03);});
  }catch(e){}
  if(kind==="no"&&navigator.vibrate)try{navigator.vibrate(60);}catch(e){}
}
function fx(sel,cls){var x=document.querySelector(sel);if(x&&!calm()){x.classList.remove(cls);void x.offsetWidth;x.classList.add(cls);}}
function floatXP(n){if(calm())return;var c=document.getElementById("tpXp"),b=(c&&c.offsetWidth?c:document.querySelector(".tx-card,.bz-card"));if(!b)return;var r=b.getBoundingClientRect(),e=document.createElement("div");e.className="xp-float";e.textContent="+"+n+" XP";e.style.left=Math.round(r.left+r.width/2)+"px";e.style.top=Math.round(Math.max(60,r.bottom+(c&&c.offsetWidth?4:-60)))+"px";document.body.appendChild(e);setTimeout(function(){e.remove();},1100);}
function burst(){
  if(calm())return;
  var c=document.createElement("canvas"),W=c.width=innerWidth,H=c.height=innerHeight;c.className="burst";c.setAttribute("aria-hidden","true");document.body.appendChild(c);
  var x=c.getContext("2d"),cols=["#ffce2e","#ffffff","#5b7bff","#ff7a5c","#37d39b"],ps=[],t0=performance.now();
  for(var i=0;i<90;i++){var a=Math.random()*6.283,v=4+Math.random()*11;ps.push({x:W/2,y:H*.36,vx:Math.cos(a)*v,vy:Math.sin(a)*v-5,r:4+Math.random()*9,a:a,c:cols[i%5]});}
  (function step(now){var k=(now-t0)/1700;if(k>=1){c.remove();return;}x.clearRect(0,0,W,H);x.globalAlpha=1-k*k;ps.forEach(function(p){p.x+=p.vx;p.y+=p.vy;p.vy+=.3;p.vx*=.985;p.a+=.08;x.save();x.translate(p.x,p.y);x.rotate(p.a);x.fillStyle=p.c;x.fill(new Path2D(starPath(0,0,p.r)));x.restore();});requestAnimationFrame(step);})(t0);
}

/* Blitz: same seed = same sentences, so a link is a fair duel without a server */
var bz=null,BZ_SEC=60;
function rngOf(seed){var a=seed>>>0;return function(){a=(a+0x6D2B79F5)>>>0;var t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296;};}
function blitzDeck(seed){
  var r=rngOf(seed),ids=Object.keys(X.drills).sort(),out=[];
  for(var p=0;p<3;p++){var a=ids.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(r()*(i+1)),x=a[i];a[i]=a[j];a[j]=x;}a.forEach(function(id){var good=r()<.5;out.push({id:id,good:good,s:X.drills[id][good?1:(r()<.6?0:2)]});});}
  return out;
}
function blitzStart(){
  var d=bz&&bz.duel,seed=d?d.seed:1+Math.floor(Math.random()*999999);
  bz={st:"play",duel:d||null,seed:seed,deck:blitzDeck(seed),i:0,score:0,combo:0,best:0,right:0,miss:[],last:null,end:Date.now()+BZ_SEC*1000};
  clearInterval(gameTick);gameTick=setInterval(blitzTick,100);blitz();window.scrollTo(0,0);snd("win");
}
function blitzTick(){
  if(!bz||bz.st!=="play"||page!=="blitz"){clearInterval(gameTick);return;}
  var left=Math.max(0,bz.end-Date.now()),b=document.getElementById("bzBar"),c=document.getElementById("bzClock");
  if(b){b.style.width=(left/BZ_SEC/10)+"%";b.classList.toggle("hot",left<10000);}if(c)c.textContent=Math.ceil(left/1000);
  if(left<=0)blitzEnd();
}
function blitzMult(){return 1+Math.min(4,Math.floor(bz.combo/4));}
function blitzAnswer(v){
  if(!bz||bz.st!=="play")return;
  var it=bz.deck[bz.i],ok=v===it.good;
  if(ok){bz.combo++;bz.right++;bz.best=Math.max(bz.best,bz.combo);bz.score+=blitzMult();}
  else{bz.combo=0;bz.end-=3000;if(!bz.miss.some(function(m){return m.id===it.id;}))bz.miss.push({id:it.id,s:it.s,good:it.good});}
  bz.last={ok:ok,good:it.good,right:X.drills[it.id][1]};bz.i++;
  if(bz.i>=bz.deck.length){blitzEnd();return;}
  blitz();snd(ok?"ok":"no",bz.combo);fx(".bz-card",ok?"fx-pop":"fx-shake");
}
function blitzEnd(){
  clearInterval(gameTick);bz.st="end";var g=bz.score*2;bz.xp=g;S.xp=(S.xp||0)+g;
  S.blitz=S.blitz||{best:0,plays:0};bz.record=bz.score>S.blitz.best&&S.blitz.plays>0;S.blitz.best=Math.max(S.blitz.best,bz.score);S.blitz.plays++;
  S.xrayErr=S.xrayErr||{};S.drill=S.drill||{};bz.miss.forEach(function(m){S.xrayErr[m.id]=(S.xrayErr[m.id]||0)+1;S.drill[m.id]={step:0,next:0};});
  save();blitz();chrome();window.scrollTo(0,0);if(!bz.duel||bz.score>=bz.duel.score){snd("win");burst();}
}
function blitz(){
  var fresh=localStorage.getItem('fp.funnel')!=='v2',top=fresh?funnelTop():"",d=bz&&bz.duel,who=d&&d.name?esc(d.name):L("Your friend","Ваш друг","Do‘stingiz");
  if(fresh)document.body.classList.add("in-funnel");
  if(!bz||bz.st==="intro"){
    app.innerHTML=top+'<section class="night bz-intro"><span class="bz-star">'+STAR+'</span><h1>'+(d?who+L(" scored "," набрал(а) ",": ")+d.score+(CURRENT_LANG==="uz"?" ball":"")+L(". Beat it.",". Побейте."," — yutib ko‘ring."):L("Blitz: 60 seconds","Блиц: 60 секунд","Blits: 60 soniya"))+'</h1><p>'+L("You see one sentence at a time. Decide: is it right, or is there a mistake? Four correct in a row raise the multiplier. A wrong answer costs 3 seconds.","Предложения идут по одному. Решайте: верно или есть ошибка? Четыре верных подряд повышают множитель. Ошибка отнимает 3 секунды.","Gaplar bittadan chiqadi. Qaror qiling: to‘g‘rimi yoki xato bormi? Ketma-ket to‘rtta to‘g‘ri javob ko‘paytirgichni oshiradi. Xato 3 soniyani oladi.")+(d?" "+L("You get exactly the same sentences.","Вам достанутся те же самые предложения.","Sizga aynan o‘sha gaplar tushadi."):"")+'</p><button class="btn btn-primary btn-xl" data-action="bz-start">'+(d?L("Accept the duel","Принять вызов","Chaqiruvni qabul qilish"):L("Start","Поехали","Boshladik"))+'</button>'+(S.blitz&&S.blitz.best?'<p class="bz-best">'+L("Your record: ","Ваш рекорд: ","Rekordingiz: ")+S.blitz.best+'</p>':'')+'</section>';
    return;
  }
  if(bz.st==="play"){
    var it=bz.deck[bz.i],left=Math.max(0,bz.end-Date.now()),l=bz.last;
    app.innerHTML=top+'<section class="bz"><div class="bz-top"><span class="bz-score" aria-label="'+L("Score","Счёт","Hisob")+'">'+bz.score+(d?'<i> / '+d.score+'</i>':'')+'</span><span class="bz-mult'+(blitzMult()>1?" on":"")+'">×'+blitzMult()+'</span><span class="bz-clock" id="bzClock">'+Math.ceil(left/1000)+'</span></div><div class="bz-time"><i id="bzBar" class="'+(left<10000?"hot":"")+'" style="width:'+(left/BZ_SEC/10)+'%"></i></div>'
      +'<div class="bz-card"><p lang="en">'+esc(it.s)+'</p></div>'
      +'<div class="bz-btns"><button class="bz-no" data-action="bz-ans" data-value="0">'+L("Mistake","Ошибка","Xato")+'<kbd>←</kbd></button><button class="bz-yes" data-action="bz-ans" data-value="1">'+L("Correct","Верно","To‘g‘ri")+'<kbd>→</kbd></button></div>'
      +'<p class="bz-last '+(l?(l.ok?"ok":"no"):"")+'" aria-live="polite">'+(l?'<b>'+(l.ok?"✓":"×")+'</b> <span lang="en">'+esc(l.right)+'</span>':'&nbsp;')+'</p></section>';
    return;
  }
  var win=d?bz.score-d.score:0,tot=bz.i||0;
  var head=d?(win>0?L("You won the duel","Вы выиграли дуэль","Duelda yutdingiz"):win<0?L("So close. Rematch?","Чуть-чуть не хватило. Реванш?","Ozgina qoldi. Revansh?"):L("A draw","Ничья","Durang")):bz.record?L("New record","Новый рекорд","Yangi rekord"):L("Time is up","Время вышло","Vaqt tugadi");
  app.innerHTML=top+'<section class="bz-end"><div class="night end-night"><h1>'+head+'</h1><div class="bz-big">'+bz.score+(d?'<i> : '+d.score+'</i>':'')+'</div>'
    +'<div class="end-nums"><div><b>'+bz.right+'<i>/'+tot+'</i></b><small>'+L("correct","верно","to‘g‘ri")+'</small></div><div><b>×'+bz.best+'</b><small>'+L("best combo","лучшая серия","eng yaxshi seriya")+'</small></div><div><b>+'+(bz.xp||0)+'</b><small>XP</small></div></div>'
    +'<div class="tx-actions"><button class="btn btn-primary" data-action="bz-share">'+(d?L("Send your score back","Отправить свой счёт","Hisobingizni yuborish"):L("Challenge a friend","Вызвать друга на дуэль","Do‘stni duelga chaqirish"))+'</button><button class="btn btn-ghost" data-action="'+(d?"bz-start":"bz-new")+'">'+(d?L("Rematch","Реванш","Revansh"):L("Play again","Ещё раз","Yana bir marta"))+'</button><button class="btn btn-ghost" data-action="bz-card">'+L("Picture for stories","Картинка для сторис","Storis uchun rasm")+'</button></div></div>'
    +(bz.miss.length?'<section class="surface bz-miss"><h2>'+L("What tripped you up","На чём вы споткнулись","Nimada adashdingiz")+'</h2><p class="lk-sub">'+L("These are now in your daily session.","Эти правила уже добавлены в занятие дня.","Bu qoidalar kunlik mashg‘ulotga qo‘shildi.")+'</p>'+bz.miss.slice(0,6).map(function(m){var r=X.ruleById(m.id);return '<div class="bz-row">'+(m.good?'':'<s lang="en">'+esc(m.s)+'</s>')+'<b lang="en">'+esc(X.drills[m.id][1])+'</b><p>'+esc(L(r.msg.en,r.msg.ru,r.msg.uz))+'</p></div>';}).join("")+'</section>':'')
    +'<div class="tx-actions"><button class="btn '+(fresh?"btn-primary":"btn-outline")+'" data-page="'+(fresh?"home":"today")+'">'+(fresh?L("See what Alioth does","Посмотреть, что умеет Alioth","Alioth nima qila olishini ko‘rish"):L("Fix them in the daily session","Исправить в занятии дня","Kunlik mashg‘ulotda tuzatish"))+' →</button></div></section>';
}
function blitzShare(){
  var n=S.profile&&S.profile.name?S.profile.name.split(" ")[0].slice(0,24):"",url="https://selavroco.github.io/alioth/#duel="+bz.seed+"."+bz.score+(n?"."+encodeURIComponent(n):"");
  var txt=L("I scored "+bz.score+" in the 60-second IELTS grammar Blitz. Same sentences, your turn:","Мой счёт в Блице по грамматике IELTS: "+bz.score+" за 60 секунд. Те же предложения, твоя очередь:","IELTS grammatikasi bo‘yicha Blitsda 60 soniyada "+bz.score+" ball oldim. Gaplar o‘sha, navbat seniki:");
  if(navigator.share){navigator.share({title:"Alioth",text:txt,url:url}).catch(function(){});return;}
  window.open("https://t.me/share/url?url="+encodeURIComponent(url)+"&text="+encodeURIComponent(txt),"_blank","noopener");
}
function storyCard(){
  var c=document.createElement("canvas"),x=c.getContext("2d"),r=rngOf(bz.seed),F='Unbounded, Onest, sans-serif';c.width=1080;c.height=1920;
  var put=function(s,y,size,col,w){x.font=(w||700)+" "+size+"px "+F;while(x.measureText(s).width>960&&size>24){size-=2;x.font=(w||700)+" "+size+"px "+F;}x.fillStyle=col;x.textAlign="center";x.fillText(s,540,y);};
  var draw=function(){
    x.fillStyle="#0b1033";x.fillRect(0,0,1080,1920);
    for(var i=0;i<150;i++){x.globalAlpha=.2+r()*.6;x.fillStyle="#fff";x.beginPath();x.arc(r()*1080,r()*1920,1+r()*2.5,0,7);x.fill();}x.globalAlpha=1;
    x.save();x.translate(105,300);x.scale(2.9,2.9);x.strokeStyle="#5b7bff";x.lineWidth=1.5;x.beginPath();DIP.forEach(function(p,i){x[i?"lineTo":"moveTo"](p[0],p[1]);});x.lineTo(DIP[3][0],DIP[3][1]);x.stroke();x.fillStyle="#ffce2e";DIP.forEach(function(p,i){x.fill(new Path2D(starPath(p[0],p[1],i===2?20:11)));});x.restore();
    put(L("IELTS Blitz, 60 seconds","IELTS Блиц, 60 секунд","IELTS Blits, 60 soniya"),900,46,"#c9d0f2",500);put(String(bz.score),1200,300,"#ffce2e",800);
    put(L("Can you beat it?","Побьёшь?","Yuta olasanmi?"),1370,84,"#ffffff",800);put("selavroco.github.io/alioth",1720,40,"#c9d0f2",500);
    c.toBlob(function(bl){
      if(!bl)return;var f=null;try{f=new File([bl],"alioth-blitz.png",{type:"image/png"});}catch(e){}
      if(f&&navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f]}).catch(function(){});return;}
      var a=document.createElement("a");a.href=URL.createObjectURL(bl);a.download="alioth-blitz.png";a.click();setTimeout(function(){URL.revokeObjectURL(a.href);},4000);toast(L("Picture saved","Картинка сохранена","Rasm saqlandi"));
    },"image/png");
  };
  if(document.fonts&&document.fonts.load)Promise.all([document.fonts.load("800 40px Unbounded","A"),document.fonts.load("800 40px Unbounded","Я")]).then(draw,draw);else draw();
}
window.addEventListener("hashchange",function(){if(/^#duel=/.test(location.hash))location.reload();});
document.addEventListener("keydown",function(e){if(page==="blitz"&&bz&&bz.st==="play"&&!e.repeat&&(e.key==="ArrowLeft"||e.key==="ArrowRight")){e.preventDefault();blitzAnswer(e.key==="ArrowRight");}});

/* Landing: play before you read */
var LDQ=[["people-is",0],["despite-of",1],["affect-on",0],["one-of",0],["change-on",1]],ldq={i:0,ok:0,val:null};
function ldCard(){
  if(ldq.i>=LDQ.length)return '<div class="ldq-end"><div class="bz-big">'+ldq.ok+'<i>/'+LDQ.length+'</i></div><h2>'+(ldq.ok===LDQ.length?L("Clean. Now try a real test.","Чисто. Теперь настоящий тест.","Zo‘r. Endi haqiqiy test."):L("These slips cost marks in every essay.","Такие мелочи снижают балл в каждом эссе.","Bunday mayda xatolar har inshoda ball oladi."))+'</h2><button class="btn btn-primary btn-wide" data-action="onboard-start">'+L("Find the rest of my mistakes","Найти остальные мои ошибки","Qolgan xatolarimni topish")+' →</button><button class="btn btn-ghost btn-wide" data-page="blitz">'+L("Play the 60-second Blitz","Сыграть Блиц на 60 секунд","60 soniyalik Blits o‘ynash")+'</button></div>';
  var q=LDQ[ldq.i],good=q[1]===1,d=X.drills[q[0]],r=X.ruleById(q[0]),ans=ldq.val!==null,ok=ldq.val===good;
  return '<div class="ldq-head"><b>'+L("Right or wrong?","Верно или ошибка?","To‘g‘rimi yoki xato?")+'</b><span>'+LDQ.map(function(_,i){return '<i class="'+(i<ldq.i||(i===ldq.i&&ans)?"on":"")+'"></i>';}).join("")+'</span></div><p class="ldq-s" lang="en">'+esc(d[good?1:0])+'</p>'
    +(ans?'<div class="ldq-fb '+(ok?"ok":"no")+'" role="status"><b>'+(ok?L("You are right.","Вы правы.","To‘g‘ri topdingiz."):L("Not quite.","Не совсем.","Unchalik emas."))+'</b> '+(good?L("The sentence is correct.","Предложение верное.","Gap to‘g‘ri."):'<span lang="en">'+esc(d[1])+'</span>')+'<p>'+esc(L(r.msg.en,r.msg.ru,r.msg.uz))+'</p></div><button class="btn btn-primary btn-wide" data-action="ld-next">'+L("Next","Дальше","Keyingi")+' →</button>'
    :'<div class="bz-btns"><button class="bz-no" data-action="ld-ans" data-value="0">'+L("Mistake","Ошибка","Xato")+'</button><button class="bz-yes" data-action="ld-ans" data-value="1">'+L("Correct","Верно","To‘g‘ri")+'</button></div>');
}
function ldPaint(){var x=document.getElementById("ldQuiz");if(x)x.innerHTML=ldCard();}
function ldAnswer(v){if(ldq.val!==null)return;var good=LDQ[ldq.i][1]===1;ldq.val=v;if(v===good)ldq.ok++;ldPaint();snd(v===good?"ok":"no",ldq.ok);fx("#ldQuiz",v===good?"fx-pop":"fx-shake");}


/* ---------- Daily session ---------- */
var ses=null;
function drillItems(n){
  var ids=Object.keys(X.drills),seen=S.drill||{},err=S.xrayErr||{},now=Date.now();
  var mine=ids.filter(function(id){return err[id]&&!((seen[id]||{}).next>now);}).sort(function(a,b){return err[b]-err[a];});
  var rest=shuffle(ids.filter(function(id){return !err[id]&&!((seen[id]||{}).next>now);}));
  return mine.concat(rest).slice(0,n).map(function(id){return {type:"drill",id:id,mine:!!err[id],opts:shuffle(X.drills[id].slice())};});
}
function wordItems(n){
  var now=Date.now(),due=S.vocab.filter(function(w){return (w.nextReview||0)<=now;}).slice(0,n).map(function(w){return {type:"card",id:w.id};});
  if(due.length<n){
    var have={};S.vocab.forEach(function(w){have[String(w.word).toLowerCase()]=1;});
    shuffle(GAME_WORDS.filter(function(w){return !have[w.w];})).slice(0,Math.min(3,n-due.length)).forEach(function(w){due.push({type:"word",w:w,opts:shuffle([w.w].concat(w.x))});});
  }
  return due;
}
function buildSession(kind){
  if(kind)return mistakesOf(kind,true).slice(0,10).map(function(m){return {type:"miss",m:m};});
  var miss=mistakesOf().slice(0,5).map(function(m){return {type:"miss",m:m};});
  return miss.concat(drillItems(miss.length?5:8),wordItems(4));
}
function sessionMinutes(items){return Math.max(3,Math.round(items.reduce(function(n,x){return n+(x.type==="miss"?1.5:x.type==="drill"?0.6:0.5);},0)));}
function startSession(kind){
  stopAudio(true);
  var items=buildSession(kind);
  if(!items.length){toast(L("Nothing is due right now. Take a mock to find new leaks.","Сейчас повторять нечего. Пройдите тест, чтобы найти новые ошибки.","Hozir takrorlashga narsa yo‘q. Yangi xatolarni topish uchun test ishlang."));return;}
  if(!guardLeave())return;
  ses={items:items,i:0,ok:0,answered:false,kind:kind||"",val:null,end:false};page="today";run=null;location.hash="today";render();window.scrollTo(0,0);
}
function today(){
  if(!ses){ses={items:buildSession(),i:0,ok:0,answered:false,kind:"",val:null,end:false};if(!ses.items.length){ses=null;app.innerHTML='<section class="tx surface tx-end"><h1>'+L("All done for today","На сегодня всё","Bugunga yetarli")+'</h1><p>'+L("Nothing is due. Come back tomorrow or take a full mock.","Повторять нечего. Возвращайтесь завтра или пройдите полный тест.","Takrorlashga narsa yo‘q. Ertaga qayting yoki to‘liq test ishlang.")+'</p><button class="btn btn-primary" data-page="mocks">'+L("Open mocks","Открыть тесты","Testlarni ochish")+'</button></section>';return;}}
  if(ses.end){sessionEnd();return;}
  var it=ses.items[ses.i],body="";
  var label={miss:L("Your mistake","Ваша ошибка","Sizning xatoingiz"),drill:L("Grammar in essays","Грамматика для эссе","Insho grammatikasi"),card:L("Word review","Повтор слова","So‘z takrori"),word:L("New word","Новое слово","Yangi so‘z")}[it.type];
  if(it.type==="miss")body=missHTML(it);
  else if(it.type==="drill"){
    var r=X.ruleById(it.id),right=X.drills[it.id][1];
    body='<h1>'+L("Which sentence is correct?","Какое предложение верное?","Qaysi gap to‘g‘ri?")+'</h1>'+(it.mine?'<p class="tx-note">'+L("You made this mistake in your own essay.","Эту ошибку вы сделали в своём эссе.","Bu xatoni o‘z inshoingizda qilgansiz.")+'</p>':'')+optList(it.opts,it.opts.indexOf(right))
      +(ses.answered?feedback(ses.val===it.opts.indexOf(right),"",L(r.msg.en,r.msg.ru,r.msg.uz)):"");
  }else if(it.type==="word"){
    body='<h1>'+esc(it.w.d)+'</h1><p class="tx-note">'+L("Choose the word that means this.","Выберите слово с этим значением.","Shu ma’nodagi so‘zni tanlang.")+'</p>'+optList(it.opts,it.opts.indexOf(it.w.w))
      +(ses.answered?feedback(ses.val===it.opts.indexOf(it.w.w),it.w.w+(CURRENT_LANG!=="en"&&it.w.ru?" · "+L("",it.w.ru,it.w.uz):""),L("Saved to your vocabulary. It will come back tomorrow.","Сохранено в словарь. Вернётся завтра.","Lug‘atga saqlandi. Ertaga qaytadi.")):"");
  }else{
    var w=S.vocab.find(function(x){return x.id===it.id;})||{word:"—"};
    body='<h1 class="tx-word">'+esc(w.word)+' <button class="speak-btn" data-action="vocab-speak" data-id="'+esc(w.id)+'" aria-label="'+t('misc.listen')+'">▶</button></h1>'
      +(ses.val===null?'<p class="tx-note">'+L("Say the meaning out loud, then check.","Назовите значение вслух, потом проверьте.","Ma’nosini ovoz chiqarib ayting, keyin tekshiring.")+'</p><button class="btn btn-primary" data-action="tx-reveal">'+L("Show the meaning","Показать значение","Ma’nosini ko‘rsatish")+'</button>'
      :'<p class="tx-mean">'+esc(w.translation||w.example||"—")+'</p>'+(w.example&&w.translation?'<p class="tx-note">'+esc(w.example)+'</p>':'')+'<div class="tx-rate"><button class="btn btn-outline" data-action="tx-rate" data-grade="0">'+L("Forgot","Забыл(а)","Unutdim")+'</button><button class="btn btn-outline" data-action="tx-rate" data-grade="2">'+L("Remembered","Помню","Eslayman")+'</button><button class="btn btn-outline" data-action="tx-rate" data-grade="3">'+L("Easy","Легко","Oson")+'</button></div>');
  }
  app.innerHTML='<section class="tx"><div class="tx-top"><button class="back-link" data-page="home">← '+L("Exit","Выйти","Chiqish")+'</button><div class="tx-prog" role="progressbar" aria-valuemin="0" aria-valuemax="'+ses.items.length+'" aria-valuenow="'+ses.i+'"><i style="width:'+Math.round((ses.i+(ses.answered?1:0))/ses.items.length*100)+'%"></i></div><span>'+(ses.combo>1?'<em class="combo">'+FLAME+'×'+ses.combo+'</em>':'')+(ses.i+1)+' / '+ses.items.length+'</span></div>'
    +'<div class="tx-card surface"><span class="tx-kind">'+label+'</span>'+body
    +(ses.answered?'<button class="btn btn-primary tx-next" data-action="tx-next" id="txNext">'+(ses.i<ses.items.length-1?L("Next","Дальше","Keyingi"):L("Finish","Завершить","Yakunlash"))+' →</button>':'')+'</div></section>';
  if(ses.answered){var nx=document.getElementById("txNext");if(nx)nx.focus({preventScroll:true});}
}
function optList(opts,right){
  return '<div class="tx-opts">'+opts.map(function(o,i){
    var c=ses.answered?(i===right?" right":i===ses.val?" wrong":""):"";
    return '<button class="tx-opt'+c+'" data-action="tx-answer" data-index="'+i+'" '+(ses.answered?"disabled":"")+'>'+esc(o)+(c?'<i>'+(c===" right"?"✓":"×")+'</i>':'')+'</button>';
  }).join("")+'</div>';
}
function feedback(ok,answer,why){
  return '<div class="tx-fb '+(ok?"ok":"no")+'" role="status"><b>'+(ok?L("Correct","Верно","To‘g‘ri"):L("Not yet","Пока неверно","Hali emas"))+(answer?' · '+esc(answer):'')+'</b><p>'+esc(why||"")+'</p></div>';
}
function missHTML(it){
  var m=it.m,tt=tests.find(function(x){return x.id===m.testId;}),q=tt&&tt.questions[m.qi];
  if(!q)return '<p>'+esc(m.q)+'</p>';
  var si=sec(tt,m.qi),src="";
  if(tt.skill==="Reading"){var p=tt.passages[si];src='<details class="tx-src" open><summary>'+L("Open the passage","Открыть текст","Matnni ochish")+' · '+esc(p.title)+'</summary><div class="passage-body">'+p.passage+'</div></details>';}
  else src='<div class="tx-audio"><button class="btn btn-outline btn-sm lp-main" data-action="review-audio" data-id="'+tt.id+'" data-section="'+si+'">▶ '+L("Play section ","Слушать секцию ","Bo‘limni tinglash ")+(si+1)+'</button><small id="listenStatus" aria-live="polite"></small></div>'
    +(ses.answered?'<details class="tx-src"><summary>'+t('mocks.readTranscript')+'</summary><p>'+esc(tt.sections[si].script)+'</p></details>':'');
  var ctl;
  if(q.type==="fill")ctl='<input class="tx-input" id="txInput" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="'+L("Your answer","Ваш ответ","Javobingiz")+'" value="'+esc(ses.val==null?"":ses.val)+'" '+(ses.answered?"disabled":"")+'>'+(ses.answered?"":'<button class="btn btn-primary" data-action="tx-check">'+L("Check","Проверить","Tekshirish")+'</button>');
  else if(q.type==="multi"){
    var v=Array.isArray(ses.val)?ses.val:[];
    ctl='<div class="tx-opts">'+q.options.map(function(o,i){var c=ses.answered?(q.answer.indexOf(i)>=0?" right":v.indexOf(i)>=0?" wrong":""):(v.indexOf(i)>=0?" on":"");return '<button class="tx-opt'+c+'" data-action="tx-multi" data-index="'+i+'" '+(ses.answered?"disabled":"")+'>'+esc(o)+'</button>';}).join("")+'</div>'+(ses.answered?"":'<button class="btn btn-primary" data-action="tx-check">'+L("Check","Проверить","Tekshirish")+'</button>');
  }else ctl=optList(q.options,q.answer);
  return '<p class="tx-note">'+esc(tt.title)+' · '+esc(q.kind||"")+'</p>'+src+'<h1>'+esc(q.q)+'</h1>'+(q.diagram?'<div class="q-diagram">'+q.diagram+'</div>':'')+ctl
    +(ses.answered?feedback(isCorrect(q,ses.val),correctText(q),q.why)+(isCorrect(q,ses.val)?"":'<p class="tx-tip">'+esc(kindTip(q.kind))+'</p>'):"");
}
function txAnswer(val){
  if(!ses||ses.answered)return;
  var it=ses.items[ses.i],ok=false,DAY=86400000;ses.val=val;ses.answered=true;
  if(it.type==="miss"){
    var tt=tests.find(function(x){return x.id===it.m.testId;}),q=tt&&tt.questions[it.m.qi];ok=!!q&&isCorrect(q,val);
    it.m.step=ok?(it.m.step||0)+1:0;it.m.next=Date.now()+(ok?[1,3,7][Math.min(2,it.m.step-1)]:0.8)*DAY;
    if(it.m.step>=3){S.mistakes=S.mistakes.filter(function(x){return x!==it.m;});S.fixed=(S.fixed||0)+1;}
  }else if(it.type==="drill"){
    ok=it.opts[val]===X.drills[it.id][1];S.drill=S.drill||{};var d=S.drill[it.id]||{step:0};d.step=ok?d.step+1:0;d.next=Date.now()+(ok?[2,5,14][Math.min(2,d.step-1)]:0.8)*DAY;S.drill[it.id]=d;
    if(ok&&d.step>=3&&S.xrayErr)delete S.xrayErr[it.id];
  }else if(it.type==="word"){
    ok=it.opts[val]===it.w.w;
    S.vocab.push({id:"v"+Date.now(),word:it.w.w,translation:L(it.w.d,it.w.ru||it.w.d,it.w.uz||it.w.d),example:CURRENT_LANG==="en"?"":it.w.d,level:ok?1:0,interval:1,ease:2.2,nextReview:Date.now()+0.8*DAY,lastReview:Date.now()});
  }
  if(ok){ses.ok++;ses.combo=(ses.combo||0)+1;ses.best=Math.max(ses.best||0,ses.combo);var gain=10+Math.min(ses.combo-1,5)*2;ses.xp=(ses.xp||0)+gain;S.xp=(S.xp||0)+gain;}else ses.combo=0;save();var y=window.scrollY;stopAudio(true);today();chrome();window.scrollTo(0,y);snd(ok?"ok":"no",ses.combo);fx(".tx-card",ok?"fx-pop":"fx-shake");if(ok)floatXP(gain);
}
function txNext(){
  if(!ses)return;ses.i++;ses.answered=false;ses.val=null;stopAudio(true);
  if(ses.i>=ses.items.length){
    ses.end=true;S.days=S.days||{};var k=dayKey(),d=S.days[k]||{n:0,ok:0};d.n+=ses.items.length;d.ok+=ses.ok;S.days[k]=d;ses.first=d.n===ses.items.length;ses.xp=(ses.xp||0)+20;S.xp=(S.xp||0)+20;save();chrome();setTimeout(function(){snd("win");burst();},60);
  }
  today();window.scrollTo(0,0);var i=document.getElementById("txInput");if(i)i.focus();
}
function sessionEnd(){
  var n=streak(),left=mistakesOf().length,total=ses.items.length,ok=ses.ok,hasMock=S.attempts.some(function(a){return a.kinds;}),hasX=S.attempts.some(function(a){return a.xray;});
  var nextBtn=!hasMock?'<button class="btn btn-primary" data-page="mocks">'+L("Take a mock to find your leaks","Пройти тест и найти свои утечки","Test ishlab, xatolaringizni toping")+' →</button>'
    :!hasX?'<button class="btn btn-primary" data-page="xray">'+L("Check an essay with X-Ray","Проверить эссе рентгеном","Inshoni X-Ray bilan tekshirish")+' →</button>'
    :'<button class="btn btn-primary" data-page="home">'+L("Back to home","На главную","Bosh sahifaga")+'</button>';
  app.innerHTML='<section class="tx tx-end"><div class="night end-night">'+skyHTML(true)+'<h1>'+(ok===total?L("Every one correct","Всё верно","Hammasi to‘g‘ri"):L("Session finished","Занятие завершено","Mashg‘ulot tugadi"))+'</h1><p>'+(ses.first?L("You lit today’s star.","Вы зажгли звезду этого дня.","Bugungi yulduzni yoqdingiz."):L("Extra practice done.","Дополнительный подход сделан.","Qo‘shimcha mashq bajarildi."))+'</p>'
    +'<div class="end-nums"><div><b>'+ok+'<i>/'+total+'</i></b><small>'+L("correct","верно","to‘g‘ri")+'</small></div><div><b>+'+(ses.xp||0)+'</b><small>XP</small></div><div><b>×'+(ses.best||0)+'</b><small>'+L("best combo","лучшая серия","eng yaxshi seriya")+'</small></div></div>'+levelHTML()+'</div>'
    +'<div class="tx-facts"><div><b>'+plural(n,"day","days","день","дня","дней","kun")+'</b><small>'+L("in a row","подряд","ketma-ket")+'</small></div><div><b>'+(S.fixed||0)+'</b><small>'+L("mistakes fixed for good","ошибок закрыто навсегда","xato butunlay tuzatildi")+'</small></div><div><b>'+left+'</b><small>'+L("still due","ещё к повтору","takrorlash kerak")+'</small></div></div>'
    +'<p class="tx-note">'+L("Wrong answers come back tomorrow. Three correct answers in a row close a mistake.","Неверные ответы вернутся завтра. Три верных подряд — и ошибка закрыта.","Noto‘g‘ri javoblar ertaga qaytadi. Ketma-ket uchta to‘g‘ri javob xatoni yopadi.")+'</p>'
    +'<div class="tx-actions">'+nextBtn+'<button class="btn btn-outline" data-page="blitz">'+L("Play a 60-second Blitz","Сыграть Блиц, 60 секунд","60 soniyalik Blits")+'</button>'+(installEvt?'<button class="btn btn-outline" data-action="install-app">'+L("Add to home screen","Установить на телефон","Telefonga o‘rnatish")+'</button>':'')+'</div></section>';
}
function shareApp(kind){
  var url="https://selavroco.github.io/alioth/",n=streak();
  var txt=kind==="xray"&&xr.res&&xr.res.ok?L("Essay X-Ray found "+xr.res.errors.length+" errors in my IELTS essay. Check yours, it is free:","Рентген нашёл "+xr.res.errors.length+" ошибок в моём эссе для IELTS. Проверь своё, это бесплатно:","X-Ray IELTS inshoimda "+xr.res.errors.length+" ta xato topdi. O‘zingiznikini tekshiring, bepul:")
    :L("I am preparing for IELTS with Alioth, "+n+"-day streak. Join me, it is free:","Готовлюсь к IELTS в Alioth, серия "+n+" дн. Присоединяйся, это бесплатно:","IELTSga Aliothda tayyorlanyapman, "+n+" kunlik seriya. Qo‘shiling, bepul:");
  if(navigator.share){navigator.share({title:"Alioth",text:txt,url:url}).catch(function(){});return;}
  window.open("https://t.me/share/url?url="+encodeURIComponent(url)+"&text="+encodeURIComponent(txt),"_blank","noopener");
}

/* ---------- Essay X-Ray ---------- */
var xr={res:null,sel:-1,prev:null,ctx:null,view:"edit"};
function xrCtx(){return xr.ctx||{id:"xray",task:(S.drafts.xray||{}).task||"task2",title:L("My essay","Моё эссе","Mening inshoim"),prompt:"",minimum:0};}
function xrText(){return (S.drafts[xrCtx().id]||{}).text||"";}
function markText(text,errs,sel){
  var out="",p=0;errs.forEach(function(e,i){out+=esc(text.slice(p,e.s))+'<button type="button" class="xm xm-'+e.cat+(i===sel?" on":"")+'" data-action="xr-sel" data-index="'+i+'">'+esc(text.slice(e.s,e.e))+'</button>';p=e.e;});
  return (out+esc(text.slice(p))).replace(/\n/g,"<br>");
}
var XCAT={grammar:["Grammar","Грамматика","Grammatika"],words:["Words","Слова","So‘zlar"],style:["Style","Стиль","Uslub"],punct:["Punctuation","Пунктуация","Punktuatsiya"]};
function catName(c){var x=XCAT[c];return L(x[0],x[1],x[2]);}
function errPanel(e,i,demo){
  if(!e)return '<p class="xr-hint">'+L("Tap a highlighted phrase to see what is wrong and why.","Нажмите на подсветку, чтобы увидеть, что не так и почему.","Xatoni va sababini ko‘rish uchun belgilangan joyni bosing.")+'</p>';
  return '<div class="xr-fix"><span class="xr-cat xm-'+e.cat+'">'+catName(e.cat)+'</span><p class="xr-bad"><s>'+esc(e.bad)+'</s></p><p class="xr-good">'+esc(e.fix)+'</p><p>'+esc(L(e.msg.en,e.msg.ru,e.msg.uz))+'</p>'+(!demo&&!/…|name one|own idea|name them/.test(e.fix)?'<button class="btn btn-outline btn-sm" data-action="xr-apply" data-index="'+i+'">'+L("Apply this fix","Исправить в тексте","Matnda tuzatish")+'</button>':'')+'</div>';
}
function xrayPage(){
  var c=xrCtx(),text=xrText();
  if(xr.view==="result"&&xr.res){xrayResult();return;}
  app.innerHTML=(xr.ctx?'<button class="back-link" data-action="xr-back">← '+L("Back to the editor","Вернуться в редактор","Tahrirlagichga qaytish")+'</button>':'')
    +'<div class="page-heading"><div><h1 class="page-title">'+L("Essay X-Ray","Рентген эссе","Insho X-Ray")+'</h1><p class="page-subtitle">'+L("Paste your IELTS essay. You get every error our "+X.rules.length+" rules can prove, explained in English, Russian or Uzbek. The text never leaves this device.","Вставьте эссе. Вы увидите каждую ошибку, которую могут доказать наши "+X.rules.length+" правил, с объяснением на русском, узбекском или английском. Текст не покидает устройство.","Inshoni joylang. "+X.rules.length+" ta qoidamiz isbotlay oladigan har bir xatoni o‘zbek, rus yoki ingliz tilida tushuntiramiz. Matn qurilmangizdan chiqmaydi.")+'</p></div></div>'
    +'<section class="xr-edit surface"><div class="set-segs" role="group"><button class="set-seg '+(c.task==="task2"?"active":"")+'" data-action="xr-task" data-value="task2">Task 2 · 250+</button><button class="set-seg '+(c.task==="task1"?"active":"")+'" data-action="xr-task" data-value="task1">Task 1 · 150+</button></div>'
    +'<textarea id="xrText" class="essay-editor" spellcheck="false" aria-label="'+L("Your essay","Ваше эссе","Inshoingiz")+'" placeholder="'+L("Paste or write your essay here…","Вставьте или напишите эссе здесь…","Inshoni shu yerga joylang yoki yozing…")+'">'+esc(text)+'</textarea>'
    +'<div class="xr-bar"><span><b id="xrCount">'+wc(text)+'</b> '+L("words","слов","so‘z")+'</span><button class="link-button" data-action="xr-demo">'+L("Try an example","Показать на примере","Namunada ko‘rish")+'</button><button class="btn btn-primary" data-action="xr-run">'+L("X-Ray my essay","Просветить эссе","Inshoni tekshirish")+' →</button></div></section>'
    +'<p class="fine-print">'+L("No topic in mind? ","Нет темы? ","Mavzu yo‘qmi? ")+'<button class="link-button" data-page="writing">'+L("Pick one of our prompts","Возьмите одно из наших заданий","Topshiriqlarimizdan birini tanlang")+'</button></p>';
}
function runXray(again){
  var c=xrCtx(),text=xrText();
  if(wc(text)<20){toast(L("Write at least 20 words first.","Напишите хотя бы 20 слов.","Avval kamida 20 so‘z yozing."));return;}
  var r=X.analyse(text,{task:c.task,minimum:c.minimum||undefined,prompt:c.prompt||"",noData:/map|process/i.test(c.type||"")});
  if(!r.ok){toast(L("This does not look like English text yet, so there is nothing honest to report.","Пока это не похоже на английский текст, поэтому честной оценки нет.","Bu hali inglizcha matnga o‘xshamaydi, shuning uchun halol baho yo‘q."));return;}
  var demo=text===X.demo,key=c.id;
  if(!demo){
    var last=S.attempts.filter(function(a){return a.xray&&a.promptId===key;})[0];
    xr.prev=last?last.xray:null;
    S.xrayErr=S.xrayErr||{};var seen={};r.errors.forEach(function(e){if(X.drills[e.id]&&!seen[e.id]){seen[e.id]=1;S.xrayErr[e.id]=(S.xrayErr[e.id]||0)+1;}});
    var sum={errors:r.errors.length,per100:r.per100,ceiling:r.ceiling,open:r.open,words:r.words};
    if(!last||last.xray.errors!==sum.errors||last.xray.words!==sum.words||last.xray.ceiling!==sum.ceiling){
      S.attempts.unshift({id:"x"+Date.now(),skill:"Writing",title:c.title,promptId:key,date:new Date().toISOString(),xray:sum,official:false,source:"xray"});save();
    }else xr.prev=null;
  }else xr.prev=null;
  xr.res=r;xr.sel=-1;xr.view="result";xr.text=text;page="xray";if(location.hash!=="#xray")location.hash="xray";render();window.scrollTo(0,0);
}
function ceilText(r){return r.open?"7.0+":Number(r.ceiling).toFixed(1);}
function xrayResult(){
  var r=xr.res,text=xr.text,names={TR:xrCtx().task==="task1"?"Task Achievement":"Task Response",CC:"Coherence & Cohesion",LR:"Lexical Resource",GRA:"Grammar Range & Accuracy"};
  var n={};r.errors.forEach(function(e){n[e.cat]=(n[e.cat]||0)+1;});
  var caps=Object.keys(names).map(function(k){var v=r.caps[k];return '<div class="xr-cap"><span>'+names[k]+'</span><div class="lk-bar"><i class="'+(v>=7?"ok":v>=6?"mid":"low")+'" style="width:'+Math.min(100,v/9*100)+'%"></i></div><b>'+(v>=7?"7+":"≤ "+v)+'</b></div>';}).join("");
  var blk=r.blockers.map(function(b){return '<li><b>≤ '+b.cap+'</b><span>'+esc(L(b.msg.en,b.msg.ru,b.msg.uz))+'</span></li>';}).join("");
  var oks=r.checks.filter(function(x){return x.ok;}).map(function(b){return '<li><b>✓</b><span>'+esc(L(b.msg.en,b.msg.ru,b.msg.uz))+'</span></li>';}).join("");
  var diff="";
  if(xr.prev){var d=xr.prev.errors-r.errors.length;diff='<p class="xr-diff">'+L("Previous draft","Прошлый вариант","Oldingi variant")+': '+xr.prev.errors+' → <b>'+r.errors.length+'</b> '+L("errors","ошибок","xato")+(d>0?' ✓':'')+', '+L("ceiling","потолок","yuqori chegara")+' '+ceilText(xr.prev)+' → <b>'+ceilText(r)+'</b></p>';}
  app.innerHTML='<button class="back-link" data-action="xr-edit">← '+L("Edit the text","Править текст","Matnni tahrirlash")+'</button>'
    +'<section class="xr-head surface"><div class="xr-ceil"><small>'+L("Band ceiling","Потолок балла","Ball chegarasi")+'</small><b>'+ceilText(r)+'</b></div><div><h1>'+(r.open?L("Our rules see nothing that caps this essay below 7","Наши правила не видят того, что держит эссе ниже 7","Qoidalarimiz inshoni 7 dan pastda ushlab turgan narsani ko‘rmayapti"):L("With these problems it is hard to score above "+ceilText(r),"С этими проблемами трудно получить выше "+ceilText(r),"Bu muammolar bilan "+ceilText(r)+" dan yuqori olish qiyin"))+'</h1>'
    +'<p>'+r.errors.length+' '+L("errors found","найдено ошибок","xato topildi")+' · '+r.words+' '+L("words","слов","so‘z")+(Object.keys(n).length?' · '+Object.keys(n).map(function(k){return catName(k)+' '+n[k];}).join(", "):"")+'</p>'+diff
    +'<p class="fine-print">'+L("This is a ceiling, not a score. Rules catch errors and missing parts; they cannot judge how strong your ideas are. Only an examiner or a teacher can.","Это потолок, а не оценка. Правила видят ошибки и пропуски, но не судят о силе идей. Это может только экзаменатор или преподаватель.","Bu chegara, baho emas. Qoidalar xato va kamchilikni ko‘radi, fikr kuchini baholay olmaydi. Buni faqat imtihonchi yoki o‘qituvchi qila oladi.")+'</p></div></section>'
    +'<div class="xr-grid"><section class="xr-body surface"><div class="xr-legend">'+Object.keys(XCAT).filter(function(k){return n[k];}).map(function(k){return '<span><i class="xm-'+k+'"></i>'+catName(k)+' '+n[k]+'</span>';}).join("")+'</div><div class="xr-text">'+markText(text,r.errors,xr.sel)+'</div></section>'
    +'<aside class="xr-side"><div class="surface xr-panel" id="xrPanel" aria-live="polite">'+errPanel(r.errors[xr.sel],xr.sel,text===X.demo)+'</div>'
    +'<div class="surface xr-panel"><h2>'+L("What limits each criterion","Что ограничивает каждый критерий","Har bir mezonni nima cheklaydi")+'</h2>'+caps+(blk?'<ul class="xr-list">'+blk+'</ul>':"")+(oks?'<details><summary>'+L("Already fine","Уже в порядке","Allaqachon joyida")+' · '+r.checks.filter(function(x){return x.ok;}).length+'</summary><ul class="xr-list ok">'+oks+'</ul></details>':"")+'</div>'
    +(r.repeats.length?'<div class="surface xr-panel"><h2>'+L("Words you repeat","Слова, которые повторяются","Takrorlangan so‘zlar")+'</h2>'+r.repeats.map(function(x){return '<p class="xr-rep"><b>'+esc(x.word)+' × '+x.count+'</b>'+(x.alt.length?' <span>'+esc(x.alt.join(", "))+'</span>':'')+'</p>';}).join("")+'</div>':"")
    +'</aside></div>'
    +'<div class="xr-foot"><button class="btn btn-primary" data-action="xr-edit">'+L("Fix it and check again","Исправить и проверить снова","Tuzatib, qayta tekshirish")+'</button>'+(r.errors.some(function(e){return X.drills[e.id];})&&text!==X.demo?'<button class="btn btn-outline" data-action="today-start">'+L("Drill my errors","Потренировать мои ошибки","Xatolarimni mashq qilish")+'</button>':'')+'<button class="btn btn-outline" data-action="share-app" data-kind="xray">'+L("Share","Поделиться","Ulashish")+'</button></div>'
    +(xr.ctx&&aiOn()?'<p><button class="link-button" data-action="eval-ai">'+L("Ask AI for a band estimate","Запросить оценку ИИ","AI bahosini so‘rash")+'</button></p>':"");
}
function xrSelect(i){
  var demoBox=document.getElementById("ldPanel");
  if(demoBox){var de=X.findErrors(X.demo);demoBox.innerHTML=errPanel(de[i],i,true);document.querySelectorAll(".xm").forEach(function(b){b.classList.toggle("on",Number(b.dataset.index)===i&&b.tagName==="BUTTON");});return;}
  xr.sel=i;var p=document.getElementById("xrPanel");if(!p||!xr.res)return;
  p.innerHTML=errPanel(xr.res.errors[i],i,xr.text===X.demo);
  document.querySelectorAll(".xr-text .xm").forEach(function(b){b.classList.toggle("on",Number(b.dataset.index)===i);});
}
function xrApply(i){
  var e=xr.res.errors[i],c=xrCtx();if(!e)return;
  var text=xr.text.slice(0,e.s)+e.fix+xr.text.slice(e.e);
  S.drafts[c.id]=Object.assign({},S.drafts[c.id],{text:text,task:c.task});save();
  xr.text=text;xr.res=X.analyse(text,{task:c.task,minimum:c.minimum||undefined,prompt:c.prompt||"",noData:/map|process/i.test(c.type||"")});
  xr.sel=xr.res.errors.length?Math.min(i,xr.res.errors.length-1):-1;xrayResult();
}

/* ---------- Home ---------- */
function home(){
  if(localStorage.getItem('fp.funnel')!=='v2'){onboarding();return;}
  var p=S.profile||{},n=p.name?p.name.split(" ")[0]:"there",target=Number(p.target)||0,left=daysToExam(),st=streak(),doneToday=!!(S.days||{})[dayKey()];
  var items=buildSession(),mins=sessionMinutes(items),cnt={miss:0,drill:0,w:0};
  items.forEach(function(x){if(x.type==="miss")cnt.miss++;else if(x.type==="drill")cnt.drill++;else cnt.w++;});
  var parts=[];
  if(cnt.miss)parts.push(plural(cnt.miss,"of your mistakes","of your mistakes","ваша ошибка","ваши ошибки","ваших ошибок","ta xatoingiz"));
  if(cnt.drill)parts.push(plural(cnt.drill,"grammar drill","grammar drills","задание по грамматике","задания по грамматике","заданий по грамматике","ta grammatika mashqi"));
  if(cnt.w)parts.push(plural(cnt.w,"word","words","слово","слова","слов","ta so‘z"));
  var draft=Object.keys(S.mockDrafts||{})[0],dt=draft&&tests.find(function(x){return x.id===draft;});
  var hero='<section class="hm-hero night"><div class="hm-copy"><p class="hm-meta">'+greeting(esc(n))+(left!==null?' '+L(left+" days to your exam.","До экзамена "+plural(left,"","","день","дня","дней","")+".","Imtihongacha "+left+" kun."):"")+'</p>'
    +'<h1>'+(doneToday?L("Today is done. Want more?","Сегодня сделано. Ещё подход?","Bugungi mashq bajarildi. Yana?"):L("Your session for today: "+mins+" min","Занятие на сегодня: "+plural(mins,"","","минута","минуты","минут",""),"Bugungi mashg‘ulot: "+mins+" daqiqa"))+'</h1><p class="hm-what">'+esc(parts.join(", "))+'.</p>'
    +'<div class="hm-actions"><button class="btn btn-primary" data-action="today-start">'+(doneToday?L("One more session","Ещё одно занятие","Yana bir mashg‘ulot"):L("Start today’s session","Начать занятие","Mashg‘ulotni boshlash"))+' →</button>'
    +(dt?'<button class="btn btn-outline" data-action="resume-test" data-id="'+esc(draft)+'">'+L("Resume ","Продолжить ","Davom etish: ")+esc(dt.skill)+' Mock</button>':'')+'</div></div>'
    +'<div class="hm-sky">'+skyHTML()+'</div>'+levelHTML(target)+'</section>';
  var lk=leaksHTML(3);
  if(!lk){
    var rt=tests.find(function(x){return x.examLength;})||tests.find(function(x){return x.skill==="Reading";}),lt=tests.find(function(x){return x.skill==="Listening";});
    lk='<section class="lk surface"><h2>'+L("Find where your band leaks","Найдите, где вы теряете балл","Ball qayerda yo‘qolayotganini toping")+'</h2><p class="lk-sub">'+L("Take one mock. We show which question types cost you marks and what your band would be without them.","Пройдите один тест. Покажем, какие типы вопросов отнимают баллы и каким был бы результат без них.","Bitta test ishlang. Qaysi savol turlari ball olib qo‘yayotganini va ularsiz natijani ko‘rsatamiz.")+'</p><div class="hm-actions"><button class="btn btn-outline" data-action="start-test" data-id="'+lt.id+'">Listening · 30 '+t('misc.min')+'</button><button class="btn btn-outline" data-action="start-test" data-id="'+rt.id+'">Reading · 60 '+t('misc.min')+'</button></div></section>';
  }
  var lx=S.attempts.filter(function(a){return a.xray;})[0];
  var xc='<section class="hm-xray surface"><h2>'+L("Essay X-Ray","Рентген эссе","Insho X-Ray")+'</h2><p>'+(lx?L("Last essay: ","Последнее эссе: ","Oxirgi insho: ")+lx.xray.errors+' '+L("errors, ceiling ","ошибок, потолок ","xato, chegara ")+ceilText(lx.xray)+'.':L("Paste an essay and see every error explained in your language.","Вставьте эссе и увидите каждую ошибку с объяснением на русском.","Inshoni joylang va har bir xatoni o‘zbekcha izohi bilan ko‘ring."))+'</p><button class="btn btn-outline" data-page="xray">'+L("Check an essay","Проверить эссе","Inshoni tekshirish")+' →</button></section>';
  var meta={Listening:L("4 sections, 40 questions","4 секции, 40 вопросов","4 bo‘lim, 40 savol"),Reading:L("3 passages, 40 questions","3 текста, 40 вопросов","3 matn, 40 savol"),Writing:(C.writingPrompts||[]).length+" "+t('hub.prompts'),Speaking:(C.speakingCues||[]).length+" "+t('hub.cueCards')};
  var deck=["Listening","Reading","Writing","Speaking"].map(function(sk){
    var a=latest(sk),go=sk==="Writing"||sk==="Speaking"?'data-page="'+sk.toLowerCase()+'"':'data-action="open-skill" data-value="'+sk+'"';
    return '<button class="hm-skill hm-'+sk.toLowerCase()+'" '+go+'><i class="sk-ico">'+SKICO[sk]+'</i><b>'+sk+'</b><small>'+meta[sk]+'</small><span title="'+t('mvp.preliminary')+'">'+(a?Number(a.estimatedBand).toFixed(1):"→")+'</span></button>';
  }).join("");
  var bl='<section class="hm-blitz"><h2>'+L("Blitz","Блиц","Blits")+'</h2><p>'+(S.blitz&&S.blitz.best?L("Your record: ","Ваш рекорд: ","Rekordingiz: ")+S.blitz.best+". ":"")+L("60 seconds. Right or wrong? Then send the same round to a friend.","60 секунд. Верно или ошибка? Потом отправьте этот же раунд другу.","60 soniya. To‘g‘rimi yoki xato? Keyin shu raundni do‘stingizga yuboring.")+'</p><button class="btn btn-dark" data-page="blitz">'+L("Play","Играть","O‘ynash")+' →</button></section>';
  app.innerHTML=hero+'<div class="hm-grid">'+lk+'<div class="hm-side">'+bl+xc+'</div></div><section class="hm-deck"><h2>'+t('home.practiceSkills')+'</h2><div class="hm-skills">'+deck+'</div></section>';
}

var AUDIO_MANIFEST={};
function buildAudioManifest(){
  (C.tests||[]).filter(function(x){return x.skill==="Listening";}).forEach(function(t){
    AUDIO_MANIFEST[t.id]=t.sections.map(function(sec,i){return {section:i+1,title:sec.title,voice2:!!sec.voice2,files:sectionAudioFiles(sec)};});
  });
  return AUDIO_MANIFEST;
}
function mocks(){
  if(run){exam();return;}
  var skills=["All","Reading","Listening","Writing","Speaking"];
  var totalQ=tests.reduce(function(n,x){return n+(x.questions?x.questions.length:0);},0);
  var nRead=tests.filter(function(x){return x.skill==="Reading";}).length,nList=tests.filter(function(x){return x.skill==="Listening";}).length;
  var nWrite=(C.writingPrompts||[]).length,nSpeak=(C.speakingCues||[]).length;
  var hub=[
    {count:nRead,unit:t('hub.fullMocks'),desc:L("3 passages · 40 questions · 60 min","3 текста · 40 вопросов · 60 мин","3 matn · 40 savol · 60 daqiqa"),act:'data-action="mock-filter" data-value="Reading"',cls:"chip-reading",name:"Reading"},
    {count:nList,unit:t('hub.fullMocks'),desc:L("4 sections · 40 questions · 30 min","4 секции · 40 вопросов · 30 мин","4 bo‘lim · 40 savol · 30 daqiqa"),act:'data-action="mock-filter" data-value="Listening"',cls:"chip-listening",name:"Listening"},
    {count:nWrite,unit:t('hub.prompts'),desc:t('hub.promptsDesc'),act:'data-page="writing"',cls:"chip-writing",name:"Writing"},
    {count:nSpeak,unit:t('hub.cueCards'),desc:t('hub.speakingDesc'),act:'data-page="speaking"',cls:"chip-speaking",name:"Speaking"}
  ].map(function(h){
    return '<button class="skill-hub-card" '+h.act+'><span class="hub-chip '+h.cls+'">'+h.name.toUpperCase()+'</span><b>'+h.count+'</b><small>'+h.unit+'</small><span class="hub-desc">'+h.desc+'</span><i>→</i></button>';
  }).join("");
  var filters=skills.map(function(sk){return '<button class="filter-pill '+(mockFilter===sk?'active':'')+'" data-action="mock-filter" data-value="'+sk+'">'+sk+'</button>';}).join("");
  var cards=tests.filter(function(x){return mockFilter==="All"||mockFilter===x.skill;}).map(function(test){
    var a=S.attempts.find(function(x){return x.testId===test.id;});
    return '<article class="mock-card surface"><div class="mock-top"><span class="skill-chip">'+test.skill.toUpperCase()+'</span><span class="mock-free">'+(test.examLength?'<b class="len-badge">'+L("Exam length","Как на экзамене","Imtihondagidek")+'</b>':L("Short practice","Короткая практика","Qisqa mashq"))+'</span></div><div class="mock-card-title"><h2>'+esc(test.title)+'</h2><p>'+esc(test.examLength?L("Full-length passages with all the main Academic question types.","Тексты полной длины и все основные типы вопросов Academic.","To‘liq uzunlikdagi matnlar va Academic savollarining asosiy turlari."):test.skill==="Reading"?L("40 questions on three texts shorter than in the exam. Good for training question types.","40 вопросов по трём текстам короче экзаменационных. Удобно тренировать типы вопросов.","Imtihondagidan qisqaroq uch matn bo‘yicha 40 savol. Savol turlarini mashq qilish uchun qulay."):L("4 sections and 40 questions, with recordings shorter than in the exam.","4 секции и 40 вопросов, записи короче экзаменационных.","4 bo‘lim va 40 savol, yozuvlar imtihondagidan qisqaroq."))+'</p></div><div class="mock-stats"><div class="mock-stat"><b>'+test.questions.length+'</b><small>'+t('mocks.questions')+'</small></div><div class="mock-stat"><b>'+test.duration+'<i>m</i></b><small>'+t('mocks.suggestedTime')+'</small></div><div class="mock-stat"><b>4.0–9.0</b><small>'+t('mocks.bandEstimate')+'</small></div></div><div class="mock-card-foot"><span>'+(a&&bandOf(a)!==null?t('mocks.lastScore',{band:bandOf(a).toFixed(1)}):t('mocks.notAttempted'))+'</span><button class="btn btn-primary" data-action="start-test" data-id="'+test.id+'">'+(a?t('mocks.practiseAgain'):t('mocks.startMock'))+' →</button></div></article>';
  }).join("");
  if(mockFilter==="All"||mockFilter==="Writing"){
    cards+='<article class="mock-card surface studio-card"><div class="mock-top"><span class="skill-chip chip-writing">WRITING</span><span class="mock-free">'+t('common.free')+' · '+t('common.original')+'</span></div><div class="mock-card-title"><h2>'+t('hub.writingTitle')+'</h2><p>'+t('hub.writingDesc')+'</p></div><div class="mock-stats"><div class="mock-stat"><b>'+nWrite+'</b><small>'+t('hub.prompts')+'</small></div><div class="mock-stat"><b>60<i>m</i></b><small>'+t('mocks.suggestedTime')+'</small></div><div class="mock-stat"><b>4</b><small>'+t('writing.grammar')+'</small></div></div><div class="mock-card-foot"><span>'+t('writing.yourResponse')+'</span><button class="btn btn-primary" data-page="writing">'+t('hub.openStudio')+'</button></div></article>';
  }
  if(mockFilter==="All"||mockFilter==="Speaking"){
    cards+='<article class="mock-card surface studio-card"><div class="mock-top"><span class="skill-chip chip-speaking">SPEAKING</span><span class="mock-free">'+t('common.free')+' · '+t('common.original')+'</span></div><div class="mock-card-title"><h2>'+t('hub.speakingTitle')+'</h2><p>'+t('hub.speakingDesc')+'</p></div><div class="mock-stats"><div class="mock-stat"><b>'+nSpeak+'</b><small>'+t('hub.cueCards')+'</small></div><div class="mock-stat"><b>14<i>m</i></b><small>'+t('mocks.suggestedTime')+'</small></div><div class="mock-stat"><b>3</b><small>'+t('common.part')+'</small></div></div><div class="mock-card-foot"><span>'+t('speaking.yourSpeaking')+'</span><button class="btn btn-primary" data-page="speaking">'+t('hub.openRoom')+'</button></div></article>';
  }
  app.innerHTML=heading(t('mocks.kicker'),t('mocks.title'),t('mocks.subtitle'),'<span class="library-count"><b>'+totalQ+'</b><small>'+t('mocks.questions')+'</small></span>')
    +'<div class="skill-hub-grid">'+hub+'</div>'
    +'<div class="mock-filter-row">'+filters+'</div>'
    +'<div class="mock-card-grid">'+cards+'</div>';
}
function cur(){return tests.find(function(t){return run&&t.id===run.id;});}
function sec(t,i){if(t.skill==="Listening")return Math.floor(i/10);var n=0;for(var j=0;j<t.passages.length;j++){n+=t.passages[j].questions.length;if(i<n)return j;}return 2;}
function saveMockDraft(){if(!run)return;S.mockDrafts=S.mockDrafts||{};S.mockDrafts[run.id]={answers:run.answers.slice(),left:run.left,sec:run.sec,saved:Date.now()};save();}
function startTest(id,resume){var t=tests.find(function(x){return x.id===id;});if(!t)return;stopAudio(true);miniStopAudio();var d=(S.mockDrafts||{})[id];if(d&&d.answers&&!resume&&!confirm(L("Resume your saved answers for this mock?","Продолжить сохранённые ответы этого теста?","Saqlangan javoblardan davom etasizmi?"))){delete S.mockDrafts[id];d=null;}var ok=d&&d.answers&&d.answers.length===40;run={id:id,i:0,sec:ok?d.sec||0:0,left:ok&&d.left>0?d.left:t.duration*60,answers:ok?d.answers:new Array(40).fill(null)};examSheet="questions";page="mocks";examClock();render();if(t.skill==="Listening")listenPrepStart(run.sec);window.scrollTo(0,0);}
function examClock(){clearInterval(examTick);examTick=setInterval(function(){if(!run)return;run.left=Math.max(0,run.left-1);var x=document.getElementById("examClock");if(x)x.textContent=clock(run.left);if(!run.left)finish(true);},1000);}
function updateAnsweredCount(){if(!run||!cur())return;var t2=cur();var n=t2.questions.filter(function(qq,jj){return hasAns(qq,run.answers[jj]);}).length;var h=document.querySelector(".sheet-head p");if(h){var parts=h.textContent.split("\u00b7");if(parts.length>=3){parts[2]=" "+n+" / 40 answered";h.textContent=parts.join(" \u00b7 ");}}var pr=document.querySelector(".exam-progress span");if(pr)pr.style.width=(n/40*100)+"%";}
function sheetRange(t,s){var a=0;for(var j=0;j<s;j++)a+=t.skill==="Reading"?t.passages[j].questions.length:t.sections[j].questions.length;var n=t.skill==="Reading"?t.passages[s].questions.length:t.sections[s].questions.length;return [a,a+n];}
function scrollToQ(qn){var el=document.getElementById("q-"+qn);if(!el)return;var y=el.getBoundingClientRect().top+window.scrollY-180;window.scrollTo(0,Math.max(0,y));}
function normAns(v){return String(v==null?"":v).toLowerCase().trim().replace(/[.,;:!?]+$/g,"").replace(/\s+/g," ");}
function hasAns(q,v){return q.type==="fill"?normAns(v)!=="":q.type==="multi"?(Array.isArray(v)&&v.length>0):(v!==null&&v!==undefined);}
function isCorrect(q,v){if(q.type==="fill"){var n=normAns(v);if(!n)return false;var all=[q.answerText].concat(q.aliases||[]);return all.some(function(z){return normAns(z)===n;});}if(q.type==="multi"){if(!Array.isArray(v))return false;var a=[].concat(q.answer).sort(),b=v.slice().sort();return a.length===b.length&&a.every(function(x,i){return x===b[i];});}return v===q.answer;}
function ansText(q,v){if(v===null||v===undefined||v===""||(Array.isArray(v)&&!v.length))return typeof L==="function"?L("Not answered","Нет ответа","Javob yo‘q"):"Not answered";if(q.type==="fill")return String(v);if(q.type==="multi")return v.slice().sort().map(function(i){return q.options[i];}).join(", ");return q.options&&q.options[v]!==undefined?q.options[v]:"—";}
function correctText(q){if(q.type==="fill")return q.answerText;if(q.type==="multi")return [].concat(q.answer).sort().map(function(i){return q.options[i];}).join(", ");return q.options?q.options[q.answer]:"—";}
function questionControls(q,val,gn){
  var diagram=q.diagram?'<div class="q-diagram">'+q.diagram+'</div>':"";
  if(q.type==="fill"){return diagram+'<label class="fill-label">Write your answer</label><input class="fill-answer" data-q="'+gn+'" type="text" autocomplete="off" placeholder="Type here…" value="'+esc(val==null?"":val)+'">';}
  if(q.type==="multi"){var cur=Array.isArray(val)?val:[];return diagram+'<div class="multi-hint">'+esc(q.instruction||"Choose TWO answers.")+'</div><div class="answer-list">'+q.options.map(function(o,j){var on=cur.indexOf(j)>=0;return '<button class="answer-option '+(on?"chosen":"")+'" data-action="multi-answer" data-q="'+gn+'" data-index="'+j+'"><span class="option-letter">'+String.fromCharCode(65+j)+'</span>'+esc(o)+'<i>'+(on?"√":"")+'</i></button>';}).join("")+'</div>';}
  return diagram+'<div class="answer-list">'+(q.options||[]).map(function(o,j){return '<button class="answer-option '+(val===j?"chosen":"")+'" data-action="answer" data-q="'+gn+'" data-index="'+j+'"><span class="option-letter">'+String.fromCharCode(65+j)+'</span>'+esc(o)+'<i>'+(val===j?"√":"")+'</i></button>';}).join("")+'</div>';
}
function renderListenIntro(section,left){
  var box=document.getElementById('listenIntroBox');if(!box||!run)return;
  var range=sheetRange(cur(),section),a=range[0]+1,b=range[1];
  box.innerHTML='<div class="listen-intro"><span class="eyebrow">IELTS LISTENING · SECTION '+(section+1)+'</span><h2>'+L("The Listening is starting","Listening начинается","Listening boshlanmoqda")+'</h2>'
    +'<p>'+L("You have 1 minute to read questions ","У вас 1 минута, чтобы прочитать вопросы ","1 daqiqada savollarni o‘qing: ")+a+'\u2013'+b+'.</p>'
    +'<div class="listen-intro-clock" id="listenPrepClock">'+clock(Math.max(0,left))+'</div>'
    +'<button class="btn btn-primary" data-action="listen-start">'+L("Start listening now","Слушать сейчас","Hozir tinglash")+' \u2192</button>'
    +'<small>'+t('hub.examMode')+' · '+L("seeking is disabled during the exam; replay and transcript unlock in Review Mode.","перемотка отключена во время экзамена; повтор и транскрипт доступны в режиме разбора.","imtihon paytida oldinga o‘tkazib bo‘lmaydi; takror tinglash va matn tahlil rejimida ochiladi.")+'</small></div>';
}
function listenPrepStart(section){
  if(!run||cur().skill!=="Listening")return;
  stopAudio(true);
  clearInterval(listenPrep.timer);
  run.sec=section;
  listenPrep={active:true,sec:section,timer:null,left:60};
  render();
  renderListenIntro(section,60);
  listenPrep.timer=setInterval(function(){
    if(!listenPrep.active||!run){clearInterval(listenPrep.timer);return;}
    listenPrep.left--;
    var el=document.getElementById('listenPrepClock');if(el)el.textContent=clock(Math.max(0,listenPrep.left));
    if(listenPrep.left<=0)listenPrepFinish();
  },1000);
}
function listenPrepFinish(){
  clearInterval(listenPrep.timer);listenPrep.timer=null;
  var was=listenPrep.active;listenPrep.active=false;
  if(!run)return;
  render();
  if(was)playAudio(run.sec);
}
function sheetValue(q,v){if(v==null)return "";if(q.type==="fill")return v;if(Array.isArray(v))return v.map(function(i){return String.fromCharCode(65+i);}).join(", ");return String.fromCharCode(65+Number(v));}
function parseSheet(q,str){
  if(q.type==="fill")return str;
  var x=normAns(str),ix=function(c){var n=c.charCodeAt(0)-97;return n>=0&&n<q.options.length?n:null;};
  if(q.type==="multi"){var l=(x.match(/[a-z]/g)||[]).map(ix).filter(function(n){return n!==null;});return l.length?l:null;}
  if(!x)return null;
  var k={"t":"true","f":"false","y":"yes","n":"no","ng":"not given"}[x]||x,m=q.options.findIndex(function(o){return normAns(o)===k;});
  return m>=0?m:x.length===1?ix(x):null;
}
function answerSheetHTML(t){
  var sections=t.skill==="Reading"?t.passages:t.sections;
  var label=t.skill==="Reading"?"PASSAGE":"SECTION";
  return '<div class="answer-sheet paper"><div class="as-head"><span class="eyebrow">IELTS '+t.skill.toUpperCase()+' · ANSWER SHEET</span><h2>Write one answer for each question 1\u201340</h2><p>Questions '+(run.sec+1)+' highlighted · answers save automatically</p></div>'
    +sections.map(function(sec,si){
      var r=sheetRange(t,si),rows=[];
      for(var q=r[0];q<r[1];q++){
        rows.push('<label class="as-row '+(si===run.sec?'as-current':'')+'"><span>'+(q+1)+'</span><input class="fill-answer" data-q="'+q+'" type="text" autocomplete="off" value="'+esc(sheetValue(t.questions[q],run.answers[q]))+'" placeholder="'+(t.questions[q].type==="fill"?"answer":"A, B, C…")+'"></label>');
      }
      return '<div class="as-block"><div class="as-block-head">'+label+' '+(si+1)+' · Questions '+(r[0]+1)+'\u2013'+r[1]+'</div><div class="as-rows">'+rows.join('')+'</div></div>';
    }).join('')+'</div>';
}
function audioSkip(delta){
  if(!run||cur().skill!=="Listening")return;
  if(!audioObj||audioObj.paused){playAudio(run.sec);return;}
  var nextT=(audioObj.currentTime||0)+delta;
  if(nextT>=0&&audioObj.duration&&nextT<audioObj.duration){audioObj.currentTime=nextT;return;}
  var idx=Math.max(0,Math.min(audioFiles.length-1,audioIdx+(delta>0?0:-2)));
  if(idx!==audioIdx-1){audioIdx=idx;playAudio(run.sec);}
}
function paperListeningHTML(secQs,start,secObj){
  var groups=[];
  secQs.forEach(function(q,k){
    var gn=start+k,type=q.type||'mcq';
    var last=groups[groups.length-1];
    if(!last||last.type!==type){groups.push({type:type,q0:gn,q1:gn,items:[]});last=groups[groups.length-1];}
    last.q1=gn;last.items.push({q:q,gn:gn});
  });
  function fillRow(it){
    var q=it.q,parts=String(q.q||'').split(/_{3,}/);
    var label='',text='';
    if(parts.length>1&&parts[0].indexOf(':')>=0&&parts[0].trim().length<42){label=parts[0].trim();text=parts.slice(1).join('');}
    else text=String(q.q||'');
    var segs=text.split(/_{3,}/).map(esc);
    var blank='<input class="fill-answer pq-blank" data-q="'+it.gn+'" type="text" autocomplete="off" value="'+esc(run.answers[it.gn]==null?"":run.answers[it.gn])+'">';
    var body=label?('<span class="pq-label">'+esc(label)+'</span><span class="pq-text">'+blank+esc(text.trim())+'</span>')
      :('<span class="pq-text">'+segs.join(blank)+'</span>');
    return '<div class="pq-row"><span class="pq-num">'+(it.gn+1)+'</span>'+body+'</div>';
  }
  function wordbankRow(it){
    var q=it.q,segs=String(q.q||'').split(/_{3,}/).map(esc);
    var sel='<select class="pq-select" data-q="'+it.gn+'"><option value="">···</option>'+(q.options||[]).map(function(o,j){return '<option value="'+j+'" '+(run.answers[it.gn]===j?'selected':'')+'>'+esc(o)+'</option>';}).join('')+'</select>';
    return '<div class="pq-row"><span class="pq-num">'+(it.gn+1)+'</span><span class="pq-text">'+segs.join(sel)+'</span></div>';
  }
  function mcqBlock(it){
    var q=it.q;
    var opts=(q.options||[]).map(function(o,j){
      return '<button class="pq-opt '+(run.answers[it.gn]===j?'chosen':'')+'" data-action="answer" data-q="'+it.gn+'" data-index="'+j+'"><span class="pq-letter">'+String.fromCharCode(65+j)+'</span><span>'+esc(o)+'</span></button>';
    }).join('');
    return '<div class="pq-mcq"><div class="pq-row pq-qline"><span class="pq-num">'+(it.gn+1)+'</span><span class="pq-text">'+esc(q.q)+'</span></div><div class="pq-opts">'+opts+'</div></div>';
  }
  function matchingBlock(g){
    var box='<div class="pq-optbox">'+(g.items[0].q.options||[]).map(function(o,j){return '<div><b>'+String.fromCharCode(65+j)+'</b><span>'+esc(o)+'</span></div>';}).join('')+'</div>';
    var rows=g.items.map(function(it){
      var sel='<select class="pq-select pq-match-select" data-q="'+it.gn+'"><option value="">···</option>'+(it.q.options||[]).map(function(o,j){return '<option value="'+j+'" '+(run.answers[it.gn]===j?'selected':'')+'>'+String.fromCharCode(65+j)+' — '+esc(o)+'</option>';}).join('')+'</select>';
      return '<div class="pq-row"><span class="pq-num">'+(it.gn+1)+'</span><span class="pq-text">'+esc(it.q.q)+'</span><span class="pq-dots">'+sel+'</span></div>';
    }).join('');
    return box+rows;
  }
  function multiBlock(it){
    var q=it.q,cur=Array.isArray(run.answers[it.gn])?run.answers[it.gn]:[];
    var opts=(q.options||[]).map(function(o,j){
      var on=cur.indexOf(j)>=0;
      return '<button class="pq-opt '+(on?'chosen':'')+'" data-action="multi-answer" data-q="'+it.gn+'" data-index="'+j+'"><span class="pq-letter">'+String.fromCharCode(65+j)+'</span><span>'+esc(o)+'</span><i>'+(on?'✓':'')+'</i></button>';
    }).join('');
    return '<div class="pq-mcq"><div class="pq-row pq-qline"><span class="pq-num">'+(it.gn+1)+'</span><span class="pq-text">'+esc(q.q)+'</span></div><div class="pq-opts">'+opts+'</div></div>';
  }
  var instrFor=function(g){
    var first=g.items[0].q;
    if(first.instruction)return first.instruction;
    if(g.type==='fill')return 'Complete the notes below. Write NO MORE THAN THREE WORDS AND/OR A NUMBER for each answer.';
    if(g.type==='wordbank')return 'Choose the correct word from the box for each answer.';
    if(g.type==='mcq')return 'Choose the correct letter, A, B or C.';
    if(g.type==='multi')return 'Choose TWO answers.';
    if(g.type==='matching')return 'Write the correct letter next to each question.';
    return '';
  };
  var html='<div class="paper-sheet pq-sheet"><div class="pq-sec">SECTION '+(run.sec+1)+'</div><div class="pq-range">Questions '+(groups[0].q0+1)+'\u2013'+(groups[groups.length-1].q1+1)+'</div>';
  html+='<div class="pq-title">'+esc((secObj.title||'').replace(/^.*?· /,'').toUpperCase())+'</div>';
  groups.forEach(function(g){
    html+='<div class="pq-group"><p class="pq-instr">'+esc(instrFor(g))+'</p>';
    if(g.type==='fill')html+=g.items.map(fillRow).join('');
    else if(g.type==='wordbank')html+=g.items.map(wordbankRow).join('');
    else if(g.type==='mcq')html+=g.items.map(mcqBlock).join('');
    else if(g.type==='multi')html+=g.items.map(multiBlock).join('');
    else if(g.type==='matching')html+=matchingBlock(g);
    else html+=g.items.map(mcqBlock).join('');
    html+='</div>';
  });
  return html+'</div>';
}
function exam(){
  var t=cur(); if(!t)return;
  var sections=t.skill==="Reading"?t.passages:t.sections;
  if(run.sec===undefined||run.sec===null)run.sec=sec(t,run.i||0);
  var s=run.sec;
  var range=sheetRange(t,s), start=range[0], end=range[1], count=end-start;
  var secQs=t.questions.slice(start,end);
  var done=t.questions.filter(function(qq,jj){return hasAns(qq,run.answers[jj]);}).length;
  var partLabel=(t.skill==="Reading"?"PASSAGE ":"SECTION ")+(s+1);
  var partTitle=esc((t.skill==="Reading"?t.passages[s].title:t.sections[s].title).replace(/^.*?· /,""));
  var rangeLabel="Questions "+(start+1)+"\u2013"+end;
  var dots=t.questions.map(function(qq,j){return '<button class="question-dot '+(hasAns(qq,run.answers[j])?"answered":"")+(j>=start&&j<end?" inpart":"")+'" data-action="jump" data-index="'+j+'" title="Q'+(j+1)+'">'+(j+1)+'</button>';}).join("");
  var navBtns=sections.map(function(x,j){return '<button class="part-nav-btn '+(j===s?"selected":"")+'" data-action="jump-section" data-section="'+j+'"><span>0'+(j+1)+'</span><b>'+esc(x.title.replace(/^.*?· /,""))+'</b></button>';}).join("");
  var source;
  if(t.skill==="Reading"){
    var p=t.passages[s];
    source='<aside class="sheet-passage"><div class="passage-head"><span class="eyebrow">'+partLabel+' · '+esc(p.category.toUpperCase())+' · '+rangeLabel+'</span><h2>'+esc(p.title)+'</h2></div><div class="passage-body">'+p.passage+'</div></aside>';
  } else {
    var secObj=t.sections[s];
    source='<aside class="sheet-passage listening-panel"><div class="lp-head"><span class="eyebrow">'+partLabel+' · '+rangeLabel+'</span><h2>'+esc(secObj.title.replace(/^.*?· /,""))+'</h2><small>'+(secObj.voice2?L("Two speakers · conversation","Два голоса · диалог","Ikki kishi · suhbat"):L("One speaker · monologue","Один голос · монолог","Bir kishi · monolog"))+'</small></div>'
      +'<div class="listen-player"><div class="lp-row"><button class="lp-btn" data-action="audio-prev" disabled title="Exam mode · seeking disabled">↺ 10s</button><button class="lp-btn lp-main" data-action="audio" data-section="'+s+'">▶ Play</button><button class="lp-btn" data-action="audio-next" disabled title="Exam mode · seeking disabled">10s ↻</button></div><div class="lp-track"><i id="lpBar" style="width:0%"></i></div><div class="listen-status" id="listenStatus" aria-live="polite">'+tr('hub.examMode')+'</div><div id="listenIntroBox"></div></div></aside>';
  }
  var cards=t.skill==="Listening"?paperListeningHTML(secQs,start,t.sections[s]):secQs.map(function(q,k){
    var gn=start+k;
    return '<article class="sheet-q" id="q-'+gn+'"><div class="question-card-top"><span class="question-number">Q'+String(gn+1).padStart(2,"0")+'</span><span class="question-kind">'+esc(q.kind||"Choose one answer")+'</span></div><h3>'+esc(q.q)+'</h3>'+(q.instruction?'<p class="q-instruction">'+esc(q.instruction)+'</p>':"")+questionControls(q,run.answers[gn],gn)+'</article>';
  }).join("");
  var prevBtn=s>0?'<button class="btn btn-outline" data-action="jump-section" data-section="'+(s-1)+'">\u2190 Previous part</button>':"";
  var nextBtn=s<sections.length-1?'<button class="btn btn-primary" data-action="jump-section" data-section="'+(s+1)+'">Next part \u2192</button>':'<button class="btn btn-primary" data-action="submit">Finish mock \u2192</button>';
  var sheetToggle=(t.skill==="Reading")?'<div class="sheet-toggle"><button class="'+(examSheet==="questions"?"active":"")+'" data-action="sheet-view" data-value="questions">Question sheet</button><button class="'+(examSheet==="answers"?"active":"")+'" data-action="sheet-view" data-value="answers">Answer sheet</button></div>':"";
  var bodyHtml=examSheet==="answers"&&t.skill==="Reading"?answerSheetHTML(t):'<div class="sheet-layout">'+source+'<section class="sheet-qs">'+cards+'</section></div>';
  app.innerHTML='<div class="exam-top"><button class="back-link" data-action="leave">\u2190 '+tr('common.back')+'</button><div class="exam-name"><span class="skill-chip">'+t.skill.toUpperCase()+'</span><b>'+esc(t.title)+'</b></div>'+sheetToggle+'<button class="qnav-btn" data-action="qnav-toggle" aria-expanded="false">▦ '+L('Questions','Вопросы','Savollar')+'</button><button class="focus-btn" data-action="focus-mode" title="Focus">⛶</button><div class="exam-clock"><span>TIME LEFT</span><b id="examClock">'+clock(run.left)+'</b></div></div><div class="exam-progress"><span style="width:'+done/40*100+'%"></span></div><div class="sheet-head"><div><span class="eyebrow">'+partLabel+'</span><h1>'+partTitle+'</h1><p>'+rangeLabel+' \u00b7 '+count+' questions \u00b7 '+done+' / 40 answered</p></div><div class="part-nav">'+navBtns+'</div></div>'+bodyHtml+'<div class="sheet-foot"><div class="sheet-foot-nav">'+prevBtn+nextBtn+'</div><div class="mini-map"><span class="mini-map-label">Jump to question</span><div class="mini-map-dots">'+dots+'</div></div></div>';
  if(t.skill==="Listening"&&listenPrep.active)renderListenIntro(run.sec,listenPrep.left);

}
function band(t,n){for(var i=0;i<t.rawBand.length;i++)if(n>=t.rawBand[i][0])return t.rawBand[i][1];return 1;}
function addMistake(tt,i,val,when){
  var q=tt.questions[i];S.mistakes=(S.mistakes||[]).filter(function(m){return !(m.testId===tt.id&&m.qi===i);});
  S.mistakes.unshift({testId:tt.id,qi:i,kind:q.kind,skill:tt.skill,q:q.q,answer:ansText(q,val),correct:correctText(q),why:q.why,date:when,step:0,next:0});S.mistakes=S.mistakes.slice(0,200);
}
function finish(auto){if(!run)return;var t=cur(),n=0;run.answers.forEach(function(a,i){if(isCorrect(t.questions[i],a)){n++;}});clearInterval(examTick);var a={id:"mock-"+Date.now(),testId:t.id,title:t.title,skill:t.skill,date:new Date().toISOString(),rawScore:n,total:40,estimatedBand:band(t,n),answers:run.answers.slice(),official:false};S.attempts.unshift(a);S.mockDrafts=S.mockDrafts||{};delete S.mockDrafts[t.id];a.kinds={};t.questions.forEach(function(q,i){var k=a.kinds[q.kind]=a.kinds[q.kind]||{n:0,w:0};k.n++;if(!isCorrect(q,a.answers[i])){k.w++;addMistake(t,i,a.answers[i],a.date);}});stopAudio(true);
try{S.trainWords=t.questions.filter(function(q,i){return q.type==="fill"&&!isCorrect(q,a.answers[i]);}).map(function(q){return correctText(q);}).filter(Boolean).slice(0,12);}catch(e){}
document.body.classList.remove("in-exam","qnav-open","focus-mode");S.xp=(S.xp||0)+n*5;save();run=null;resultsMock(a,t,auto);chrome();window.scrollTo(0,0);if(n>=20){snd("win");burst();}}
function resultsMock(a,tt,auto){
  var list=tt.questions.map(function(q,i){var ok=isCorrect(q,a.answers[i]);return '<details class="review-item '+(ok?"correct":"incorrect")+'"><summary><span class="review-mark">'+(ok?"✓":"×")+'</span><span class="review-question"><b>'+t('mocks.q')+(i+1)+' · '+esc(q.q)+'</b><small>'+t('mocks.yourAnswer')+' '+esc(ansText(q,a.answers[i]))+'</small></span><strong>'+esc(correctText(q))+'</strong></summary><div class="review-why">'+esc(q.why)+'</div>'+(Array.isArray(q.distractors)&&!ok&&q.distractors[a.answers[i]]?'<div class="distractor-note">'+esc(q.distractors[a.answers[i]])+'</div>':'')+'</details>';}).join(""),trans=tt.skill==="Listening"?'<details class="transcript-box"><summary>'+t('mocks.readTranscript')+'</summary>'+tt.sections.map(function(s,i){return '<div class="review-audio-row"><h3>'+t('common.section')+' '+(i+1)+'</h3><button class="btn btn-outline btn-sm" data-action="review-audio" data-id="'+tt.id+'" data-section="'+i+'">'+t('hub.replaySection')+' '+(i+1)+'</button></div><p>'+esc(s.script)+'</p>';}).join("")+'</details><div id="reviewAudioSlot"></div><p class="fine-print">'+t('hub.reviewMode')+'</p>':"";
  app.innerHTML='<div class="result-page"><button class="back-link" data-action="back-mocks">'+t('misc.backLibrary')+'</button><section class="result-hero"><div><span class="eyebrow">'+(auto?t('mocks.timeComplete'):t('mocks.mockComplete'))+' · '+a.skill.toUpperCase()+'</span><h1>'+esc(a.title)+'</h1><p>'+t('misc.reviewLead')+'</p></div><div class="result-band"><span>'+L('PRELIMINARY<br>ESTIMATE','ПРЕДВАРИТЕЛЬНАЯ<br>ОЦЕНКА','DASTLABKI<br>BAHO')+'</span><b>'+Number(a.estimatedBand).toFixed(1)+'</b><small>'+a.rawScore+' / 40 · '+t('mvp.preliminary')+'</small></div></section><div class="result-caveat">'+t('misc.provenanceDet')+(tt.examLength?'':' · '+L("The texts here are shorter than in the exam, so the real band may be lower.","Тексты здесь короче экзаменационных, поэтому реальный балл может быть ниже.","Matnlar imtihondagidan qisqaroq, shuning uchun haqiqiy ball pastroq bo‘lishi mumkin."))+'</div>'+leaksHTML(3)+'<div class="result-toolbar"><div><h2>'+L("Review your answers","Разбор ответов","Javoblar tahlili")+'</h2></div>'+(mistakesOf().length?'<button class="btn btn-primary" data-action="today-start">'+L("Fix my mistakes","Исправить ошибки","Xatolarni tuzatish")+' →</button>':'<button class="btn btn-outline" data-page="mocks">'+L("Choose another mock","Выбрать другой тест","Boshqa test tanlash")+'</button>')+'</div>'+trans+'<div class="review-list">'+list+'</div>'+nextStepHTML();
}
var CHART_COLORS=["#ff4d4d","#7c3aed","#f59e0b","#0d9488","#2563eb","#ec4899"];
function chartSVG(v){
  if(!v)return "";
  var cap='<figcaption>'+esc(v.title||"")+(v.unit?' · '+esc(v.unit):"")+'</figcaption>';
  if(v.kind==="table"){
    var th=v.headers.map(function(h){return '<th>'+esc(h)+'</th>';}).join("");
    var tr=v.rows.map(function(r){return '<tr>'+r.map(function(c){return '<td>'+esc(c)+'</td>';}).join("")+'</tr>';}).join("");
    return '<figure class="chart-figure">'+cap+'<div class="chart-table-wrap"><table class="chart-table"><thead><tr>'+th+'</tr></thead><tbody>'+tr+'</tbody></table></div></figure>';
  }
  if(v.kind==="process"){
    return '<figure class="chart-figure">'+cap+'<div class="process-flow">'+v.steps.map(function(st,i){return '<div class="process-step"><b>0'+(i+1)+'</b><span>'+esc(st)+'</span></div>'+(i<v.steps.length-1?'<div class="process-arrow">\u2192</div>':"");}).join("")+'</div></figure>';
  }
  if(v.kind==="pie"){
    var cx=170,cy=118,r=86,a0=-Math.PI/2,total=v.slices.reduce(function(n,x){return n+Number(x.value||0);},0)||100,paths="";
    v.slices.forEach(function(sl,i){var ang=Number(sl.value||0)/total*Math.PI*2,a1=a0+ang,x1=cx+r*Math.cos(a0),y1=cy+r*Math.sin(a0),x2=cx+r*Math.cos(a1),y2=cy+r*Math.sin(a1),large=ang>Math.PI?1:0;paths+='<path d="M'+cx+' '+cy+' L'+x1.toFixed(1)+' '+y1.toFixed(1)+' A'+r+' '+r+' 0 '+large+' 1 '+x2.toFixed(1)+' '+y2.toFixed(1)+' Z" fill="'+CHART_COLORS[i%CHART_COLORS.length]+'" stroke="#fff" stroke-width="2"/>';a0=a1;});
    var legend=v.slices.map(function(sl,i){return '<span><i style="background:'+CHART_COLORS[i%CHART_COLORS.length]+'"></i>'+esc(sl.label)+' · '+esc(sl.value)+'%</span>';}).join("");
    return '<figure class="chart-figure">'+cap+'<svg class="chart-svg" viewBox="0 0 340 236" role="img" aria-label="'+esc(v.title||"chart")+'">'+paths+'</svg><div class="chart-legend">'+legend+'</div></figure>';
  }
  if(v.kind==="map"){
    var W=640,H=340,shapes="";
    shapes+='<rect x="2" y="2" width="'+(W-4)+'" height="'+(H-4)+'" rx="12" fill="#f8fafc"/>';
    shapes+='<path d="M0 250 C160 215 300 285 640 235 L640 340 L0 340 Z" fill="#dbeafe"/>';
    shapes+='<path d="M0 150 H640 M170 0 V340 M430 0 V340" stroke="#cbd5e1" stroke-width="10"/>';
    shapes+='<path d="M0 150 H640 M170 0 V340 M430 0 V340" stroke="#f8fafc" stroke-width="2" stroke-dasharray="10 8"/>';
    v.places.forEach(function(pl,i){
      var col=CHART_COLORS[i%CHART_COLORS.length],x=Number(pl.x||100),y=Number(pl.y||100),shape="";
      if(pl.type==="water")shape='<ellipse cx="'+x+'" cy="'+y+'" rx="52" ry="20" fill="#38bdf8"/>';
      else if(pl.type==="park")shape='<ellipse cx="'+x+'" cy="'+y+'" rx="56" ry="24" fill="#86efac"/>';
      else if(pl.type==="transport")shape='<rect x="'+(x-46)+'" y="'+(y-18)+'" width="92" height="36" rx="8" fill="#64748b"/>';
      else shape='<rect x="'+(x-48)+'" y="'+(y-18)+'" width="96" height="36" rx="8" fill="'+col+'"/>';
      shapes+=shape+'<text x="'+x+'" y="'+(y+38)+'" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">'+esc(pl.label)+'</text>';
    });
    shapes+='<text x="'+(W-34)+'" y="30" font-size="15" font-weight="800" fill="#7c3aed">N \u2191</text>';
    return '<figure class="chart-figure">'+cap+'<svg class="chart-svg" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+esc(v.title||"map")+'">'+shapes+'</svg></figure>';
  }
  var labels=v.labels||[],series=v.series||[],max=0;
  series.forEach(function(sr){sr.values.forEach(function(x){max=Math.max(max,Number(x||0));});});
  max=max*1.18||10;
  var W2=640,H2=300,padL=54,padR=16,padT=24,padB=48,cw=W2-padL-padR,ch=H2-padT-padB,grid="",ylab="";
  for(var g=0;g<=4;g++){var gy=padT+ch-(ch*g/4),gv=max*g/4;grid+='<line x1="'+padL+'" y1="'+gy+'" x2="'+(W2-padR)+'" y2="'+gy+'" stroke="#e2e8f0"/><text x="'+(padL-8)+'" y="'+(gy+4)+'" text-anchor="end" font-size="11" fill="#64748b">'+Math.round(gv*10)/10+'</text>';}
  var body="";
  if(v.kind==="bar"){
    var sr0=series[0]||{values:[]},slot=cw/Math.max(labels.length,1);
    labels.forEach(function(lb,i){var val=Number(sr0.values[i]||0),bh=ch*val/max,bw=Math.min(54,slot*0.55),bx=padL+slot*i+(slot-bw)/2,by=padT+ch-bh;body+='<rect x="'+bx+'" y="'+by+'" width="'+bw+'" height="'+bh+'" rx="6" fill="'+CHART_COLORS[0]+'"/><text x="'+(bx+bw/2)+'" y="'+(by-6)+'" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">'+val+'</text><text x="'+(padL+slot*i+slot/2)+'" y="'+(H2-16)+'" text-anchor="middle" font-size="12" fill="#475569">'+esc(lb)+'</text>';});
  } else {
    series.forEach(function(sr,si){var col=CHART_COLORS[si%CHART_COLORS.length],pts=sr.values.map(function(x,i){var px=labels.length<2?padL+cw/2:padL+cw*i/(labels.length-1),py=padT+ch-ch*Number(x||0)/max;return px.toFixed(1)+','+py.toFixed(1);}).join(" ");var dots=sr.values.map(function(x,i){var px=labels.length<2?padL+cw/2:padL+cw*i/(labels.length-1),py=padT+ch-ch*Number(x||0)/max;return '<circle cx="'+px+'" cy="'+py+'" r="4.5" fill="#fff" stroke="'+col+'" stroke-width="2.5"/>';}).join("");body+='<polyline points="'+pts+'" fill="none" stroke="'+col+'" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>'+dots;});
    labels.forEach(function(lb,i){var px=labels.length<2?padL+cw/2:padL+cw*i/(labels.length-1);body+='<text x="'+px+'" y="'+(H2-16)+'" text-anchor="middle" font-size="12" fill="#475569">'+esc(lb)+'</text>';});
  }
  var legend2=series.length>1?'<div class="chart-legend">'+series.map(function(sr,i){return '<span><i style="background:'+CHART_COLORS[i%CHART_COLORS.length]+'"></i>'+esc(sr.name)+'</span>';}).join("")+'</div>':"";
  return '<figure class="chart-figure">'+cap+legend2+'<svg class="chart-svg" viewBox="0 0 '+W2+' '+H2+'" role="img" aria-label="'+esc(v.title||"chart")+'">'+grid+body+'<line x1="'+padL+'" y1="'+(padT+ch)+'" x2="'+(W2-padR)+'" y2="'+(padT+ch)+'" stroke="#94a3b8"/></svg></figure>';
}
function personalKey(){return localStorage.getItem('fp.openaiKey')||"";}
function showWritingReport(a,source){
  var band=Number(a.estimated_band||a.band||a.overallBand);if(!Number.isFinite(band)){toast("No estimated band returned.");return;}
  var x={id:"w"+Date.now(),skill:"Writing",title:wp.title,date:new Date().toISOString(),estimatedBand:band,assessment:a,official:false,source:source};S.attempts.unshift(x);save();
  var cs=(a.criteria||[]).map(function(c){return '<div class="criterion-row"><span>'+esc(c.name)+'</span><b>'+Number(c.band).toFixed(1)+'</b><small>'+esc(c.evidence||"")+'</small></div>';}).join("");
  app.innerHTML='<section class="assessment-hero"><div><span class="eyebrow">'+esc(source.toUpperCase())+' · UNOFFICIAL ESTIMATE</span><h1>'+esc(x.title)+'</h1></div><div class="assessment-band"><span>ESTIMATED TASK BAND</span><b>'+band.toFixed(1)+'</b></div></section><div class="surface assessment-section"><span class="eyebrow">IELTS CRITERIA</span><div class="criteria-list">'+cs+'</div><p>'+esc(a.summary||"")+'</p><h3>Strengths</h3><p>'+esc((a.strengths||[]).join(" · "))+'</p><h3>Next steps</h3><p>'+esc((a.next_steps||[]).join(" · "))+'</p>'+'</div><button class="btn btn-primary" data-page="results">My results \u2192</button>';
  window.scrollTo(0,0);
}
function aiWritingOnline(text){
  if(!confirm("Send your essay to OpenAI for AI feedback?"))return;
  var b=document.querySelector('[data-action="eval-write"]');if(b){b.disabled=true;b.textContent="Assessing\u2026";}
  fetch("https://api.openai.com/v1/chat/completions",{method:"POST",headers:{"Content-Type":"application/json","Authorization":"Bearer "+personalKey()},body:JSON.stringify({model:"gpt-4o-mini",response_format:{type:"json_object"},messages:[{role:"system",content:"You are an IELTS examiner. Return JSON only: estimated_band, criteria [{name,band,evidence}], summary, strengths [], next_steps []. Bands are unofficial estimates."},{role:"user",content:"Task: "+wp.task+"\nPrompt: "+wp.prompt+"\nResponse:\n"+text}]})}).then(function(r){return r.json().then(function(x){if(!r.ok)throw Error((x.error&&x.error.message)||"AI request failed");return JSON.parse(x.choices[0].message.content);});}).then(function(a){showWritingReport(a,"AI estimate");}).catch(function(e){toast(e.message||"AI failed. The X-Ray report still works.");if(b){b.disabled=false;b.textContent="Request AI feedback \u2192";}});
}
function getPrompt(id){return C.writingPrompts.find(function(p){return p.id===id;});}
var QUIZ_STEP=0,QUIZ_ANS={},wheelTick=null,wheelSpinning=false;
var MINI={answers:{},name:"",startedAt:0};
var miniAudio={idx:0,audio:null,playing:false,files:[]};
function miniSaveState(step){
  try{localStorage.setItem('fp.miniState',JSON.stringify({step:step,name:MINI.name,answers:MINI.answers,startedAt:MINI.startedAt,savedAt:Date.now()}));}catch(e){}
}
function miniLoadState(){try{return JSON.parse(localStorage.getItem('fp.miniState')||'null');}catch(e){return null;}}
function miniQuestions(){
  var t=tests.find(function(x){return x.id==="listen-course-01";})||tests[0];
  return {test:t,qs:t?t.questions.slice(0,5):[]};
}
function finishOnboarding(){
  try{localStorage.setItem('fp.funnel','v2');localStorage.removeItem('fp.stage');localStorage.removeItem('fp.quizState');}catch(e){}
  if(MINI.name){S.profile=S.profile||{};if(!S.profile.name)S.profile.name=MINI.name;save();}
}
function langSeg(){return '<div class="ld-lang" role="group" aria-label="Language">'+[["en","EN"],["ru","RU"],["uz","UZ"]].map(function(x){return '<button class="'+(CURRENT_LANG===x[0]?"active":"")+'" data-action="lang" data-value="'+x[0]+'">'+x[1]+'</button>';}).join("")+'</div>';}
function funnelTop(){return '<header class="ld-top"><span class="ld-brand"><img src="assets/icon-192.png" alt="" width="34" height="34"><b>Alioth</b></span>'+langSeg()+'</header>';}
function onboarding(){
  document.body.classList.add("in-funnel");
  var st=miniLoadState();
  if(st&&st.step==="ready"){MINI.name=st.name||"";renderMiniReady();return;}
  if(st&&st.step==="mock"){MINI.name=st.name||"";MINI.answers=st.answers||{};renderMiniMock();return;}
  if(st&&st.step==="done"){MINI.name=st.name||"";MINI.answers=st.answers||{};renderMiniDone(st);return;}
  var es=X.findErrors(X.demo),qn=(C.tests||[]).reduce(function(n,x){return n+x.questions.length;},0);
  var tile=function(sk,p){return '<li class="hm-'+sk.toLowerCase()+'"><i class="sk-ico">'+SKICO[sk]+'</i><b>'+sk+'</b><p>'+p+'</p></li>';};
  var cta='<button class="btn btn-primary btn-xl" data-action="onboard-start">'+L("Find my mistakes in 3 minutes","Найти мои ошибки за 3 минуты","3 daqiqada xatolarimni topish")+' →</button>';
  app.innerHTML='<div class="ld-night">'+funnelTop()+'<section class="ld"><div class="ld-copy"><h1>'+L("Stop losing IELTS marks to the same mistakes","Хватит терять баллы IELTS на одних и тех же ошибках","Bir xil xatolar tufayli IELTS balini yo‘qotmang")+'</h1>'
    +'<p>'+L("Alioth finds the mistakes you repeat and brings them back in a 15-minute daily session until they are gone.","Alioth находит ошибки, которые вы повторяете, и возвращает их в занятии на 15 минут в день, пока они не исчезнут.","Alioth takrorlanadigan xatolaringizni topadi va ular yo‘qolguncha kunlik 15 daqiqalik mashg‘ulotda qaytaradi.")+'</p>'
    +'<div class="hm-actions">'+cta+'</div><p class="ld-free">'+L("Free. No sign-up, no card.","Бесплатно. Без регистрации и карты.","Bepul. Ro‘yxatdan o‘tish va kartasiz.")+' <button class="link-button" data-action="mini-skip">'+L("Go straight to the app","Сразу в приложение","To‘g‘ridan-to‘g‘ri ilovaga")+'</button></p></div>'
    +'<div class="ldq" id="ldQuiz">'+ldCard()+'</div></section></div>'
    +'<section class="ld-sec ld-x"><div><h2>'+L("Paste an essay. See every slip, explained in your language.","Вставьте эссе. Увидьте каждую ошибку с объяснением на русском.","Inshoni joylang. Har bir xatoni o‘zbekcha izohi bilan ko‘ring.")+'</h2><p>'+L("Essay X-Ray knows 89 mistakes typical of Russian and Uzbek speakers. Tap a highlighted phrase to try it.","Рентген эссе знает 89 ошибок, типичных для тех, кто думает на русском и узбекском. Нажмите на выделенную фразу.","Insho X-Ray o‘zbek va rus tilida o‘ylaydiganlarga xos 89 ta xatoni biladi. Belgilangan iborani bosib ko‘ring.")+'</p><button class="btn btn-outline" data-action="onboard-essay">'+L("Check my essay","Проверить моё эссе","Inshoimni tekshirish")+'</button></div>'
    +'<div class="ld-demo surface"><div class="ld-demo-head"><b>'+L("Essay X-Ray","Рентген эссе","Insho X-Ray")+'</b><span>'+plural(es.length,"error","errors","ошибка","ошибки","ошибок","ta xato")+'</span></div><div class="xr-text">'+markText(X.demo,es,2)+'</div><div id="ldPanel" aria-live="polite">'+errPanel(es[2],2,true)+'</div></div></section>'
    +'<section class="ld-sec ld-week night"><div>'+skyHTML()+'</div><div><h2>'+L("One session lights one star","Одно занятие зажигает одну звезду","Bitta mashg‘ulot bitta yulduzni yoqadi")+'</h2><p>'+L("Alioth is the brightest star of the Big Dipper. Seven days of practice light all seven. Sessions are built from your own wrong answers: three correct in a row close a mistake.","Alioth — самая яркая звезда Большой Медведицы. Семь дней занятий зажигают все семь звёзд. Занятие собирается из ваших же ошибок: три верных ответа подряд закрывают ошибку.","Alioth — Katta Ayiqning eng yorqin yulduzi. Yetti kunlik mashq yettala yulduzni yoqadi. Mashg‘ulot o‘z xatolaringizdan tuziladi: ketma-ket uchta to‘g‘ri javob xatoni yopadi.")+'</p></div></section>'
    +'<section class="ld-sec"><h2>'+L("All four papers in one place","Все четыре части экзамена в одном месте","Imtihonning to‘rtala qismi bir joyda")+'</h2><ul class="ld-tiles">'
    +tile("Listening",L("Dialogues and talks with a transcript and review.","Диалоги и лекции с расшифровкой и разбором.","Matni va tahlili bilan dialog va ma’ruzalar."))
    +tile("Reading",L("Passages with an explanation for every answer.","Тексты с объяснением каждого ответа.","Har bir javobi izohlangan matnlar."))
    +tile("Writing",L("40 tasks, a timer and Essay X-Ray.","40 заданий, таймер и рентген эссе.","40 topshiriq, taymer va insho X-Ray."))
    +tile("Speaking",L("Cue cards, recording, pace and filler count.","Карточки, запись, темп речи и слова-паразиты.","Kartochkalar, yozuv, nutq tezligi va ortiqcha so‘zlar."))
    +'</ul><p class="ld-count">'+L("12 tests and "+qn+" original questions. Free.","12 тестов и "+qn+" оригинальных вопросов. Бесплатно.","12 ta test va "+qn+" ta original savol. Bepul.")+'</p></section>'
    +'<section class="ld-sec ld-final night"><h2>'+L("Your first star is three minutes away","До первой звезды три минуты","Birinchi yulduzgacha uch daqiqa")+'</h2>'+cta+'</section>'
    +'<p class="fine-print">'+L("Alioth is an independent practice app. It is not affiliated with IELTS, and its bands are estimates, not official results.","Alioth — независимое приложение для практики. Оно не связано с IELTS, а баллы здесь — оценки, не официальные результаты.","Alioth — mustaqil mashq ilovasi. U IELTS bilan bog‘liq emas, ballar esa rasmiy natija emas, taxminiy baho.")+'</p>';
}
function renderMiniReady(){
  document.body.classList.add("in-funnel");
  var p=S.profile||{},tg=p.target||"";
  app.innerHTML=funnelTop()+'<section class="quiz-page"><div class="quiz-card mini-card"><div class="quiz-head"><h1>'+L("What band do you need?","Какой балл вам нужен?","Sizga qanday ball kerak?")+'</h1></div>'
    +'<div class="ld-chips" role="group">'+["5.5","6.0","6.5","7.0","7.5","8.0"].map(function(x){return '<button class="ld-chip '+(tg===x?"on":"")+'" data-action="pick-target" data-value="'+x+'" aria-pressed="'+(tg===x)+'">'+x+'</button>';}).join("")+'</div>'
    +'<div class="ld-fields"><label>'+L("Exam date, if you know it","Дата экзамена, если известна","Imtihon sanasi, ma’lum bo‘lsa")+'<input id="obDate" type="date" min="'+dayKey()+'" value="'+esc(p.date||"")+'"></label><label>'+L("Your name, optional","Имя, по желанию","Ismingiz, ixtiyoriy")+'<input id="quizName" type="text" autocomplete="given-name" value="'+esc(MINI.name||"")+'"></label></div>'
    +'<div class="quiz-foot"><button class="btn btn-primary btn-wide" data-action="mini-start">'+L("Start: 5 listening questions","Начать: 5 вопросов Listening","Boshlash: 5 ta Listening savoli")+' →</button></div><p class="mini-sub">'+L("About 3 minutes. You will need sound.","Около 3 минут. Понадобится звук.","Taxminan 3 daqiqa. Ovoz kerak bo‘ladi.")+'</p><button class="link-button" data-action="mini-skip">'+L("Skip the test","Пропустить тест","Testni o‘tkazib yuborish")+'</button></div></section>';
}
function saveGoal(){
  var nm=String((document.getElementById("quizName")||{}).value||"").trim(),d=(document.getElementById("obDate")||{}).value||"",on=document.querySelector(".ld-chip.on");
  MINI.name=nm;S.profile=Object.assign({target:"7.0",minutes:20},S.profile||{});
  if(nm)S.profile.name=nm;if(d)S.profile.date=d;if(on)S.profile.target=on.dataset.value;save();
}
function renderMiniMock(){
  document.body.classList.add("in-funnel");
  var m=miniQuestions(),t=m.test,qs=m.qs;
  var rows=qs.map(function(q,k){
    var gn=k,val=MINI.answers[gn];
    var ctrl='';
    if(q.type==="fill"){
      var segs=String(q.q||'').split(/_{3,}/).map(esc);
      ctrl='<span class="pq-text">'+segs.join('<input class="fill-answer pq-blank" data-mini-q="'+gn+'" type="text" autocomplete="off" value="'+esc(val==null?"":val)+'">')+'</span>';
    }else{
      ctrl='<div class="pq-opts mini-opts">'+(q.options||[]).map(function(o,j){
        return '<button class="pq-opt '+(val===j?'chosen':'')+'" data-action="mini-ans" data-q="'+gn+'" data-index="'+j+'"><span class="pq-letter">'+String.fromCharCode(65+j)+'</span><span>'+esc(o)+'</span></button>';
      }).join('')+'</div>';
    }
    return '<div class="pq-row mini-row"><span class="pq-num">'+(gn+1)+'</span><span class="pq-text">'+esc(q.q)+'</span></div>'+ctrl;
  }).join("");
  app.innerHTML=funnelTop()+'<section class="quiz-page mini-page"><div class="mini-top"><span class="skill-chip">LISTENING · MINI-MOCK</span><b>'+esc(t.title)+'</b><span class="mini-count" id="miniCount">0 / 5</span></div>'
    +'<div class="listen-player mini-player"><div class="lp-row"><button class="lp-btn lp-main mini-play-btn" data-action="mini-play">▶ '+L("Play audio","Включить аудио","Audioni yoqish")+'</button></div><div class="listen-status" id="miniStatus">'+miniHint()+'</div></div>'
    +'<div class="paper-sheet pq-sheet mini-sheet"><div class="pq-sec">SECTION 1</div><div class="pq-range">Questions 1\u20135</div><div class="pq-title">'+esc((t.sections[0].title||'').replace(/^.*?· /,'').toUpperCase())+'</div>'
    +'<div class="pq-group"><p class="pq-instr">Complete the notes below. Write NO MORE THAN THREE WORDS AND/OR A NUMBER for each answer.</p>'+rows+'</div></div>'
    +'<button class="btn btn-primary btn-wide mini-submit" data-action="mini-submit">'+L("See my result","Показать результат","Natijani ko‘rish")+' →</button></section>';
  miniUpdateCount();
}
function miniUpdateCount(){
  var done=Object.keys(MINI.answers||{}).filter(function(k){return MINI.answers[k]!==""&&MINI.answers[k]!=null;}).length;
  var el=document.getElementById('miniCount');if(el)el.textContent=done+" / 5";
}
function miniHint(){return L("Press Play and answer as you listen. You can replay it.","Включите запись и отвечайте по ходу. Можно слушать повторно.","Yozuvni yoqing va tinglab javob bering. Qayta tinglash mumkin.");}
function miniPlayToggle(){
  var m=miniQuestions();
  if(miniAudio.playing){miniStopAudio();return;}
  miniStopAudio();
  miniAudio.files=sectionAudioFiles(m.test.sections[0]);miniAudio.idx=0;miniAudio.playing=true;
  var btn=document.querySelector('[data-action="mini-play"]');if(btn)btn.textContent="■ "+L("Stop","Стоп","To‘xtatish");
  miniPlayNext();
}
function miniPlayNext(){
  if(!miniAudio.playing)return;
  if(miniAudio.idx>=miniAudio.files.length){miniStopAudio();return;}
  if(audioBase===null){
    if(!miniAudio.probing){miniAudio.probing=true;var pf=String(miniAudio.files[miniAudio.idx]).replace(/^audio\//,"");fetch("audio/"+pf,{method:"HEAD",cache:"no-store"}).then(function(r){audioBase=r.ok?"audio/":"";miniAudio.probing=false;miniPlayNext();}).catch(function(){audioBase="";miniAudio.probing=false;miniPlayNext();});}
    return;
  }
  var file=String(miniAudio.files[miniAudio.idx]).replace(/^audio\//,"");
  var a=new Audio((audioBase||"")+file);miniAudio.audio=a;miniAudio.alt=false;
  var stage=0;
  function fail(){
    if(stage===0){stage=1;miniAudio.alt=true;a.src=(audioBase==="audio/")?file:"audio/"+file;try{a.load();}catch(e){}var pr=a.play();if(pr&&pr.catch)pr.catch(function(){if(stage===1){stage=2;miniAudio.idx++;setTimeout(miniPlayNext,180);}});return;}
    if(stage===1){stage=2;miniAudio.idx++;setTimeout(miniPlayNext,180);}
  }
  a.onended=function(){miniAudio.idx++;setTimeout(miniPlayNext,180);};
  a.onerror=fail;
  a.play().catch(fail);
}
function miniStopAudio(){
  miniAudio.playing=false;
  if(miniAudio.audio){try{miniAudio.audio.pause();}catch(e){}miniAudio.audio=null;}
  var btn=document.querySelector('[data-action="mini-play"]');if(btn)btn.textContent="▶ "+L("Play audio","Включить аудио","Audioni yoqish");
  var st=document.getElementById('miniStatus');if(st)st.textContent=miniHint();
}
function finishMini(){
  miniStopAudio();
  var m=miniQuestions(),qs=m.qs,score=0;
  qs.forEach(function(q,k){if(isCorrect(q,MINI.answers[k]))score++;});
  qs.forEach(function(q,k){if(!isCorrect(q,MINI.answers[k]))addMistake(m.test,k,MINI.answers[k],new Date().toISOString());});
  var state={step:'done',name:MINI.name,answers:MINI.answers,score:score,total:qs.length,finishedAt:Date.now()};
  try{localStorage.setItem('fp.miniState',JSON.stringify(state));}catch(e){}
  save();finishOnboarding();
  renderMiniDone(state);window.scrollTo(0,0);
}
function renderMiniDone(state){
  document.body.classList.add("in-funnel");
  var m=miniQuestions(),qs=m.qs;
  var review=qs.map(function(q,k){
    var ok=isCorrect(q,state.answers[k]);
    return '<details class="review-item '+(ok?'correct':'incorrect')+'"'+(ok?'':' open')+'><summary><span class="review-mark">'+(ok?'✓':'×')+'</span><span class="review-question"><b>Q'+(k+1)+' · '+esc(q.q)+'</b><small>'+esc(L('Your answer: ','Ваш ответ: ','Javobingiz: '))+' '+esc(ansText(q,state.answers[k]))+'</small></span><strong>'+esc(correctText(q))+'</strong></summary><div class="review-why">'+esc(q.why||'')+'</div></details>';
  }).join("");
  var wrong=state.total-state.score;
  app.innerHTML=funnelTop()+'<section class="quiz-page mini-page"><div class="quiz-card mini-result"><div class="mini-score"><b>'+state.score+' / '+state.total+'</b></div>'
    +'<h1>'+(wrong?L("We found your first "+wrong+" to fix","Нашли первое, что исправить: "+plural(wrong,"","","ошибка","ошибки","ошибок",""),"Tuzatish uchun birinchi "+wrong+" ta xato topildi"):L("No mistakes here. Time for a real test","Ошибок нет. Пора к настоящему тесту","Xato yo‘q. Endi haqiqiy testga o‘ting"))+'</h1>'
    +'<p class="mini-sub">'+(wrong?L("They are already in your daily session, together with grammar and vocabulary.","Они уже в вашем ежедневном занятии вместе с грамматикой и словами.","Ular grammatika va so‘zlar bilan birga kundalik mashg‘ulotingizda."):L("Five questions are too few for a band. A full mock gives you one and shows where marks are lost.","Пяти вопросов мало для балла. Полный тест даст оценку и покажет, где теряются баллы.","Ball uchun besh savol kam. To‘liq test baho beradi va ball qayerda yo‘qolayotganini ko‘rsatadi."))+'</p>'
    +'<div class="mini-next"><button class="btn btn-primary full-width" data-action="'+(wrong?'today-start':'start-test')+'" data-id="listen-course-01">'+(wrong?L("Start my first session","Начать первое занятие","Birinchi mashg‘ulotni boshlash"):L("Take a full Listening mock","Пройти полный Listening","To‘liq Listening testi"))+' →</button>'
    +'<button class="btn btn-outline full-width" data-page="home">'+L("Open the app","Открыть приложение","Ilovani ochish")+'</button></div>'
    +'<div class="mini-review">'+review+'</div></div></section>';
}
function planLoading(){
  try{localStorage.setItem('fp.funnel','v2');localStorage.removeItem('fp.stage');localStorage.removeItem('fp.quizState');}catch(e){}
  page="pricing";pricing();
}
function planGetAccess(){pricing();}
function pricing(){document.body.classList.add("in-funnel");
  var PRO_MONTH=49000,PRO_YEAR=390000;
  var savePct=Math.round((PRO_MONTH*12-PRO_YEAR)/(PRO_MONTH*12)*100);
  var perMonth=Math.round(PRO_YEAR/12);
  var fmt=function(n){return Number(n).toLocaleString(localeTag());};
  var sum=L("UZS","сумм","so‘m");
  var feat=function(txt,off){return '<div'+(off?' class="pc-off"':'')+'><span>'+(off?'—':'✓')+'</span><p>'+esc(txt)+'</p></div>';};
  var freeList=[
    L("2-minute diagnostic (5 questions)","Диагностика за 2 минуты (5 вопросов)","2 daqiqalik diagnostika (5 savol)"),
    L("All full mocks on this device (480 questions)","Все полные мок-тесты на этом устройстве (480 вопросов)","Ushbu qurilmada barcha to‘liq mocklar (480 savol)"),
    L("Essay X-Ray and the daily session","Рентген эссе и ежедневное занятие","Insho X-Ray va kundalik mashg‘ulot"),
    L("Writing studio: 40 prompts, timer and saved editor","Writing studio: 40 заданий, таймер и сохраняемый редактор","Writing studio: 40 topshiriq, taymer va saqlanadigan tahrirlagich"),
    L("Speaking room: Part 1 topics, 12 cue cards, recorder","Speaking room: темы Part 1, 12 cue cards, запись ответов","Speaking room: Part 1 mavzulari, 12 cue card, yozuv"),
    L("Vocabulary SRS, Mistake Notebook and Study plan","Словарь SRS, тетрадь ошибок и Study Plan","Vocabulary SRS, Xatolar daftari va Study Plan")
  ];
  var offList=[
    L("Cloud sync across devices","Облачная синхронизация между устройствами","Qurilmalararo bulut sinxronizatsiyasi"),
    L("AI feedback for Writing and Speaking","AI-проверка Writing и Speaking","Writing va Speaking uchun AI tekshiruvi")
  ];
  var proList=[
    L("Everything in Free","Всё из тарифа Free","Free tarifdagi barchasi"),
    L("Cloud sync across devices (account required)","Синхронизация прогресса между устройствами (нужен аккаунт)","Qurilmalar orasida sinxronizatsiya (hisob kerak)"),
    L("AI feedback for Writing and Speaking*","AI-проверка Writing и Speaking*","Writing va Speaking uchun AI tekshiruvi*"),
    L("Continue on phone and computer with one account","Продолжайте на телефоне и компьютере с одного аккаунта","Bitta hisob bilan telefon va kompyuterda davom eting")
  ];
  var feats=function(list){return list.map(function(t){return feat(t,false);}).join("");};
  var offs=function(list){return list.map(function(t){return feat(t,true);}).join("");};
  app.innerHTML='<section class="pricing-page">'
    +'<div class="pricing-intro"><span class="eyebrow">'+esc(L("Alioth · Pricing","Alioth · Тарифы","Alioth · Tariflar"))+'</span><h1>'+esc(L("Simple, honest pricing","Простые и честные тарифы","Sodda va halol narxlar"))+'</h1><p>'+esc(L("Full price for the whole period, exactly what is included, and how cancellation works — below. No countdowns and no invented discounts.","Полная стоимость за весь период, точный состав функций и условия отмены — ниже. Без таймеров и выдуманных скидок.","Butun davr uchun to‘liq narx, aniq funksiyalar tarkibi va bekor qilish shartlari — quyida. Taymerlarsiz va to‘qib chiqarilgan chegirmalarsiz."))+'</p></div>'
    +'<div class="pricing-cards">'
    +'<div class="pricing-card"><div class="pc-head"><h3>Free</h3><p class="pc-sub">'+esc(L("Forever · no card required","Бессрочно · карта не нужна","Muddatsiz · karta kerak emas"))+'</p></div><div class="pc-price"><b>0 '+esc(sum)+'</b><small>'+esc(L("full price · forever","полная цена · навсегда","to‘liq narx · abadiy"))+'</small></div><div class="pc-features">'+feats(freeList)+offs(offList)+'</div><button class="btn btn-outline btn-wide" data-page="mocks">'+esc(L("Start free","Начать бесплатно","Bepul boshlash"))+'</button></div>'
    +'<div class="pricing-card"><div class="pc-head"><h3>Pro · 1 '+esc(L("month","месяц","oy"))+'</h3><p class="pc-sub">'+esc(L("A full month of Pro, renews until cancelled","Полный месяц Pro, продлевается до отмены","Bir oy to‘liq Pro, bekor qilinguncha yangilanadi"))+'</p></div><div class="pc-price"><b>'+fmt(PRO_MONTH)+' '+esc(sum)+'</b><small>'+esc(L("full price for 1 month","полная цена за 1 месяц","1 oy uchun to‘liq narx"))+'</small></div><div class="pc-features">'+feats(proList)+'</div><button class="btn btn-outline btn-wide" disabled>'+esc(L("Pro is not on sale yet","Pro ещё не продаётся","Pro hali sotuvda emas"))+'</button></div>'
    +'<div class="pricing-card pc-featured"><div class="pc-head"><h3>Pro · 12 '+esc(L("months","месяцев","oy"))+'</h3><p class="pc-sub">'+esc(L("A full year of Pro at a lower monthly price","Полный год Pro по меньшей цене в месяц","Yillik to‘liq Pro — oyiga arzonroq"))+'</p></div><div class="pc-price"><b>'+fmt(PRO_YEAR)+' '+esc(sum)+'</b><small>'+fmt(perMonth)+' '+esc(sum)+' '+esc(L("/ month · full price for 12 months","/ месяц · полная цена за 12 месяцев","/ oy · 12 oy uchun to‘liq narx"))+'</small><span class="pc-discount">-'+savePct+'%</span></div><p class="pc-save">'+esc(L("You save","Выгода","Tejaysiz:"))+' '+fmt(PRO_MONTH*12-PRO_YEAR)+' '+esc(sum)+' '+esc(L("vs 12 monthly payments","по сравнению с 12 помесячными платежами","12 oylik to‘lovga nisbatan"))+'</p><div class="pc-features">'+feats(proList)+'</div><button class="btn btn-primary btn-wide" disabled>'+esc(L("Pro is not on sale yet","Pro ещё не продаётся","Pro hali sotuvda emas"))+'</button></div>'
    +'</div>'
    +'<section class="pricing-terms"><h2>'+esc(L("Terms, in plain words","Условия — простыми словами","Shartlar — sodda so‘zlar bilan"))+'</h2><ul>'
    +'<li>'+esc(L("Prices above are full amounts for the whole period — nothing extra is added at checkout.","Цены выше — полные суммы за весь период, доплат при оформлении нет.","Yuqoridagi narxlar butun davr uchun to‘liq summa — to‘lovda qo‘shimcha summa yo‘q."))+'</li>'
    +'<li>'+esc(L("Online payment is not connected yet, so nothing is charged today. When it launches, subscriptions renew automatically until you cancel.","Онлайн-оплата ещё не подключена, поэтому сегодня ничего не списывается. Когда она заработает, подписка будет продлеваться автоматически до отмены.","Onlayn to‘lov hali ulanmagan, shuning uchun bugun hech narsa yechilmaydi. Ishga tushgach, obuna bekor qilinguncha avtomatik yangilanadi."))+'</li>'
    +'<li>'+esc(L("Cancel anytime in your account — no fees and no penalties. Pro stays active until the end of the paid period.","Отменить можно в любой момент в аккаунте — без комиссий и штрафов. Pro остаётся активным до конца оплаченного периода.","Hisobingizda istalgan payt bekor qilishingiz mumkin — komissiya va jarimasiz. Pro to‘langan davr oxirigacha faol qoladi."))+'</li>'
    +'<li>'+esc(L("Cancelling never deletes local progress: your attempts, drafts and vocabulary stay available in Free on this device.","Отмена никогда не удаляет локальный прогресс: попытки, черновики и словарь остаются доступны в Free на этом устройстве.","Bekor qilish lokal progressni hech qachon o‘chirmaydi: urinishlar, qoralamalar va lug‘at ushbu qurilmada Free’da qoladi."))+'</li>'
    +'<li>'+esc(L("*AI feedback is shown when server evaluation is enabled for your account. Otherwise you get criteria checklists and self-review tools — we never invent a score.","*AI-проверка показывается, когда серверная оценка включена для вашего аккаунта. Иначе доступны чек-листы критериев и инструменты самопроверки — балл мы не выдумываем.","*AI tekshiruvi hisobingizda server baholash yoqilganda ko‘rsatiladi. Aks holda mezon ro‘yxatlari va o‘z tekshiruvi vositalari bor — ball to‘qib chiqarmaymiz."))+'</li>'
    +'</ul></section>'
    +'<button class="link-button pricing-back" data-page="home">← '+esc(L("Back to home","На главную","Bosh sahifaga"))+'</button>'
    +'</section>';
}
function updateWritePace(){var el=document.getElementById("writePace");if(!el)return;var d=S.drafts[wp&&wp.id]||{text:""},n=wc(d.text),mins=Math.max(1,Math.round((Date.now()-(writeStart||Date.now()))/60000));el.textContent=L(n+" words, about "+Math.round(n/mins)+" a minute","Слов: "+n+", около "+Math.round(n/mins)+" в минуту",n+" so‘z, daqiqasiga "+Math.round(n/mins)+" ga yaqin");}
var writeStart=0;
function writeScore(){
  xr={res:null,sel:-1,prev:null,ctx:{id:wp.id,task:wp.task,title:wp.title,prompt:wp.prompt,minimum:wp.minimum,type:wp.type+" "+wp.kind},view:"edit"};
  clearInterval(writeInt);writeInt=null;runXray();
}
function aiWriting(){
  var text=xr.text||"";if(!wp)return;
  if(wc(text)<70){toast(t('writing.minWords70'));return;}
  if(!(csrf&&ai)){aiWritingOnline(text);return;}
  if(!confirm(L("Send your essay for an unofficial AI assessment?","Отправить эссе на неофициальную оценку ИИ?","Inshoni norasmiy AI bahosiga yuborasizmi?")))return;
  toast(L("Assessing…","Проверяем…","Tekshirilmoqda…"));
  serverFetch("/api/evaluate/writing",{method:"POST",headers:{"Content-Type":"application/json","X-CSRF-Token":csrf},body:JSON.stringify({type:wp.task,prompt:wp.prompt,response:text})}).then(function(r){return r.json().then(function(x){if(!r.ok)throw Error(x.error);return x.assessment;});}).then(function(a){showWritingReport(a,"AI estimate");}).catch(function(e){toast(e.message||"Assessment failed.");});
}
function writing(){
  if(wp){var p=wp,d=S.drafts[p.id]||{text:""};app.innerHTML='<button class="back-link" data-action="write-back">'+t('writing.backToPromptsShort')+'</button><div class="writing-workspace"><section class="writing-brief"><span class="eyebrow">'+p.kind+' · '+p.type+'</span><h1>'+esc(p.title)+'</h1><p>'+esc(p.prompt)+'</p>'+(p.visual?chartSVG(p.visual):"")+'<p>'+L("At least "+p.minimum+" words, "+p.minutes+" minutes","Минимум "+p.minimum+" слов, "+p.minutes+" минут","Kamida "+p.minimum+" so‘z, "+p.minutes+" daqiqa")+'</p><details class="band-checklist"><summary>'+L("Band 5–9 descriptor checklist","Чек-лист критериев Band 5–9","Band 5–9 mezonlari ro‘yxati")+'</summary><div><b>5.0</b> '+L("Basic task answer; limited cohesion, simple vocabulary, frequent errors.","Базовый ответ; простые связки, ограниченная лексика, частые ошибки.","Sodda javob; bog‘lanish kam, lug‘at oddiy, xatolar ko‘p.")+'</div><div><b>6.0</b> '+L("Clear position, organised paragraphs, sufficient lexis, errors do not impede meaning.","Ясная позиция, логичные абзацы, достаточная лексика, ошибки не мешают смыслу.","Aniq fikr, tartibli abzaslar, yetarli lug‘at, xatolar tushunishga xalal bermaydi.")+'</div><div><b>7.0</b> '+L("Extended ideas with examples, precise lexis, mostly error-free sentences.","Развитые идеи с примерами, точная лексика, в основном безошибочные предложения.","Misollar bilan ochilgan g‘oyalar, aniq lug‘at, gaplarning aksariyati xatosiz.")+'</div><div><b>8.0+</b> '+L("Fully developed argument, wide accurate vocabulary, smooth cohesion.","Полностью раскрытый аргумент, широкая точная лексика, естественная связность.","To‘liq ochilgan dalillar, boy va aniq lug‘at, ravon bog‘lanish.")+'</div></details><details class="band-checklist"><summary>'+t('misc.sampleCompare')+'</summary><p>'+esc(t('misc.sampleCompareNote'))+'</p><div><b>6.0</b> '+esc(t('misc.sample6'))+'</div><div><b>7.0</b> '+esc(t('misc.sample7'))+'</div></details><div class="rubric-mini">'+t('writing.coherence')+' · '+t('writing.lexical')+' · '+t('writing.grammar')+'</div></section><section class="editor-panel"><div class="editor-top"><span>'+t('writing.yourResponse')+'</span><button class="focus-btn" data-action="focus-mode">⛶</button><span class="write-pace" id="writePace">'+wc(d.text)+' words</span><button data-action="timer">'+t('writing.timer',{min:p.minutes})+'</button><b id="writeClock"></b></div><textarea id="essay" class="essay-editor" placeholder="'+L("Start writing…","Начните писать…","Yozishni boshlang…")+'" >'+esc(d.text||"")+'</textarea><div class="editor-bottom"><span><b id="wordCount">'+wc(d.text)+'</b> / '+p.minimum+' '+L("words","слов","so‘z")+'</span><button class="btn btn-outline" data-action="clear-draft">'+t('writing.clear')+'</button><button class="btn btn-primary" data-action="eval-write">'+L("X-Ray my essay","Просветить эссе","Inshoni tekshirish")+' →</button></div></section></div>';return;}
  var all=C.writingPrompts||[],items=all.filter(function(x){return x.task===wf;}),n1=all.filter(function(x){return x.task==="task1";}).length,n2=all.length-n1;
  if(wcat!=="All")items=items.filter(function(x){return (x.kind+x.type).toLowerCase().indexOf(wcat.toLowerCase())>=0;});
  if(wq)items=items.filter(function(x){return (x.title+x.prompt).toLowerCase().indexOf(wq.toLowerCase())>=0;});
  var cats=(wf==="task1"?["All","line graph","bar chart","pie chart","table","map","process"]:["All","Opinion","Discussion","Advantages","Problem","Two-part"]).map(function(x){return '<button class="filter-pill" data-action="wcat" data-value="'+x+'">'+x+'</button>';}).join("");
  var cards=items.map(function(x){return '<article class="prompt-card"><span class="prompt-tag">'+x.kind.toUpperCase()+' · '+x.type+'</span><h3>'+esc(x.title)+'</h3>'+(x.visual?'<div class="prompt-visual">'+chartSVG(x.visual)+'</div>':"")+'<p>'+esc(x.prompt)+'</p><div class="prompt-card-foot"><span>'+x.minutes+' '+L("min","мин","daq")+', '+x.minimum+'+ '+L("words","слов","so‘z")+'</span><button data-action="open-write" data-id="'+x.id+'">'+t('common.next')+' →</button></div></article>';}).join("");
  app.innerHTML=heading(t('writing.kicker'),t('writing.title'),t('writing.subtitle'),'<span class="library-count"><b>'+all.length+'</b><small>'+t('writing.prompts')+'</small></span>')+'<label class="search-field"><span>⌕</span><input id="writeSearch" placeholder="'+t('writing.searchPlaceholder')+'" value="'+esc(wq)+'"></label><div class="task-switch"><button class="'+(wf==="task1"?"active":"")+'" data-action="wtask" data-value="task1">Task 1 · '+n1+' '+t('writing.prompts')+'</button><button class="'+(wf==="task2"?"active":"")+'" data-action="wtask" data-value="task2">Task 2 · '+n2+' '+t('writing.prompts')+'</button></div><div class="filter-row">'+cats+'<span>'+items.length+' '+t('writing.promptsCount')+'</span></div><div class="prompt-grid">'+cards+'</div>';
}
function speaking(){
  var cues=C.speakingCues||[],tops=C.speakingPart1||[],c=cues[ci]||cues[0],topic=tops[ci%tops.length];
  var topics=tops.map(function(x,i){return '<option value="'+i+'" '+(ci%tops.length===i?"selected":"")+'>'+esc(x[0])+'</option>';}).join("");
  var matches=cues.filter(function(x){return (ccat==="All"||x.category===ccat)&&(!cq||(x.title+x.category).toLowerCase().indexOf(cq.toLowerCase())>=0);});
  var cueList=matches.map(function(x){var i=cues.indexOf(x);return '<button class="cue-library-item '+(i===ci?"active":"")+'" data-action="cue" data-index="'+i+'"><span>'+String(i+1).padStart(2,"0")+'</span><b>'+esc(x.title)+'</b><i>→</i></button>';}).join("");
  var cats=["All","People","Places","Experiences","Objects"].map(function(x){return '<button class="filter-pill" data-action="ccat" data-value="'+x+'">'+x+'</button>';}).join("");
  var p1='<div class="speaking-topic-select"><span class="eyebrow">PART 1 TOPIC</span><select id="topicSelect">'+topics+'</select></div><article class="part1-card"><div class="part1-title"><span class="part1-icon">01</span><div><span class="eyebrow">INTRODUCTION & INTERVIEW</span><h2>'+esc(topic[0])+'</h2></div></div><div class="part1-questions">'+topic.slice(1).map(function(q,i){return '<div class="part1-question"><span>0'+(i+1)+'</span><p>'+esc(q)+'</p></div>';}).join("")+'</div><div class="part1-tip">Answer in a few connected sentences. Add a reason or example.</div></article>';
  var cueHtml='<article class="cue-card"><div class="cue-card-top"><span class="eyebrow">PART 2 · LONG TURN</span><span class="difficulty-chip">'+esc(c.difficulty)+'</span></div><h2>'+esc(c.title)+'</h2><p>'+esc(c.intro)+'</p><div class="cue-points">'+c.points.map(function(x,i){return '<div><span>0'+(i+1)+'</span>'+esc(x)+'</div>';}).join("")+'</div><div class="cue-timing"><div><b>1 min</b><small>prepare</small></div><i>→</i><div><b>up to 2 min</b><small>speak</small></div><button class="btn btn-outline" data-action="prep">'+t('speaking.startPrep')+'</button></div></article><article class="part3-card"><span class="eyebrow">PART 3 · FOLLOW-UP DISCUSSION</span><h3>Develop the topic</h3>'+c.part3.map(function(x,i){return '<div class="part3-question"><span>0'+(i+1)+'</span><p>'+esc(x)+'</p></div>';}).join("")+'</article>';
  var p2only=cueHtml.slice(0,cueHtml.indexOf('<article class="part3-card">')),p3only=cueHtml.slice(cueHtml.indexOf('<article class="part3-card">'));
  app.innerHTML=heading(t('speaking.kicker'),t('speaking.title'),t('speaking.subtitle'),'<span class="library-count"><b>'+cues.length+'</b><small>original cue cards</small></span>')+'<div class="speaking-modebar"><button class="'+(mode==="full"?"active":"")+'" data-action="mode" data-value="full">'+t('speaking.fullShort')+'</button><button class="'+(mode==="part1"?"active":"")+'" data-action="mode" data-value="part1">'+t('speaking.part1Short')+'</button><button class="'+(mode==="part2"||mode==="cue"?"active":"")+'" data-action="mode" data-value="part2">'+t('speaking.part2Short')+'</button><button class="'+(mode==="part3"?"active":"")+'" data-action="mode" data-value="part3">'+L("Part 3 only","Часть 3","3-qism")+'</button></div><div class="speaking-layout"><section class="speaking-main">'+(mode==="part1"?p1:mode==="part2"||mode==="cue"?p2only:mode==="part3"?p3only:mode==="full"?'<div class="full-practice-note"><b>Part '+(fullStep+1)+' / 3</b><p>'+(fullStep===0?"Part 1 · interview questions":fullStep===1?"Part 2 · preparation and long turn":"Part 3 · discussion follow-ups")+'</p></div>'+(fullStep===0?p1:fullStep===1?cueHtml.slice(0,cueHtml.indexOf('<article class="part3-card">')):cueHtml.slice(cueHtml.indexOf('<article class="part3-card">')))+'<div class="full-step-controls"><button data-action="full-prev" '+(fullStep===0?"disabled":"")+'>'+t('speaking.prevPart')+'</button><button data-action="full-next" '+(fullStep===2?"disabled":"")+'>'+t('speaking.nextPart')+'</button></div>':p2only)+'<div class="recording-panel surface"><div class="recording-copy"><span class="eyebrow">'+t('speaking.yourSpeaking')+'</span><h3>'+(blob?t('speaking.recordingReady'):t('speaking.record'))+'</h3><p>'+t('speaking.micStarts')+'</p></div><button class="focus-btn" data-action="focus-mode">⛶ '+L("Focus","Фокус","Fokus")+'</button><div class="record-controls"><span id="recClock">'+clock(recSec)+'</span><button class="record-button '+(rec?"is-recording":"")+'" data-action="'+(rec?"stop-rec":"start-rec")+'"><i></i><span>'+(rec?t('speaking.stop'):t('speaking.record'))+'</span></button></div>'+(blobUrl?'<audio class="playback-audio" controls src="'+blobUrl+'"></audio>':"")+(lastTranscript?'<div class="rec-transcript"><span class="eyebrow">'+t('speaking.transcript')+'</span><p>'+esc(lastTranscript)+'</p></div>':"")+(blob?'<div class="record-actions"><button class="btn btn-outline btn-sm" data-action="discard-rec">'+t('speaking.discard')+'</button><button class="btn btn-primary btn-sm" data-action="eval-speech">'+L("Analyse my answer","Разобрать ответ","Javobni tahlil qilish")+'</button></div>':"")+'<div class="speaking-checklist"><b>'+L("Fluency & lexical checklist before you record","Чек-лист перед записью","Yozishdan oldin tekshiring")+'</b>'
  +'<span>✓ '+L("Answer with a reason and an example","Ответ + причина + пример","Javob + sabab + misol")+'</span>'
  +'<span>✓ '+L("Use linkers: however, because, for example","Используйте связки: however, because, for example","Bog‘lovchilarni ishlating: however, because, for example")+'</span>'
  +'<span>✓ '+L("Keep speaking 1–2 min without long pauses","Говорите 1–2 мин без долгих пауз","1–2 daqiqa uzoq pauzasiz gapiring")+'</span>'
  +'<span>✓ '+L("Record in a quiet place, then listen back","Запишите в тихом месте и прослушайте","Tinch joyda yozing va qayta tinglang")+'</span></div>'
  +''+'</div></section><aside class="speaking-side"><div class="cue-library-head"><span class="eyebrow">CUE CARD LIBRARY</span><b>'+cues.length+'</b></div><label class="search-field"><span>⌕</span><input id="cueSearch" placeholder="Search cue cards…" value="'+esc(cq)+'"></label><div class="filter-row">'+cats+'</div><div class="cue-library-list">'+cueList+'</div></aside></div>';
}
function startSpeechRecog(){try{var SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR)return;recog=new SR();recog.lang="en-GB";recog.continuous=true;recog.interimResults=false;recog.onresult=function(ev){for(var i=ev.resultIndex;i<ev.results.length;i++){if(ev.results[i].isFinal)lastTranscript+=" "+ev.results[i][0].transcript;}};recog.onerror=function(){};recog.start();}catch(e){recog=null;}}
function stopSpeechRecog(){try{if(recog)recog.stop();}catch(e){}recog=null;}
function cleanupRecTracks(){if(stream){stream.getTracks().forEach(function(x){try{x.stop();}catch(e){}});stream=null;}}
function record(){
  if(rec&&rec.state==="recording")return;
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){toast(t('ui.micDenied'));return;}
  navigator.mediaDevices.getUserMedia({audio:true}).then(function(st){
    stream=st;parts=[];lastTranscript="";recSec=0;clearInterval(recTick);
    try{rec=new MediaRecorder(st);}catch(e){toast(t('ui.micUnsupported'));cleanupRecTracks();return;}
    rec.ondataavailable=function(e){if(e.data&&e.data.size)parts.push(e.data);};
    rec.onstop=function(){clearInterval(recTick);stopSpeechRecog();var mime=rec.mimeType||"audio/webm";rec=null;cleanupRecTracks();blob=new Blob(parts,{type:mime});if(blobUrl)URL.revokeObjectURL(blobUrl);blobUrl=URL.createObjectURL(blob);if(page==="speaking")speaking();toast("Recording ready \u00b7 "+clock(recSec)+".");};
    rec.onerror=function(){clearInterval(recTick);stopSpeechRecog();rec=null;cleanupRecTracks();toast(t('ui.recFailed'));if(page==="speaking")speaking();};
    rec.start(250);startSpeechRecog();
    recTick=setInterval(function(){recSec++;var x=document.getElementById("recClock");if(x)x.textContent=clock(recSec);if(recSec>=120)stopRec();},1000);
    speaking();
  }).catch(function(){toast(t('ui.micDenied'));});
}
function stopRec(){clearInterval(recTick);stopSpeechRecog();if(rec&&rec.state==="recording"){try{rec.stop();}catch(e){rec=null;cleanupRecTracks();if(page==="speaking")speaking();}}else{rec=null;cleanupRecTracks();}}
function discardRec(){clearInterval(recTick);stopSpeechRecog();if(rec){try{rec.onstop=null;if(rec.state==="recording")rec.stop();}catch(e){}rec=null;}cleanupRecTracks();blob=null;parts=[];recSec=0;lastTranscript="";if(blobUrl)URL.revokeObjectURL(blobUrl);blobUrl="";}
function prep(){toast("One minute to prepare; then record your response.");var n=60;var t=setInterval(function(){n--;if(!document.querySelector('[data-action="prep"]')){clearInterval(t);return;}if(n===0){clearInterval(t);record();}else document.querySelector('[data-action="prep"]').textContent="Prepare · "+clock(n);},1000);}
function speechLocal(){
  var tr=(lastTranscript||"").trim(),n=wc(tr),dur=Math.max(recSec,1),wpm=Math.round(n/(dur/60)),fill=(tr.match(/\b(um+|uh+|erm*|you know|i mean|kind of|sort of)\b/gi)||[]).length;
  var r=n>=15?X.analyse(tr,{speech:true}):null,errs=r&&r.ok?r.errors:[];
  errs.forEach(function(e){if(X.drills[e.id])S.xrayErr[e.id]=(S.xrayErr[e.id]||0)+1;});
  S.attempts.unshift({id:"s"+Date.now(),skill:"Speaking",title:(C.speakingCues[ci]||{}).title||"Speaking practice",date:new Date().toISOString(),speech:{sec:dur,wpm:n?wpm:null,errors:errs.length},official:false,source:"local"});save();
  var long=mode!=="part1"&&mode!=="part3";
  var tip=long&&dur<90?L("Part 2 needs up to 2 minutes. Add one example and one feeling to each point.","В Part 2 говорят до 2 минут. Добавьте к каждому пункту пример и своё отношение.","Part 2 da 2 daqiqagacha gapiriladi. Har bir bandga misol va munosabatingizni qo‘shing.")
    :n&&wpm<90?L("Your pace is slow. Record the same answer again without stopping.","Темп медленный. Запишите тот же ответ ещё раз, не останавливаясь.","Tezlik past. Shu javobni to‘xtamasdan yana yozing.")
    :fill>4?L("Replace fillers with a short pause.","Вместо слов-паразитов делайте короткую паузу.","Ortiqcha so‘zlar o‘rniga qisqa pauza qiling.")
    :L("Now answer the same question again and aim for one more example.","Ответьте на тот же вопрос ещё раз и добавьте один пример.","Shu savolga yana javob bering va bitta misol qo‘shing.");
  xr.ctx=null;
  app.innerHTML='<button class="back-link" data-action="speech-back">← '+L("Back to Speaking","Назад к Speaking","Speakingga qaytish")+'</button><section class="surface sp-rep"><h1>'+L("What we can measure","Что можно измерить","Nimani o‘lchash mumkin")+'</h1>'
    +'<div class="tx-facts"><div><b>'+clock(dur)+'</b><small>'+L("speaking time","время речи","nutq vaqti")+'</small></div><div><b>'+(n?wpm:"—")+'</b><small>'+L("words per minute","слов в минуту","daqiqasiga so‘z")+'</small></div><div><b>'+(n?fill:"—")+'</b><small>'+L("fillers","слов-паразитов","ortiqcha so‘z")+'</small></div><div><b>'+(r&&r.ok?errs.length:"—")+'</b><small>'+L("grammar errors","ошибок","xato")+'</small></div></div>'
    +'<p class="tx-tip">'+tip+'</p>'+(blobUrl?'<audio class="playback-audio" controls src="'+blobUrl+'"></audio>':"")
    +(n?'<h2>'+L("Transcript","Расшифровка","Matn")+'</h2><div class="xr-text">'+markText(tr,errs,-1)+'</div>'+errs.map(function(e){return '<p class="sp-err"><s>'+esc(e.bad)+'</s> → <b>'+esc(e.fix)+'</b><br><small>'+esc(L(e.msg.en,e.msg.ru,e.msg.uz))+'</small></p>';}).join(""):'<p class="fine-print">'+L("This browser gave no transcript, so we only have your recording. Chrome can usually transcribe.","Браузер не дал расшифровку, поэтому есть только запись. Обычно это умеет Chrome.","Brauzer matn bermadi, faqat yozuv bor. Odatda Chrome buni qila oladi.")+'</p>')
    +'<p class="fine-print">'+L("No band here on purpose: pronunciation and fluency cannot be scored honestly from a transcript.","Балла здесь нет намеренно: произношение и беглость нельзя честно оценить по расшифровке.","Bu yerda ataylab ball yo‘q: talaffuz va ravonlikni matn bo‘yicha halol baholab bo‘lmaydi.")+'</p>'
    +(aiOn()?'<button class="btn btn-outline" data-action="eval-speech-ai">'+L("Ask AI for a band estimate","Запросить оценку ИИ","AI bahosini so‘rash")+'</button>':"")+'</section>';
  window.scrollTo(0,0);
}
function showSpeakingReport(a,source){
  var bands=(a.criteria||[]).map(function(x){return Number(x.band);}).filter(Number.isFinite);
  var score=Number(a.estimated_band||a.band||(bands.length?bands.reduce(function(x,y){return x+y;},0)/bands.length:NaN));
  if(!Number.isFinite(score)){toast("No estimated band returned.");return;}
  score=Math.round(score*2)/2;
  S.attempts.unshift({id:"s"+Date.now(),skill:"Speaking",title:(C.speakingCues[ci]||{}).title||"Speaking practice",date:new Date().toISOString(),estimatedBand:score,assessment:a,official:false,source:source});save();
  speakingReport(a,score);
}
function aiSpeakingOnline(){
  if(!confirm("Send your transcript to OpenAI for speaking feedback?"))return;
  toast("Assessing\u2026");
  fetch("https://api.openai.com/v1/chat/completions",{method:"POST",headers:{"Content-Type":"application/json","Authorization":"Bearer "+personalKey()},body:JSON.stringify({model:"gpt-4o-mini",response_format:{type:"json_object"},messages:[{role:"system",content:"You are an IELTS speaking examiner. Return JSON only: estimated_band, criteria [{name,band,evidence}] for Fluency, Lexical Resource, Grammar, Pronunciation, summary, strengths [], next_steps [], transcript. Unofficial estimate."},{role:"user",content:"Cue: "+((C.speakingCues[ci]||{}).title||"practice")+"\nDuration seconds: "+recSec+"\nTranscript:\n"+lastTranscript}]})}).then(function(r){return r.json().then(function(x){if(!r.ok)throw Error((x.error&&x.error.message)||"AI request failed");return JSON.parse(x.choices[0].message.content);});}).then(function(a){a.transcript=a.transcript||lastTranscript;showSpeakingReport(a,"AI estimate");}).catch(function(e){toast(e.message||"AI failed. The X-Ray report still works.");});
}
function speechScore(){
  if(!blob)return;
  if(recSec<12){toast(L("Speak for at least 12 seconds first.","Сначала поговорите хотя бы 12 секунд.","Avval kamida 12 soniya gapiring."));return;}
  speechLocal();
}
function aiSpeech(){
  if(!blob)return;
  if(!(csrf&&ai)){aiSpeakingOnline();return;}
  if(!confirm(L("Send this audio for an unofficial AI assessment?","Отправить запись на неофициальную оценку ИИ?","Yozuvni norasmiy AI bahosiga yuborasizmi?")))return;
  toast("Preparing the audio assessment…");
  blob.arrayBuffer().then(function(b){var ctx=new (window.AudioContext||window.webkitAudioContext)();return ctx.decodeAudioData(b).then(function(src){var rate=16000,len=Math.ceil(src.duration*rate),f=new Float32Array(len);for(var ch=0;ch<src.numberOfChannels;ch++){var a=src.getChannelData(ch);for(var i=0;i<len;i++){var p=i*src.sampleRate/rate,l=Math.floor(p),h=Math.min(l+1,a.length-1);f[i]+=(a[l]+(a[h]-a[l])*(p-l))/src.numberOfChannels;}}var out=new ArrayBuffer(44+len*2),v=new DataView(out),put=function(o,s){for(var j=0;j<s.length;j++)v.setUint8(o+j,s.charCodeAt(j));};put(0,"RIFF");v.setUint32(4,36+len*2,true);put(8,"WAVE");put(12,"fmt ");v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,rate,true);v.setUint32(28,rate*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);put(36,"data");v.setUint32(40,len*2,true);for(var k=0;k<len;k++)v.setInt16(44+k*2,Math.max(-32768,Math.min(32767,f[k]*32767)),true);ctx.close();var bytes=new Uint8Array(out),binary="";for(var z=0;z<bytes.length;z++)binary+=String.fromCharCode(bytes[z]);return btoa(binary);});}).then(function(audio){return serverFetch("/api/evaluate/speaking",{method:"POST",headers:{"Content-Type":"application/json","X-CSRF-Token":csrf},body:JSON.stringify({audio:audio,cue:(C.speakingCues[ci]||{}).title||"Part 1 practice"})});}).then(function(r){return r.json().then(function(x){if(!r.ok)throw Error(x.error);return x.assessment;});}).then(function(a){var bands=(a.criteria||[]).map(function(x){return Number(x.band);}).filter(Number.isFinite),score=bands.length?Math.round(bands.reduce(function(x,y){return x+y;},0)/bands.length*2)/2:Number(a.estimated_band||a.band);if(!Number.isFinite(score))throw Error("No estimated band returned.");S.attempts.unshift({id:"s"+Date.now(),skill:"Speaking",title:(C.speakingCues[ci]||{}).title,date:new Date().toISOString(),estimatedBand:score,assessment:a,official:false});save();speakingReport(a,score);}).catch(function(e){toast(e.message||"Assessment failed.");});
}
function speakingReport(a,score){var cs=(a.criteria||[]).map(function(x){return '<div class="criterion-row"><span>'+esc(x.name)+'</span><b>'+Number(x.band).toFixed(1)+'</b><small>'+esc(x.evidence||"")+'</small></div>';}).join("");app.innerHTML='<section class="assessment-hero"><div><span class="eyebrow">SPEAKING FEEDBACK · UNOFFICIAL</span><h1>Your response, reviewed.</h1><p>Feedback is based on your recording.</p></div><div class="assessment-band"><span>ESTIMATED BAND</span><b>'+score.toFixed(1)+'</b></div></section><div class="surface assessment-section"><span class="eyebrow">FOUR IELTS CRITERIA</span><div class="criteria-list">'+cs+'</div><p>'+esc(a.summary||"")+'</p>'+(a.transcript?'<h3>Transcript</h3><p>'+esc(a.transcript)+'</p>':"")+'<button class="btn btn-primary" data-page="results">My results →</button></div>';}
function generatePlanDays(target,dateStr,minutes){
  var days=Math.min(365,Math.max(1,Math.ceil((new Date(dateStr+"T00:00:00")-new Date())/86400000)));
  var bank=[["Listening","Section 1 · form completion",15],["Reading","Passage 1 · headings + True/False/Not Given",20],["Writing","Task 1 · chart description",20],["Speaking","Part 1 · interview questions",10],["Listening","Section 3 · discussion + planning",20],["Reading","Passage 2 · matching information",20],["Writing","Task 2 · essay plan + introduction",15],["Speaking","Part 2 · cue card + recording",15],["Vocabulary","Review due words + add 5 new words",10],["Listening","Section 4 · lecture notes",20],["Reading","Passage 3 · summary completion",20],["Writing","Task 2 · full essay",40],["Speaking","Part 3 · follow-up discussion",15],["Listening","Full mock · 40 questions",40],["Reading","Full mock · 40 questions",60]];
  var wk=["Listening","Reading","Writing","Speaking"].map(function(sk){var a=latest(sk);return {skill:sk,band:a?Number(a.estimatedBand):null};}).filter(function(x){return x.band!==null;}).sort(function(a,b){return a.band-b.band;});
  var weak=wk.length?wk[0].skill:null,planDays=[];
  for(var i=0;i<days;i++){
    var seq=[],off=(i*3)%bank.length;
    for(var k=0;k<bank.length;k++)seq.push(bank[(off+k)%bank.length]);
    if(weak&&i%2===0){for(var w=0;w<seq.length;w++){if(seq[w][0]===weak){seq.unshift(seq.splice(w,1)[0]);break;}}}
    var blocks=[],rem=minutes;
    for(var q=0;q<seq.length&&rem>0;q++){var bl=seq[q];if(bl[2]<=rem){blocks.push({skill:bl[0],task:bl[1],duration:bl[2]});rem-=bl[2];}else if(rem>=10){blocks.push({skill:bl[0],task:bl[1]+" (focused)",duration:rem});rem=0;}}
    if(rem>0&&blocks.length)blocks[blocks.length-1].duration+=rem;
    if(!blocks.length)blocks.push({skill:"Vocabulary",task:"Review due words",duration:minutes});
    planDays.push({date:new Date(Date.now()+i*86400000).toISOString().slice(0,10),skill:blocks[0].skill,task:blocks.map(function(b){return b.task;}).join(" + "),duration:minutes,blocks:blocks,done:false});
  }
  S.plan={target:target,date:dateStr,minutes:minutes,days:planDays};
  S.profile=S.profile||{};S.profile.target=target;S.profile.date=dateStr;S.profile.minutes=minutes;
  save();
}
function plan(){
  var prof=S.profile||{};
  var p=S.plan||{target:"",date:"",days:[]};
  if(!p.target&&prof.target)p.target=prof.target;
  if(!p.date&&prof.date)p.date=prof.date;
  if(!p.minutes&&prof.minutes)p.minutes=prof.minutes;
  // Auto-generate immediately from unified profile goal (no empty dead-end loop)
  if(!p.days.length&&p.date&&p.target&&!sessionStorage.getItem('fp.planAuto')){
    try{sessionStorage.setItem('fp.planAuto','1');}catch(e){}
    generatePlanDays(p.target,p.date,p.minutes||prof.minutes||60);
    p=S.plan;
  }
  var daysLeft = p.date ? Math.max(0, Math.ceil((new Date(p.date+"T00:00:00")-new Date())/86400000)) : 0;
  var skills=["Listening","Reading","Writing","Speaking"];
  var latestBySkill = skills.map(function(sk){var a=latest(sk);return {skill:sk,band:a?Number(a.estimatedBand):null};});
  var weakest = latestBySkill.filter(function(x){return x.band!==null;}).sort(function(a,b){return a.band-b.band;})[0];
  var daysHtml = (p.days||[]).map(function(d,i){var bl=d.blocks?d.blocks.map(function(b){return '<span class="plan-block">'+esc(b.skill)+' · '+esc(b.task)+' · '+fmtMin(b.duration)+'</span>';}).join(""):esc(d.task);return '<div class="plan-day'+(d.done?" done":"")+'"><div><b>'+t('hub.day')+' '+(i+1)+'</b><small>'+esc(d.date)+'</small></div><div><b>'+(d.blocks?fmtMin(d.duration)+' '+t('hub.total'):esc(d.skill))+'</b><small>'+bl+'</small></div><button data-action="plan-done" data-index="'+i+'" aria-label="'+esc(t('plan.completed'))+'">✓</button></div>';}).join("");
  app.innerHTML=heading(t('plan.kicker'),t('plan.title'),t('plan.subtitle'))+'<div class="plan-card"><div class="form-grid"><label>'+t('plan.targetScore')+'<select id="planTarget">'+["5.5","6.0","6.5","7.0","7.5","8.0","8.5","9.0"].map(function(x){return '<option '+(p.target===x?"selected":"")+'>'+x+'</option>';}).join("")+'</select></label><label>'+t('plan.examDate')+'<input id="planDate" type="date" value="'+esc(p.date)+'"></label><label>'+t('profileV2.daily')+'<select id="planMinutes">'+[20,30,45,60,90,120,150,180].map(function(x){return '<option value="'+x+'" '+(((p.minutes||prof.minutes||60)===x)?"selected":"")+'>'+fmtMin(x)+'</option>';}).join("")+'</select></label></div><div style="margin-top:14px">'+(p.date?'<span class="badge accent">'+daysLeft+' '+t('plan.daysLeft')+'</span> ':'')+(weakest?t('plan.weakSkill')+': <b>'+weakest.skill+'</b> ('+Number(weakest.band).toFixed(1)+')':'')+'</div><button class="btn btn-primary" data-action="generate-plan">'+t('plan.generatePlan')+'</button>'+(daysHtml?'<h3 style="margin:18px 0 10px;font-size:16px">'+esc(t('plan.scheduleTitle')||L("Your day-by-day schedule","Ваш план по дням","Kunlik rejangiz"))+'</h3><div class="plan-days">'+daysHtml+'</div>':'<p class="fine-print">'+t('plan.setGoal')+'</p>')+'</div>';
}
function vocab(){
  var now=Date.now(), due=S.vocab.filter(function(w){return w.nextReview<=now;});
  var srsBtns='<button class="srs-btn srs-again" data-action="vocab-rate" data-grade="0">'+t('hub.again')+'</button>'
    +'<button class="srs-btn srs-hard" data-action="vocab-rate" data-grade="1">'+t('hub.hard')+'</button>'
    +'<button class="srs-btn srs-good" data-action="vocab-rate" data-grade="2">'+t('hub.good')+'</button>'
    +'<button class="srs-btn srs-easy" data-action="vocab-rate" data-grade="3">'+t('hub.easy')+'</button>';
  var cards=S.vocab.map(function(w){var overdue=w.nextReview<=now;var meta=w.interval?Math.round(w.interval)+t("misc.days")+" · ease "+(Number(w.ease)||2.2).toFixed(1):t("misc.newWord");return '<div class="vocab-card"><div class="vocab-word">'+esc(w.word)+' <button class="speak-btn" data-action="vocab-speak" data-id="'+w.id+'" title="'+t('misc.listen')+'" aria-label="'+t('misc.listen')+'">\u25b6</button></div><div class="vocab-translate">'+esc(w.translation||"")+'</div>'+(w.example?'<div class="vocab-example">'+esc(w.example)+'</div>':"")+'<div class="vocab-meta">'+meta+(overdue?" · "+t("misc.dueNow"):"")+'</div><div class="vocab-ratings">'+srsBtns.replace(/data-action="vocab-rate"/g,'data-action="vocab-rate" data-id="'+w.id+'"')+'</div><div class="vocab-actions"><button data-action="vocab-delete" data-id="'+w.id+'" class="btn btn-outline btn-sm">'+t('vocab.deleteWord')+'</button></div></div>';}).join("");
  app.innerHTML=heading(t('vocab.kicker'),t('vocab.title'),t('vocab.subtitle'),'<span class="due-pill">'+due.length+' '+L('due today','к повторению','takrorlashga')+'</span>')+'<div class="vocab-add-form"><label class="vocab-add-field"><input id="vocabWord" placeholder="'+L("Word","Слово","So‘z")+'"></label><label class="vocab-add-field"><input id="vocabTrans" placeholder="'+L("Translation","Перевод","Tarjima")+'"></label><label class="vocab-add-field"><input id="vocabEx" placeholder="'+L("Example","Пример","Misol")+'"></label><button class="btn btn-primary" data-action="vocab-add">'+t('vocab.saveWord')+'</button></div><div class="vocab-grid">'+(S.vocab.length?cards:'<div class="empty-box">'+t('vocab.noWords')+'</div>')+'</div><div style="margin-top:14px"><span class="badge">'+S.vocab.length+' words</span><span class="badge accent">'+due.length+' due</span></div>';
}
var GAME_WORDS=[
  {w:"meticulous",ru:"тщательный",uz:"puxta",d:"showing great attention to detail",x:["reluctant","spacious","temporary"]},
  {w:"abundant",ru:"обильный",uz:"mo‘l",d:"existing in large quantities",x:["scarce","fragile","willing"]},
  {w:"reluctant",ru:"неохотный",uz:"istamaydigan",d:"unwilling to do something",x:["eager","careless","polite"]},
  {w:"feasible",ru:"осуществимый",uz:"amalga oshirsa bo‘ladigan",d:"possible to do successfully",x:["expensive","forbidden","sudden"]},
  {w:"tedious",ru:"утомительный, нудный",uz:"zerikarli",d:"boring because it lasts too long",x:["thrilling","simple","noisy"]},
  {w:"vivid",ru:"яркий, живой",uz:"yorqin",d:"producing clear, strong images in the mind",x:["faint","ancient","formal"]},
  {w:"sustainable",ru:"устойчивый, экологичный",uz:"barqaror",d:"able to continue without damaging resources",x:["temporary","costly","popular"]},
  {w:"obsolete",ru:"устаревший",uz:"eskirgan",d:"no longer used because something newer exists",x:["essential","modern","portable"]},
  {w:"concise",ru:"краткий, ёмкий",uz:"lo‘nda",d:"giving information clearly in few words",x:["lengthy","vague","friendly"]},
  {w:"resilient",ru:"стойкий",uz:"bardoshli",d:"able to recover quickly from difficulty",x:["fragile","stubborn","silent"]},
  {w:"ambiguous",ru:"неоднозначный",uz:"ikki ma’noli",d:"having more than one possible meaning",x:["obvious","precise","honest"]},
  {w:"innovative",ru:"новаторский",uz:"innovatsion",d:"introducing new and original ideas",x:["traditional","expensive","cautious"]},
  {w:"inevitable",ru:"неизбежный",uz:"muqarrar",d:"certain to happen",x:["optional","unlikely","harmful"]},
  {w:"substantial",ru:"значительный",uz:"salmoqli",d:"large in amount or importance",x:["minor","hollow","recent"]},
  {w:"alleviate",ru:"облегчать, смягчать",uz:"yengillashtirmoq",d:"to make a problem less severe",x:["worsen","ignore","measure"]},
  {w:"detrimental",ru:"вредный",uz:"zararli",d:"causing harm",x:["helpful","neutral","distant"]},
  {w:"prevalent",ru:"распространённый",uz:"keng tarqalgan",d:"very common in a place or at a time",x:["rare","hidden","expired"]},
  {w:"scarce",ru:"дефицитный",uz:"taqchil",d:"not available in large enough amounts",x:["plentiful","shared","cheap"]},
  {w:"fluctuate",ru:"колебаться",uz:"o‘zgarib turmoq",d:"to rise and fall many times",x:["remain","decline","double"]},
  {w:"allocate",ru:"выделять, распределять",uz:"ajratmoq",d:"to give money or time to a particular purpose",x:["waste","borrow","delay"]},
  {w:"deteriorate",ru:"ухудшаться",uz:"yomonlashmoq",d:"to become worse",x:["recover","expand","settle"]},
  {w:"compelling",ru:"убедительный",uz:"ishonarli",d:"making you believe something is true",x:["weak","lengthy","casual"]},
  {w:"curb",ru:"сдерживать",uz:"jilovlamoq",d:"to control or limit something harmful",x:["encourage","observe","repeat"]},
  {w:"discrepancy",ru:"расхождение",uz:"tafovut",d:"a difference between things that should match",x:["agreement","summary","schedule"]}
];
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),x=a[i];a[i]=a[j];a[j]=x;}return a;}
function gameHud(label,extra){
  return '<div class="game-hud"><div><span class="eyebrow">'+label+'</span><b id="gameClock">'+clock(game.left)+'</b></div><button class="back-link" data-action="back-games">← All games</button></div>'+(extra||"");
}
function startRunner(){
  clearInterval(gameTick);
  game={mode:"runner",left:60,score:0,i:0,locked:false,order:shuffle(GAME_WORDS.slice()).slice(0,10),correct:0,opts:[]};
  gameTick=setInterval(function(){
    if(!game||game.mode!=="runner")return;
    game.left=Math.max(0,game.left-1);
    var el=document.getElementById("gameClock");if(el)el.textContent=clock(game.left);
    if(game.left===0)endRunner();
  },1000);
  runner();
}
function runner(){
  if(!game||game.mode!=="runner")return;
  var q=game.order[game.i];
  game.opts=shuffle([q.w].concat(q.x));
  game.correct=game.opts.indexOf(q.w);
  app.innerHTML=heading("IELTS GAMES","Word sprint.","Choose the word that matches the definition before the clock runs out.")
    +'<div class="game-stage"><div class="surface game-panel">'
    +gameHud("READING SPEED")
    +'<div class="game-meta"><span>Word '+(game.i+1)+' / '+game.order.length+'</span><span>Score '+game.score+'</span></div>'
    +'<div class="game-def">'+esc(q.d)+'</div>'
    +'<div class="game-options">'+game.opts.map(function(o,i){return '<button class="game-option" data-action="runner-answer" data-index="'+i+'">'+esc(o)+'</button>';}).join("")+'</div>'
    +'<div class="game-hint">Read carefully. A wrong answer does not stop the clock.</div>'
    +'</div></div>';
}
function runnerAnswer(i){
  if(!game||game.mode!=="runner"||game.locked)return;
  game.locked=true;
  var els=document.querySelectorAll(".game-option"),ok=i===game.correct;
  if(ok){game.score++;els[i].classList.add("correct");} else {els[i].classList.add("wrong");if(els[game.correct])els[game.correct].classList.add("correct");}
  setTimeout(function(){
    if(!game||game.mode!=="runner")return;
    game.locked=false;
    if(game.i>=game.order.length-1){endRunner();return;}
    game.i++;runner();
  },ok?350:650);
}
function endRunner(){
  clearInterval(gameTick);
  if(!game)return;
  var score=game.score,total=game.order.length;game=null;
  app.innerHTML=heading("IELTS GAMES","Round complete.","Fast reading and precise vocabulary come from short, regular rounds.")
    +'<div class="game-stage"><div class="surface game-panel game-finish"><span class="eyebrow">WORD SPRINT</span><b>'+score+' / '+total+'</b><p>'+(score>=8?"Excellent speed and accuracy.":score>=5?"Solid round. Review the words you missed.":"Good start — slow down and read each definition closely.")+'</p><div class="game-actions"><button class="btn btn-primary" data-action="game-runner">Play again</button><button class="btn btn-outline" data-action="back-games">All games</button></div></div></div>';
}
function startSpeak(){
  clearInterval(gameTick);
  var pool=(C.speakingPart1||[]).reduce(function(acc,set){return acc.concat(set.slice(1));},[]);
  if(!pool.length)pool=["What do you enjoy doing at the weekend?","Describe a place you like to visit.","How do you usually relax?"];
  game={mode:"speak",left:45,q:pool[Math.floor(Math.random()*pool.length)],round:1};
  gameTick=setInterval(function(){
    if(!game||game.mode!=="speak")return;
    game.left=Math.max(0,game.left-1);
    var el=document.getElementById("gameClock");if(el)el.textContent=clock(game.left);
    if(game.left===0)endSpeak();
  },1000);
  speakOrDie();
}
function speakOrDie(){
  if(!game||game.mode!=="speak")return;
  app.innerHTML=heading("IELTS GAMES","Speak or die.","One question, 45 seconds. Keep talking until the timer stops — no notes.")
    +'<div class="game-stage"><div class="surface game-panel">'
    +gameHud("QUICK SPEAKING DRILL")
    +'<div class="game-question">'+esc(game.q)+'</div>'
    +'<div class="game-rules"><span>PART 1 STYLE</span><span>45 SECONDS</span><span>NO PREPARATION</span></div>'
    +'<p class="game-copy">Answer in full sentences. Give a reason and a short example.</p>'
    +'<div class="game-actions"><button class="btn btn-outline" data-action="game-speak">New question</button></div>'
    +'</div></div>';
}
function endSpeak(){
  clearInterval(gameTick);
  app.innerHTML=heading("IELTS GAMES","Time is up.","The drill ends when the clock reaches zero. Start again whenever you are ready.")
    +'<div class="game-stage"><div class="surface game-panel game-finish"><span class="eyebrow">SPEAK OR DIE</span><b>45s complete</b><p>Did you keep speaking for the whole minute? Start another question and aim for a fuller answer.</p><div class="game-actions"><button class="btn btn-primary" data-action="game-speak">Another question</button><button class="btn btn-outline" data-action="back-games">All games</button></div></div></div>';
}
function startChallenge(){
  clearInterval(gameTick);
  var cues=C.speakingCues||[],cue=cues[Math.floor(Math.random()*cues.length)];
  game={mode:"challenge",cue:cue,phase:"idle",left:60};
  challenge();
}
function challengePhase(phase){
  if(!game||game.mode!=="challenge")return;
  game.phase=phase;
  game.left=phase==="prep"?60:120;
  clearInterval(gameTick);
  gameTick=setInterval(function(){
    if(!game||game.mode!=="challenge")return;
    game.left=Math.max(0,game.left-1);
    var el=document.getElementById("challengeClock");if(el){el.textContent=clock(game.left);el.className=game.left<=10?"danger":"";}
    if(game.left===0){clearInterval(gameTick);game.phase=game.phase==="prep"?"ready":"done";challenge();}
  },1000);
  challenge();
}
function challenge(){
  var c=game.cue;
  app.innerHTML=heading("IELTS GAMES","Speaking challenge.","One cue card, one minute to prepare, two minutes to speak. No second takes.")
    +'<div class="game-stage"><div class="surface game-panel">'
    +'<div class="game-hud"><div><span class="eyebrow">PART 2 CHALLENGE</span><b id="challengeClock">'+clock(game.left)+'</b></div><button class="back-link" data-action="back-games">← All games</button></div>'
    +'<div class="game-cue"><span class="eyebrow">CUE CARD</span><h2>'+esc(c.title)+'</h2><p>'+esc(c.intro)+'</p><div class="game-points">'+c.points.map(function(x,i){return '<div><span>0'+(i+1)+'</span>'+esc(x)+'</div>';}).join("")+'</div></div>'
    +'<p class="game-copy">'+(game.phase==="idle"?"Start with one minute of preparation, then speak for up to two minutes.":game.phase==="prep"?"Preparation time. Make brief notes, not a script.":game.phase==="speak"?"Speak now. Develop each point and add a short example.":"Time is up. Notice which points you covered and which you skipped.")+'</p>'
    +'<div class="game-actions"><button class="btn btn-outline" data-action="challenge-prep">'+ (game.phase==="prep"?"Restart 1 min prep":"Start 1 min prep")+'</button><button class="btn btn-primary" data-action="challenge-speak">Start 2 min speak</button><button class="btn btn-outline" data-action="challenge-new">New card</button></div>'
    +'</div></div>';
}
var NY_TREE=['⭐','🎄','🎁','🔔','🕯','🍬','🍭','❄','✦','🎉'];
var NY_WORDS=[
  {w:"festive",d:"relating to a celebration or festival",x:["dull","sad","ordinary"]},
  {w:"celebration",d:"the act of celebrating an important event",x:["mourning","silence","boredom"]},
  {w:"resolution",d:"a firm decision to do or not do something",x:["confusion","doubt","hesitation"]},
  {w:"midnight",d:"twelve o'clock at night",x:["noon","sunset","dawn"]},
  {w:"fireworks",d:"explosive devices used for display at celebrations",x:["candles","flowers","cards"]},
  {w:"gathering",d:"a meeting or social event",x:["isolation","solitude","separation"]},
  {w:"tradition",d:"a custom passed down through generations",x:["invention","novelty","change"]},
  {w:"countdown",d:"counting backwards to an event",x:["countup","delay","pause"]},
  {w:"ornament",d:"an object used to make something look attractive",x:["tool","weapon","waste"]},
  {w:"sparkle",d:"to shine with bright flashes of light",x:["dim","dull","fade"]}
];
var COLLOCATIONS=[
  {p:"___ progress",a:"make",o:["do","take","have","make"]},
  {p:"___ a break",a:"take",o:["make","do","have","take"]},
  {p:"___ homework",a:"do",o:["make","take","do","have"]},
  {p:"___ a presentation",a:"give",o:["make","do","take","give"]},
  {p:"___ dinner",a:"have",o:["make","do","take","have"]}
];
function startNYTree(){
  clearInterval(gameTick);
  game={mode:"nytree",left:90,score:0,i:0,locked:false,order:nyTreeOrder(),tree:[]};
  gameTick=setInterval(function(){
    if(!game||game.mode!=="nytree")return;
    game.left=Math.max(0,game.left-1);
    var el=document.getElementById("gameClock");if(el)el.textContent=clock(game.left);
    if(game.left===0)endNYTree();
  },1000);
  nytreeRound();
}
function nytreeRound(){
  if(!game||game.mode!=="nytree")return;
  var q=game.order[game.i];
  game.opts=shuffle([q.w].concat(q.x));
  game.correct=game.opts.indexOf(q.w);
  var ornaments=game.tree.map(function(o){return '<span class="ny-orn">'+o+'</span>';}).join("");
  app.innerHTML=heading("NEW YEAR WORD TREE","Learn IELTS vocabulary and decorate the New Year tree.","Each correct answer adds an ornament to your tree.")
    +'<div class="game-stage"><div class="surface game-panel nytree-panel">'
    +gameHud("WORD TREE")
    +'<div class="nytree"><div class="nytree-top">'+ornaments+'</div><div class="nytree-trunk">🪵</div></div>'
    +'<div class="game-meta"><span>Word '+(game.i+1)+' / '+game.order.length+'</span><span>Score '+game.score+'</span></div>'
    +'<div class="game-def">'+esc(q.d)+'</div>'
    +'<div class="game-options">'+game.opts.map(function(o,i){return '<button class="game-option" data-action="nytree-answer" data-index="'+i+'">'+esc(o)+'</button>';}).join("")+'</div>'
    +'<div class="game-hint">Choose the word that matches the definition.</div>'
    +'</div></div>';
}
function nytreeAnswer(i){
  if(!game||game.mode!=="nytree"||game.locked)return;
  game.locked=true;
  var els=document.querySelectorAll(".game-option"),ok=i===game.correct;
  if(ok){game.score++;game.tree.push(NY_TREE[game.tree.length%NY_TREE.length]);els[i].classList.add("correct");}
  else {els[i].classList.add("wrong");if(els[game.correct])els[game.correct].classList.add("correct");}
  setTimeout(function(){
    if(!game||game.mode!=="nytree")return;
    game.locked=false;
    if(game.i>=game.order.length-1){endNYTree();return;}
    game.i++;nytreeRound();
  },ok?350:650);
}
function endNYTree(){
  clearInterval(gameTick);
  if(!game)return;
  var score=game.score,total=game.order.length;game=null;
  var ornaments=(game.tree||[]).map(function(o){return '<span class="ny-orn">'+o+'</span>';}).join("");
  app.innerHTML=heading("NEW YEAR WORD TREE","Tree decorated!","Your New Year vocabulary tree is complete.")
    +'<div class="game-stage"><div class="surface game-panel game-finish nytree-finish">'
    +'<div class="nytree"><div class="nytree-top">'+ornaments+'</div><div class="nytree-trunk">🪵</div></div>'
    +'<span class="eyebrow">WORD TREE</span><b>'+score+' / '+total+'</b>'
    +'<p>'+(score>=8?"Wonderful! Your tree sparkles — excellent vocabulary.":score>=5?"Nice work. A few more words and the tree will shine.":"Good start — play again to grow a fuller tree.")+'</p>'
    +'<div class="game-actions"><button class="btn btn-primary" data-action="game-nytree">Decorate again</button><button class="btn btn-outline" data-action="back-games">All games</button></div>'
    +'</div></div>';
}
function dueVocabRounds(){
  var due=(S.vocab||[]).filter(function(w){return (w.nextReview||0)<=Date.now();});
  if(!due.length)return [];
  var pool=(S.vocab||[]).map(function(w){return w.word;});
  return due.map(function(w){
    var ex=String(w.example||""),phrase;
    var ix=w.word?ex.toLowerCase().indexOf(String(w.word).toLowerCase()):-1;
    if(ix>=0)phrase=ex.slice(0,ix)+"___"+ex.slice(ix+String(w.word).length);
    else phrase='"'+(w.translation||w.word)+'" \u2192 ___';
    var others=shuffle(pool.filter(function(x){return x!==w.word;})).slice(0,3);
    var fb=["make","take","do","have"];var fi=0;
    while(others.length<3){var cand=fb[fi++%fb.length];if(cand!==w.word&&others.indexOf(cand)<0)others.push(cand);}
    return {p:phrase,a:w.word,o:shuffle([w.word].concat(others))};
  });
}
function collocOrder(){
  var custom=dueVocabRounds();
  return custom.length?custom.concat(shuffle(COLLOCATIONS.slice())):shuffle(COLLOCATIONS.slice());
}
function nyTreeOrder(){
  var due=(S.vocab||[]).filter(function(w){return (w.nextReview||0)<=Date.now();});
  if(!due.length)return shuffle(NY_WORDS.slice());
  var all=(S.vocab||[]).map(function(w){return w.word;});
  var custom=due.map(function(w){
    var xs=shuffle(all.filter(function(x){return x!==w.word;})).slice(0,3);
    while(xs.length<3)xs.push("serene");
    return {w:w.word,x:xs};
  });
  return shuffle(custom).concat(shuffle(NY_WORDS.slice()).slice(0,6));
}
function startColloc(){
  clearInterval(gameTick);
  game={mode:"colloc",left:90,score:0,i:0,locked:false,order:collocOrder()};
  gameTick=setInterval(function(){
    if(!game||game.mode!=="colloc")return;
    game.left=Math.max(0,game.left-1);
    var el=document.getElementById("gameClock");if(el)el.textContent=clock(game.left);
    if(game.left===0)endColloc();
  },1000);
  collocRound();
}
function collocRound(){
  if(!game||game.mode!=="colloc")return;
  var q=game.order[game.i];
  game.opts=shuffle(q.o.slice());
  game.correct=game.opts.indexOf(q.a);
  app.innerHTML=heading("COLLOCATIONS","Pick the word that completes the phrase.","Natural word partnerships sound more fluent and score higher.")
    +'<div class="game-stage"><div class="surface game-panel">'
    +gameHud("COLLOCATIONS")
    +'<div class="game-meta"><span>Phrase '+(game.i+1)+' / '+game.order.length+'</span><span>Score '+game.score+'</span></div>'
    +'<div class="game-def" style="font-size:26px">'+esc(q.p).replace("___",'<b style="color:var(--accent)">___</b>')+'</div>'
    +'<div class="game-options">'+game.opts.map(function(o,i){return '<button class="game-option" data-action="colloc-answer" data-index="'+i+'">'+esc(o)+'</button>';}).join("")+'</div>'
    +'<div class="game-hint">Choose the word that naturally completes the phrase.</div>'
    +'</div></div>';
}
function collocAnswer(i){
  if(!game||game.mode!=="colloc"||game.locked)return;
  game.locked=true;
  var els=document.querySelectorAll(".game-option"),ok=i===game.correct;
  if(ok){game.score++;els[i].classList.add("correct");}
  else {els[i].classList.add("wrong");if(els[game.correct])els[game.correct].classList.add("correct");}
  setTimeout(function(){
    if(!game||game.mode!=="colloc")return;
    game.locked=false;
    if(game.i>=game.order.length-1){endColloc();return;}
    game.i++;collocRound();
  },ok?350:650);
}
function endColloc(){
  clearInterval(gameTick);
  if(!game)return;
  var score=game.score,total=game.order.length;game=null;
  app.innerHTML=heading("COLLOCATIONS","Round complete.","Natural collocations make your English sound fluent.")
    +'<div class="game-stage"><div class="surface game-panel game-finish">'
    +'<span class="eyebrow">COLLOCATIONS</span><b>'+score+' / '+total+'</b>'
    +'<p>'+(score>=5?"Great feel for natural English.":score>=3?"Good start — review the phrases above.":"Keep practising; collocations come with repetition.")+'</p>'
    +'<div class="game-actions"><button class="btn btn-primary" data-action="game-colloc">Play again</button><button class="btn btn-outline" data-action="back-games">All games</button></div>'
    +'</div></div>';
}
function nySeason(){var d=new Date();return d.getMonth()===11||(d.getMonth()===0&&d.getDate()<=14);}
function games(){
  app.innerHTML=heading(t('games.kicker'),t('games.title'),t('games.subtitle'))+'<div class="games-grid"><div class="game-card game-hero"><h3>'+L("Blitz","Блиц","Blits")+'</h3><p>'+L("60 seconds, one question: is the sentence right or wrong? Challenge a friend with a link.","60 секунд и один вопрос: предложение верное или с ошибкой? Вызовите друга по ссылке.","60 soniya va bitta savol: gap to‘g‘rimi yoki xatomi? Do‘stingizni havola orqali chaqiring.")+'</p><button class="btn btn-dark" data-page="blitz">'+L("Play","Играть","O‘ynash")+'</button></div><div class="game-card"><h3>IELTS Runner</h3><p>'+L("Reading speed game — spot the correct word before time runs out.","Игра на скорость: найдите нужное слово, пока не вышло время.","Tezlik o‘yini: vaqt tugaguncha to‘g‘ri so‘zni toping.")+'</p><button class="btn btn-primary" data-action="game-runner">'+L("Play","Играть","O‘ynash")+'</button></div><div class="game-card"><h3>Speak or Die</h3><p>'+L("Quick speaking drills on a timer.","Быстрые ответы вслух на время.","Vaqtga og‘zaki javoblar.")+'</p><button class="btn btn-primary" data-action="game-speak">'+L("Play","Играть","O‘ynash")+'</button></div><div class="game-card"><h3>Speaking Challenge</h3><p>'+L("Answer cue-card questions under pressure.","Ответ по карточке Part 2 с таймером.","Part 2 kartochkasi bo‘yicha taymerli javob.")+'</p><button class="btn btn-primary" data-action="game-challenge">'+L("Play","Играть","O‘ynash")+'</button></div>'+(nySeason()?'<div class="game-card ny-card"><h3 style="color:#b45309">✦ New Year Word Tree</h3><p>'+L("Educational New Year game — learn vocabulary and decorate the tree.","Новогодняя игра — учите слова и украшайте ёлку.","Yangi yil o‘yini — so‘z o‘rganing va daraxtni bezang.")+'</p><button class="btn btn-primary" data-action="game-nytree">'+L("Play","Играть","O‘ynash")+'</button></div>':'')+'<div class="game-card"><h3>Collocations</h3><p>'+L("Complete phrases with the word that fits best.","Подберите слово, которое сочетается с фразой.","Iboraga mos so‘zni tanlang.")+'</p><button class="btn btn-primary" data-action="game-colloc">'+L("Play","Играть","O‘ynash")+'</button></div></div>';
}
function tools(){
  var num=function(id,label,max,step){return '<label>'+label+'<input id="'+id+'" type="number" inputmode="decimal" min="0" max="'+max+'" step="'+step+'"></label>';};
  var right=L("correct of 40","верных из 40","40 dan to‘g‘ri"),calc=L("Calculate","Посчитать","Hisoblash");
  app.innerHTML=heading(t('tools.kicker'),t('tools.title'),t('tools.subtitle'))+'<div class="tools-grid"><div class="tool-card"><h3>'+L("Overall band","Общий балл","Umumiy ball")+'</h3><p>'+L("Correct answers for Listening and Reading, bands for Writing and Speaking.","Верные ответы для Listening и Reading, баллы для Writing и Speaking.","Listening va Reading uchun to‘g‘ri javoblar, Writing va Speaking uchun ball.")+'</p><div class="calc-row">'+num("calcL","Listening, "+right,40,1)+num("calcR","Reading, "+right,40,1)+'</div><div class="calc-row">'+num("calcW","Writing 0–9",9,.5)+num("calcS","Speaking 0–9",9,.5)+'</div><button class="btn btn-primary" data-action="calc-band">'+calc+'</button><div class="calc-result" id="calcResult" aria-live="polite"></div></div>'
    +'<div class="tool-card"><h3>Listening</h3><p>'+L("Band from correct answers.","Балл по числу верных ответов.","To‘g‘ri javoblar bo‘yicha ball.")+'</p><div class="calc-row">'+num("calcListening",right,40,1)+'</div><button class="btn btn-primary" data-action="calc-listening">'+calc+'</button><div class="calc-result" id="calcListeningResult" aria-live="polite"></div></div>'
    +'<div class="tool-card"><h3>Academic Reading</h3><p>'+L("Band from correct answers.","Балл по числу верных ответов.","To‘g‘ri javoblar bo‘yicha ball.")+'</p><div class="calc-row">'+num("calcReading",right,40,1)+'</div><button class="btn btn-primary" data-action="calc-reading">'+calc+'</button><div class="calc-result" id="calcReadingResult" aria-live="polite"></div></div></div><p class="fine-print">'+L("Conversion differs slightly between test versions.","Перевод в баллы немного отличается между вариантами теста.","Ballga o‘tkazish test variantlariga qarab biroz farq qiladi.")+'</p>';
}
function overallBand(){
  var skills=["Listening","Reading","Writing","Speaking"],vals=skills.map(function(sk){var x=latest(sk);return x?Number(x.estimatedBand):null;});
  var known=vals.map(function(v){return v!==null&&v!==undefined;});
  if(!known.every(Boolean))return null;
  var avg=vals.reduce(function(a,b){return a+b;},0)/4;
  return Math.round(avg*2)/2;
}
function provisionalBand(){
  var skills=["Listening","Reading","Writing","Speaking"],vals=skills.map(function(sk){var x=latest(sk);return x?Number(x.estimatedBand):null;}).filter(function(v){return v!==null&&v!==undefined&&isFinite(Number(v));});
  if(vals.length<2)return null;
  var avg=vals.reduce(function(a,b){return a+b;},0)/vals.length;
  return Math.round(avg*2)/2;
}
function certName(){return (S.profile&&S.profile.name)||"IELTS Learner";}
function certBandText(v){return v===null||v===undefined||v===""||isNaN(Number(v))?"\u2014":Number(v).toFixed(1);}
function certAttemptsCount(){return (S.attempts||[]).length;}
function certDateStr(){var d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");}
function certScore(ob){if(ob===null||ob===undefined)return "\u2014";var n=Number(ob);if(!isFinite(n))return "\u2014";return String(Math.round(n*2)/2).replace(/\.0$/,"");}
function certHTML(){
  if(!S.attempts.some(function(a){return bandOf(a)!==null;}))return "";
  var ob=overallBand();
  var pb=ob===null?provisionalBand():null;
  var displayBand=ob!==null?ob:pb;
  var skills=["Listening","Reading","Writing","Speaking"];
  var chips=skills.map(function(sk){var x=latest(sk);return '<div class="cert-skill"><span>'+sk+'</span><b>'+certBandText(x?x.estimatedBand:null)+'</b></div>';}).join("");
  var bandTxt=certBandText(displayBand);
  var scoreTxt=certScore(displayBand);
  var attempts=certAttemptsCount();
  var hasBand=ob!==null&&ob!==undefined;
  var hasProvisional=!hasBand&&pb!==null&&pb!==undefined;
  var photoHtml="";
  var ph=(S.profile&&S.profile.photo)||"";
  if(ph)photoHtml='<img class="cert-photo" src="'+ph+'" alt="Candidate photo">';
  else photoHtml='<div class="cert-photo-empty">'+esc((certName()||"F").charAt(0).toUpperCase())+'</div>';
  return '<section class="cert-trf" id="certCard" aria-label="Alioth IELTS mock certificate">'
    +'<div class="cert-trf-top"><div class="cert-trf-brand"><img class="cert-logo-sm" src="assets/alioth-logo.png" alt=""><div><b>Alioth</b><small>IELTS MOCK TEST \u00b7 by selvaro</small></div></div>'
    +'<div class="cert-trf-title"><h2>'+L("Practice report","Отчёт о практике","Mashq hisoboti")+'</h2><span>'+L("Not an official IELTS result","Не официальный результат IELTS","Rasmiy IELTS natijasi emas")+'</span></div>'
    +'<div class="cert-trf-mark"><span class="cert-mark-big">MOCK</span><small>Practice only</small></div></div>'
    +'<div class="cert-trf-body"><div class="cert-trf-photo">'+photoHtml+'</div>'
    +'<div class="cert-trf-fields"><div class="cert-field"><span>Candidate name</span><b>'+esc(certName())+'</b></div>'
    +'<div class="cert-field"><span>Test type</span><b>Alioth IELTS Mock (Academic)</b></div>'
    +'<div class="cert-field cert-field-wide"><span>Certificate date</span><b>'+esc(certDateStr())+'</b></div></div>'
    +'<div class="cert-trf-overall"><small>'+(hasProvisional?L("Provisional Overall Band","Предварительный общий балл","Dastlabki umumiy ball"):L("Overall Band Score · preliminary","Общий балл · предварительная оценка","Umumiy ball · dastlabki baho"))+'</small><b>'+bandTxt+'</b>'+(hasProvisional?'<span class="cert-prov">'+L("after 2+ mocks","после 2+ моков","2+ mockdan keyin")+'</span>':"")+'</div></div>'
    +'<div class="cert-trf-scores">'+chips+'</div>'
    +'<div class="cert-trf-foot"><p class="cert-trf-note">This is a <b>practice</b> certificate from Alioth mock tests. It is <b>not</b> an official IELTS result and cannot be used for university or visa applications. Official IELTS results are issued by IELTS partners (British Council / IDP / Cambridge).</p>'
    +'<div class="cert-trf-meta"><span>Attempts completed: <b>'+attempts+'</b></span><span>Overall: <b>'+scoreTxt+'</b></span><span>Issued: '+esc(certDateStr())+'</span></div>'
    +(hasBand?'<p class="cert-trf-ready">Band ready \u2014 share it with friends or print it as PDF.</p>':hasProvisional?'<p class="cert-trf-ready">Provisional band after 2+ mocks \u2014 complete all 4 skills for the final overall band.</p>':'<p class="cert-trf-ready">Complete at least 2 mocks to see a provisional band, or all 4 skills for the final overall band.</p>')
    +'<div class="cert-actions"><button class="btn btn-primary" data-action="share-cert">'+L("Share certificate","Поделиться сертификатом","Sertifikatni ulashish")+'</button><button class="btn btn-outline" data-action="print-cert">'+L("Print / Save PDF","Печать / PDF","Chop etish / PDF")+'</button></div></div>'
    +'</section>';
}
function nextStepHTML(){
  var target=Number((S.profile&&S.profile.target)||7);
  var bySkill={};
  (S.attempts||[]).forEach(function(a){var b=bandOf(a);if(b===null)return;(bySkill[a.skill]=bySkill[a.skill]||[]).push(b);});
  var avgs=Object.keys(bySkill).map(function(k){var arr=bySkill[k];return {skill:k,avg:arr.reduce(function(x,y){return x+y;},0)/arr.length,count:arr.length};}).sort(function(a,b){return a.avg-b.avg;});
  var weakest=avgs[0];
  var now=provisionalBand();
  var level=now!==null?Number(now):weakest?weakest.avg:null;
  var progress=level===null?0:Math.min(100,Math.round(level/target*100));
  var title,text,action,page;
  if(!avgs.length){title=L("Start with a full mock","Начните с полного теста","To‘liq testdan boshlang");text=L("One Listening or Reading mock gives you a baseline band.","Один тест Listening или Reading даст исходный балл.","Bitta Listening yoki Reading testi boshlang‘ich ball beradi.");action=L("Open mock tests","Открыть тесты","Mock testlarni ochish");page="mocks";}
  else if(weakest&&weakest.avg<target){title=L("Focus on ","Сфокусируйтесь на ","Eʼtibor bering: ")+weakest.skill;text=L("Your average ","Ваш средний ","O‘rtacha ")+weakest.skill+" "+L("band is ","балл ","balli ")+weakest.avg.toFixed(1)+" "+L("across ","по ","bo‘yicha ")+weakest.count+" "+(CURRENT_LANG==="en"?("attempt"+(weakest.count===1?"":"s")):L("attempt","попытке","urinish"))+" · "+L("Target is ","Цель ","Maqsad ")+target.toFixed(1)+" — "+L("practise this skill next.","практикуйте этот навык дальше.","bu ko‘nikmani mashq qiling.");action=L("Practise ","Тренировать ","Mashq: ")+weakest.skill;page=weakest.skill==="Writing"?"writing":weakest.skill==="Speaking"?"speaking":"mocks";}
  else{title=L("You are at your target level","Вы на уровне своей цели","Siz maqsad darajasidasiz");text=L("Your practice results reach "+target.toFixed(1)+". Confirm it with another full mock.","Результаты практики дотягивают до "+target.toFixed(1)+". Подтвердите ещё одним полным тестом.","Mashq natijalari "+target.toFixed(1)+" ga yetdi. Yana bitta to‘liq test bilan tasdiqlang.");action=L("Take another mock","Пройти ещё тест","Yana test ishlash");page="mocks";}
  return '<section class="next-step surface"><div class="next-step-top"><span class="eyebrow">'+L("RECOMMENDED NEXT STEP","РЕКОМЕНДУЕМЫЙ СЛЕДУЮЩИЙ ШАГ","KEYINGI QADAM")+'</span><span class="badge accent">'+L("target","цель","maqsad")+' '+target.toFixed(1)+'</span></div><h2>'+title+'</h2><p>'+text+'</p><div class="next-progress" role="progressbar" aria-valuenow="'+progress+'" aria-valuemin="0" aria-valuemax="100"><i style="width:'+progress+'%"></i></div><div class="next-progress-label"><span>'+(level===null?"":level.toFixed(1)+' '+L("now","сейчас","hozir"))+'</span><span>'+target.toFixed(1)+' '+L("target","цель","maqsad")+'</span></div><button class="btn btn-primary btn-sm" data-page="'+page+'">'+action+' →</button></section>';
}
function results(){
  var names=["Listening","Reading","Writing","Speaking"],cards=names.map(function(s){var x=latest(s);var prev=x?S.attempts.filter(function(a){return a.skill===s&&a.id!==x.id&&bandOf(a)!==null;}).sort(function(a,b){return new Date(b.date)-new Date(a.date);})[0]:null;var delta=(x&&prev)?Number(x.estimatedBand)-Number(prev.estimatedBand):null;var trend=delta===null?"":(delta>0?" ▲ +":delta<0?" ▼ ":" — ±")+Math.abs(delta).toFixed(1);return '<div class="score-skill"><small>'+s.toUpperCase()+'</small><b>'+(x?Number(x.estimatedBand).toFixed(1):"—")+'</b><span>'+(x?L("Latest","Последняя","Oxirgi")+" · "+date(x.date)+" · "+t('mvp.preliminaryShort')+trend:L("No assessed practice yet","Пока нет оценённых попыток","Hali baholangan urinish yo‘q"))+'</span></div>';}).join("");
  var rows=S.attempts.map(function(x,xi){
    var b=bandOf(x),prevA=S.attempts.slice(xi+1).filter(function(a){return a.skill===x.skill&&bandOf(a)!==null;})[0],dA=prevA&&b!==null?b-bandOf(prevA):null;
    var dHtml=dA===null?"":'<small class="hist-delta '+(dA>0?"up":dA<0?"down":"")+'">'+(dA>0?"▲ +":dA<0?"▼ ":"±")+Math.abs(dA).toFixed(1)+' '+t('mvp.vsPrevious')+'</small>';
    var sub=x.xray?x.xray.errors+' '+L("errors","ошибок","xato")+', '+x.xray.words+' '+L("words","слов","so‘z"):x.speech?clock(x.speech.sec)+(x.speech.wpm?', '+x.speech.wpm+' '+L("words/min","слов/мин","so‘z/daq"):""):x.rawScore!=null?x.rawScore+" / 40 · "+t('mvp.preliminaryShort'):b!==null?L("AI estimate","Оценка ИИ","AI bahosi"):L("Old checker, no reliable band","Старая проверка, балл ненадёжен","Eski tekshiruv, ball ishonchsiz");
    return '<div class="history-row"><div class="history-date">'+date(x.date)+'</div><div class="history-main"><b>'+esc(x.title)+'</b><small>'+x.skill+' · '+sub+'</small></div><div class="history-band"><strong>'+(x.xray?'≤ '+ceilText(x.xray):b!==null?b.toFixed(1):"—")+'</strong>'+dHtml+'</div></div>';
  }).join("");
  var mistakes=(S.mistakes||[]),mRows=mistakes.length?mistakes.map(function(m,i){
    return '<details class="mistake-item"><summary><span class="mistake-skill">'+esc(m.skill||"Mock")+'</span><b>'+esc(String(m.q||"").slice(0,110))+'</b><small>'+date(m.date)+'</small></summary>'
      +'<div class="mistake-body"><p><span>'+L("Your answer:","Ваш ответ:","Sizning javobingiz:")+'</span> '+esc(m.answer||"—")+'</p><p><span>'+L("Correct:","Правильно:","To‘g‘ri javob:")+'</span> '+esc(m.correct||"—")+'</p><p><span>'+L("Why:","Почему:","Nima uchun:")+'</span> '+esc(m.why||"—")+'</p>'
      +'<button class="link-button" data-action="mistake-delete" data-index="'+i+'">'+L("Remove from notebook","Убрать из тетради","Daftardan o‘chirish")+'</button></div></details>';
  }).join(''):'<p class="fine-print">'+L("Wrong mock answers appear here automatically with explanations.","Неверные ответы из мок-тестов появятся здесь с разбором.","Testlardagi xato javoblar izohlari bilan shu yerda chiqadi.")+'</p>';
  var notebook='<section class="history-panel surface"><div class="section-head"><div><span class="eyebrow">'+L("MISTAKE NOTEBOOK","ТЕТРАДЬ ОШИБОК","XATOLAR DAFTARI")+'</span><h2>'+L("Learn from every miss","Разбор ошибок","Har bir xatodan o‘rganing")+'</h2></div>'
    +(mistakes.length?'<button class="link-button" data-action="mistake-clear">'+L("Clear all","Очистить","Hammasini o‘chirish")+'</button>':'')+'</div>'+mRows+'</section>';
  app.innerHTML=heading(t('results.kicker'),t('results.title'),t('results.subtitle'))+'<div class="score-skill-grid">'+cards+'</div>'+leaksHTML(5)+nextStepHTML()+certHTML()+notebook+'<section class="history-panel surface"><span class="eyebrow">'+L("YOUR ATTEMPTS","ВАШИ ПОПЫТКИ","URINISHLARINGIZ")+'</span><h2>'+L("Practice history","История попыток","Urinishlar tarixi")+'</h2>'+(rows||'<div class="empty-box">'+L("Your mocks, essays and recordings will appear here.","Здесь появятся ваши тесты, эссе и записи.","Testlar, insholar va yozuvlaringiz shu yerda chiqadi.")+'</div>')+'</section><p class="score-disclaimer">'+t('results.allScoresEstimate')+' · '+t('misc.provenanceDet')+'</p>';
}
function profile(){
  var p=S.profile||{name:"",target:"7.0",level:"",date:"",minutes:60};
  var verified=isVerified();
  var optsTarget=["5.5","6.0","6.5","7.0","7.5","8.0","8.5","9.0"];
  var optsLevel=["Beginner","Elementary","Intermediate","Upper Intermediate","Advanced"];
  var optsMin=[20,30,45,60,90,120,150,180];
  var daysLeft=function(){if(!p.date)return null;return Math.max(0,Math.ceil((new Date(p.date+"T00:00:00")-new Date())/86400000));};
  var dateHint=function(d){
    if(d===null)return t('profileV2.dateOpt');
    if(d===0)return t('profileV2.dateToday');
    return t('profileV2.dateDays',{n:d});
  };
  var d0=daysLeft();
  var targetOpts=optsTarget.map(function(x){return '<option '+(p.target===x?"selected":"")+'>'+x+'</option>';}).join("");
  var levelOpts='<option value="">'+t('profileV2.chooseLevel')+'</option>'+optsLevel.map(function(x){return '<option '+(p.level===x?"selected":"")+'>'+x+'</option>';}).join("");
  var minOpts=optsMin.map(function(x){return '<option value="'+x+'" '+(Number(p.minutes)===x?"selected":"")+'>'+fmtMin(x)+'</option>';}).join("");
  app.innerHTML=heading(t('profile.kicker'),t('profile.title'),t('profile.subtitle'))
  +'<form id="profileForm" class="prof-simple surface">'
    +'<div class="prof-head"><span class="avatar avatar-lg" id="profileAvatar">'+avatarInner(p)+'</span>'
    +'<div class="prof-head-copy"><b id="profNamePreview">'+esc(p.name||t('chrome.yourProfile'))+(verified?' <span class="verified-tick" title="'+esc(t('chrome.verified'))+'">✓</span>':'')+'</b>'
    +'<small>'+(verified?L("Account connected · progress synced","Аккаунт подключён · прогресс синхронизируется","Hisob ulangan · natijalar sinxron"):t('status.localChip'))+'</small>'
    +'<div class="photo-actions"><label class="btn btn-outline btn-sm photo-upload">'+L("Upload photo","Загрузить фото","Rasm yuklash")+'<input id="photoInput" type="file" accept="image/*"></label>'
    +(p.photo?'<button type="button" class="btn btn-outline btn-sm" data-action="remove-photo">'+L("Remove","Удалить","O‘chirish")+'</button>':'')+'</div></div></div>'
    +'<p class="prof-summary-line">'+t('profileV2.target')+': <b id="sumTarget">'+esc(p.target||"—")+'</b> · '+t('profileV2.daysLeft')+': <b id="sumDays">'+(d0===null?"—":d0)+'</b> · '+t('profileV2.perWeek')+': <b id="sumHours">'+fmtHours(p.minutes)+'</b> · '+t('profileV2.level')+': <b id="sumLevel">'+esc(p.level||"—")+'</b></p>'
    +'<div class="form-grid prof-fields">'
      +'<label class="prof-field"><span>'+t('profileV2.name')+'</span><input name="name" value="'+esc(p.name)+'" placeholder="'+L("e.g. Ali","например, Али","masalan, Ali")+'"></label>'
      +'<label class="prof-field"><span>'+t('profileV2.target')+'</span><select name="target">'+targetOpts+'</select></label>'
      +'<label class="prof-field"><span>'+t('profileV2.level')+'</span><select name="level">'+levelOpts+'</select></label>'
      +'<label class="prof-field"><span>'+t('profileV2.examDate')+'</span><input name="date" type="date" value="'+esc(p.date)+'"><small id="profDateHint">'+dateHint(d0)+'</small></label>'
      +'<label class="prof-field"><span>'+t('profileV2.daily')+'</span><select name="minutes">'+minOpts+'</select><small id="profTimeHint">'+fmtHours(p.minutes)+'</small></label>'
    +'</div>'
    +'<div class="prof-actions"><button class="btn btn-primary" type="submit">'+t('profileV2.save')+'</button><span class="prof-save-note">'+t('profileV2.saveNote')+'</span></div>'
    +'<div class="prof-backup"><div><span class="eyebrow">'+t('status.savedAt')+'</span><b id="lastSavedText">'+esc(savedLabel())+'</b><p class="fine-print">'+(server?t('status.cloudNote'):t('status.backupNote'))+'</p></div><div class="ai-key-actions"><button type="button" class="btn btn-outline btn-sm" data-action="export-data">'+t('status.export')+'</button><button type="button" class="btn btn-outline btn-sm" data-action="import-data">'+t('status.import')+'</button><input id="importFile" type="file" accept="application/json,.json" hidden></div></div>'
  +'</form>';
  var f=document.getElementById("profileForm");
  function refresh(){
    var nm=(f.elements.name.value||"").trim(),tg=f.elements.target.value,mn=Number(f.elements.minutes.value)||60,lv=f.elements.level.value,dt=f.elements.date.value;
    var d=dt?Math.max(0,Math.ceil((new Date(dt+"T00:00:00")-new Date())/86400000)):null;
    document.getElementById("sumTarget").textContent=tg;
    document.getElementById("sumDays").textContent=d===null?"—":d;
    document.getElementById("sumHours").textContent=fmtHours(mn);
    document.getElementById("sumLevel").textContent=lv||"—";
    document.getElementById("profDateHint").textContent=dateHint(d);
    document.getElementById("profTimeHint").textContent=fmtHours(mn);
    document.getElementById("profNamePreview").innerHTML=esc(nm||t('chrome.yourProfile'))+(verified?' <span class="verified-tick" title="'+esc(t('chrome.verified'))+'">✓</span>':'');
  }
  f.addEventListener("input",refresh);f.addEventListener("change",refresh);
}
function settings(){
  var st=S.settings||{};
  var langBtn=function(v,label){return '<button class="set-seg '+(CURRENT_LANG===v?'active':'')+'" data-action="lang" data-value="'+v+'">'+label+'</button>';};
  var themeBtn=function(v,label){return '<button class="set-seg '+(st.theme===v?'active':'')+'" data-action="theme" data-value="'+v+'">'+label+'</button>';};
  app.innerHTML=heading(t('settings.kicker'),t('settings.title'),t('settings.subtitle'))
  +'<section class="set-card surface">'
    +'<div class="set-row"><div class="set-label"><b>'+t('settingsV2.language')+'</b><small>'+L("Interface language","Язык интерфейса","Interfeys tili")+'</small></div><div class="set-segs">'+langBtn('en','English')+langBtn('ru','Русский')+langBtn('uz','O‘zbek')+'</div></div>'
    +'<div class="set-row"><div class="set-label"><b>'+t('settingsV2.colourTheme')+'</b><small>'+L("Light is calm in the day, dark at night.","Светлая — днём, тёмная — вечером.","Kunduzi yorug‘, kechasi to‘q.")+'</small></div><div class="set-segs">'+themeBtn('light',t('settingsV2.light'))+themeBtn('dark',t('settingsV2.dark'))+'</div></div>'
    +'<div class="set-row"><div class="set-label"><b>'+L("Sounds","Звуки","Tovushlar")+'</b><small>'+L("Short signals for answers and wins.","Короткие сигналы на ответы и победы.","Javob va g‘alaba uchun qisqa signallar.")+'</small></div><button class="set-toggle '+(st.sound!==false?'on':'')+'" data-action="sound-toggle" role="switch" aria-checked="'+(st.sound!==false)+'"><i></i><span>'+(st.sound!==false?L("On","Вкл","Yoqilgan"):L("Off","Выкл","O‘chiq"))+'</span></button></div>'
    +'<div class="set-row"><div class="set-label"><b>'+L("Study reminders","Напоминания о занятиях","Mashq eslatmalari")+'</b><small>'+L("A gentle nudge to keep your streak.","Мягкое напоминание, чтобы не терять серию.","Seriyani saqlash uchun muloyim eslatma.")+'</small></div><button class="set-toggle '+(st.reminders?'on':'')+'" data-action="reminder-toggle" role="switch" aria-checked="'+!!st.reminders+'"><i></i><span>'+(st.reminders?L("On","Вкл","Yoqilgan"):L("Off","Выкл","O‘chiq"))+'</span></button></div>'
    +'<div class="set-row"><div class="set-label"><b>'+t('data.account')+'</b><small>'+(server?esc(account):currentLocalUser()?esc(currentLocalUser().email):L("Sign in to sync progress across devices.","Войдите, чтобы синхронизировать прогресс.","Sinxron uchun kiring."))+'</small></div><button class="btn btn-outline btn-sm" data-action="open-account">'+(server||currentLocalUser()?t('accountV2.connected'):t('accountV2.signIn'))+'</button></div>'
    +'<div class="set-row set-progress"><div class="set-label"><b>'+t('settingsV2.yourData')+'</b><small>'+(server?t('status.cloudNote'):t('status.backupNote'))+'</small></div>'
    +'<div class="set-progress-line"><span class="data-chip '+(server?'data-chip-cloud':'data-chip-local')+'">'+(server?t('status.cloudChip'):currentLocalUser()?t('status.localAccChip'):t('status.localChip'))+'</span><small>'+t('status.savedAt')+': <b id="lastSavedText">'+esc(savedLabel())+'</b></small></div>'
    +'<div class="set-actions"><button class="btn btn-outline btn-sm" data-action="export-data">'+t('status.export')+'</button><button class="btn btn-outline btn-sm" data-action="import-data">'+t('status.import')+'</button><button class="link-button" data-action="export-diag">'+t('syncUI.diag')+'</button><input id="importFile" type="file" accept="application/json,.json" hidden></div></div>'
    +'<div class="set-row set-danger"><div class="set-label"><b>'+t('settingsV2.clearData')+'</b><small>'+L("Export a backup first — this cannot be undone.","Сначала экспортируйте копию — действие нельзя отменить.","Avval zaxira oling — qaytarib bo‘lmaydi.")+'</small></div><button class="btn btn-outline btn-sm set-clear-btn" data-action="clear-data">'+t('settingsV2.clearBtn')+'</button></div>'
  +'</section>';
}
var ACCENTS={coral:{a:"#d92d20",s:"#fdeceb",p:"#7c3aed"},violet:{a:"#4f46e5",s:"#eceafd",p:"#4f46e5"},ocean:{a:"#2563eb",s:"#dbeafe",p:"#06b6d4"},teal:{a:"#0f766e",s:"#ccfbf1",p:"#4f46e5"},amber:{a:"#b45309",s:"#fef3c7",p:"#e11d48"},pink:{a:"#db2777",s:"#fce7f3",p:"#8b5cf6"}};
function applyAccent(){}
function speakWord(w){
  if(!w)return;
  try{stopAudio(true);}catch(e){}
  if(window.speechSynthesis){speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(w);u.lang="en-GB";u.rate=.85;speechSynthesis.speak(u);}
}
function timeAgo(ts){
  var s=Math.max(1,Math.floor((Date.now()-new Date(ts).getTime())/1000));
  if(s<60)return s+'s';
  if(s<3600)return Math.floor(s/60)+'m';
  if(s<86400)return Math.floor(s/3600)+'h';
  return Math.floor(s/86400)+'d';
}
function shortDevice(ua){
  ua=String(ua||"");
  if(/iphone|ipad|ipod/i.test(ua))return "iPhone / iPad";
  if(/android/i.test(ua))return "Android";
  if(/windows/i.test(ua))return "Windows";
  if(/macintosh|mac os/i.test(ua))return "Mac";
  if(/linux/i.test(ua))return "Linux";
  return "Browser";
}
function render(){
  try{migrateContent();document.body.classList.toggle("in-exam",!!run);document.body.classList.remove("in-funnel");chrome();if(page==="home")home();else if(page==="blitz")blitz();else if(page==="mocks")mocks();else if(page==="writing")writing();else if(page==="speaking")speaking();else if(page==="plan")plan();else if(page==="vocab")vocab();else if(page==="games")games();else if(page==="tools")tools();else if(page==="results")results();else if(page==="profile")profile();else if(page==="today")today();else if(page==="xray")xrayPage();else if(page==="pricing")pricing();else settings();
  }catch(err){
    console.error("Alioth render error:",err);
    clearInterval(examTick);run=null;
    document.body.classList.remove("in-exam","in-funnel");
    var v=document.getElementById("view");
    if(v)v.innerHTML='<section class="error-boundary surface"><span class="eyebrow">ALIOTH · RECOVERY</span><h2>'+esc(L("This section could not be displayed","Не удалось открыть раздел","Bo‘limni ko‘rsatib bo‘lmadi"))+'</h2><p>'+esc(L("Your saved progress is intact. Try reopening this section.","Сохранённый прогресс цел. Попробуйте открыть раздел снова.","Saqlangan natijalaringiz joyida. Bo‘limni qayta ochib ko‘ring."))+'</p><button class="btn btn-primary" data-action="recover-render">'+esc(L("Reload section","Перезагрузить раздел","Bo‘limni qayta yuklash"))+'</button></section>';
  }
}
document.addEventListener("click",function(e){
  var b=e.target.closest("[data-action],[data-page]");if(!b)return;
  if(!b.dataset.action){nav(b.dataset.page);return;}
  var a=b.dataset.action;
  if(a==="today-start"){startSession();return;}
  if(a==="bz-start"){blitzStart();return;}
  if(a==="bz-ans"){blitzAnswer(b.dataset.value==="1");return;}
  if(a==="bz-share"){blitzShare();return;}
  if(a==="bz-card"){storyCard();return;}
  if(a==="bz-new"){bz=null;blitz();return;}
  if(a==="ld-ans"){ldAnswer(b.dataset.value==="1");return;}
  if(a==="ld-next"){ldq.i++;ldq.val=null;ldPaint();return;}
  if(a==="sound-toggle"){S.settings.sound=S.settings.sound===false;save();settings();snd("ok",1);return;}
  if(a==="install-app"){if(installEvt){installEvt.prompt();installEvt=null;b.hidden=true;}return;}
  if(a==="today-kind"){startSession(b.dataset.kind);return;}
  if(a==="tx-answer"){txAnswer(Number(b.dataset.index));return;}
  if(a==="tx-check"){var ti=document.getElementById("txInput"),tv=ti?ti.value:ses.val;if(!tv||(tv.trim&&!tv.trim())){toast(L("Write an answer first.","Сначала впишите ответ.","Avval javob yozing."));return;}txAnswer(tv);return;}
  if(a==="tx-multi"){var mv=Array.isArray(ses.val)?ses.val.slice():[],mi=Number(b.dataset.index),mp=mv.indexOf(mi);if(mp>=0)mv.splice(mp,1);else mv.push(mi);ses.val=mv;b.classList.toggle("on",mp<0);return;}
  if(a==="tx-reveal"){ses.val=0;today();return;}
  if(a==="tx-rate"){var wi=ses.items[ses.i],g=Number(b.dataset.grade);reviewWord(wi.id,g);if(g>0){ses.ok++;ses.xp=(ses.xp||0)+5;S.xp=(S.xp||0)+5;snd("ok",1);}txNext();return;}
  if(a==="tx-next"){txNext();return;}
  if(a==="share-app"){shareApp(b.dataset.kind);return;}
  if(a==="xr-sel"){xrSelect(Number(b.dataset.index));return;}
  if(a==="xr-apply"){xrApply(Number(b.dataset.index));return;}
  if(a==="xr-run"){runXray();return;}
  if(a==="xr-demo"){xr.ctx=null;S.drafts.xray={text:X.demo,task:"task2"};runXray();S.drafts.xray={text:"",task:"task2"};return;}
  if(a==="xr-task"){S.drafts.xray=Object.assign({text:""},S.drafts.xray,{task:b.dataset.value});save();xrayPage();return;}
  if(a==="xr-edit"||a==="xr-back"){xr.view="edit";if(xr.ctx&&wp){page="writing";location.hash="writing";}render();window.scrollTo(0,0);return;}
  if(a==="eval-ai"){aiWriting();return;}
  if(a==="eval-speech-ai"){aiSpeech();return;}
  if(a==="speech-back"){speaking();return;}
  if(a==="open-skill"){mockFilter=b.dataset.value;nav("mocks");return;}
  if(a==="onboard-start"){MINI.answers={};miniSaveState('ready');renderMiniReady();window.scrollTo(0,0);return;}
  if(a==="onboard-essay"){finishOnboarding();nav("xray");return;}
  if(a==="pick-target"){document.querySelectorAll(".ld-chip").forEach(function(x){x.classList.toggle("on",x===b);x.setAttribute("aria-pressed",String(x===b));});return;}
  if(a==="close"){if(b.classList.contains("modal-backdrop")&&e.target.closest(".modal"))return;modalRoot.innerHTML="";return;}
  if(a==="start-test"){startTest(b.dataset.id);return;}
  if(a==="resume-test"){startTest(b.dataset.id,true);return;}
  if(a==="mock-filter"){mockFilter=b.dataset.value;mocks();return;}
  if(a==="leave"){saveMockDraft();stopAudio(true);clearInterval(examTick);run=null;document.body.classList.remove("in-exam","qnav-open");mocks();toast(L("Saved. You can resume this mock from Home.","Сохранено. Продолжить можно с главной.","Saqlandi. Bosh sahifadan davom ettirish mumkin."));return;}
  if(a==="back-mocks"){nav("mocks");return;}
  if(a==="answer"){var qa=Number(b.dataset.q);run.answers[qa]=Number(b.dataset.index);saveMockDraft();run.i=qa;var cardA=b.closest(".sheet-q")||b.closest(".pq-mcq")||b.parentElement;if(cardA){cardA.querySelectorAll(".answer-option,.pq-opt").forEach(function(x){x.classList.toggle("chosen",x===b);});}var dq=document.querySelectorAll(".mini-map-dots .question-dot")[qa];if(dq)dq.classList.toggle("answered",true);updateAnsweredCount();return;}
  if(a==="multi-answer"){var qm=Number(b.dataset.q);run.answers[qm]=Array.isArray(run.answers[qm])?run.answers[qm]:[];var curM2=run.answers[qm].slice();var ixM2=Number(b.dataset.index);var posM2=curM2.indexOf(ixM2);if(posM2>=0)curM2.splice(posM2,1);else curM2.push(ixM2);run.answers[qm]=curM2;saveMockDraft();run.i=qm;var cardM=b.closest(".sheet-q")||b.closest(".pq-mcq")||b.parentElement;if(cardM){var optsM=cardM.querySelectorAll(".answer-option,.pq-opt");optsM.forEach(function(x){x.classList.toggle("chosen",curM2.indexOf(Number(x.dataset.index))>=0);});}var dq2=document.querySelectorAll(".mini-map-dots .question-dot")[qm];if(dq2)dq2.classList.toggle("answered",curM2.length>0);updateAnsweredCount();return;}
  if(a==="jump"){document.body.classList.remove("qnav-open");var tJ=cur(),nJ=Number(b.dataset.index);run.i=nJ;var sJ=sec(tJ,nJ);if(sJ!==run.sec){run.sec=sJ;exam();}var rJ=sheetRange(tJ,sJ);var yJ=document.getElementById("q-"+nJ);if(yJ)window.scrollTo(0,Math.max(0,yJ.getBoundingClientRect().top+window.scrollY-180));return;}
  if(a==="jump-section"){var tJ2=cur();run.sec=Number(b.dataset.section);run.i=sheetRange(tJ2,run.sec)[0];if(tJ2.skill==="Listening"){listenPrepStart(run.sec);return;}exam();window.scrollTo(0,0);return;}
  if(a==="submit"){var ttSub=cur();var n=ttSub.questions.filter(function(qq,jj){return !hasAns(qq,run.answers[jj]);}).length;if(n&&!confirm(L(n+" unanswered questions. Submit anyway?","Без ответа: "+n+". Всё равно завершить?","Javobsiz savollar: "+n+". Baribir yakunlaysizmi?")))return;finish(false);return;}
  if(a==="audio"){playAudio(Number(b.dataset.section));return;}
  if(a==="review-audio"){var rt=tests.find(function(x){return x.id===b.dataset.id;});if(!rt)return;if(audioPlaying){stopAudio(true);return;}playAudio(Number(b.dataset.section),rt);return;}
  if(a==="audio-prev"){audioSkip(-10);return;}
  if(a==="audio-next"){audioSkip(10);return;}
  if(a==="listen-start"){listenPrepFinish();return;}
  if(a==="sheet-view"){examSheet=b.dataset.value;render();return;}
  if(a==="wtask"){wf=b.dataset.value;wcat="All";wq="";writing();return;}
  if(a==="wcat"){wcat=b.dataset.value;writing();return;}
  if(a==="open-write"){wp=getPrompt(b.dataset.id);if(!wp)return;writeLeft=wp.minutes*60;writeStart=Date.now();writing();return;}
  if(a==="write-back"){clearInterval(writeInt);wp=null;writing();return;}
  if(a==="clear-draft"){if(confirm("Clear this draft?")){S.drafts[wp.id]={text:""};save();writing();}return;}
  if(a==="eval-write"){writeScore();return;}
  if(a==="timer"){writeStart=Date.now();writeLeft=wp.minutes*60;clearInterval(writeInt);writeInt=setInterval(function(){writeLeft=Math.max(0,writeLeft-1);var x=document.getElementById("writeClock");if(x)x.textContent=clock(writeLeft);updateWritePace();if(writeLeft===0){clearInterval(writeInt);toast("Writing time is up. Your draft is saved.");}},1000);b.textContent="Timer running";return;}
  if(a==="full-next"){fullStep=Math.min(2,fullStep+1);speaking();return;}
  if(a==="full-prev"){fullStep=Math.max(0,fullStep-1);speaking();return;}
  if(a==="mode"){mode=b.dataset.value;fullStep=0;speaking();return;}
  if(a==="cue"){ci=Number(b.dataset.index);discardRec();speaking();return;}
  if(a==="ccat"){ccat=b.dataset.value;speaking();return;}
  if(a==="prep"){prep();return;}
  if(a==="start-rec"){record();return;}
  if(a==="stop-rec"){stopRec();return;}
  if(a==="discard-rec"){discardRec();speaking();return;}
  if(a==="eval-speech"){speechScore();return;}
  if(a==="game-runner"){startRunner();return;}
  if(a==="runner-answer"){runnerAnswer(Number(b.dataset.index));return;}
  if(a==="game-speak"){startSpeak();return;}
  if(a==="game-challenge"){startChallenge();return;}
  if(a==="challenge-prep"){challengePhase("prep");return;}
  if(a==="challenge-speak"){challengePhase("speak");return;}
  if(a==="challenge-new"){startChallenge();return;}
  if(a==="back-games"){clearInterval(gameTick);game=null;games();return;}
  if(a==="plan-get-access"){planGetAccess();return;}
  if(a==="sale-enter"){planLoading();return;}
  if(a==="game-nytree"){startNYTree();return;}
  if(a==="nytree-answer"){nytreeAnswer(Number(b.dataset.index));return;}
  if(a==="game-colloc"){startColloc();return;}
  if(a==="colloc-answer"){collocAnswer(Number(b.dataset.index));return;}
  if(a==="save-ai-key"){var ki=document.getElementById("aiKeyInput");var kv=ki?ki.value.trim():"";if(!kv){toast("Paste a key first.");return;}localStorage.setItem('fp.openaiKey',kv);toast("AI key saved in this browser.");return;}
  if(a==="clear-ai-key"){localStorage.removeItem('fp.openaiKey');var ki2=document.getElementById("aiKeyInput");if(ki2)ki2.value="";toast("AI key removed.");return;}
  if(a==="save-api-base"){var av=(document.getElementById("apiBaseInput")||{}).value||"";av=String(av).trim().replace(/\/+$/,"");if(av&&!/^https?:\/\//i.test(av)){toast("Enter a URL starting with https://");return;}if(av)localStorage.setItem('fp.apiBase',av);else localStorage.removeItem('fp.apiBase');toast(av?"Server URL saved. Sign in to sync.":"Using the built-in local server.");render();return;}
  if(a==="clear-api-base"){localStorage.removeItem('fp.apiBase');toast("Using the built-in local server.");render();return;}
  if(a==="accent"){S.settings.accent=b.dataset.value;save();render();return;}
  if(a==="vocab-speak"){var vw=S.vocab.find(function(x){return x.id===b.dataset.id;});if(vw)speakWord(vw.word+(vw.example?". "+vw.example:""));return;}
  if(a==="share-cert"){var ob=overallBand();var txt="Alioth IELTS practice certificate \u00b7 "+certName()+" \u00b7 Overall practice band: "+(ob!==null?ob.toFixed(1):"\u2014")+" \u00b7 https://selavroco.github.io/alioth/";if(navigator.share){navigator.share({title:"Alioth certificate",text:txt}).catch(function(){});}else if(navigator.clipboard){navigator.clipboard.writeText(txt).then(function(){toast("Certificate text copied \u2014 paste it anywhere to share.");});}else{toast(txt);}return;}
  if(a==="print-cert"){window.print();return;}
  if(a==="theme"){S.settings.theme=b.dataset.value;save();render();return;}
  if(a==="lang"){setLang(b.dataset.value);return;}
  if(a==="focus-mode"){
    var on=document.body.classList.toggle('focus-mode');
    try{
      if(on&&document.documentElement.requestFullscreen){var pr=document.documentElement.requestFullscreen();if(pr&&pr.catch)pr.catch(function(){});}
      else if(!on&&document.fullscreenElement){document.exitFullscreen();}
    }catch(e){}
    return;
  }
  if(a==="mini-start"){saveGoal();MINI.answers={};MINI.startedAt=Date.now();miniSaveState('mock');renderMiniMock();return;}
  if(a==="mini-skip"){if(document.getElementById("obDate"))saveGoal();finishOnboarding();page="home";location.hash="home";render();return;}
  if(a==="mini-play"){miniPlayToggle();return;}
  if(a==="mini-ans"){var mq=Number(b.dataset.q);MINI.answers[mq]=Number(b.dataset.index);miniSaveState('mock');document.querySelectorAll(".pq-opt[data-q=\""+mq+"\"]").forEach(function(x){x.classList.toggle("chosen",x===b);});miniUpdateCount();return;}
  if(a==="mini-submit"){finishMini();return;}
  if(a==="qnav-toggle"){var open=document.body.classList.toggle('qnav-open');b.setAttribute('aria-expanded',String(open));return;}
  if(a==="recover-render"){page="home";location.hash="home";render();return;}
  if(a==="oauth-apple"){startApple();return;}
  if(a==="oauth-google"){startGoogle();return;}
  if(a==="save-oauth"){
    var gid=(document.getElementById("oauthGoogleId")||{}).value.trim(),aid=(document.getElementById("oauthAppleId")||{}).value.trim();
    if(gid)localStorage.setItem('fp.oauthGoogle',gid);else localStorage.removeItem('fp.oauthGoogle');
    if(aid)localStorage.setItem('fp.oauthApple',aid);else localStorage.removeItem('fp.oauthApple');
    toast(t('oauth.saved'));settings();return;
  }
  if(a==="clear-oauth"){localStorage.removeItem('fp.oauthGoogle');localStorage.removeItem('fp.oauthApple');OAUTH.googleId="";OAUTH.appleId="";toast(t('oauth.cleared'));settings();return;}
  if(a==="setup-ai"){aiHelp();return;}
  if(a==="reminder-toggle"){S.settings.reminders=!S.settings.reminders;save();settings();return;}
  if(a==="open-account"){modalRoot.innerHTML="";accountModal();return;}
  if(a==="open-clear"){modalRoot.innerHTML="";if(confirm(t("data.resetConfirm"))){S=fresh();localStorage.removeItem(KEY);save();render();toast(t("settingsV2.cleared"));}return;}
  if(a==="export-diag"){exportDiag();return;}
  if(a==="sync-keep"){serverPending=null;setSync("syncing");save();modalRoot.innerHTML="";toast(t('syncUI.synced'));return;}
  if(a==="sync-server"){if(serverPending){S=withDefaults(serverPending);serverPending=null;ensureMeta();try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}setSync("synced");}modalRoot.innerHTML="";render();return;}
  if(a==="export-data"){exportBackup();return;}
  if(a==="import-data"){var fi=document.getElementById("importFile");if(fi)fi.click();return;}
  if(a==="mistake-delete"){if(S.mistakes&&S.mistakes[Number(b.dataset.index)]){S.mistakes.splice(Number(b.dataset.index),1);save();results();}return;}
  if(a==="mistake-clear"){if(confirm(L("Clear all saved mistakes?","Очистить все ошибки?","Barcha saqlangan xatolar o‘chirilsinmi?"))){S.mistakes=[];save();results();}return;}
  if(a==="clear-data"){if(confirm("Clear this browser's profile, drafts and attempts?")){S=fresh();localStorage.removeItem(KEY);save();render();toast("Local data cleared.");}return;}
  if(a==="auth-gate-mode"){renderGateMode(b.dataset.value);return;}
  if(a==="signout-local"){flushSave().then(function(){localStorage.removeItem('fp.session');server=false;csrf="";account="";admin=false;modalRoot.innerHTML="";render();toast("Signed out.");showAuthGate("register");});return;}
  if(a==="remove-photo"){pendingPhoto="";if(S.profile)S.profile.photo="";updateLocalUser({photo:""});save();profile();return;}
  if(a==="account"){accountModal();return;}
  if(a==="auth-mode"){renderAuthMode(b.dataset.value);return;}
  if(a==="signout"){flushSave().then(function(){return serverFetch("/api/logout",{method:"POST",headers:{"X-CSRF-Token":csrf}}).catch(function(){});}).finally(function(){server=false;ai=false;csrf="";account="";admin=false;localStorage.removeItem('fp.session');modalRoot.innerHTML="";render();showAuthGate("register");});return;}
  if(a==="calc-band"||a==="calc-listening"||a==="calc-reading"){
    var val=function(id,max){var x=(document.getElementById(id)||{}).value;return x===""||x==null||Number(x)<0||Number(x)>max?null:Number(x);};
    var bad=L("Fill in every field with a valid number.","Заполните все поля корректными числами.","Barcha maydonlarni to‘g‘ri to‘ldiring."),out;
    if(a==="calc-band"){var l=val("calcL",40),rr=val("calcR",40),w=val("calcW",9),sp=val("calcS",9);out=[l,rr,w,sp].indexOf(null)>=0?bad:(function(x,y){return "Listening "+x.toFixed(1)+", Reading "+y.toFixed(1)+". "+L("Overall: ","Общий: ","Umumiy: ")+(Math.round((x+y+w+sp)/4*2)/2).toFixed(1);})(bandRaw(l),bandRaw(rr,true));document.getElementById("calcResult").textContent=out;}
    else{var id=a==="calc-listening"?"calcListening":"calcReading",n=val(id,40);document.getElementById(id+"Result").textContent=n===null?bad:bandRaw(n,a==="calc-reading").toFixed(1);}
    return;
  }
  if(a==="vocab-add"){var word=document.getElementById("vocabWord").value.trim(),trans=document.getElementById("vocabTrans").value.trim(),ex=document.getElementById("vocabEx").value.trim();if(!word)return;S.vocab.push({id:"v"+Date.now(),word:word,translation:trans,example:ex,level:0,nextReview:Date.now(),lastReview:null});save();document.getElementById("vocabWord").value="";document.getElementById("vocabTrans").value="";document.getElementById("vocabEx").value="";vocab();return;}
  if(a==="vocab-rate"){reviewWord(b.dataset.id,Number(b.dataset.grade));vocab();return;}
  if(a==="vocab-review"){reviewWord(b.dataset.id,2);vocab();return;}
  if(a==="vocab-delete"){S.vocab=S.vocab.filter(function(w){return w.id!==b.dataset.id;});save();vocab();return;}
  if(a==="plan-done"){var i=Number(b.dataset.index);if(S.plan.days[i])S.plan.days[i].done=true;save();plan();return;}
  if(a==="generate-plan"){
    var tg=document.getElementById("planTarget").value,dt=document.getElementById("planDate").value;
    var mn=Number((document.getElementById("planMinutes")||{}).value)||60;
    if(!dt){toast(t("plan.setGoal"));return;}
    generatePlanDays(tg,dt,mn);plan();return;}
});
document.addEventListener("keydown",function(e){
  if(e.key!=="Enter")return;
  var go=e.target.id==="quizName"?'[data-action="mini-start"]':e.target.id==="txInput"?'[data-action="tx-check"]':"";
  if(go){e.preventDefault();var gb=document.querySelector(go);if(gb)gb.click();}
});
document.addEventListener("input",function(e){
  if(e.target.classList&&e.target.classList.contains("pq-blank")&&e.target.dataset.miniQ!==undefined){MINI.answers[Number(e.target.dataset.miniQ)]=e.target.value;miniSaveState('mock');miniUpdateCount();return;}
  if(e.target.classList&&e.target.classList.contains("fill-answer")&&run){var qf=Number(e.target.dataset.q);run.answers[qf]=parseSheet(cur().questions[qf],e.target.value);saveMockDraft();var df=document.querySelectorAll(".mini-map-dots .question-dot")[qf];if(df)df.classList.toggle("answered",String(e.target.value).trim()!=="");updateAnsweredCount();return;}
  if(e.target.id==="xrText"){S.drafts.xray=Object.assign({task:"task2"},S.drafts.xray,{text:e.target.value,updated:new Date().toISOString()});clearTimeout(essaySaveT);essaySaveT=setTimeout(save,600);var xc=document.getElementById("xrCount");if(xc)xc.textContent=wc(e.target.value);return;}
  if(e.target.id==="essay"&&wp){var d=S.drafts[wp.id]||{text:""};d.text=e.target.value;d.updated=new Date().toISOString();S.drafts[wp.id]=d;clearTimeout(essaySaveT);essaySaveT=setTimeout(save,600);var x=document.getElementById("wordCount");if(x)x.textContent=wc(d.text);updateWritePace();}
  if(e.target.id==="writeSearch"||e.target.id==="cueSearch"){
    var id=e.target.id,val=e.target.value,pos=e.target.selectionStart;
    clearTimeout(searchT);
    searchT=setTimeout(function(){
      if(id==="writeSearch"){wq=val;writing();var x=document.getElementById("writeSearch");if(x){x.focus();x.setSelectionRange(pos,pos);}}
      else{cq=val;speaking();var y=document.getElementById("cueSearch");if(y){y.focus();y.setSelectionRange(pos,pos);}}
    },220);
  }
});
document.addEventListener("change",function(e){if(e.target.classList&&e.target.classList.contains("pq-select")&&run){var qn=Number(e.target.dataset.q);run.answers[qn]=e.target.value===""?null:Number(e.target.value);saveMockDraft();updateAnsweredCount();return;} if(e.target.id==="essay"){clearTimeout(essaySaveT);save();}if(e.target.id==="topicSelect"){ci=Number(e.target.value);speaking();}if(e.target.id==="photoInput"&&e.target.files&&e.target.files[0])readPhotoFile(e.target.files[0]);if(e.target.id==="importFile"&&e.target.files&&e.target.files[0])importBackup(e.target.files[0]);});
document.addEventListener("submit",function(e){
  if(e.target.id==="profileForm"){e.preventDefault();var f=new FormData(e.target);S.profile={name:String(f.get("name")||"").trim(),target:f.get("target"),level:f.get("level"),date:f.get("date"),minutes:Number(f.get("minutes")),photo:(pendingPhoto!==null?pendingPhoto:(((S.profile||{}).photo)||""))};if(currentLocalUser())updateLocalUser({photo:S.profile.photo,name:S.profile.name});pendingPhoto=null;save();toast("Profile saved.");nav("home");}
  if(e.target.id==="accountForm"){e.preventDefault();saveAccount(e.target);}
  if(e.target.id==="gateForm"){e.preventDefault();serverAvailable().then(function(ok){if(ok){serverAuthSubmit(e.target,true);}else{saveLocalAccount(e.target,true);}});}
});
document.getElementById("themeToggle").onclick=function(){S.settings.theme=S.settings.theme==="dark"?"light":"dark";save();render();};
document.getElementById("accountButton").onclick=dataDrawer;
document.getElementById("sidebarToggle").onclick=function(){var x=document.body.classList.toggle("sidebar-collapsed");this.setAttribute("aria-expanded",String(!x));this.textContent=x?"›":"‹";};
window.addEventListener("beforeunload",function(e){if(unsavedWork()){e.preventDefault();e.returnValue="";}});
window.addEventListener("hashchange",function(){if(!guardLeave()){history.replaceState(null,"",""+(page?"#"+page:""));return;}var p=location.hash.slice(1);if(["home","mocks","writing","speaking","plan","vocab","games","tools","results","profile","today","xray","pricing","settings"].indexOf(p)>=0){if(p===page&&!run)return;stopAudio(true);page=p;run=null;clearInterval(examTick);clearInterval(gameTick);clearInterval(pricingTick);clearInterval(planLoadTick);clearInterval(saleTick);render();}});
function localUsers(){try{return JSON.parse(localStorage.getItem('fp.users')||'{}');}catch(e){return {};}}
function saveLocalUsers(u){try{localStorage.setItem('fp.users',JSON.stringify(u));}catch(e){}}
function currentLocalUser(){var em=localStorage.getItem('fp.session');if(!em)return null;var u=localUsers()[em];return u?Object.assign({email:em},u):null;}
function isVerified(){return server?!!account:!!currentLocalUser();}
function updateLocalUser(patch){var em=localStorage.getItem('fp.session');if(!em)return;var us=localUsers();if(!us[em])return;Object.assign(us[em],patch);saveLocalUsers(us);}
async function hashPassword(email,pw){var salt=String(email||"").toLowerCase();if(window.crypto&&crypto.subtle){var buf=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(salt+"::"+pw));return Array.from(new Uint8Array(buf)).map(function(x){return x.toString(16).padStart(2,"0");}).join("");}var h=0,st=salt+"::"+pw;for(var i=0;i<st.length;i++)h=(h*31+st.charCodeAt(i))>>>0;return "h"+h;}
function avatarInner(p){var lu=currentLocalUser(),ph=(lu&&lu.photo)||(p&&p.photo)||"";if(ph)return '<img src="'+ph+'" alt="">';return '<svg class="avatar-silhouette" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="23" r="11"/><path d="M11 58c1-12 10-19 21-19s20 7 21 19z"/></svg>';}
function readPhotoFile(file){var rd=new FileReader();rd.onload=function(){var img=new Image();img.onload=function(){var max=256,sc=Math.min(1,max/Math.max(img.width||1,img.height||1)),cv=document.createElement("canvas");cv.width=Math.max(1,Math.round((img.width||1)*sc));cv.height=Math.max(1,Math.round((img.height||1)*sc));cv.getContext("2d").drawImage(img,0,0,cv.width,cv.height);var data=cv.toDataURL("image/jpeg",0.85);pendingPhoto=data;if(S.profile){S.profile.photo=data;save();}updateLocalUser({photo:data});var av=document.getElementById("profileAvatar");if(av)av.innerHTML='<img src="'+data+'" alt="">';chrome();var av2=document.getElementById("profileAvatar");if(av2)av2.innerHTML='<img src="'+data+'" alt="">';};img.src=String(rd.result||"");};rd.readAsDataURL(file);}
function authGateHTML(mode){
  var create=mode!=="login";
  return '<div class="modal-backdrop auth-gate"><section class="modal auth-gate-card"><img class="auth-logo-img" src="assets/alioth-logo.png" alt="Alioth logo"><p class="eyebrow">ALIOTH \u00b7 BY SELVARO</p><h2>'+L("Welcome to Alioth","\u0414\u043e\u0431\u0440\u043e \u043f\u043e\u0436\u0430\u043b\u043e\u0432\u0430\u0442\u044c \u0432 Alioth","Aliothga xush kelibsiz")+'</h2><p class="modal-lead">'+L("Create an account with your email and a password to save your personal plan, progress and results.","Создайте аккаунт с email и паролем — персональный план и прогресс сохранятся.","Email va parol bilan hisob yarating — shaxsiy reja va natijalar saqlanadi.")+'</p><div class="account-tabs"><button class="'+(create?"active":"")+'" data-action="auth-gate-mode" data-value="register">'+L("Create account","\u0421\u043e\u0437\u0434\u0430\u0442\u044c \u0430\u043a\u043a\u0430\u0443\u043d\u0442","Hisob yaratish")+'</button><button class="'+(!create?"active":"")+'" data-action="auth-gate-mode" data-value="login">'+L("Sign in","\u0412\u043e\u0439\u0442\u0438","Kirish")+'</button></div><form id="gateForm" data-mode="'+(create?"register":"login")+'"><label>Email<input name="email" type="email" required placeholder="you@gmail.com" value="'+esc(QUIZ_ANS[1]||(S.profile&&S.profile.email)||"")+'"></label><label>'+L("Password (min. 9 characters)","\u041f\u0430\u0440\u043e\u043b\u044c (\u043c\u0438\u043d. 9 \u0441\u0438\u043c\u0432\u043e\u043b\u043e\u0438)","Parol (kamida 9 belgi)")+'<input name="password" type="password" minlength="9" required></label><button class="btn btn-primary full-width" id="gateSubmit">'+(create?L("Create account \u2192","\u0421\u043e\u0437\u0434\u0430\u0442\u044c \u0430\u043a\u043a\u0430\u0443\u043d\u0442 \u2192","Hisob yaratish \u2192"):L("Sign in \u2192","\u0412\u043e\u0439\u0442\u0438 \u2192","Kirish \u2192"))+'</button></form><button type="button" class="link-button" data-action="close" style="display:block;margin:10px auto 0">'+L("Not now","Не сейчас","Hozir emas")+'</button><p class="fine-print">'+L("By selvaro \u00b7 Accounts and results are saved on the server.","By selvaro \u00b7 \u0410\u043a\u043a\u0430\u0443\u043d\u0442 \u0438 \u0440\u0435\u0437\u0443\u043b\u044c\u0442\u0430\u0442\u044b \u0441\u043e\u0445\u0440\u0430\u043d\u044f\u044e\u0442\u0441\u044f \u043d\u0430 \u0441\u0435\u0440\u0432\u0435\u0440\u0435.","By selvaro \u00b7 Hisob va natijalar serverda saqlanadi.")+'</p></section></div>';
}
function showAuthGate(mode){root.innerHTML=authGateHTML(mode||"register");}
function renderGateMode(m){var f=document.getElementById("gateForm");if(f)f.dataset.mode=m;var b=document.getElementById("gateSubmit");if(b)b.textContent=m==="login"?L("Sign in \u2192","\u0412\u043e\u0439\u0442\u0438 \u2192","Kirish \u2192"):L("Create account \u2192","\u0421\u043e\u0437\u0434\u0430\u0442\u044c \u0430\u043a\u043a\u0430\u0443\u043d\u0442 \u2192","Hisob yaratish \u2192");document.querySelectorAll(".account-tabs button").forEach(function(x){x.classList.toggle("active",x.dataset.value===m);});}
function maybeAuthGate(){if(server||localStorage.getItem('fp.session'))return;showAuthGate("register");}
async function saveLocalAccount(form,isGate){
  var fd=new FormData(form),mode=form.dataset.mode||"login",email=String(fd.get("email")||"").trim().toLowerCase(),pw=String(fd.get("password")||"");
  var btn=document.getElementById(isGate?"gateSubmit":"authSubmit");if(btn)btn.disabled=true;
  function fail(msg){toast(msg);if(btn)btn.disabled=false;}
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){fail(L("Enter a valid email address.","\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043a\u043e\u0440\u0440\u0435\u043a\u0442\u043d\u044b\u0439 email.","To\u2018g\u2018ri email kiriting."));return;}
  if(pw.length<9){fail(L("Password must be at least 9 characters.","\u041f\u0430\u0440\u043e\u043b\u044c \u0434\u043e\u043b\u0436\u0435\u043d \u0431\u044b\u0442\u044c \u043d\u0435 \u043a\u043e\u0440\u043e\u0440\u0435 9 \u0441\u0438\u043c\u0432\u043e\u043b\u043e\u0432.","Parol kamida 9 belgidan iborat bo\u2018lsin."));return;}
  var users=localUsers(),hash=await hashPassword(email,pw);
  if(mode==="register"){if(users[email]){fail(L("This email already has an account \u2014 sign in instead.","\u0423 \u044d\u0442\u043e\u0433\u043e email \u0443\u0436\u0435 \u0435\u0441\u0442\u044c \u0430\u043a\u043a\u0430\u0443\u043d\u0442 \u2014 \u0432\u043e\u0439\u0434\u0438\u0442\u0435.","Bu emailda hisob bor \u2014 kirishni tanlang."));renderGateMode("login");return;}users[email]={passHash:hash,name:"",photo:"",verified:true,createdAt:new Date().toISOString()};}
  else{var u=users[email];if(!u||u.passHash!==hash){fail(L("Email or password is incorrect.","Email \u0438\u043b\u0438 \u043f\u0430\u0440\u043e\u043b\u044c \u043d\u0435\u0432\u0435\u0440\u043d\u044b.","Email yoki parol noto\u2018g\u2018ri."));return;}}
  saveLocalUsers(users);localStorage.setItem('fp.session',email);account=email;server=false;
  var rec=users[email];if(rec&&(rec.photo||rec.name)){S.profile=Object.assign({target:"7.0",minutes:60},S.profile||{},{name:(S.profile&&S.profile.name)||rec.name||"",photo:(S.profile&&S.profile.photo)||rec.photo||""});}
  save();modalRoot.innerHTML="";toast(L("Welcome! Account created \u2713","\u0414\u043e\u0431\u0440\u043e \u043f\u043e\u0436\u0430\u043b\u043e\u0432\u0430\u0442\u044c! \u0410\u043a\u043a\u0430\u0443\u043d\u0442 \u0441\u043e\u0437\u0434\u0430\u043d \u2713","Xush kelibsiz! Hisob yaratildi \u2713"));render();
}
function staticHost(){return location.protocol==="file:"||!/^https?:$/.test(location.protocol)||/\.github\.io$/.test(location.hostname);}
function dataDrawer(){
  var body='<div class="data-status"><span class="data-chip '+(server?'data-chip-cloud':'data-chip-local')+'">'+(server?t('status.cloudChip'):t('status.localChip'))+'</span>'
    +'<small>'+t('status.savedAt')+': <b>'+esc(savedLabel())+'</b></small></div>'
    +'<p class="fine-print">'+(server?t('status.cloudNote'):t('status.backupNote'))+'</p>'
+(syncStatus==="conflict"?'<p class="fine-print">'+t('syncUI.conflictText')+'</p><div class="drawer-actions"><button type="button" class="btn btn-primary full-width" data-action="sync-keep">'+t('syncUI.keepLocal')+'</button><button type="button" class="btn btn-outline full-width" data-action="sync-server">'+t('syncUI.useServer')+'</button></div>':'')
    +'<div class="drawer-actions"><button type="button" class="btn btn-primary full-width" data-action="export-data">'+t('status.export')+'</button>'
    +'<button type="button" class="btn btn-outline full-width" data-action="import-data">'+t('status.import')+'</button>'
    +'<button type="button" class="btn btn-outline full-width" data-action="open-account">'+t('data.account')+'</button>'
    +'<button type="button" class="btn btn-outline full-width" data-action="open-clear">'+t('data.reset')+'</button>'
    +'<input id="importFile" type="file" accept="application/json,.json" hidden></div>';
  modal(t('data.title'),body);
}
function unsavedWork(){
  if(run)return t('status.leaveMock');
  if(wp){var d=S.drafts[wp.id]||{text:""};if(writeInt)return t('guard.writing');}
  if((rec&&rec.state==="recording")||blob)return t('guard.speaking');
  return null;
}
function guardLeave(){
  var reason=unsavedWork();
  if(reason&&!confirm(reason))return false;
  clearInterval(writeInt);writeInt=null;
  if(rec&&rec.state==="recording")stopRec();
  return true;
}
var OAUTH={googleId:"",appleId:""};
function oauthIds(){return {google:localStorage.getItem('fp.oauthGoogle')||OAUTH.googleId,apple:localStorage.getItem('fp.oauthApple')||OAUTH.appleId};}
function loadScriptOnce(url,cb){
  var old=document.querySelector('script[data-src="'+url+'"]');
  if(old&&old.dataset.loaded==="1"){cb();return;}
  if(old){old.addEventListener('load',cb,{once:true});return;}
  var sc=document.createElement('script');sc.src=url;sc.async=true;sc.dataset.src=url;
  sc.onload=function(){sc.dataset.loaded="1";cb();};
  sc.onerror=function(){toast(t('oauth.failed',{provider:"OAuth"}));};
  document.head.appendChild(sc);
}
async function oauthFinish(provider,payload){
  try{
    var r=await serverFetch('/api/oauth/'+provider,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
    var x=await r.json().catch(function(){return {};});
    if(!r.ok)throw new Error(x.error||'Sign-in failed');
    server=true;csrf=x.csrf;account=x.user.email;admin=!!(x.user&&x.user.admin);ai=!!(x.features&&x.features.aiEvaluation);
    localStorage.removeItem('fp.session');
    var local=S;S=Object.assign(fresh(),x.data||{});
    S.settings=Object.assign({theme:"light",accent:"violet",dailyGoal:20},S.settings||{});
    var sa=Array.isArray(S.attempts)?S.attempts:[],la=Array.isArray(local.attempts)?local.attempts:[];
    if(la.length>sa.length)S.attempts=la;
    if((!S.profile||!S.profile.name)&&local.profile)S.profile=local.profile;
    save();modalRoot.innerHTML='';render();
    toast(t('oauth.welcome',{provider:provider==='google'?'Google':'Apple'}));
  }catch(e){toast(t('oauth.failed',{provider:provider==='google'?'Google':'Apple'}));}
}
function renderGoogleButton(){
  var ids=oauthIds(),el=document.getElementById('googleOauthBtn');
  if(!ids.google||!el||!window.google||!google.accounts)return;
  el.innerHTML='';
  google.accounts.id.initialize({client_id:ids.google,callback:function(resp){oauthFinish('google',{credential:resp.credential,clientId:ids.google});}});
  google.accounts.id.renderButton(el,{theme:'outline',size:'large',text:'continue_with',width:Math.min(260,el.clientWidth||260)});
}
function startGoogle(){
  var ids=oauthIds();if(!ids.google){toast(t('oauth.notConfigured'));return;}
  loadScriptOnce('https://accounts.google.com/gsi/client',renderGoogleButton);
}
function startApple(){
  var ids=oauthIds();if(!ids.apple){toast(t('oauth.notConfigured'));return;}
  loadScriptOnce('https://appleid.cdn-apple.com/appleauth/static/jsapi/appleid/1/en_US/appleid.auth.js',function(){
    if(!window.AppleID){toast(t('oauth.failed',{provider:'Apple'}));return;}
    AppleID.auth.init({clientId:ids.apple,scope:'name email',redirectURI:location.origin+location.pathname,state:Math.random().toString(36).slice(2),usePopup:true});
    AppleID.auth.signIn().then(function(res){
      if(!res||!res.authorization||!res.authorization.id_token)throw new Error('no token');
      return oauthFinish('apple',{identityToken:res.authorization.id_token,user:res.user||null,clientId:ids.apple});
    }).catch(function(){toast(t('oauth.failed',{provider:'Apple'}));});
  });
}
function oauthProvidersHTML(){
  var ids=oauthIds();
  var body='';
  if(ids.google)body+='<div id="googleOauthBtn" class="oauth-btn-wrap"></div>';
  if(ids.apple)body+='<button type="button" class="btn btn-outline full-width oauth-apple" data-action="oauth-apple">'+t('oauth.continueApple')+'</button>';
  if(!ids.google&&!ids.apple)body+='<p class="fine-print">'+t('oauth.notConfigured')+'</p>';
  return body;
}
function initOAuthButtons(){
  if(oauthIds().google)loadScriptOnce('https://accounts.google.com/gsi/client',renderGoogleButton);
}
function accountModal(){
  if(server){modal(t('accountV2.connected'),'<p>'+t('accountV2.cloudBody')+' <b>'+esc(account)+'</b>. '+t('accountV2.cloudNote')+'</p><p class="fine-print">'+t('status.savedAt')+': <b>'+esc(savedLabel())+'</b></p><button class="btn btn-outline" data-action="signout">'+t('accountV2.signOut')+'</button>');return;}
  var luAcc=currentLocalUser();
  if(luAcc){modal(t('accountV2.localTitle'),'<p>'+t('accountV2.cloudBody')+' <b>'+esc(luAcc.email)+'</b> <span class="verified-tick">✓</span></p><p class="fine-print">'+t('accountV2.localBody')+'</p><p class="fine-print">'+t('status.savedAt')+': <b>'+esc(savedLabel())+'</b> · <button class="link-button" data-action="export-data">'+t('status.export')+'</button></p><button class="btn btn-outline" data-action="signout-local">'+t('accountV2.signOut')+'</button>');return;}
  modal(t('accountV2.saveTitle'),'<p class="modal-lead">'+t('accountV2.saveLead')+'</p><div class="data-status"><span class="data-chip data-chip-local">'+t('status.localChip')+'</span><small>'+t('status.savedAt')+': <b>'+esc(savedLabel())+'</b></small></div>'+((oauthIds().google||oauthIds().apple)?'<div class="oauth-block">'+oauthProvidersHTML()+'</div><p class="oauth-sep">'+t('oauth.or')+'</p>':'')+'<div class="account-tabs"><button class="active" data-action="auth-mode" data-value="login">'+t('accountV2.signIn')+'</button><button data-action="auth-mode" data-value="register">'+t('accountV2.createAcc')+'</button></div><form id="accountForm" data-mode="login"><label>'+t('accountV2.email')+'<input name="email" type="email" required></label><label>'+t('accountV2.password')+'<input name="password" type="password" minlength="9" required></label><button class="btn btn-primary full-width" id="authSubmit">'+t('accountV2.signInSync')+'</button></form><div class="ai-key-actions"><button class="link-button" data-action="export-data">'+t('status.export')+'</button><button class="link-button" data-action="import-data">'+t('status.import')+'</button><input id="importFile" type="file" accept="application/json,.json" hidden></div><p class="fine-print">'+t('accountV2.localRemains')+'</p>');
}
function renderAuthMode(m){authKind=m;var f=document.getElementById("accountForm");if(f)f.dataset.mode=m;var b=document.getElementById("authSubmit");if(b)b.textContent=m==="login"?t('accountV2.signInSync'):t('accountV2.createSync');document.querySelectorAll(".account-tabs button").forEach(function(x){x.classList.toggle("active",x.dataset.value===m);});}
function saveAccount(form){
  serverAvailable().then(function(ok){
    if(!ok){saveLocalAccount(form,false);return;}
    serverAuthSubmit(form,false);
  });
}
async function serverAuthSubmit(form,isGate){
  var fd=new FormData(form),m=form.dataset.mode||"login",btnId=isGate?"gateSubmit":"authSubmit";
  var b=document.getElementById(btnId);if(b)b.disabled=true;
  function fail(msg){toast(msg);if(b)b.disabled=false;}
  var email=String(fd.get("email")||"").trim().toLowerCase(),pw=String(fd.get("password")||"");
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){fail(L("Enter a valid email address.","\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043a\u043e\u0440\u0440\u0435\u043a\u0442\u043d\u044b\u0439 email.","To\u2018g\u2018ri email kiriting."));return;}
  if(pw.length<9){fail(L("Password must be at least 9 characters.","\u041f\u0430\u0440\u043e\u043b\u044c \u0434\u043e\u043b\u0436\u0435\u043d \u0431\u044b\u0442\u044c \u043d\u0435 \u043a\u043e\u0440\u043e\u0440\u0435 9 \u0441\u0438\u043c\u0432\u043e\u043b\u043e\u0432.","Parol kamida 9 belgidan iborat bo\u2018lsin."));return;}
  try{
    var r=await serverFetch("/api/"+m,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:email,password:pw})});
    var x=await r.json().catch(function(){return {};});
    if(!r.ok)throw new Error(x.error||"Could not connect");
    csrf=x.csrf;account=x.user.email;admin=!!(x.user&&x.user.admin);ai=!!(x.features&&x.features.aiEvaluation);server=true;
    localStorage.removeItem('fp.session');
    mergeServerState(x.data||{},true);
    save();modalRoot.innerHTML="";toast(L("Welcome! Account created \u2713","\u0414\u043e\u0431\u0440\u043e \u043f\u043e\u0436\u0430\u043b\u043e\u0432\u0430\u0442\u044c! \u0410\u043a\u043a\u0430\u0443\u043d\u0442 \u0441\u043e\u0437\u0434\u0430\u043d \u2713","Xush kelibsiz! Hisob yaratildi \u2713"));render();
  }catch(e){toast(e.message||"Could not connect to server.");if(b)b.disabled=false;}
}
var audioPlaying=false, audioSeq=0, audioIdx=0, audioFiles=[], audioBase=null, audioTimer=null, audioObj=null, audioMidTimer=null, audioPreTimer=null, audioOnEnd=null, audioStatusFn=null;
function sectionAudioFiles(s2){
  if(!s2)return [];
  if(s2.audioFiles){
    if(s2.voice2)return (s2.audioFiles.f||[]).concat(s2.audioFiles.m||[]);
    return (s2.audioFiles||[]).slice();
  }
  if(s2.voice2){
    var a=[],i;
    for(i=1;i<=4;i++)a.push("S3-"+i+".mp3");
    for(i=1;i<=4;i++)a.push("S3M-"+i+".mp3");
    return a;
  }
  var n=s2.title.indexOf("Section 1")===0?6:s2.title.indexOf("Section 2")===0?8:s2.title.indexOf("Section 4")===0?11:0;
  var pre=s2.title.indexOf("Section 1")===0?"S1":s2.title.indexOf("Section 2")===0?"S2":"S4";
  var out=[];
  for(var k=1;k<=n;k++)out.push(pre+"-"+k+".mp3");
  return out;
}
function listenStatus(msg){
  var el=document.getElementById("listenStatus");if(el&&msg)el.textContent=msg;
  var bar=document.getElementById("lpBar");
  if(bar&&audioObj&&audioObj.duration)bar.style.width=Math.min(100,Math.round((audioObj.currentTime||0)/audioObj.duration*100))+"%";
  var main=document.querySelector('[data-action="audio"].lp-main,.tx-audio .lp-main');
  if(main)main.textContent=(audioPlaying?"■ "+L("Stop","Стоп","To‘xtatish"):"▶ "+L("Play","Слушать","Tinglash"));
}
function audioProbe(f){
  if(audioBase!==null)return Promise.resolve();
  return fetch("audio/"+f,{method:"HEAD",cache:"no-store"}).then(function(r){audioBase=r.ok?"audio/":"";}).catch(function(){audioBase="";});
}
/* One file plays at a time: the next part starts only on ended, on a load error, or when playback has been stuck for 20 s. */
function playAudio(i,review){
  var t=review||cur(),s2=t&&t.sections[i];
  if(!s2){toast(L("Audio is not available for this section.","Для этой секции нет аудио.","Bu bo‘lim uchun audio yo‘q."));return;}
  if(audioPlaying){stopAudio(false);return;}
  if(window.speechSynthesis)speechSynthesis.cancel();
  var mySeq=++audioSeq,a=new Audio(),triedAlt=false,cur1="",last=0,still=0;
  function live(){return audioPlaying&&mySeq===audioSeq;}
  audioPlaying=true;audioObj=a;audioIdx=0;
  audioFiles=sectionAudioFiles(s2).map(function(f){return f.replace(/^audio\//,"");});
  clearTimeout(audioTimer);clearTimeout(audioMidTimer);clearTimeout(audioPreTimer);
  /* Unlock the element inside the tap: Safari can refuse a play() that first happens after a pause or a network check. */
  a.muted=true;a.src=(audioBase||"")+audioFiles[0];var un=a.play();if(un&&un.catch)un.catch(function(){});
  function start(src){
    a.muted=false;last=0;still=0;a.src=src;
    var p=a.play();
    if(p&&p.catch)p.catch(function(e){if(live()&&e&&e.name==="NotAllowedError"){stopAudio(true);listenStatus(L("Your browser blocked the sound. Press Play again.","Браузер заблокировал звук. Нажмите «Слушать» ещё раз.","Brauzer ovozni blokladi. Yana bosing."));}});
  }
  function step(){
    if(!live())return;
    if(audioIdx>=audioFiles.length){audioPlaying=false;clearInterval(guard);audioObj=null;listenStatus(L("Section finished.","Секция закончилась.","Bo‘lim tugadi."));return;}
    cur1=audioFiles[audioIdx++];triedAlt=false;
    listenStatus(L("Audio is playing…","Идёт запись…","Audio ketmoqda…"));start((audioBase||"")+cur1);
  }
  function next(){
    if(!live())return;
    if(!review&&audioIdx===Math.ceil(audioFiles.length/2)&&audioIdx<audioFiles.length){
      listenStatus(L("Pause: read the remaining questions.","Пауза: прочитайте оставшиеся вопросы.","Pauza: qolgan savollarni o‘qing."));
      audioMidTimer=setTimeout(step,20000);
    }else audioTimer=setTimeout(step,250);
  }
  a.onended=function(){if(!a.muted)next();};
  a.onerror=function(){
    if(!live()||a.muted||!cur1)return;
    if(!triedAlt){triedAlt=true;start(audioBase==="audio/"?cur1:"audio/"+cur1);return;}
    listenStatus(L("Part of the audio did not load.","Часть аудио не загрузилась.","Audioning bir qismi yuklanmadi."));next();
  };
  a.ontimeupdate=function(){if(live()&&!a.muted){var bar=document.getElementById("lpBar");if(bar&&a.duration)bar.style.width=Math.min(100,a.currentTime/a.duration*100)+"%";}};
  var guard=setInterval(function(){
    if(!live()){clearInterval(guard);return;}
    if(!cur1||a.ended||a.muted)return;
    if(a.currentTime!==last){last=a.currentTime;still=0;return;}
    if(++still===20){still=0;cur1="";a.pause();next();}
  },1000);
  audioProbe(audioFiles[0]).then(step);
}
function stopAudio(silent){
  audioSeq++;
  audioPlaying=false;
  audioIdx=0;
  if(audioTimer)clearTimeout(audioTimer);
  if(audioMidTimer)clearTimeout(audioMidTimer);
  if(audioPreTimer)clearTimeout(audioPreTimer);
  if(window.speechSynthesis)speechSynthesis.cancel();
  if(audioObj){try{audioObj.pause();audioObj.currentTime=0;}catch(e){}audioObj=null;}
  listenStatus("");
  if(!silent){
    document.querySelectorAll('[data-action="audio"]').forEach(function(bn){
      bn.disabled=false;var bb=bn.querySelector("b");if(bb&&/^(Playing|Loading voice|Now the second speaker)/.test(bb.textContent))bb.textContent=bb.textContent.replace(/^(Playing|Loading voice|Now the second speaker).*/,"Play section");
      var sm2=bn.querySelector("small");if(sm2)sm2.textContent="Natural voice \u00b7 replay allowed";
    });
  }
}
function aiHelp(){modal("Enable full AI feedback",'<p class="modal-lead">On this public site the built-in checker works instantly. For full AI feedback you can paste a personal OpenAI key in Settings (stored only in this browser), or run the local server with OPENAI_API_KEY=your-key.</p><div class="setup-steps"><code>OPENAI_API_KEY=your-key</code><p>PowerShell: $env:OPENAI_API_KEY="your-key"; node server.js</p></div>');}
/* Public IELTS average conversions: Listening and Academic Reading differ below band 8. */
function bandRaw(n,reading){var t=reading?[[39,9],[37,8.5],[35,8],[33,7.5],[30,7],[27,6.5],[23,6],[19,5.5],[15,5],[13,4.5],[10,4],[8,3.5],[6,3],[4,2.5],[2,2]]:[[39,9],[37,8.5],[35,8],[32,7.5],[30,7],[26,6.5],[23,6],[18,5.5],[16,5],[13,4.5],[10,4],[8,3.5],[6,3],[4,2.5],[2,2]];for(var i=0;i<t.length;i++)if(n>=t[i][0])return t[i][1];return n>0?1:0;}

async function init(){
  try{
    if(apiBase()!==null&&!location.search.includes("preview=local")){
      var r=await serverFetch("/api/session");
      if(r.ok){
        var x=await r.json();
        if(x.authenticated){
          server=true;csrf=x.csrf;account=x.user.email;admin=!!(x.user&&x.user.admin);ai=!!(x.features&&x.features.aiEvaluation);
          var d=await serverFetch("/api/data");
          if(d.ok){
            var q=await d.json();
            var srvObj=q.data||{};
            mergeServerState(srvObj);          }
        }else{server=false;}
      }
    }
  }catch(e){server=false;}
    var startFresh=/[?&]start=1(?:&|$)/.test(location.search);
  if(startFresh){
    try{localStorage.removeItem('fp.funnel');localStorage.removeItem('fp.stage');localStorage.removeItem('fp.quizState');localStorage.removeItem('fp.miniState');}catch(e){}
    QUIZ_STEP=0;QUIZ_ANS={};wheelSpinning=false;page="home";
    try{if(location.hash&&location.hash.length>1)sessionStorage.setItem('fp.returnTo',location.hash);}catch(e){}
    try{history.replaceState(null,"",location.pathname);}catch(e){}
  }
  var p=startFresh?"":location.hash.slice(1);
  if(["home","mocks","writing","speaking","plan","vocab","games","tools","results","profile","today","xray","blitz","pricing","settings"].indexOf(p)>=0)page=p;
  var dm=/^duel=(\d{1,9})\.(\d{1,5})(?:\.(.{0,90}))?$/.exec(p);if(dm){var dn="";try{dn=decodeURIComponent(dm[3]||"").slice(0,24);}catch(e){}bz={st:"intro",duel:{seed:Number(dm[1]),score:Number(dm[2]),name:dn}};page="blitz";}
  render();initOAuthButtons();
  if('serviceWorker' in navigator){window.addEventListener('load',function(){navigator.serviceWorker.register('sw.js').then(function(reg){reg.addEventListener('updatefound',function(){var nw=reg.installing;if(!nw)return;nw.addEventListener('statechange',function(){if(nw.state==='installed'&&navigator.serviceWorker.controller){var b=document.getElementById('swUpdate');if(b)b.hidden=false;}});});}).catch(function(){});});var swb=document.getElementById('swUpdate');if(swb)swb.addEventListener('click',function(){if(navigator.serviceWorker&&navigator.serviceWorker.controller)navigator.serviceWorker.controller.postMessage('SKIP_WAITING');setTimeout(function(){location.reload();},350);});}
  if(apiBase()!==null&&(localStorage.getItem('fp.oauthGoogle')||localStorage.getItem('fp.oauthApple'))){try{var cfg=await serverFetch('/api/config');if(cfg.ok){var cj=await cfg.json();if(cj&&cj.oauth){OAUTH.googleId=cj.oauth.googleId||"";OAUTH.appleId=cj.oauth.appleId||"";initOAuthButtons();}}}catch(e){}}
}
init();
})();

/* mobile: compact bottom nav + "all sections" sheet */
(function(){
  var btn=document.getElementById("mobileMoreBtn"),sheet=document.getElementById("mobileSheet"),
      back=document.getElementById("mobileSheetBackdrop"),close=document.getElementById("mobileSheetClose");
  if(!btn||!sheet||!back)return;
  var sheetPages=["today","writing","speaking","plan","vocab","games","tools","profile","settings"];
  function setOpen(open){
    sheet.hidden=!open;back.hidden=!open;
    btn.setAttribute("aria-expanded",open?"true":"false");
    btn.classList.toggle("active",open||sheetPages.indexOf((location.hash||"").slice(1))>=0);
  }
  function sync(){if(!sheet.hidden)return;btn.classList.toggle("active",sheetPages.indexOf((location.hash||"").slice(1))>=0);}
  btn.addEventListener("click",function(){setOpen(sheet.hidden);});
  back.addEventListener("click",function(){setOpen(false);});
  if(close)close.addEventListener("click",function(){setOpen(false);});
  sheet.addEventListener("click",function(e){if(e.target.closest("[data-page]"))setOpen(false);});
  document.addEventListener("keydown",function(e){if(e.key==="Escape")setOpen(false);});
  window.addEventListener("hashchange",sync);
  sync();
})();
