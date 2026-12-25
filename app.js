(function(){
"use strict";
var TR = {
  en: {
    nav: {yourLearning:"YOUR LEARNING", home:"Home", mocks:"Mock tests", writing:"Writing", speaking:"Speaking", plan:"Study plan", vocab:"Vocabulary", games:"Games", tools:"Tools", results:"Results", settings:"Settings"},
    home: {kicker:"YOUR NEXT MILESTONE", title:"Make your next <em>band</em> happen.", desc:"Thoughtful practice, clear feedback, and a path that fits your goal.", explore:"Explore free mocks ↗", writing:"Open Writing studio →", welcomeBack:"Welcome back, {name}.", littleProgress:"A little progress, every day.", freePractice:"FREE IELTS-STYLE PRACTICE", yourTarget:"YOUR TARGET", ieltsBand:"IELTS band", everyStep:"Every focused practice brings the goal closer.", goodMorning:"Good {time}, {name}.", oneStep:"One focused session is a step forward.", fourSkills:"YOUR FOUR SKILLS", practiceProfile:"Practice profile", seeProgress:"See progress ↗", todayPath:"Today's path", chooseSkill:"Choose one skill", reviewAnswers:"Review your answers", startPractice:"Start free practice →", latestResult:"Latest result", attempts:"attempts", keepMomentum:"KEEP YOUR MOMENTUM", writingStudio:"Writing studio", writingSub:"234 prompts · editor & timer", speakingRoom:"Speaking room", speakingSub:"Part 1, cue cards & practice", nextStep:"CHOOSE YOUR NEXT STEP", honesty:"✳ Original IELTS-style practice, not official or copied exam material."},
    mocks: {kicker:"IELTS PRACTICE LIBRARY", title:"Mocks that live here.", subtitle:"Full-length original practice papers, with a timer, answer review and estimated band.", libCount:"80 questions inside", noticeTitle:"Practice freely, right here.", noticeText:"Original IELTS-style papers; no GoPrep or official-site account needed. These are not official or copied exam questions.", noPaywall:"NO PAYWALL", builtFor:"BUILT FOR REAL PRACTICE", f1:"Timed attempts", f2:"40 questions", f3:"Explanations", f4:"Saved results", moreThan:"MORE THAN MULTIPLE CHOICE", writeSay:"Write it. Say it.<br><em>Get useful feedback.</em>", writingPrompts:"Explore 234 original writing prompts and 50 speaking cue cards.", openWriting:"Open Writing →", exploreSpeaking:"Explore Speaking ↗", library:"IELTS PRACTICE LIBRARY", freeOriginal:"FREE · ORIGINAL", questions:"questions", suggestedTime:"suggested time", bandEstimate:"band estimate", lastScore:"Last score · {band}", notAttempted:"Not attempted yet", practiseAgain:"Practise again", startMock:"Start mock", backToLibrary:"← Back to library", leaveConfirm:"Leave this mock? Answers will not be submitted.", timeLeft:"TIME LEFT", paperMap:"PAPER MAP", questions:"Questions", finishMock:"Finish mock →", timeComplete:"TIME COMPLETE", mockComplete:"MOCK COMPLETE", reviewAnswers2:"Learn from every answer", chooseAnother:"Choose another mock →", unofficialEstimate:"Unofficial practice estimate. Conversion varies by IELTS version; this original mock uses its own scale.", answerReview:"ANSWER REVIEW", q:"Q", yourAnswer:"Your answer:", notAnswered:"Not answered", correct:"Correct", incorrect:"Incorrect", readTranscript:"Read the practice transcript", section:"Section", originalPractice:"Original practice questions · score is an estimate."},
    writing: {kicker:"IELTS WRITING", title:"Writing studio.", subtitle:"Original timed prompts with a saved editor and optional AI criteria feedback.", prompts:"prompts", buildResponse:"BUILD A BETTER RESPONSE", purpose:"Practise with purpose.<br><em>Improve one step at a time.</em>", task1Visuals:"Task 1 visuals, letters and Task 2 essays.", task1:"TASK 1", task2:"TASK 2", searchPlaceholder:"Search prompts…", taskSwitch1:"Task 1 · {n} prompts", taskSwitch2:"Task 2 · {n} prompts", promptsCount:"prompts", yourResponse:"YOUR RESPONSE", timer:"Start {min} min timer", words:"words", target:"target", clear:"Clear", requestFeedback:"Request AI feedback →", aiEstimate:"AI assessment is an estimate, never an official band. Your response is sent only when you request feedback.", atLeast:"At least {min} words · {min} minutes", taskAchievement:"Task Achievement", coherence:"Coherence & Cohesion", lexical:"Lexical Resource", grammar:"Grammar Range & Accuracy", originalPrompt:"Original practice prompt · not official IELTS", backToPrompts:"← Prompt library", backToPromptsShort:"← Prompts", minWords70:"Write at least 70 words before requesting feedback.", aiNotEnabled:"AI scoring is not enabled", aiSetup:"No band will be invented. Set OPENAI_API_KEY=your-key on the server, restart it and sign in to enable assessment.", sendConfirm:"Send your response for an unofficial AI assessment?", assessing:"Assessing…", estimatedTaskBand:"ESTIMATED TASK BAND", aiFeedback:"AI FEEDBACK · UNOFFICIAL ESTIMATE", strengths:"Strengths", nextSteps:"Next steps", myResults:"My results →", clearDraftConfirm:"Clear this draft?", writingTimeUp:"Writing time is up. Your draft is saved.", timerRunning:"Timer running", task1Label:"Task 1 · {n} prompts", task2Label:"Task 2 · {n} prompts"},
    speaking: {kicker:"IELTS SPEAKING", title:"Speaking room.", subtitle:"Practise Part 1, cue cards, Part 3 follow-ups and recorded responses.", cueCards:"original cue cards", part1:"01 · Part 1", part2:"02 · Part 2 + 3", full:"03 · Full practice", part1Topic:"PART 1 TOPIC", introduction:"INTRODUCTION & INTERVIEW", tip:"Answer in a few connected sentences. Add a reason or example.", part2LongTurn:"PART 2 · LONG TURN", prepare:"1 min prepare", speak:"up to 2 min speak", startPrep:"Start preparation →", part3:"PART 3 · FOLLOW-UP DISCUSSION", developTopic:"Develop the topic", yourSpeaking:"YOUR SPEAKING PRACTICE", record:"Record an answer", recordingReady:"Recording ready", micStarts:"Microphone starts only when you press Record. Audio stays in this tab until requested assessment.", recordingReady2:"Recording is ready in this tab.", record:"Record", stop:"Stop", discard:"Discard", requestFeedback2:"Request AI feedback →", audioEstimate:"Audio-based AI feedback is an estimate, never an official score.", cueLibrary:"CUE CARD LIBRARY", searchCue:"Search cue cards…", speakNaturally:"Speak naturally. Develop ideas instead of memorising a perfect answer.", part1Short:"Part 1", part2Short:"Part 2 + 3", fullShort:"Full practice", partX:"Part {x} / 3", interview:"Part 1 · interview questions", longTurn:"Part 2 · preparation and long turn", discussion:"Part 3 · discussion follow-ups", prevPart:"← Previous part", nextPart:"Next part →", speakingFeedback:"SPEAKING FEEDBACK · UNOFFICIAL", responseReviewed:"Your response, reviewed.", feedbackBased:"Feedback is based on your recording.", estimatedBand:"ESTIMATED BAND", fourCriteria:"FOUR IELTS CRITERIA", transcript:"Transcript", results2:"My results →", oneMinPrep:"One minute to prepare; then record your response.", micUnavailable:"Microphone unavailable. Check browser permissions.", notConfigured:"The recorder works, but no band or pronunciation feedback is fabricated.", sendAudioConfirm:"Send this audio for an unofficial IELTS speaking assessment?", preparingAudio:"Preparing the audio assessment…", assessmentFailed:"Assessment failed.", noBandReturned:"No estimated band returned.", speakingReviewed:"Your response, reviewed."},
    plan: {kicker:"YOUR STUDY PLAN", title:"Personalised daily plan.", subtitle:"We build a day-by-day plan from your exam date, focused on your weakest skill.", setGoal:"Set your target score and exam date to get your plan.", targetScore:"Target overall band", examDate:"Exam date", daysLeft:"days left until your exam", generatePlan:"Generate my plan", today:"Today", task:"Task", skill:"Skill", duration:"min", completed:"Completed", noPlan:"No plan yet. Set your goal and exam date in Profile.", weakSkill:"Focus on your weakest skill first.", streak:"streak", reminders:"Study reminders", reminderTime:"Reminder time", examCountdown:"Countdown to exam"},
    vocab: {kicker:"YOUR VOCABULARY", title:"Spaced-repetition flashcards.", subtitle:"Words come back for review on a schedule so they stick.", addWord:"Add word", word:"Word", translation:"Translation", example:"Example sentence", known:"Known", learning:"Learning", review:"Review", noWords:"No words yet. Add your first word.", saveWord:"Save word", deleteWord:"Delete", reviewMode:"Review mode", flip:"Flip card", correct:"I knew it", wrong:"I forgot it"},
    games: {kicker:"IELTS GAMES", title:"Train through play.", subtitle:"Short games to sharpen reading speed, listening and vocabulary.", runner:"IELTS Runner", runnerDesc:"Reading speed game — spot the correct word before time runs out.", speakOrDie:"Speak or Die", speakOrDieDesc:"Quick speaking drills on a timer.", speakingChallenge:"Speaking Challenge", speakingChallengeDesc:"Answer cue-card questions under pressure.", play:"Play"},
    tools: {kicker:"FREE IELTS TOOLS", title:"Band calculators & converters.", subtitle:"Work out your band score and compare it with other exams.", bandCalc:"IELTS band score calculator", bandCalcDesc:"Average your four skill bands.", listeningCalc:"Listening score calculator", listeningCalcDesc:"Get your Listening band from correct answers out of 40.", readingCalc:"Reading score calculator", readingCalcDesc:"Get your Academic Reading band from correct answers out of 40.", converter:"IELTS score converter", converterDesc:"Compare IELTS with TOEFL, Duolingo, PTE and CEFR.", correctAnswers:"Correct answers out of 40", calculate:"Calculate", estimatedBand:"Estimated band", overallBand:"Overall band", universityReqs:"University IELTS requirements", speakingTopics:"Speaking topic generator", writingTopics:"Writing topic generator"},
    results: {kicker:"YOUR PRACTICE DATA", title:"Progress, honestly shown.", subtitle:"Latest estimates and saved attempts; one result is never called your historical average.", practiceHistory:"Practice history", latestEstimate:"Latest estimate", noAssessedPractice:"No assessed practice", attemptsHistory:"attempts", aiEstimate:"AI estimate", emptyHistory:"Complete a mock or request AI feedback to see a result.", allScoresEstimate:"All scores are estimates, not official IELTS results.", skillUpper:"{skill} LATEST", latest:"Latest · {date}", noAssessed:"No assessed practice"},
    profile: {kicker:"YOUR LEARNING PROFILE", title:"Set your direction.", subtitle:"Your self-reported level is a personal estimate, not an IELTS assessment.", ieltsGoal:"YOUR IELTS GOAL", yourName:"Your name", targetBand:"Target band", englishLevel:"English level", examDate:"Exam date", dailyStudy:"Daily study time", saveProfile:"Save profile →", profileSaved:"Profile saved.", welcomeBack2:"Welcome back, {name}.", progressStarts:"Your progress starts here", completePractice:"Complete a practice to see your first result."},
    settings: {kicker:"PREFERENCES", title:"Make it comfortable.", subtitle:"Choose a colour theme and manage practice data.", colourTheme:"Colour theme", light:"Light · forest and ivory", dark:"Dark · juniper and moss", aiScoring:"AI scoring", aiConfigured:"Configured on server", aiNotConfigured:"Not configured. Set OPENAI_API_KEY on the server and restart node server.js. No bands are invented.", clearData:"Clear local data", clearDataBtn:"Clear this browser's profile and attempts", clearDataConfirm:"Clear this browser's profile, drafts and attempts?", dataCleared:"Local data cleared.", connected:"Synced ✓", saveSync:"Save & sync ↗", accountConnected:"Account connected", signedInAs:"Signed in as {email}. Your progress syncs with this server.", signOut:"Sign out", createAccount:"Create account", signIn:"Sign in", email:"Email", password:"Password (min 9 chars)", signInSync:"Sign in & sync →", createAccountSync:"Create account & sync →", connecting:"Connecting…", accountConnected2:"Account connected and progress synced.", localPractice:"Local browser practice remains available without an account.", aiHelpTitle:"Enable AI feedback", aiHelpText:"Alioth will not make up scores. To turn on writing and speaking estimates, add an API key to the server and restart the app.", setupSteps:"OPENAI_API_KEY=your-key", setupHint:"PowerShell: set $env:OPENAI_API_KEY before running node server.js. Keep the key server-side.", notConfiguredModal:"AI speaking scoring is not enabled", notConfiguredText:"The recorder works, but no band or pronunciation feedback is fabricated.", setApiKey:"Set OPENAI_API_KEY=your-key on the server and restart it. Your audio uploads only when you request assessment.", uploadOnly:"Your audio uploads only when you request assessment."},
    common: {save:"Save", cancel:"Cancel", close:"Close", back:"Back", next:"Next", previous:"Previous", submit:"Submit", finish:"Finish", skip:"Skip", or:"or", minutes:"min", word:"word", words:"words", question:"Question", section:"Section", part:"Part", free:"FREE", original:"ORIGINAL", estimate:"Estimate", unofficial:"Unofficial", official:"Official", yes:"Yes", no:"No", ok:"OK", loading:"Loading…", error:"Error", success:"Success", tryAgain:"Try again"}
  },
  ru: {
    nav: {yourLearning:"ВАШЕ ОБУЧЕНИЕ", home:"Главная", mocks:"Мок-тесты", writing:"Письмо", speaking:"Говорение", plan:"План занятий", vocab:"Словарь", games:"Игры", tools:"Инструменты", results:"Результаты", settings:"Настройки"},
    home: {kicker:"ВАША СЛЕДУЮЩАЯ ЦЕЛЬ", title:"Достигните следующего <em>балла</em>.", desc:"Продуманная практика, понятная обратная связь и путь, который подходит именно вам.", explore:"Открыть бесплатные тесты ↗", writing:"Открыть мастерскую письма →", welcomeBack:"С возвращением, {name}.", littleProgress:"Каждый день — маленький шаг вперед.", freePractice:"БЕСПЛАТНАЯ ПРАКТИКА В ФОРМАТЕ IELTS", yourTarget:"ВАША ЦЕЛЬ", ieltsBand:"Балл IELTS", everyStep:"Каждая сосредоточенная практика приближает к цели.", goodMorning:"Доброе {time}, {name}.", oneStep:"Одна сосредоточенная сессия — это шаг вперед.", fourSkills:"ЧЕТЫРЕ НАВЫКА", practiceProfile:"Ваш профиль практики", seeProgress:"См. прогресс ↗", todayPath:"Путь на сегодня", chooseSkill:"Выберите один навык", reviewAnswers:"Проверьте свои ответы", startPractice:"Начать бесплатную практику →", latestResult:"Последний результат", attempts:"попыток", keepMomentum:"СОХРАНИТЕ ИМПУЛЬС", writingStudio:"Мастер письма", writingSub:"234 подсказки · редактор и таймер", speakingRoom:"Комната говорения", speakingSub:"Часть 1, карточки подсказок и практика", nextStep:"ВЫБЕРИТЕ СВОЙ СЛЕДУЮЩИЙ ШАГ", honesty:"✳ Оригинальная практика в стиле IELTS, не официальные или скопированные экзаменационные материалы."},
    mocks: {kicker:"БИБЛИОТЕКА ПРАКТИКИ IELTS", title:"Тесты, которые живут здесь.", subtitle:"Полноразмерные оригинальные пробные тесты с таймером, проверкой ответов и примерным баллом.", libCount:"80 вопросов внутри", noticeTitle:"Практикуйтесь бесплатно прямо здесь.", noticeText:"Оригинальные тесты в стиле IELTS; не нужен аккаунт GoPrep или официального сайта. Это не официальные или скопированные экзаменационные вопросы.", noPaywall:"БЕЗ ОПЛАТЫ", builtFor:"СОЗДАНО ДЛЯ РЕАЛЬНОЙ ПРАКТИКИ", f1:"Ограниченное по времени прохождение", f2:"40 вопросов", f3:"Разъяснения", f4:"Сохраненные результаты", moreThan:"БОЛЬШЕ ЧЕМ ТОЛЬКО ВЫБОР", writeSay:"Пишите. Говорите.<br><em>Получите полезную обратную связь.</em>", writingPrompts:"Исследуйте 234 оригинальных подсказки для письма и 50 карточек для говорения.", openWriting:"Открыть письмо →", exploreSpeaking:"Исследовать говорение ↗", library:"БИБЛИОТЕКА ПРАКТИКИ IELTS", freeOriginal:"БЕСПЛАТНО · ОРИГИНАЛЬНО", questions:"вопросов", suggestedTime:"предполагаемое время", bandEstimate:"примерный балл", lastScore:"Последний балл · {band}", notAttempted:"Еще не пройдено", practiseAgain:"Пройти снова", startMock:"Начать тест", backToLibrary:"← Назад в библиотеку", leaveConfirm:"Покинуть этот тест? Ответы не будут отправлены.", timeLeft:"ВРЕМЯ ОСТАЛОСЬ", paperMap:"КАРТА БЛАНКА", questions:"Вопросы", finishMock:"Завершить тест →", timeComplete:"ВРЕМЯ ВЫШЛО", mockComplete:"ТЕСТ ЗАВЕРШЕН", reviewAnswers2:"Узнайте из каждого ответа", chooseAnother:"Выбрать другой тест →", unofficialEstimate:"Примерная оценка практики. Конвертация варьируется в зависимости от версии IELTS; этот оригинальный тест использует свою шкалу.", answerReview:"ПРОВЕРКА ОТВЕТОВ", q:"Вопрос", yourAnswer:"Ваш ответ:", notAnswered:"Не отвечено", correct:"Правильно", incorrect:"Неправильно", readTranscript:"Прочитать транскрипт практики", section:"Раздел", originalPractice:"Оригинальные вопросы практики · балл является примерным."},
    writing: {kicker:"ПИСЬМО IELTS", title:"Мастер письма.", subtitle:"Оригинальные временные подсказки с сохраняющимся редактором и необязательной обратной связью по критериям AI.", prompts:"подсказок", buildResponse:"СОЗДАЙТЕ ЛУЧШИЙ ОТВЕТ", purpose:"Практикуйтесь с целью.<br><em>Улучшайтесь шаг за шагом.</em>", task1Visuals:"Визуальные материалы Задания 1, письма и эссе Задания 2.", task1:"ЗАДАНИЕ 1", task2:"ЗАДАНИЕ 2", searchPlaceholder:"Поиск подсказок…", taskSwitch1:"Задание 1 · {n} подсказок", taskSwitch2:"Задание 2 · {n} подсказок", promptsCount:"подсказок", yourResponse:"ВАШ ОТВЕТ", timer:"Запустить таймер {min} мин", words:"слов", target:"цель", clear:"Очистить", requestFeedback:"Запросить обратную связь AI →", aiEstimate:"Оценка AI является примерной, никогда не официальным баллом. Ваш ответ отправляется только когда вы запрашиваете обратную связь.", atLeast:"Не менее {min} слов · {min} минут", taskAchievement:"Достижение задания", coherence:"Связность и логичность", lexical:"Лексический ресурс", grammar:"Грамматический охват и точность", originalPrompt:"Оригинальная подсказка для практики · не официальный IELTS", backToPrompts:"← Библиотека подсказок", backToPromptsShort:"← Подсказки", minWords70:"Напишите не менее 70 слов перед запросом обратной связи.", aiNotEnabled:"Оценка AI не включена", aiSetup:"Никакой балл не будет изобретен. Установите OPENAI_API_KEY=your-key на сервере, перезапустите его и войдите, чтобы включить оценку.", sendConfirm:"Отправить ваш ответ для примерной оценки AI?", assessing:"Оценка…", estimatedTaskBand:"ПРИМЕРНЫЙ БАЛЛ ЗА ЗАДАНИЕ", aiFeedback:"ОБРАТНАЯ СВЯЗЬ AI · ПРИМЕРНАЯ ОЦЕНКА", strengths:"Сильные стороны", nextSteps:"Следующие шаги", myResults:"Мои результаты →", clearDraftConfirm:"Очистить этот черновик?", writingTimeUp:"Время на письмо истекло. Ваш черновик сохранен.", timerRunning:"Таймер запущен", task1Label:"Задание 1 · {n} подсказок", task2Label:"Задание 2 · {n} подсказок"},
    speaking: {kicker:"ГОВОРЕНИЕ IELTS", title:"Комната говорения.", subtitle:"Практикуйте Часть 1, карточки подсказок, Часть 3 уточняющие вопросы и записанные ответы.", cueCards:"оригинальных карточек подсказок", part1:"01 · Часть 1", part2:"02 · Часть 2 + 3", full:"03 · Полная практика", part1Topic:"ТЕМА ЧАСТИ 1", introduction:"ЗНАКОМСТВО И ИНТЕРВЬЮ", tip:"Отвечайте несколькими связанными предложениями. Добавьте причину или пример.", part2LongTurn:"ЧАСТЬ 2 · ДЛИТЕЛЬНЫЙ ОТВЕТ", prepare:"1 мин подготовка", speak:"до 2 мин ответ", startPrep:"Начать подготовку →", part3:"ЧАСТЬ 3 · УТОЧНЯЮЩИЙ ОБСУДЖЕНИЕ", developTopic:"Развить тему", yourSpeaking:"ВАША ПРАКТИКА ГОВОРЕНИЯ", record:"Записать ответ", recordingReady:"Запись готова", micStarts:"Микрофон включается только когда вы нажимаете Record. Аудио остается на этой вкладке до запроса оценки.", recordingReady2:"Запись готова на этой вкладке.", record:"Записать", stop:"Остановить", discard:"Отклонить", requestFeedback2:"Запросить обратную связь AI →", audioEstimate:"Оценка AI на основе аудио является примерной, никогда не официальным счетом.", cueLibrary:"БИБЛИОТЕКА КАРТОЧЕК ПОДСКАЗОК", searchCue:"Поиск карточек подсказок…", speakNaturally:"Говорите естественно. Развивайте идеи, а не запоминайте идеальный ответ.", part1Short:"Часть 1", part2Short:"Часть 2 + 3", fullShort:"Полная практика", partX:"Часть {x} / 3", interview:"Часть 1 · вопросы интервью", longTurn:"Часть 2 · подготовка и длительный ответ", discussion:"Часть 3 · уточняющие вопросы обсуждения", prevPart:"← Предыдущая часть", nextPart:"Следующая часть →", speakingFeedback:"ОБРАТНАЯ СВЯЗЬ ПО ГОВОРЕНИЮ · НЕОФИЦИАЛЬНО", responseReviewed:"Ваш ответ просмотрен.", feedbackBased:"Обратная связь основана на вашей записи.", estimatedBand:"ПРИМЕРНЫЙ БАЛЛ", fourCriteria:"ЧЕТЫРЕ КРИТЕРИЯ IELTS", transcript:"Транскрипт", results2:"Мои результаты →", oneMinPrep:"Одна минута на подготовку; затем запишите свой ответ.", micUnavailable:"Микрофон недоступен. Проверьте разрешения браузера.", notConfigured:"Диктофон работает, но балл или обратная связь по произношению не выдумываются.", sendAudioConfirm:"Отправить это аудио для примерной оценки говорения IELTS?", preparingAudio:"Подготовка аудиооценки…", assessmentFailed:"Оценка не удалась.", noBandReturned:"Примерный балл не возвращен.", speakingReviewed:"Ваш ответ просмотрен."},
    plan: {kicker:"ВАШ ПЛАН ЗАНЯТИЙ", title:"Персонализированный дневной план.", subtitle:"Мы создаем план день за днем от даты вашего экзамена, ориентируясь на ваш слабейший навык.", setGoal:"Установите ваш целевой балл и дату экзамена, чтобы получить план.", targetScore:"Целевой общий балл", examDate:"Дата экзамена", daysLeft:"дней до вашего экзамена", generatePlan:"Создать мой план", today:"Сегодня", task:"Задание", skill:"Навык", duration:"мин", completed:"Завершено", noPlan:"Плана еще нет. Установите вашу цель и дату экзамена в Профиле.", weakSkill:"Сначала сосредоточьтесь на вашем слабейшем навыке.", streak:"серия", reminders:"Напоминания о занятиях", reminderTime:"Время напоминания", examCountdown:"Обратный отсчет до экзамена"},
    vocab: {kicker:"ВАШ СЛОВАРЬ", title:"Карточки с интервалом повторений.", subtitle:"Слова возвращаются на повторение по расписанию, чтобы закрепиться.", addWord:"Добавить слово", word:"Слово", translation:"Перевод", example:"Пример предложения", known:"Известно", learning:"Изучается", review:"Повторение", noWords:"Еще нет слов. Добавьте свое первое слово.", saveWord:"Сохранить слово", deleteWord:"Удалить", reviewMode:"Режим повторения", flip:"Перевернуть карточку", correct:"Я знал это", wrong:"Я забыл это"},
    games: {kicker:"ИГРЫ IELTS", title:"Тренируйтесь в игре.", subtitle:"Короткие игры для развития скорости чтения, слушания и словаря.", runner:"IELTS Runner", runnerDesc:"Игра на скорость чтения — найдите правильное слово до истечения времени.", speakOrDie:"Speak or Die", speakOrDieDesc:"Быстрые упражнения на говорение по таймеру.", speakingChallenge:"Speaking Challenge", speakingChallengeDesc:"Отвечайте на вопросы карточек подсказок под давлением.", play:"Играть"},
    tools: {kicker:"БЕСПЛАТНЫЕ ИНСТРУМЕНТЫ IELTS", title:"Калькуляторы и конвертеры баллов.", subtitle:"Рассчитайте свой балл и сравните его с другими экзаменами.", bandCalc:"Калькулятор балла IELTS", bandCalcDesc:"Усредните ваши четыре балла за навыки.", listeningCalc:"Калькулятор балла за аудирование", listeningCalcDesc:"Получите ваш балл за аудирование по правильным ответам из 40.", readingCalc:"Калькулятор балла за чтение", readingCalcDesc:"Получите ваш академический балл за чтение по правильным ответам из 40.", converter:"Конвертер баллов IELTS", converterDesc:"Сравните IELTS с TOEFL, Duolingo, PTE и CEFR.", correctAnswers:"Правильных ответов из 40", calculate:"Рассчитать", estimatedBand:"Примерный балл", overallBand:"Общий балл", universityReqs:"Требования университетов по IELTS", speakingTopics:"Генератор тем для говорения", writingTopics:"Генератор тем для письма"},
    results: {kicker:"ВАШИ ДАННЫЕ ПРАКТИКИ", title:"Прогресс, показан честно.", subtitle:"Последние оценки и сохраненные попытки; один результат никогда не называется вашим историческим средним.", practiceHistory:"История практики", latestEstimate:"Последняя оценка", noAssessedPractice:"Нет оцененной практики", attemptsHistory:"попыток", aiEstimate:"Оценка AI", emptyHistory:"Пройдите тест или запросите обратную связь AI, чтобы увидеть результат.", allScoresEstimate:"Все баллы являются примерными, не официальными результатами IELTS.", skillUpper:"{skill} ПОСЛЕДНИЙ", latest:"Последний · {date}", noAssessed:"Нет оцененной практики"},
    profile: {kicker:"ВАШ ПРОФИЛЬ ОБУЧЕНИЯ", title:"Задайте свое направление.", subtitle:"Ваш самооцененный уровень является личной оценкой, не оценкой IELTS.", ieltsGoal:"ВАША ЦЕЛЬ IELTS", yourName:"Ваше имя", targetBand:"Целевой балл", englishLevel:"Уровень английского", examDate:"Дата экзамена", dailyStudy:"Ежедневное время обучения", saveProfile:"Сохранить профиль →", profileSaved:"Профиль сохранен.", welcomeBack2:"С возвращением, {name}.", progressStarts:"Ваш прогресс начинается здесь", completePractice:"Пройдите практику, чтобы увидеть свой первый результат."},
    settings: {kicker:"ПРЕДПОЧТЕНИЯ", title:"Сделайте это комфортным.", subtitle:"Выберите цветовую тему и управляйте данными практики.", colourTheme:"Цветовая тема", light:"Светлая · коралл и белый", dark:"Тёмная · графит и мята", aiScoring:"Оценка AI", aiConfigured:"Настроено на сервере", aiNotConfigured:"Не настроено. Установите OPENAI_API_KEY на сервере и перезапустите node server.js. Баллы не выдумываются.", clearData:"Очистить локальные данные", clearDataBtn:"Очистить профиль и попытки этого браузера", clearDataConfirm:"Очистить профиль, черновики и попытки этого браузера?", dataCleared:"Локальные данные очищены.", connected:"Синхронизировано ✓", saveSync:"Сохранить и синхронизировать ↗", accountConnected:"Аккаунт подключен", signedInAs:"Вы вошли как {email}. Ваш прогресс синхронизируется с этим сервером.", signOut:"Выйти", createAccount:"Создать аккаунт", signIn:"Войти", email:"Электронная почта", password:"Пароль (мин. 9 символов)", signInSync:"Войти & синхронизировать →", createAccountSync:"Создать аккаунт & синхронизировать →", connecting:"Подключение…", accountConnected2:"Аккаунт подключен и прогресс синхронизирован.", localPractice:"Локальная практика в браузере остается доступной без аккаунта.", aiHelpTitle:"Включить обратную связь AI", aiHelpText:"Alioth не будет выдумывать баллы. Чтобы включить примерные оценки для письма и говорения, добавьте ключ API на сервер и перезапустите приложение.", setupSteps:"OPENAI_API_KEY=your-key", setupHint:"PowerShell: установите $env:OPENAI_API_KEY перед запуском node server.js. Храните ключ на стороне сервера.", notConfiguredModal:"Оценка говорения AI не включена", notConfiguredText:"Диктофон работает, но балл или обратная связь по произношению не выдумываются.", setApiKey:"Установите OPENAI_API_KEY=your-key на сервере и перезапустите его. Ваше аудио загружается только когда вы запрашиваете оценку.", uploadOnly:"Ваше аудио загружается только когда вы запрашиваете оценку."},
    common: {save:"Сохранить", cancel:"Отмена", close:"Закрыть", back:"Назад", next:"Далее", previous:"Назад", submit:"Отправить", finish:"Завершить", skip:"Пропустить", or:"или", minutes:"мин", word:"слово", words:"слов", question:"Вопрос", section:"Раздел", part:"Часть", free:"БЕСПЛАТНО", original:"ОРИГИНАЛ", estimate:"Примерно", unofficial:"Неофициально", official:"Официально", yes:"Да", no:"Нет", ok:"ОК", loading:"Загрузка…", error:"Ошибка", success:"Успех", tryAgain:"Попробовать снова"}
  },
  uz: {
    nav: {yourLearning:"SIZNING O\u2018QISHINGIZ", home:"Bosh sahifa", mocks:"Mock testlar", writing:"Yozish", speaking:"Gapirish", plan:"O\u2018quv rejasi", vocab:"Lug\u2019at", games:"O\u2018yinlar", tools:"Vositalar", results:"Natijalar", settings:"Sozlamalar"},
    home: {kicker:"KEYINGI MARRAINGIZ", title:"Keyingi <em>ball</em>ingizni oling.", desc:"O\u2018ylangan mashq, aniq fikr-mulohaza va maqsadingizga mos yo\u2018l.", explore:"Bepul mocklarni ochish \u2197", writing:"Writing studiyani ochish \u2192", welcomeBack:"Xush kelibsiz, {name}.", littleProgress:"Har kun \u2014 kichik qadam.", freePractice:"BEPUL IELTS USLUBIDAGI MASHQ", yourTarget:"MAQSADINGIZ", ieltsBand:"IELTS balli", everyStep:"Har bir mashq maqsadni yaqinlashtiradi.", goodMorning:"{time} xayrli, {name}.", oneStep:"Bitta diqqatli mashq \u2014 oldinga qadam.", fourSkills:"TO\u2018RTTA KO\u2018NIKMA", practiceProfile:"Mashq profilingiz", seeProgress:"Taraqqiyotni ko\u2018rish \u2197", todayPath:"Bugungi yo\u2018l", chooseSkill:"Bitta ko\u2018nikmani tanlang", reviewAnswers:"Javoblaringizni tekshiring", startPractice:"Bepul mashqni boshlash \u2192", latestResult:"So\u2018nggi natija", attempts:"urinish", keepMomentum:"SUR\u2019ATNI SAQLANG", writingStudio:"Writing studiya", writingSub:"40 ta topshiriq \u00b7 muharrir va taymer", speakingRoom:"Speaking xona", speakingSub:"1-qism, kartochkalar va mashq", nextStep:"KEYINGI QADAMINGIZNI TANLANG", honesty:"\u2733 Original IELTS uslubidagi mashq, rasmiy material emas."},
    mocks: {kicker:"IELTS MASHQ KUTUBXONASI", title:"Bu yerda yashaydigan mocklar.", subtitle:"Taymer, javoblar tekshiruvi va taxminiy ball bilan to\u2018liq original testlar.", libCount:"80 ta test savoli", noticeTitle:"Bu yerda bepul mashq qiling.", noticeText:"Original IELTS uslubidagi testlar; alohida hisob shart emas. Bu rasmiy savollar emas.", noPaywall:"TO\u2018LOVSIZ", builtFor:"HAQIQIY MASHQ UCHUN", f1:"Vaqtli urinishlar", f2:"40 ta savol", f3:"Tushuntirishlar", f4:"Saqlangan natijalar", moreThan:"TANLASHDAN KO\u2018PROQ", writeSay:"Yozing. Gapiring.<br><em>Foydali fikr oling.</em>", writingPrompts:"40 ta writing topshirig\u2018i va 12 ta speaking kartochkasi.", openWriting:"Writingni ochish \u2192", exploreSpeaking:"Speakingni ochish \u2197", library:"IELTS MASHQ KUTUBXONASI", freeOriginal:"BEPUL \u00b7 ORIGINAL", questions:"savollar", suggestedTime:"tavsiya etilgan vaqt", bandEstimate:"taxminiy ball", lastScore:"So\u2018nggi ball \u00b7 {band}", notAttempted:"Hali urinish yo\u2018q", practiseAgain:"Yana urinish", startMock:"Mockni boshlash", backToLibrary:"\u2190 Kutubxonaga", leaveConfirm:"Testdan chiqasizmi? Javoblar yuborilmaydi.", timeLeft:"QOLGAN VAQT", paperMap:"QOG\u2018OZ XARITA", finishMock:"Testni tugatish \u2192", timeComplete:"VAQT TUGADI", mockComplete:"TEST TUGADI", reviewAnswers2:"Har javobdan o\u2018rganing", chooseAnother:"Boshqa mock tanlash \u2192", unofficialEstimate:"Norasmiy taxminiy baho. IELTS versiyasiga qarab farq qiladi; bu mock o\u2018z shkalasidan foydalanadi.", answerReview:"JAVOBLAR TEKSHIRUVI", yourAnswer:"Sizning javobingiz:", notAnswered:"Javob berilmagan", correct:"To\u2018g\u2018ri", incorrect:"Noto\u2018g\u2018ri", readTranscript:"Mashq transkriptini o\u2018qish", section:"Bo\u2018lim", originalPractice:"Original mashq savollari \u00b7 ball taxminiy."},
    writing: {kicker:"IELTS WRITING", title:"Writing studiya.", subtitle:"Saqlanadigan muharrir va AI fikr bilan original vaqtli topshiriqlar.", prompts:"topshiriq", buildResponse:"YAXSHI JAVOB YOZING", purpose:"Maqsad bilan mashq qiling.<br><em>Har qadamda o\u2018sing.</em>", task1Visuals:"Task 1 grafiklari va Task 2 esselari.", task1:"TASK 1", task2:"TASK 2", searchPlaceholder:"Topshiriqlarni qidirish\u2026", taskSwitch1:"Task 1 \u00b7 {n} ta topshiriq", taskSwitch2:"Task 2 \u00b7 {n} ta topshiriq", promptsCount:"topshiriq", yourResponse:"SIZNING JAVOBINGIZ", timer:"{min} daqiqa taymerni boshlash", words:"so\u2018z", target:"maqsad", clear:"Tozalash", requestFeedback:"AI fikrini so\u2018rash \u2192", aiEstimate:"AI bahosi taxminiy. Javobingiz faqat so\u2018raganingizda yuboriladi.", atLeast:"Kamida {min} so\u2018z \u00b7 {min} daqiqa", taskAchievement:"Topshiriqni bajarish", coherence:"Mantiq va bog\u2018liqlik", lexical:"Leksik boylik", grammar:"Grammatika va aniqlik", originalPrompt:"Original mashq topshirig\u2018i", backToPrompts:"\u2190 Topshiriqlar kutubxonasi", backToPromptsShort:"\u2190 Topshiriqlar", minWords70:"AI fikridan oldin kamida 70 so\u2018z yozing.", aiNotEnabled:"AI baholash yoqilmagan", aiSetup:"Sozlamalarda shaxsiy OpenAI kalitingizni yozing yoki serverda OPENAI_API_KEY o\u2018rnating.", sendConfirm:"Javobingiz AI bahosiga yuborilsinmi?", assessing:"Baholanmoqda\u2026", estimatedTaskBand:"TAXMINIY BALL", aiFeedback:"AI FIKRI \u00b7 TAXMINIY", strengths:"Kuchli tomonlar", nextSteps:"Keyingi qadamlar", myResults:"Natijalarim \u2192", clearDraftConfirm:"Qoralama tozalansinmi?", writingTimeUp:"Vaqt tugadi. Qoralama saqlandi.", timerRunning:"Taymer ishlayapti", task1Label:"Task 1 \u00b7 {n} ta topshiriq", task2Label:"Task 2 \u00b7 {n} ta topshiriq"},
    speaking: {kicker:"IELTS SPEAKING", title:"Speaking xona.", subtitle:"1-qism, cue kartochkalar, 3-qism va yozib olingan javoblar.", cueCards:"original cue kartochka", part1:"01 \u00b7 1-qism", part2:"02 \u00b7 2-qism", full:"To\u2018liq mashq", part1Topic:"1-QISM MAVZUSI", introduction:"TANISHUV VA SUHBAT", tip:"Bir necha bog\u2018liq gapda javob bering. Sabab yoki misol qo\u2018shing.", part2LongTurn:"2-QISM \u00b7 UZUN JAVOB", prepare:"1 daqiqa tayyorlanish", speak:"2 daqiqagacha gapirish", startPrep:"Tayyorlanishni boshlash \u2192", part3:"3-QISM \u00b7 MUNOZARA", developTopic:"Mavzuni rivojlantiring", yourSpeaking:"SIZNING GAPIRISH MASHQINGIZ", record:"Javobni yozib olish", recordingReady:"Yozuv tayyor", micStarts:"Mikrofon faqat Record bosganingizda yoqiladi.", recordingReady2:"Yozuv tayyor.", stop:"To\u2019xtatish", discard:"Bekor qilish", requestFeedback2:"AI fikrini so\u2018rash \u2192", audioEstimate:"Audio AI fikri taxminiy.", cueLibrary:"CUE KARTALAR KUTUBXONASI", searchCue:"Cue kartalarni qidirish\u2026", speakNaturally:"Tabiiy gapiring. Yodingizda saqlab olmang, fikrlarni rivojlantiring.", part1Short:"1-qism", part2Short:"2-qism", fullShort:"To\u2018liq mashq", partX:"{x} / 3 qism", interview:"1-qism \u00b7 suhbat savollari", longTurn:"2-qism \u00b7 tayyorlanish va uzun javob", discussion:"3-qism \u00b7 munozara", prevPart:"\u2190 Oldingi qism", nextPart:"Keyingi qism \u2192", speakingFeedback:"SPEAKING FIKRI \u00b7 NORASMIY", responseReviewed:"Javobingiz ko\u2018rib chiqildi.", feedbackBased:"Fikr yozuvingizga asoslanadi.", estimatedBand:"TAXMINIY BALL", fourCriteria:"TO\u2018RTTA IELTS MEZONI", transcript:"Transkript", results2:"Natijalarim \u2192", oneMinPrep:"Tayyorlanishga bir daqiqa; keyin yozib oling.", micUnavailable:"Mikrofon ishlamayapti. Ruxsatlarni tekshiring.", notConfigured:"Yozish ishlaydi, lekin sun\u2019iy ball yaratilmaydi.", sendAudioConfirm:"Audio AI bahosiga yuborilsinmi?", preparingAudio:"Audio baholanmoqda\u2026", assessmentFailed:"Baholash tugamadi.", noBandReturned:"Taxminiy ball qaytmadi.", speakingReviewed:"Javobingiz ko\u2018rib chiqildi."},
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
var CURRENT_LANG = localStorage.getItem('fp.lang') || 'en';
function t(path, vars){
  var parts = path.split('.');
  function look(lang){ var o = TR[lang]; for(var i=0;i<parts.length;i++){ if(!o || o[parts[i]]===undefined) return undefined; o = o[parts[i]]; } return o; }
  var obj = look(CURRENT_LANG);
  if(typeof obj !== 'string') obj = look('en');
  if(typeof obj !== 'string') return path;
  if(vars){ for(var k in vars) obj = obj.replace(new RegExp('\\{'+k+'\\}','g'), vars[k]); }
  return obj;
}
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
function fresh(){return {profile:null,settings:{theme:"light",accent:"sage",dailyGoal:20,reminders:false,reminderTime:"19:00"},attempts:[],drafts:{},vocab:[],plan:{target:"",date:"",days:[]},memo:{}};}
function load(){try{var x=JSON.parse(localStorage.getItem(KEY)||"null");if(!x){var o=JSON.parse(localStorage.getItem("fluentpath.local.v2")||"null");x=fresh();if(o){x.profile=o.profile||null;x.attempts=(o.attempts||[]).filter(function(a){return a.skill&&a.estimatedBand;});}}x=x||fresh();x.settings=Object.assign({theme:"light"},x.settings||{});x.attempts=Array.isArray(x.attempts)?x.attempts:[];x.drafts=x.drafts||{};x.vocab=Array.isArray(x.vocab)?x.vocab:[];x.plan=x.plan||{target:"",date:"",days:[]};x.memo=x.memo||{};return x;}catch(e){return fresh();}}
var S=load(),page="home",run=null,server=false,csrf="",account="",admin=false,ai=false,wp=null,wf="task1",wq="",wcat="All",ci=0,mode="cue",fullStep=0,cq="",ccat="All",rec=null,stream=null,parts=[],blob=null,blobUrl="",recSec=0,lastTranscript="",recog=null,examTick,recTick,writeInt=null,writeLeft=0,authKind="login",mockFilter="All",game=null,gameTick=null,pricingTick=null,planLoadTick=null,saleTick=null,pendingPhoto=null,audioSeqN=0,audioMidTimer=null,audioPreTimer=null;
function nextInterval(level){ var levels=[1,3,7,14,30]; return levels[Math.min(level,levels.length-1)]||1; }
function reviewWord(id,grade){ var w=S.vocab.find(function(x){return x.id===id;}); if(!w)return; var now=Date.now(); if(grade===1){ w.level=Math.min(w.level+1,5); }else{ w.level=Math.max(w.level-1,0); } w.nextReview=now+nextInterval(w.level)*86400000; w.lastReview=now; save(); }
function esc(v){return String(v==null?"":v).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function wc(v){return String(v||"").trim()?String(v).trim().split(/\s+/).length:0;}
function date(v){return new Intl.DateTimeFormat("en",{month:"short",day:"numeric"}).format(new Date(v||Date.now()));}
function clock(v){return String(Math.floor(v/60)).padStart(2,"0")+":"+String(v%60).padStart(2,"0");}
function toast(s){var x=document.getElementById("toast");x.textContent=s;x.classList.add("show");clearTimeout(toast.t);toast.t=setTimeout(function(){x.classList.remove("show");},3200);}
var saveT,essaySaveT;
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
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}if(server&&csrf){clearTimeout(saveT);saveT=setTimeout(function(){serverFetch("/api/data",{method:"PUT",headers:{"Content-Type":"application/json","X-CSRF-Token":csrf},body:JSON.stringify(S)}).then(function(r){if(!r.ok)throw new Error("sync");}).catch(function(){toast("Saved locally; sync will retry later.");});},400);}}
function flushSave(){if(!(server&&csrf))return Promise.resolve(true);clearTimeout(saveT);return serverFetch("/api/data",{method:"PUT",headers:{"Content-Type":"application/json","X-CSRF-Token":csrf},body:JSON.stringify(S)}).then(function(r){return r.ok;}).catch(function(){return false;});}
function nav(p){page=p;run=null;clearInterval(examTick);clearInterval(gameTick);clearInterval(writeInt);clearInterval(recTick);clearInterval(pricingTick);clearInterval(planLoadTick);clearInterval(saleTick);if(rec&&rec.state==="recording")stopRec();location.hash=p;render();}
function modal(t,h){root.innerHTML='<div class="modal-backdrop" data-action="close"><section class="modal"><button class="modal-x" data-action="close" aria-label="Close">×</button><p class="eyebrow">FLUENTPATH</p><h2>'+esc(t)+'</h2><div class="modal-body">'+h+'</div></section></div>';}
function heading(k,t,s,x){return '<div class="page-heading"><div><span class="eyebrow">'+k+'</span><h1 class="page-title">'+t+'</h1><p class="page-subtitle">'+s+'</p></div>'+(x||"")+'</div>';}
function latest(s){return S.attempts.filter(function(a){return a.skill===s&&Number.isFinite(Number(a.estimatedBand));}).sort(function(a,b){return new Date(b.date)-new Date(a.date);})[0]||null;}
function chrome(){var n=S.profile&&S.profile.name?S.profile.name:"Your profile",i=n==="Your profile"?"F":n.charAt(0).toUpperCase();document.getElementById("sidebarName").innerHTML=esc(n)+(isVerified()?' <span class="verified-tick" title="Verified account">\u2713</span>':"");document.getElementById("sidebarGoal").textContent=S.profile&&S.profile.target?"Target band "+S.profile.target:"Set your IELTS goal";var avHtml=avatarInner(S.profile||{name:n});document.getElementById("avatarInitial").innerHTML=avHtml;document.getElementById("topAvatar").innerHTML=avHtml;document.getElementById("topName").textContent=n==="Your profile"?"Profile":n.split(" ")[0];document.getElementById("todayDate").textContent=new Intl.DateTimeFormat("en",{weekday:"long",month:"long",day:"numeric"}).format(new Date());document.body.classList.toggle("theme-dark",S.settings.theme==="dark");applyAccent();document.getElementById("themeToggle").innerHTML='<img class="theme-logo-img" src="logo.svg" alt="" '+(S.settings.theme==="dark"?'style="filter:invert(1)"':"")+'>';document.getElementById("accountButton").innerHTML=(server||currentLocalUser())?"Synced ✓":"Save &amp; sync ↗";["adminNav","adminSheetLink"].forEach(function(id){var el=document.getElementById(id);if(el)el.hidden=!admin;});document.querySelectorAll("[data-page]").forEach(function(b){b.classList.toggle("active",b.dataset.page===page);});document.querySelectorAll(".lang-btn").forEach(function(b){b.classList.toggle("active",b.dataset.value===CURRENT_LANG);});applyLangToNodes();}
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
function nyCountdownText(){
  var now=new Date(), year=now.getFullYear(), target=new Date(year,11,31,23,59,59);
  if(now.getTime()>target.getTime())target=new Date(year+1,11,31,23,59,59);
  var days=Math.max(0,Math.ceil((target.getTime()-now.getTime())/86400000));
  if(days===0)return L("Happy New Year!","С Новым годом!","Yangi yil muborak!");
  return L("New Year in "+days+" days","До Нового года "+days+" дн.","Yangi yilga "+days+" kun");
}
function home(){
  if(localStorage.getItem('fp.funnel')!=='v2'){
    var stg='';try{stg=localStorage.getItem('fp.stage')||'';}catch(e){}
    if(stg==='loading'){planLoading();return;}
    if(stg==='sale'){showSale();return;}
    if(stg==='wheel'){wheel();return;}
    try{var qs=JSON.parse(localStorage.getItem('fp.quizState')||'null');if(qs&&typeof qs.step==='number'){QUIZ_STEP=Math.min(qs.step,QUIZ_QS.length);QUIZ_ANS=qs.ans||{};}}catch(e){}
    quiz();return;
  }
  var n=S.profile&&S.profile.name?S.profile.name.split(" ")[0]:"there",target=S.profile&&S.profile.target||"—";
  var prompts=(C.writingPrompts||[]).length,cues=(C.speakingCues||[]).length;
  var rt=tests.filter(function(x){return x.skill==="Reading";})[0],lt=tests.filter(function(x){return x.skill==="Listening";})[0];
  function tile(skill,cls,icon,meta,pageName,testId){
    var a=latest(skill);
    var action=testId?'<button class="skill-tile-btn" data-action="start-test" data-id="'+testId+'">'+t('home.start')+' →</button>':'<button class="skill-tile-btn" data-page="'+pageName+'">'+t('home.open')+' →</button>';
    return '<article class="skill-tile '+cls+'">'
      +'<div class="skill-tile-top"><span class="skill-tile-icon">'+icon+'</span><span class="skill-tile-band">'+(a?Number(a.estimatedBand).toFixed(1):'–')+'</span></div>'
      +'<h3>'+skill+'</h3><p>'+meta+'</p>'
      +'<div class="skill-tile-foot"><small>'+(a?L('Latest · ','Последний · ')+date(a.date):L('No practice yet','Пока нет практики'))+'</small>'+action+'</div>'
      +'</article>';
  }
  var deck=tile("Listening","tile-listening","◖",L("4 sections · 40 questions · 30 min","4 секции · 40 вопросов · 30 мин"),null,lt?lt.id:"")
    +tile("Reading","tile-reading","▤",L("3 passages · 40 questions · 60 min","3 текста · 40 вопросов · 60 мин"),null,rt?rt.id:"")
    +tile("Writing","tile-writing","✎",L(prompts+" prompts · Task 1 &amp; 2",prompts+" заданий · Task 1 и 2"),"writing",null)
    +tile("Speaking","tile-speaking","◉",L(cues+" cue cards · Part 1–3",cues+" карточек · Части 1–3"),"speaking",null);
  var a=S.attempts[0];
  var last=a?'<div class="latest-result"><div class="result-stamp">'+esc(a.skill.charAt(0))+'</div><div class="latest-copy"><span>LAST PRACTICE · '+date(a.date)+'</span><b>'+esc(a.title)+'</b><small>'+esc(a.skill)+(a.rawScore!=null?" · "+a.rawScore+" / 40 correct":"")+'</small></div><strong class="latest-band">'+Number(a.estimatedBand).toFixed(1)+'</strong></div>'
    :'<div class="empty-latest"><span>✦</span><div><b>'+t('home.progressStarts')+'</b><small>'+t('home.completePractice')+'</small></div></div>';
  var nyEyebrow=new Date().getMonth()===11?'<span class="focus-kicker ny-eyebrow">✦ NEW YEAR EDITION ✦</span><span class="focus-kicker">'+t('home.kicker')+'</span>':'<span class="focus-kicker">'+t('home.kicker')+'</span>';
  app.innerHTML='<section class="home-hero">'+'<div class="focus-copy">'+nyEyebrow+'<h1>'+t('home.title')+'</h1><p>'+t('home.desc')+'</p><div class="focus-actions"><button class="btn btn-contrast" data-page="mocks">'+t('home.explore')+'</button><button class="btn btn-glass" data-page="writing">'+t('home.writing')+'</button><button class="btn btn-primary" data-action="my-plan">Персональный план →</button></div><div class="hero-foot"><span>'+(n==="there"?t('home.littleProgress'):t('home.welcomeBack').replace("{name}",n))+'</span><span>'+t('home.freePractice')+'</span><span class="ny-countdown">✦ '+nyCountdownText()+'</span></div></div>' +'<div class="focus-score-orb" data-page="profile" role="button" tabindex="0" title="Set your target"><div class="orb-ring"></div><span class="orb-caption">'+t('home.yourTarget')+'</span><strong>'+esc(target)+'</strong><span class="orb-sub">'+t('home.ieltsBand')+'</span><div class="orb-target">'+(target==="—"?L("Set your target →","Укажите цель →"):t('home.everyStep'))+'</div></div></section>'
  +'<div class="dashboard-meta"><div><span class="eyebrow">'+greeting(n)+'</span><h2>'+t('home.oneStep')+'</h2></div><button class="btn btn-outline" data-page="profile">'+t('profile.saveProfile')+'</button></div>'
  +'<section class="skill-deck"><div class="section-head"><div><span class="eyebrow">'+t('home.fourSkills')+'</span><h2>'+t('home.practiceSkills')+'</h2></div><button class="link-button" data-page="results">'+t('home.seeProgress')+'</button></div><div class="skill-deck-grid">'+deck+'</div></section>'
  +'<section class="dashboard-grid"><div class="daily-panel surface"><div class="section-head"><div><span class="eyebrow">'+t('home.todayPath')+'</span><h2>'+t('home.sessionTitle')+'</h2></div><span class="day-chip">20 MIN</span></div><div class="path-step"><span class="step-index">01</span><div><b>'+t('home.chooseSkill')+'</b><small>'+t('home.stepOneSub')+'</small></div><i>→</i></div><div class="path-step"><span class="step-index">02</span><div><b>'+t('home.reviewAnswers')+'</b><small>'+t('home.stepTwoSub')+'</small></div><i>→</i></div><div class="path-step"><span class="step-index">03</span><div><b>'+t('home.stepThree')+'</b><small>'+t('home.stepThreeSub')+'</small></div><i>→</i></div><button class="btn btn-primary full-width" data-page="mocks">'+t('home.startPractice')+'</button></div>'
  +'<div class="latest-panel surface"><div class="section-head"><div><span class="eyebrow">'+t('home.keepMomentum')+'</span><h2>'+t('home.latestResult')+'</h2></div><span class="quiet-count">'+S.attempts.length+' '+t('home.attempts')+'</span></div>'+last+'<div class="quick-links"><button data-page="writing"><span class="quick-icon">✎</span><span><b>'+t('home.writingStudio')+'</b><small>'+L(prompts+' prompts · editor &amp; timer',prompts+' заданий · редактор и таймер')+'</small></span><i>↗</i></button><button data-page="speaking"><span class="quick-icon">◉</span><span><b>'+t('home.speakingRoom')+'</b><small>'+L(cues+' cue cards · recorded practice',cues+' карточек · запись ответа')+'</small></span><i>↗</i></button></div></div></section>'
  +'<div class="honesty-line">'+t('home.honesty')+'</div>'
  +'<div class="ny-decor" aria-hidden="true"><div class="ny-santa">🎅</div><div class="ny-stocking ny-stocking-1">🧦</div><div class="ny-stocking ny-stocking-2">🧦</div></div>';
}
function mocks(){
  if(run){exam();return;}
  var skills=["All","Reading","Listening","Writing","Speaking"];
  var totalQ=tests.reduce(function(n,x){return n+(x.questions?x.questions.length:0);},0);
  var filters=skills.map(function(sk){return '<button class="filter-pill '+(mockFilter===sk?'active':'')+'" data-action="mock-filter" data-value="'+sk+'">'+sk+'</button>';}).join("");
  var cards=tests.filter(function(x){return mockFilter==="All"||mockFilter===x.skill;}).map(function(test){
    var a=S.attempts.find(function(x){return x.testId===test.id;});
    return '<article class="mock-card surface"><div class="mock-top"><span class="skill-chip">'+test.skill.toUpperCase()+'</span><span class="mock-free">'+t('common.free')+' · '+t('common.original')+'</span></div><div class="mock-card-title"><h2>'+esc(test.title)+'</h2><p>'+esc(test.about)+'</p></div><div class="mock-stats"><div class="mock-stat"><b>'+test.questions.length+'</b><small>'+t('mocks.questions')+'</small></div><div class="mock-stat"><b>'+test.duration+'<i>m</i></b><small>'+t('mocks.suggestedTime')+'</small></div><div class="mock-stat"><b>4.0–9.0</b><small>'+t('mocks.bandEstimate')+'</small></div></div><div class="mock-card-foot"><span>'+(a?t('mocks.lastScore',{band:Number(a.estimatedBand).toFixed(1)}):t('mocks.notAttempted'))+'</span><button class="btn btn-primary" data-action="start-test" data-id="'+test.id+'">'+(a?t('mocks.practiseAgain'):t('mocks.startMock'))+' →</button></div></article>';
  }).join("");
  if(mockFilter==="All"||mockFilter==="Writing"){
    cards+='<article class="mock-card surface studio-card"><div class="mock-top"><span class="skill-chip chip-writing">WRITING</span><span class="mock-free">'+t('common.free')+' · '+t('common.original')+'</span></div><div class="mock-card-title"><h2>Writing studio</h2><p>Task 1 and Task 2 practice with a timed editor, word counter and optional AI criteria feedback.</p></div><div class="mock-stats"><div class="mock-stat"><b>'+(C.writingPrompts||[]).length+'</b><small>prompts</small></div><div class="mock-stat"><b>60<i>m</i></b><small>exam length</small></div><div class="mock-stat"><b>4</b><small>criteria</small></div></div><div class="mock-card-foot"><span>Timed editor &amp; drafts</span><button class="btn btn-primary" data-page="writing">Open studio →</button></div></article>';
  }
  if(mockFilter==="All"||mockFilter==="Speaking"){
    cards+='<article class="mock-card surface studio-card"><div class="mock-top"><span class="skill-chip chip-speaking">SPEAKING</span><span class="mock-free">'+t('common.free')+' · '+t('common.original')+'</span></div><div class="mock-card-title"><h2>Speaking room</h2><p>Part 1 interview, Part 2 cue cards and Part 3 follow-ups with an in-browser recorder.</p></div><div class="mock-stats"><div class="mock-stat"><b>'+(C.speakingCues||[]).length+'</b><small>cue cards</small></div><div class="mock-stat"><b>14<i>m</i></b><small>full test</small></div><div class="mock-stat"><b>3</b><small>parts</small></div></div><div class="mock-card-foot"><span>Recorded practice</span><button class="btn btn-primary" data-page="speaking">Open room →</button></div></article>';
  }
  app.innerHTML=heading(t('mocks.kicker'),t('mocks.title'),t('mocks.subtitle'),'<span class="library-count"><b>'+totalQ+'</b><small>questions inside</small></span>')
    +'<div class="mock-notice"><span>✳</span><div><b>'+t('mocks.noticeTitle')+'</b><p>'+t('mocks.noticeText')+'</p></div><span class="notice-label">'+t('mocks.noPaywall')+'</span></div>'
    +'<div class="mock-filter-row">'+filters+'</div>'
    +'<div class="mock-card-grid">'+cards+'</div>'
    +'<section class="format-strip"><span class="eyebrow">'+t('mocks.builtFor')+'</span><div class="format-list"><span>01 <b>'+t('mocks.f1')+'</b></span><span>02 <b>'+t('mocks.f2')+'</b></span><span>03 <b>'+t('mocks.f3')+'</b></span><span>04 <b>'+t('mocks.f4')+'</b></span></div></section>';
}
function cur(){return tests.find(function(t){return run&&t.id===run.id;});}
function sec(t,i){if(t.skill==="Listening")return Math.floor(i/10);var n=0;for(var j=0;j<t.passages.length;j++){n+=t.passages[j].questions.length;if(i<n)return j;}return 2;}
function startTest(id){var t=tests.find(function(x){return x.id===id;});if(!t)return;run={id:id,i:0,sec:0,left:t.duration*60,answers:new Array(40).fill(null)};page="mocks";examClock();render();}
function examClock(){clearInterval(examTick);examTick=setInterval(function(){if(!run)return;run.left=Math.max(0,run.left-1);var x=document.getElementById("examClock");if(x)x.textContent=clock(run.left);if(!run.left)finish(true);},1000);}
function updateAnsweredCount(){if(!run||!cur())return;var t2=cur();var n=t2.questions.filter(function(qq,jj){return hasAns(qq,run.answers[jj]);}).length;var h=document.querySelector(".sheet-head p");if(h){var parts=h.textContent.split("\u00b7");if(parts.length>=3){parts[2]=" "+n+" / 40 answered";h.textContent=parts.join(" \u00b7 ");}}var pr=document.querySelector(".exam-progress span");if(pr)pr.style.width=(n/40*100)+"%";}
function sheetRange(t,s){var a=0;for(var j=0;j<s;j++)a+=t.skill==="Reading"?t.passages[j].questions.length:t.sections[j].questions.length;var n=t.skill==="Reading"?t.passages[s].questions.length:t.sections[s].questions.length;return [a,a+n];}
function scrollToQ(qn){var el=document.getElementById("q-"+qn);if(!el)return;var y=el.getBoundingClientRect().top+window.scrollY-180;window.scrollTo(0,Math.max(0,y));}
function normAns(v){return String(v==null?"":v).toLowerCase().trim().replace(/[.,;:!?]+$/g,"").replace(/\s+/g," ");}
function hasAns(q,v){return q.type==="fill"?normAns(v)!=="":q.type==="multi"?(Array.isArray(v)&&v.length>0):(v!==null&&v!==undefined);}
function isCorrect(q,v){if(q.type==="fill"){var n=normAns(v);if(!n)return false;var all=[q.answerText].concat(q.aliases||[]);return all.some(function(z){return normAns(z)===n;});}if(q.type==="multi"){if(!Array.isArray(v))return false;var a=[].concat(q.answer).sort(),b=v.slice().sort();return a.length===b.length&&a.every(function(x,i){return x===b[i];});}return v===q.answer;}
function ansText(q,v){if(v===null||v===undefined||v===""||(Array.isArray(v)&&!v.length))return "Not answered";if(q.type==="fill")return String(v);if(q.type==="multi")return v.slice().sort().map(function(i){return q.options[i];}).join(", ");return q.options&&q.options[v]!==undefined?q.options[v]:"—";}
function correctText(q){if(q.type==="fill")return q.answerText;if(q.type==="multi")return [].concat(q.answer).sort().map(function(i){return q.options[i];}).join(", ");return q.options?q.options[q.answer]:"—";}
function questionControls(q,val,gn){
  var diagram=q.diagram?'<div class="q-diagram">'+q.diagram+'</div>':"";
  if(q.type==="fill"){return diagram+'<label class="fill-label">Write your answer</label><input class="fill-answer" data-q="'+gn+'" type="text" autocomplete="off" placeholder="Type here…" value="'+esc(val==null?"":val)+'">';}
  if(q.type==="multi"){var cur=Array.isArray(val)?val:[];return diagram+'<div class="multi-hint">'+esc(q.instruction||"Choose TWO answers.")+'</div><div class="answer-list">'+q.options.map(function(o,j){var on=cur.indexOf(j)>=0;return '<button class="answer-option '+(on?"chosen":"")+'" data-action="multi-answer" data-q="'+gn+'" data-index="'+j+'"><span class="option-letter">'+String.fromCharCode(65+j)+'</span>'+esc(o)+'<i>'+(on?"√":"")+'</i></button>';}).join("")+'</div>';}
  return diagram+'<div class="answer-list">'+(q.options||[]).map(function(o,j){return '<button class="answer-option '+(val===j?"chosen":"")+'" data-action="answer" data-q="'+gn+'" data-index="'+j+'"><span class="option-letter">'+String.fromCharCode(65+j)+'</span>'+esc(o)+'<i>'+(val===j?"√":"")+'</i></button>';}).join("")+'</div>';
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
    source='<aside class="sheet-passage listening-panel"><span class="eyebrow">'+partLabel+' \u00b7 LISTENING \u00b7 '+rangeLabel+'</span><h2>'+esc(secObj.title.replace(/^.*?· /,""))+'</h2><p>Read the '+count+' questions on this sheet first. When you tap Play, the audio starts after a short reading pause, then plays again after a short pause halfway through \u2014 just like the real IELTS test. The transcript appears after submission.</p><button class="audio-play" data-action="audio" data-section="'+s+'" data-testid="listen-play"><span>\u25b6</span><b>Play section '+(s+1)+'</b><small>Natural British voice \u00b7 tap to stop</small></button><div class="listen-status" id="listenStatus" aria-live="polite"></div></aside>';
  }
  var cards=secQs.map(function(q,k){
    var gn=start+k;
    return '<article class="sheet-q" id="q-'+gn+'"><div class="question-card-top"><span class="question-number">Q'+String(gn+1).padStart(2,"0")+'</span><span class="question-kind">'+esc(q.kind||"Choose one answer")+'</span></div><h3>'+esc(q.q)+'</h3>'+(q.instruction?'<p class="q-instruction">'+esc(q.instruction)+'</p>':"")+questionControls(q,run.answers[gn],gn)+'</article>';
  }).join("");
  var prevBtn=s>0?'<button class="btn btn-outline" data-action="jump-section" data-section="'+(s-1)+'">\u2190 Previous part</button>':"";
  var nextBtn=s<sections.length-1?'<button class="btn btn-primary" data-action="jump-section" data-section="'+(s+1)+'">Next part \u2192</button>':'<button class="btn btn-primary" data-action="submit">Finish mock \u2192</button>';
  app.innerHTML='<div class="exam-top"><button class="back-link" data-action="leave">\u2190 Back to library</button><div class="exam-name"><span class="skill-chip">'+t.skill.toUpperCase()+'</span><b>'+esc(t.title)+'</b></div><div class="exam-clock"><span>TIME LEFT</span><b id="examClock">'+clock(run.left)+'</b></div></div><div class="exam-progress"><span style="width:'+done/40*100+'%"></span></div><div class="sheet-head"><div><span class="eyebrow">'+partLabel+'</span><h1>'+partTitle+'</h1><p>'+rangeLabel+' \u00b7 '+count+' questions on this sheet \u00b7 '+done+' / 40 answered</p></div><div class="part-nav">'+navBtns+'</div></div><div class="sheet-layout">'+source+'<section class="sheet-qs">'+cards+'</section></div><div class="sheet-foot"><div class="sheet-foot-nav">'+prevBtn+nextBtn+'</div><div class="mini-map"><span class="mini-map-label">Jump to question</span><div class="mini-map-dots">'+dots+'</div></div></div><div class="exam-disclaimer">Original practice questions \u00b7 score is an estimate.</div>';
}
function band(t,n){for(var i=0;i<t.rawBand.length;i++)if(n>=t.rawBand[i][0])return t.rawBand[i][1];return 1;}
function finish(auto){if(!run)return;var t=cur(),n=0;run.answers.forEach(function(a,i){if(isCorrect(t.questions[i],a)){n++;}});clearInterval(examTick);var a={id:"mock-"+Date.now(),testId:t.id,title:t.title,skill:t.skill,date:new Date().toISOString(),rawScore:n,total:40,estimatedBand:band(t,n),answers:run.answers.slice(),official:false};S.attempts.unshift(a);save();run=null;resultsMock(a,t,auto);}
function resultsMock(a,t,auto){
  var list=t.questions.map(function(q,i){var ok=isCorrect(q,a.answers[i]);return '<details class="review-item '+(ok?"correct":"incorrect")+'"><summary><span class="review-mark">'+(ok?"✓":"×")+'</span><span class="review-question"><b>Q'+(i+1)+' · '+esc(q.q)+'</b><small>Your answer: '+esc(ansText(q,a.answers[i]))+'</small></span><strong>'+esc(correctText(q))+'</strong></summary><div class="review-why">'+esc(q.why)+'</div></details>';}).join(""),trans=t.skill==="Listening"?'<details class="transcript-box"><summary>Read the practice transcript</summary>'+t.sections.map(function(s,i){return '<h3>Section '+(i+1)+'</h3><p>'+esc(s.script)+'</p>';}).join("")+'</details>':"";
  app.innerHTML='<div class="result-page"><button class="back-link" data-action="back-mocks">← Mock library</button><section class="result-hero"><div><span class="eyebrow">'+(auto?"TIME COMPLETE":"MOCK COMPLETE")+' · '+a.skill.toUpperCase()+'</span><h1>'+esc(a.title)+'</h1><p>Review your answers and use the explanations to choose what to practise next.</p></div><div class="result-band"><span>ESTIMATED<br>PRACTICE BAND</span><b>'+Number(a.estimatedBand).toFixed(1)+'</b><small>'+a.rawScore+' / 40 correct</small></div></section><div class="result-caveat">Unofficial practice estimate. Conversion varies by IELTS version; this original mock uses its own scale.</div><div class="result-toolbar"><div><span class="eyebrow">ANSWER REVIEW</span><h2>Learn from every answer</h2></div><button class="btn btn-primary" data-page="mocks">Choose another mock →</button></div>'+trans+'<div class="review-list">'+list+'</div>';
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
function localWritingAssessment(p,text){
  var words=wc(text),lower=" "+text.toLowerCase()+" ",paras=text.split(/\n\s*\n/).filter(function(x){return x.trim();}),sents=text.split(/[.!?]+/).filter(function(x){return x.trim();});
  var tokens=text.toLowerCase().match(/[a-z']+/g)||[],uniq={};tokens.forEach(function(w){uniq[w]=1;});var uniqRatio=tokens.length?Object.keys(uniq).length/tokens.length:0;
  var links=["however","moreover","furthermore","consequently","in addition","on the other hand","for example","in conclusion","overall","firstly","secondly","finally","nevertheless","in contrast"].reduce(function(n,w){return n+(lower.indexOf(" "+w)>=0?1:0);},0);
  var lowStart=sents.filter(function(st){return /^[a-z]/.test(st.trim());}).length;
  var avgLen=sents.length?words/sents.length:0;
  var taName=p.task==="task1"?"Task Achievement":"Task Response";
  var ta=words>=p.minimum?(paras.length>=4?7.0:6.5):words>=p.minimum*0.8?6.0:words>=120?5.5:5.0;
  if(p.task==="task1"&&!/(overall|in general|mainly|it is clear)/i.test(text)&&ta>6.0)ta=6.0;
  var cc=links>=6&&paras.length>=4?7.0:links>=3&&paras.length>=3?6.5:paras.length>=2?6.0:5.0;
  var lr=uniqRatio>=0.55&&words>=p.minimum?7.0:uniqRatio>=0.45?6.5:uniqRatio>=0.35?6.0:5.5;
  var gra=(avgLen>=11&&avgLen<=26&&lowStart===0)?6.5:(avgLen>30||lowStart>2)?5.5:6.0;
  var overall=Math.round(((ta+cc+lr+gra)/4)*2)/2;overall=Math.max(4,Math.min(8.5,overall));
  var strengths=[],next=[];
  if(words>=p.minimum)strengths.push("You reached the minimum word count ("+words+" words).");else next.push("Write at least "+p.minimum+" words — you have "+words+".");
  if(paras.length>=4)strengths.push("Your essay has a clear paragraph structure.");else next.push("Use 4 paragraphs: introduction, two main points, conclusion.");
  if(links>=3)strengths.push("You used linking words such as however / moreover / for example.");else next.push("Add linking words: however, moreover, consequently, for example.");
  if(p.task==="task1"&&/(overall|in general|mainly|it is clear)/i.test(text))strengths.push("You included an overview of the main trends.");else if(p.task==="task1")next.push("Add an overview sentence (Overall, ... / In general, ...).");
  if(uniqRatio>=0.45)strengths.push("Your vocabulary has good variety.");else next.push("Try synonyms and academic words instead of repeating the same words.");
  if(lowStart>0)next.push("Check capital letters at the start of sentences ("+lowStart+" found).");
  if(!strengths.length)strengths.push("You started a response — keep developing it with examples.");
  return {estimated_band:overall,criteria:[{name:taName,band:ta,evidence:words+" words · target "+p.minimum+" · "+paras.length+" paragraphs"},{name:"Coherence & Cohesion",band:cc,evidence:links+" linking expressions found"},{name:"Lexical Resource",band:lr,evidence:" vocabulary variety "+Math.round(uniqRatio*100)+"%"},{name:"Grammar Range & Accuracy",band:gra,evidence:"average sentence length "+Math.round(avgLen)+" words"}],summary:"Built-in IELTS checker estimate based on length, structure, linking words, vocabulary variety and sentence control. It is not an official band.",strengths:strengths,next_steps:next};
}
function showWritingReport(a,source){
  var band=Number(a.estimated_band||a.band||a.overallBand);if(!Number.isFinite(band)){toast("No estimated band returned.");return;}
  var x={id:"w"+Date.now(),skill:"Writing",title:wp.title,date:new Date().toISOString(),estimatedBand:band,assessment:a,official:false,source:source};S.attempts.unshift(x);save();
  var cs=(a.criteria||[]).map(function(c){return '<div class="criterion-row"><span>'+esc(c.name)+'</span><b>'+Number(c.band).toFixed(1)+'</b><small>'+esc(c.evidence||"")+'</small></div>';}).join("");
  app.innerHTML='<section class="assessment-hero"><div><span class="eyebrow">'+esc(source.toUpperCase())+' · UNOFFICIAL ESTIMATE</span><h1>'+esc(x.title)+'</h1></div><div class="assessment-band"><span>ESTIMATED TASK BAND</span><b>'+band.toFixed(1)+'</b></div></section><div class="surface assessment-section"><span class="eyebrow">IELTS CRITERIA</span><div class="criteria-list">'+cs+'</div><p>'+esc(a.summary||"")+'</p><h3>Strengths</h3><p>'+esc((a.strengths||[]).join(" · "))+'</p><h3>Next steps</h3><p>'+esc((a.next_steps||[]).join(" · "))+'</p>'+(source==="Built-in checker"?'<p class="ai-note">Built-in checker used. For full AI feedback, paste a personal OpenAI key in Settings, or run the server with OPENAI_API_KEY.</p>':"")+'</div><button class="btn btn-primary" data-page="results">My results \u2192</button>';
  window.scrollTo(0,0);
}
function aiWritingOnline(text){
  if(!confirm("Send your essay to OpenAI for AI feedback?"))return;
  var b=document.querySelector('[data-action="eval-write"]');if(b){b.disabled=true;b.textContent="Assessing\u2026";}
  fetch("https://api.openai.com/v1/chat/completions",{method:"POST",headers:{"Content-Type":"application/json","Authorization":"Bearer "+personalKey()},body:JSON.stringify({model:"gpt-4o-mini",response_format:{type:"json_object"},messages:[{role:"system",content:"You are an IELTS examiner. Return JSON only: estimated_band, criteria [{name,band,evidence}], summary, strengths [], next_steps []. Bands are unofficial estimates."},{role:"user",content:"Task: "+wp.task+"\nPrompt: "+wp.prompt+"\nResponse:\n"+text}]})}).then(function(r){return r.json().then(function(x){if(!r.ok)throw Error((x.error&&x.error.message)||"AI request failed");return JSON.parse(x.choices[0].message.content);});}).then(function(a){showWritingReport(a,"AI estimate");}).catch(function(e){toast(e.message||"AI failed — use the built-in checker.");if(b){b.disabled=false;b.textContent="Request AI feedback \u2192";}});
}
function getPrompt(id){return C.writingPrompts.find(function(p){return p.id===id;});}
var QUIZ_QS=[
  {q:"Как к вам обращаться?",opts:[]},
  {q:"Ваш email",opts:[]},
  {q:"Ваш текущий уровень IELTS?",opts:["Начальный (4.0–5.0)","Средний (5.5–6.5)","Продвинутый (7.0+)"]},
  {q:"Какой банд нужен для цели?",opts:["6.0","6.5","7.0","7.5+"]},
  {q:"Когда запланирован экзамен?",opts:["Через 2–4 недели","Через 1–2 месяца","Через 3+ месяца","Ещё не знаю"]},
  {q:"Какая секция сложнее всего?",opts:["Listening","Reading","Writing","Speaking"]},
  {q:"Сколько времени в день готовы заниматься?",opts:["До 30 мин","30–60 мин","1–2 часа","2+ часа"]},
  {q:"Цель сдачи?",opts:["Поступление в вуз","Иммиграция / работа","Саморазвитие","Другое"]}
];
var QUIZ_STEP=0,QUIZ_ANS={},wheelTick=null;
function quiz(){
  document.body.classList.add("in-funnel");
  if(QUIZ_STEP>=QUIZ_QS.length){if(localStorage.getItem('fp.funnel')==='v2'){planResult();return;}saveProfile();wheel();return;}
  var q=QUIZ_QS[QUIZ_STEP];
  var prog=Math.round((QUIZ_STEP/QUIZ_QS.length)*100);
  var isLast=QUIZ_STEP===QUIZ_QS.length-1;
  var optsHtml="";
  if(q.opts.length){optsHtml=q.opts.map(function(o,i){return '<button class="quiz-opt" data-action="quiz-ans" data-index="'+i+'">'+esc(o)+'</button>';}).join("");}
  else if(QUIZ_STEP===0){optsHtml='<input id="quizName" type="text" placeholder="Ваше имя" autocomplete="given-name" style="padding:14px;width:100%;border:1px solid var(--border);border-radius:12px;margin-top:6px">';}
  else{optsHtml='<input id="quizEmail" type="email" placeholder="your@gmail.com" autocomplete="email" style="padding:14px;width:100%;border:1px solid var(--border);border-radius:12px;margin-top:6px">';}
  app.innerHTML='<section class="quiz-page"><div class="quiz-card"><div class="quiz-head"><span class="quiz-kicker">Alioth · Персональный план</span><h2>'+q.q+'</h2><div class="quiz-prog"><div class="quiz-prog-bar" style="width:'+prog+'%"></div></div><span class="quiz-num">Шаг '+(QUIZ_STEP+1)+' из '+QUIZ_QS.length+'</span></div><div class="quiz-body">'+optsHtml+'</div><div class="quiz-foot"><button class="btn btn-primary btn-wide" data-action="quiz-next">'+(isLast?'Крутить барабан →':'Далее →')+'</button></div></div></section>';
}
function quizNext(){
  var q=QUIZ_QS[QUIZ_STEP];
  if(q.opts.length){
    var sel=document.querySelector('.quiz-opt.selected');
    if(!sel){toast("Выберите вариант");return;}
    QUIZ_ANS[QUIZ_STEP]=sel.textContent.trim();
  }else if(QUIZ_STEP===0){
    var nm=document.getElementById("quizName");
    if(!nm||(nm.value||"").trim().length<2){toast("Введите имя, как к вам обращаться");return;}
    QUIZ_ANS[QUIZ_STEP]=nm.value.trim();
  }else{
    var e=document.getElementById("quizEmail");
    if(!e||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.value||"")){toast("Введите корректный email");return;}
    QUIZ_ANS[QUIZ_STEP]=e.value.trim();
  }
  QUIZ_STEP++;
  try{localStorage.setItem('fp.quizState',JSON.stringify({step:QUIZ_STEP,ans:QUIZ_ANS}));}catch(e){}
  quiz();
}
function quizAns(i){
  document.querySelectorAll('.quiz-opt').forEach(function(x){x.classList.remove('selected');});
  var b=document.querySelector('.quiz-opt[data-index="'+i+'"]');
  if(b)b.classList.add('selected');
}
function saveProfile(){
  try{
    S.profile=S.profile||{};
    S.profile.name=QUIZ_ANS[0]||"Участник";
    S.profile.email=QUIZ_ANS[1]||"";
    S.profile.level=QUIZ_ANS[2]||"";
    S.profile.target=QUIZ_ANS[3]||"7.0";
    S.profile.goal=QUIZ_ANS[7]||"";
    save();
    localStorage.setItem('fp.quizDone','1');
  }catch(e){}
}
function wheel(){
  document.body.classList.add("in-funnel");
  try{localStorage.setItem('fp.stage','wheel');}catch(e){}
  var segs=[["20%",22.5],["50%",67.5],["30%",112.5],["100%",157.5],["20%",202.5],["50%",247.5],["30%",292.5],["100%",337.5]]
    .map(function(x){return '<span class="wheel-seg '+(x[0]==="100%"?"wheel-seg-win":"")+'" style="transform:rotate('+x[1]+'deg) translateY(-92px) rotate(-'+x[1]+'deg)">'+x[0]+'</span>';}).join('');
  app.innerHTML='<section class="wheel-page"><div class="wheel-card"><div class="wheel-head"><span class="quiz-kicker">Alioth · Ваш результат</span><h2>Крутите барабан</h2><p>Скидки 20%, 50%, 30% и 100% — ваш приз уже ждёт</p></div><div class="wheel-wrap" id="wheelWrap"><div class="wheel" id="wheel">'+segs+'<span class="wheel-hub">ALIOTH</span></div><div class="wheel-pointer"></div></div><button class="btn btn-primary btn-wide" id="wheelSpin" style="margin-top:20px">Крутить барабан</button></div></section>';
  document.getElementById("wheelSpin").onclick=spinWheel;
}
var wheelSpinning=false;
function spinWheel(){
  if(wheelSpinning)return;
  wheelSpinning=true;
  var btn=document.getElementById("wheelSpin");
  btn.disabled=true;btn.textContent="Крутится…";
  var wrap=document.getElementById("wheelWrap");
  if(wrap)wrap.classList.add("spinning");
  var wheel=document.getElementById("wheel");
  var deg=360*6+22.5; /* pointer stops in the 100% sector */
  wheel.style.transition="transform 4.2s cubic-bezier(.12,1.08,.32,1)";
  wheel.style.transform="rotate("+deg+"deg)";
  setTimeout(function(){if(wrap)wrap.classList.remove("spinning");showSale();},4300);
}
function showSale(){
  document.body.classList.add("in-funnel");
  try{localStorage.setItem('fp.stage','sale');}catch(e){}
  var P=S.profile||{};
  var name=QUIZ_ANS[0]||P.name||"Участник";
  var target=QUIZ_ANS[3]||P.target||"7.0";
  var cols=["#a855f7","#ff4d4d","#0d9488","#f59e0b","#2563eb","#16a34a","#ec4899"];
  var bits="";
  for(var i=0;i<48;i++){
    var ang=(Math.PI*2*i/48)+(Math.random()-.5)*.22;
    var dist=150+Math.random()*240;
    var dx=Math.round(Math.cos(ang)*dist),dy=Math.round(Math.sin(ang)*dist)-40;
    var rot=Math.round((Math.random()-.5)*900);
    var col=cols[i%cols.length];
    var sz=7+Math.round(Math.random()*8);
    var rnd=i%3===0?"50%":"2px";
    bits+='<i style="--dx:'+dx+'px;--dy:'+dy+'px;--rot:'+rot+'deg;background:'+col+';width:'+sz+'px;height:'+sz+'px;border-radius:'+rnd+';animation-delay:'+(Math.random()*.18).toFixed(2)+'s"></i>';
  }
  app.innerHTML='<section class="sale-page"><div class="sale-card"><div class="sale-burst" id="saleBurst" aria-hidden="true"><div class="sale-shock"></div><div class="sale-boom-text">100%</div><div class="sale-confetti">'+bits+'</div></div><div class="sale-head"><span class="sale-kicker">Alioth · Ваш результат</span><h1>Скидка <span id="salePct">0</span>%, '+esc(name)+'!</h1><p>Полный доступ к Alioth — 0 сум. Ниже — ваш персональный маршрут к банду '+esc(target)+'.</p></div><div class="sale-big"><div class="sale-price"><span class="sale-old">230 000 сум</span><b class="sale-new">0 сум</b></div><div class="sale-badge"><span id="saleBadgePct">0</span>% СКИДКА · БЕСПЛАТНЫЙ ДОСТУП</div></div><div class="sale-features"><div><span class="sale-check">✓</span><div><b>Персональный план к банду '+esc(target)+'</b><p>Пошаговый маршрут, сохранён в профиле</p></div></div><div><span class="sale-check">✓</span><div><b>300 полноразмерных мок-тестов</b><p>Listening · Reading · Writing · Speaking</p></div></div><div><span class="sale-check">✓</span><div><b>AI-проверка Writing и Speaking</b><p>Разбор по официальным критериям IELTS</p></div></div><div><span class="sale-check">✓</span><div><b>Гарантия результата</b><p>Прогресс и поддержка до нужного банда</p></div></div></div><div class="sale-actions"><button class="btn btn-primary btn-wide" data-action="sale-enter">Показать мой персональный план →</button></div></div></section>';
  setTimeout(function(){var b=document.getElementById("saleBurst");if(b)b.remove();},2200);
  if(saleTick)clearInterval(saleTick);
  var n=0;
  saleTick=setInterval(function(){
    n=Math.min(100,n+5);
    var a=document.getElementById("salePct"),b=document.getElementById("saleBadgePct");
    if(a)a.textContent=n;if(b)b.textContent=n;
    if(n>=100){clearInterval(saleTick);saleTick=null;}
  },45);
}
function planLoading(){
  document.body.classList.add("in-funnel");
  try{localStorage.setItem('fp.stage','loading');}catch(e){}
  app.innerHTML='<section class="plan-loading-page"><div class="plan-card"><div class="plan-head"><span class="plan-kicker">Alioth · Ваш персональный план</span><h2>Ваш план готовится…</h2><p>Строим персональный маршрут к целевому банду</p></div><div class="plan-load"><div class="plan-meter"><div class="plan-meter-ring"></div><b id="planPct">1%</b></div><div class="plan-bar"><div class="plan-bar-fill" id="planBar" style="width:1%"></div></div><p class="plan-step" id="planStep">Анализируем ваш уровень…</p></div></div></section>';
  if(planLoadTick)clearInterval(planLoadTick);
  var pct=1;
  function label(v){
    if(v<25)return "Анализируем ваш уровень…";
    if(v<50)return "Подбираем мок-тесты и задания…";
    if(v<75)return "Строим недельный маршрут…";
    if(v<100)return "Проверяем гарантию результата…";
    return "План готов ✓";
  }
  planLoadTick=setInterval(function(){
    pct++;
    if(pct>100)pct=100;
    var el=document.getElementById("planPct"),bar=document.getElementById("planBar"),st=document.getElementById("planStep");
    if(el)el.textContent=pct+"%";
    if(bar)bar.style.width=pct+"%";
    if(st)st.textContent=label(pct);
    if(pct>=100){clearInterval(planLoadTick);planLoadTick=null;setTimeout(function(){planResult();},250);}
  },100);
}
function planResult(){
  document.body.classList.add("in-funnel");
  try{localStorage.setItem('fp.funnel','v2');localStorage.removeItem('fp.stage');localStorage.removeItem('fp.quizState');}catch(e){}
  var P=S.profile||{};
  var name=QUIZ_ANS[0]||P.name||"Участник";
  var target=QUIZ_ANS[3]||P.target||"7.0";
  var level=QUIZ_ANS[2]||P.level||"Средний";
  var when=QUIZ_ANS[4]||"Ещё не знаю";
  var goal=QUIZ_ANS[7]||P.goal||"Саморазвитие";
  var weeks=when.indexOf("2–4")>=0?4:(when.indexOf("1–2")>=0?8:12);
  app.innerHTML='<section class="plan-page"><div class="plan-card"><div class="plan-head"><span class="plan-kicker">Alioth · Персональный план</span><h1>Ваш план готов, '+name+'!</h1><p>Целевой банд '+target+' · '+level+' · '+goal+'. Маршрут сохранен в профиле.</p></div><div class="plan-chart"><svg class="plan-curve" viewBox="0 0 700 300" preserveAspectRatio="none"><defs><linearGradient id="planGrad" x1="0" y1="1" x2="1" y2="0"><stop offset="0%" stop-color="#a855f7"/><stop offset="100%" stop-color="#ff4d4d"/></linearGradient></defs><path d="M 60 240 Q 220 220 420 100 T 640 40" fill="none" stroke="url(#planGrad)" stroke-width="5"/><circle cx="60" cy="240" r="6" fill="#fff"/><circle cx="420" cy="100" r="6" fill="#fff"/><circle cx="640" cy="40" r="6" fill="#fff"/><text x="34" y="262" font-size="12" fill="#64748b">'+level.charAt(0)+'.0</text><text x="406" y="122" font-size="12" fill="#64748b">'+target+'</text></svg></div><div class="plan-timeline"><div class="plan-tl-item"><div class="plan-tl-dot"></div><div><b>День 1</b><p>Определяем текущий уровень и сильные стороны.</p></div></div><div class="plan-tl-item"><div class="plan-tl-dot"></div><div><b>2 недели</b><p>Осваиваем структуру всех секции и ловакушки экзамена.</p></div></div><div class="plan-tl-item"><div class="plan-tl-dot plan-tl-active"></div><div><b>1 месяц</b><p>Закрываем пробелы и отрабатываем стратегию решения.</p></div></div><div class="plan-tl-item"><div class="plan-tl-dot"></div><div><b>'+weeks+' недели</b><p>Финальная подготовка к экзамену.</p></div></div></div><div class="plan-includes"><h3>Что входит в план:</h3><div class="plan-inc-grid"><div class="plan-inc"><span class="plan-inc-ico">👘</span><div><b>300 полноразмерных мок-тестов</b><p>Все секции — Listening, Reading, Writing, Speaking.</p></div></div><div class="plan-inc"><span class="plan-inc-ico">👑</span><div><b>Пошаговый план к целевому банду</b><p>Вы всегда знаете, что изучать дальше.</p></div></div><div class="plan-inc"><span class="plan-inc-ico">🦠</span><div><b>AI-проверка Writing и Speaking</b><p>Разбор ошибок по официальным критериям IELTS.</p></div></div></div></div><div class="plan-guarantee"><span class="plan-g-ico">✓</span><div><b>Гарантия результата</b><p>Если не будет прогресса — вернем деньги и оплатим пересдачу IELTS.</p></div></div><div class="plan-actions"><button class="btn btn-primary btn-wide" data-action="plan-get-access">Получить доступ к плану →</button><button class="btn btn-outline btn-wide" data-page="home">Вернуться дому</button></div></div></section>';
}
function planGetAccess(){pricing();}
function pricing(){document.body.classList.add("in-funnel");
  var end=new Date(new Date().getFullYear(),11,31,23,59,59).getTime();
  function left(){var r=end-Date.now();if(r<0)r=0;var h=Math.floor(r/3600000)%24,m=Math.floor(r/60000)%60,s=Math.floor(r/1000)%60;return String(h).padStart(2,"0")+":"+String(m).padStart(2,"0")+":"+String(s).padStart(2,"0");}
  app.innerHTML='<section class="pricing-page"><div class="pricing-top"><div class="pricing-countdown"><span class="pc-label">Скидка истекает через</span><b id="pcTimer">'+left()+'</b></div><div class="pricing-social"><span class="ps-ico">🔥</span><span id="pcSocial">129</span> человек начали подготовку с Alioth за последний час</div></div><div class="pricing-cards"><div class="pricing-card"><div class="pc-head"><span class="pc-tag">Популярно</span><h3>3 месяца</h3><p class="pc-sub">Рекомендуем для стабильного результата</p></div><div class="pc-price"><b>2 600 сум</b><small>/ день · было 4 600 сум</small><span class="pc-discount">-50%</span></div><div class="pc-features"><div><span>✓</span><p>300 мок-тестов всех секции</p></div><div><span>✓</span><p>Пошаговый план к целевому банду</p></div><div><span>✓</span><p>AI-проверка Writing и Speaking</p></div><div><span>✓</span><p>Гарантия возврата денег</p></div></div><button class="btn btn-primary btn-wide" data-action="pricing-buy">Получить план</button></div><div class="pricing-card pc-featured"><div class="pc-badge">Рекомендуем вам</div><div class="pc-head"><span class="pc-tag pc-tag-hot">Хит Нового года</span><h3>12 месяцев</h3><p class="pc-sub">Максимальная скидка и гарантия результата</p></div><div class="pc-price"><b>1 700 сум</b><small>/ день · было 3 500 сум</small><span class="pc-discount pc-discount-hot">-52%</span></div><div class="pc-features"><div><span>✓</span><p>Все из тарифа 3 месяца</p></div><div><span>✓</span><p>Индивидуальный куратор</p></div><div><span>✓</span><p>Сертификат Alioth MOCK</p></div><div><span>✓</span><p>Гарантия результата 12 мес.</p></div></div><button class="btn btn-primary btn-wide" data-action="pricing-buy" style="background:linear-gradient(135deg,#ff4d4d,#a855f7);border:none">Получить план</button></div><div class="pricing-card"><div class="pc-head"><h3>1 месяц</h3><p class="pc-sub">Быстрый старт и диагностика</p></div><div class="pc-price"><b>5 500 сум</b><small>/ день · было 11 000 сум</small><span class="pc-discount">-50%</span></div><div class="pc-features"><div><span>✓</span><p>Доступ к всем мок-тестам</p></div><div><span>✓</span><p>Базовый план подготовки</p></div></div><button class="btn btn-outline btn-wide" data-action="pricing-buy">Начать</button></div></div><div class="pricing-foot"><div class="pf-trust"><span class="pf-ico">🕑</span><span>Защищено Cloudflare · VISA · MasterCard</span></div><div class="pf-reviews"><span class="pf-ico">⭐</span><span>4.8 из 5 · 2 847 отзывов · 700 000+ выбор пользователей · 10 000+ 5★</span></div><p class="pf-note">Никаких обязательств. Отмените в любое время.</p></div></section>';
  if(pricingTick)clearInterval(pricingTick);
  pricingTick=setInterval(function(){var el=document.getElementById("pcTimer");if(el)el.textContent=left();},1000);
}
function editor(){var p=wp,d=S.drafts[p.id]||{text:""},text=d.text||"";app.innerHTML='<div class="studio-top"><button class="back-link" data-action="write-back">← Prompt library</button></div><div class="writing-workspace"><section class="writing-brief"><span class="eyebrow">'+p.kind.toUpperCase()+' · '+p.type.toUpperCase()+'</span><h1>'+esc(p.title)+'</h1><div class="task-prompt">'+esc(p.prompt)+'</div>'+(p.visual?chartSVG(p.visual):"")+'<div class="minimum-note">At least '+p.minimum+' words · '+p.minutes+' minutes</div><div class="rubric-mini"><div>01 · '+(p.task==="task1"?"Task Achievement":"Task Response")+'</div><div>02 · Coherence & Cohesion</div><div>03 · Lexical Resource</div><div>04 · Grammar Range & Accuracy</div></div><small>Original practice prompt · not official IELTS</small></section><section class="editor-panel"><div class="editor-top"><span class="eyebrow">YOUR RESPONSE</span><button data-action="timer">Start '+p.minutes+' min timer</button><b id="writeClock"></b></div><textarea id="essay" class="essay-editor" placeholder="Start writing… Your draft saves in this browser.">'+esc(text)+'</textarea><div class="editor-bottom"><div class="word-count"><b id="wordCount">'+wc(text)+'</b> words</div><div class="editor-actions"><button data-action="clear-draft" class="btn btn-outline">Clear</button><button data-action="eval-write" class="btn btn-primary">Request AI feedback →</button></div></div><div class="ai-note">AI assessment is an estimate, never an official band. Your response is sent only when you request feedback.</div></section></div>';}
function writeScore(){var d=S.drafts[wp.id],text=d&&d.text||"";if(wc(text)<70){toast("Write at least 70 words before requesting feedback.");return;}if(!csrf){if(personalKey()){aiWritingOnline(text);return;}showWritingReport(localWritingAssessment(wp,text),"Built-in checker");return;}if(!confirm("Send your response for an unofficial AI assessment?"))return;var b=document.querySelector('[data-action="eval-write"]');b.disabled=true;b.textContent="Assessing…";fetch("/api/evaluate/writing",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json","X-CSRF-Token":csrf},body:JSON.stringify({type:wp.task,prompt:wp.prompt,response:text})}).then(function(r){return r.json().then(function(x){if(!r.ok)throw Error(x.error);return x.assessment;});}).then(function(a){var x={id:"w"+Date.now(),skill:"Writing",title:wp.title,date:new Date().toISOString(),estimatedBand:Number(a.estimated_band||a.band||a.overallBand),assessment:a,official:false};if(!Number.isFinite(x.estimatedBand))throw Error("No band returned.");S.attempts.unshift(x);save();var cs=(a.criteria||[]).map(function(c){return '<div class="criterion-row"><span>'+esc(c.name)+'</span><b>'+Number(c.band).toFixed(1)+'</b><small>'+esc(c.evidence||"")+'</small></div>';}).join("");app.innerHTML='<section class="assessment-hero"><div><span class="eyebrow">AI FEEDBACK · UNOFFICIAL ESTIMATE</span><h1>'+esc(x.title)+'</h1></div><div class="assessment-band"><span>ESTIMATED TASK BAND</span><b>'+x.estimatedBand.toFixed(1)+'</b></div></section><div class="surface assessment-section"><span class="eyebrow">IELTS CRITERIA</span><div class="criteria-list">'+cs+'</div><p>'+esc(a.summary||"")+'</p><h3>Strengths</h3><p>'+esc((a.strengths||[]).join(" · "))+'</p><h3>Next steps</h3><p>'+esc((a.next_steps||[]).join(" · "))+'</p></div><button class="btn btn-primary" data-page="results">My results →</button>';}).catch(function(e){toast(e.message||"Assessment failed.");b.disabled=false;b.textContent="Request AI feedback →";});}
function writing(){
  if(wp){var p=wp,d=S.drafts[p.id]||{text:""};app.innerHTML='<button class="back-link" data-action="write-back">← Prompts</button><div class="writing-workspace"><section class="writing-brief"><span class="eyebrow">'+p.kind+' · '+p.type+'</span><h1>'+esc(p.title)+'</h1><p>'+esc(p.prompt)+'</p>'+(p.visual?chartSVG(p.visual):"")+'<p>At least '+p.minimum+' words · '+p.minutes+' minutes</p><div class="rubric-mini">Task Response · Coherence & Cohesion · Lexical Resource · Grammar Range & Accuracy</div></section><section class="editor-panel"><div class="editor-top"><span>YOUR RESPONSE</span><button data-action="timer">Start '+p.minutes+' min timer</button><b id="writeClock"></b></div><textarea id="essay" class="essay-editor" placeholder="Start writing…">'+esc(d.text||"")+'</textarea><div class="editor-bottom"><span><b id="wordCount">'+wc(d.text)+'</b> words · target '+p.minimum+'</span><button class="btn btn-outline" data-action="clear-draft">Clear</button><button class="btn btn-primary" data-action="eval-write">Request AI feedback →</button></div><div class="ai-note">AI feedback is an estimate, not an official result. Your essay is sent only when you request scoring.</div></section></div>';return;}
  var all=C.writingPrompts||[],items=all.filter(function(x){return x.task===wf;}),n1=all.filter(function(x){return x.task==="task1";}).length,n2=all.length-n1;
  if(wcat!=="All")items=items.filter(function(x){return (x.kind+x.type).toLowerCase().indexOf(wcat.toLowerCase())>=0;});
  if(wq)items=items.filter(function(x){return (x.title+x.prompt).toLowerCase().indexOf(wq.toLowerCase())>=0;});
  var cats=(wf==="task1"?["All","line graph","bar chart","pie chart","table","map","process"]:["All","Opinion","Discussion","Advantages","Problem","Two-part"]).map(function(x){return '<button class="filter-pill" data-action="wcat" data-value="'+x+'">'+x+'</button>';}).join("");
  var cards=items.map(function(x){return '<article class="prompt-card"><span class="prompt-tag">'+x.kind.toUpperCase()+' · '+x.type+'</span><h3>'+esc(x.title)+'</h3>'+(x.visual?'<div class="prompt-visual">'+chartSVG(x.visual)+'</div>':"")+'<p>'+esc(x.prompt)+'</p><div class="prompt-card-foot"><span>'+x.minutes+' min · '+x.minimum+' words</span><button data-action="open-write" data-id="'+x.id+'">Write response →</button></div></article>';}).join("");
  app.innerHTML=heading(t('writing.kicker'),t('writing.title'),t('writing.subtitle'),'<span class="library-count"><b>'+all.length+'</b><small>prompts</small></span>')+'<section class="writing-banner"><div><span class="eyebrow">BUILD A BETTER RESPONSE</span><h2>Practise with purpose.<br><em>Improve one step at a time.</em></h2><p>Task 1 visuals, letters and Task 2 essays.</p></div><div class="banner-stat"><b>'+n1+'</b><span>TASK 1</span><b>'+n2+'</b><span>TASK 2</span></div></section><label class="search-field"><span>⌕</span><input id="writeSearch" placeholder="Search prompts…" value="'+esc(wq)+'"></label><div class="task-switch"><button data-action="wtask" data-value="task1">Task 1 · '+n1+' prompts</button><button data-action="wtask" data-value="task2">Task 2 · '+n2+' prompts</button></div><div class="filter-row">'+cats+'<span>'+items.length+' prompts</span></div><div class="prompt-grid">'+cards+'</div><p class="content-note">Original Alioth IELTS-style prompts; not official IELTS questions.</p>';
}
function speaking(){
  var cues=C.speakingCues||[],tops=C.speakingPart1||[],c=cues[ci]||cues[0],topic=tops[ci%tops.length];
  var topics=tops.map(function(x,i){return '<option value="'+i+'" '+(ci%tops.length===i?"selected":"")+'>'+esc(x[0])+'</option>';}).join("");
  var matches=cues.filter(function(x){return (ccat==="All"||x.category===ccat)&&(!cq||(x.title+x.category).toLowerCase().indexOf(cq.toLowerCase())>=0);});
  var cueList=matches.map(function(x){var i=cues.indexOf(x);return '<button class="cue-library-item '+(i===ci?"active":"")+'" data-action="cue" data-index="'+i+'"><span>'+String(i+1).padStart(2,"0")+'</span><b>'+esc(x.title)+'</b><i>→</i></button>';}).join("");
  var cats=["All","People","Places","Experiences","Objects"].map(function(x){return '<button class="filter-pill" data-action="ccat" data-value="'+x+'">'+x+'</button>';}).join("");
  var p1='<div class="speaking-topic-select"><span class="eyebrow">PART 1 TOPIC</span><select id="topicSelect">'+topics+'</select></div><article class="part1-card"><div class="part1-title"><span class="part1-icon">01</span><div><span class="eyebrow">INTRODUCTION & INTERVIEW</span><h2>'+esc(topic[0])+'</h2></div></div><div class="part1-questions">'+topic.slice(1).map(function(q,i){return '<div class="part1-question"><span>0'+(i+1)+'</span><p>'+esc(q)+'</p></div>';}).join("")+'</div><div class="part1-tip">Answer in a few connected sentences. Add a reason or example.</div></article>';
  var cueHtml='<article class="cue-card"><div class="cue-card-top"><span class="eyebrow">PART 2 · LONG TURN</span><span class="difficulty-chip">'+esc(c.difficulty)+'</span></div><h2>'+esc(c.title)+'</h2><p>'+esc(c.intro)+'</p><div class="cue-points">'+c.points.map(function(x,i){return '<div><span>0'+(i+1)+'</span>'+esc(x)+'</div>';}).join("")+'</div><div class="cue-timing"><div><b>1 min</b><small>prepare</small></div><i>→</i><div><b>up to 2 min</b><small>speak</small></div><button class="btn btn-outline" data-action="prep">Start preparation →</button></div></article><article class="part3-card"><span class="eyebrow">PART 3 · FOLLOW-UP DISCUSSION</span><h3>Develop the topic</h3>'+c.part3.map(function(x,i){return '<div class="part3-question"><span>0'+(i+1)+'</span><p>'+esc(x)+'</p></div>';}).join("")+'</article>';
  var p2only=cueHtml.slice(0,cueHtml.indexOf('<article class="part3-card">')),p3only=cueHtml.slice(cueHtml.indexOf('<article class="part3-card">'));
  app.innerHTML=heading(t('speaking.kicker'),t('speaking.title'),t('speaking.subtitle'),'<span class="library-count"><b>'+cues.length+'</b><small>original cue cards</small></span>')+'<div class="speaking-modebar"><button class="'+(mode==="full"?"active":"")+'" data-action="mode" data-value="full">Full practice</button><button class="'+(mode==="part1"?"active":"")+'" data-action="mode" data-value="part1">Part 1 only</button><button class="'+(mode==="part2"||mode==="cue"?"active":"")+'" data-action="mode" data-value="part2">Part 2 only</button><button class="'+(mode==="part3"?"active":"")+'" data-action="mode" data-value="part3">Part 3 only</button></div><div class="speaking-layout"><section class="speaking-main">'+(mode==="part1"?p1:mode==="part2"||mode==="cue"?p2only:mode==="part3"?p3only:mode==="full"?'<div class="full-practice-note"><b>Part '+(fullStep+1)+' / 3</b><p>'+(fullStep===0?"Part 1 · interview questions":fullStep===1?"Part 2 · preparation and long turn":"Part 3 · discussion follow-ups")+'</p></div>'+(fullStep===0?p1:fullStep===1?cueHtml.slice(0,cueHtml.indexOf('<article class="part3-card">')):cueHtml.slice(cueHtml.indexOf('<article class="part3-card">')))+'<div class="full-step-controls"><button data-action="full-prev" '+(fullStep===0?"disabled":"")+'>← Previous part</button><button data-action="full-next" '+(fullStep===2?"disabled":"")+'>Next part →</button></div>':p2only)+'<div class="recording-panel surface"><div class="recording-copy"><span class="eyebrow">YOUR SPEAKING PRACTICE</span><h3>'+(blob?"Recording ready":"Record an answer")+'</h3><p>Microphone starts only when you press Record. Audio stays in this tab until requested assessment.</p></div><div class="speaking-ai-bar"><button type="button" class="btn btn-outline btn-sm" data-action="ai-examiner">🎙 Практика с AI →</button></div><div class="record-controls"><span id="recClock">'+clock(recSec)+'</span><button class="record-button '+(rec?"is-recording":"")+'" data-action="'+(rec?"stop-rec":"start-rec")+'"><i></i><span>'+(rec?"Stop":"Record")+'</span></button></div>'+(blobUrl?'<audio class="playback-audio" controls src="'+blobUrl+'"></audio>':"")+(lastTranscript?'<div class="rec-transcript"><span class="eyebrow">TRANSCRIPT</span><p>'+esc(lastTranscript)+'</p></div>':"")+(blob?'<div class="record-actions"><button class="btn btn-outline btn-sm" data-action="discard-rec">Discard</button><button class="btn btn-primary btn-sm" data-action="eval-speech">Request AI feedback →</button></div>':"")+'<div class="ai-note">Audio-based AI feedback is an estimate, never an official score.</div></div></section><aside class="speaking-side"><div class="cue-library-head"><span class="eyebrow">CUE CARD LIBRARY</span><b>'+cues.length+'</b></div><label class="search-field"><span>⌕</span><input id="cueSearch" placeholder="Search cue cards…" value="'+esc(cq)+'"></label><div class="filter-row">'+cats+'</div><div class="cue-library-list">'+cueList+'</div><div class="speaking-side-note">Speak naturally. Develop ideas instead of memorising a perfect answer.</div></aside></div>';
}
function startSpeechRecog(){try{var SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR)return;recog=new SR();recog.lang="en-GB";recog.continuous=true;recog.interimResults=false;recog.onresult=function(ev){for(var i=ev.resultIndex;i<ev.results.length;i++){if(ev.results[i].isFinal)lastTranscript+=" "+ev.results[i][0].transcript;}};recog.onerror=function(){};recog.start();}catch(e){recog=null;}}
function stopSpeechRecog(){try{if(recog)recog.stop();}catch(e){}recog=null;}
function cleanupRecTracks(){if(stream){stream.getTracks().forEach(function(x){try{x.stop();}catch(e){}});stream=null;}}
function record(){
  if(rec&&rec.state==="recording")return;
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){toast("Microphone unavailable. Check browser permissions.");return;}
  navigator.mediaDevices.getUserMedia({audio:true}).then(function(st){
    stream=st;parts=[];lastTranscript="";recSec=0;clearInterval(recTick);
    try{rec=new MediaRecorder(st);}catch(e){toast("Recording is not supported in this browser.");cleanupRecTracks();return;}
    rec.ondataavailable=function(e){if(e.data&&e.data.size)parts.push(e.data);};
    rec.onstop=function(){clearInterval(recTick);stopSpeechRecog();var mime=rec.mimeType||"audio/webm";rec=null;cleanupRecTracks();blob=new Blob(parts,{type:mime});if(blobUrl)URL.revokeObjectURL(blobUrl);blobUrl=URL.createObjectURL(blob);if(page==="speaking")speaking();toast("Recording ready \u00b7 "+clock(recSec)+".");};
    rec.onerror=function(){clearInterval(recTick);stopSpeechRecog();rec=null;cleanupRecTracks();toast("Recording failed. Please try again.");if(page==="speaking")speaking();};
    rec.start(250);startSpeechRecog();
    recTick=setInterval(function(){recSec++;var x=document.getElementById("recClock");if(x)x.textContent=clock(recSec);if(recSec>=120)stopRec();},1000);
    speaking();
  }).catch(function(){toast("Microphone unavailable. Check browser permissions.");});
}
function stopRec(){clearInterval(recTick);stopSpeechRecog();if(rec&&rec.state==="recording"){try{rec.stop();}catch(e){rec=null;cleanupRecTracks();if(page==="speaking")speaking();}}else{rec=null;cleanupRecTracks();}}
function discardRec(){clearInterval(recTick);stopSpeechRecog();if(rec){try{rec.onstop=null;if(rec.state==="recording")rec.stop();}catch(e){}rec=null;}cleanupRecTracks();blob=null;parts=[];recSec=0;lastTranscript="";if(blobUrl)URL.revokeObjectURL(blobUrl);blobUrl="";}
function prep(){toast("One minute to prepare; then record your response.");var n=60;var t=setInterval(function(){n--;if(!document.querySelector('[data-action="prep"]')){clearInterval(t);return;}if(n===0){clearInterval(t);record();}else document.querySelector('[data-action="prep"]').textContent="Prepare · "+clock(n);},1000);}
function localSpeakingAssessment(){
  var dur=Math.max(recSec,1),tr=(lastTranscript||"").trim(),words=tr?tr.split(/\s+/).filter(Boolean).length:0;
  var wpm=words?Math.round(words/(dur/60)):0;
  var fillers=(tr.match(/\b(um|uh|erm|like|you know|actually)\b/gi)||[]).length;
  var sentences=tr?tr.split(/[.!?]+/).filter(function(x){return x.trim();}).length:0;
  var avgSent=sentences?words/sentences:0;
  var toks=tr.toLowerCase().match(/[a-z']+/g)||[],uniq={};toks.forEach(function(w){uniq[w]=1;});var uniqRatio=toks.length?Object.keys(uniq).length/toks.length:0;
  var flu=dur<20?5.0:dur<40?6.0:words>=80?7.0:6.5;if(fillers>6)flu=Math.max(5.0,flu-0.5);
  var lex=words?uniqRatio>=0.5?7.0:uniqRatio>=0.4?6.5:6.0:5.5;
  var gra=words?(avgSent>=8&&avgSent<=24?6.5:avgSent>24?6.0:5.5):5.5;
  var overall=Math.round(((flu+lex+gra+flu)/4)*2)/2;overall=Math.max(4,Math.min(8.5,overall));
  var strengths=[],next=[];
  if(dur>=45)strengths.push("You sustained your answer for "+clock(dur)+".");else next.push("Speak for at least 45–60 seconds and develop a reason or example.");
  if(words)strengths.push("You spoke about "+words+" words ("+wpm+" words per minute).");else next.push("No transcript was captured. In Chrome, speech recognition can transcribe you automatically.");
  if(fillers>6)next.push("Reduce filler words (um / like / you know) — about "+fillers+" were detected.");else if(words)strengths.push("Your speech sounded fairly fluent, with few fillers.");
  if(lex>=6.5)strengths.push("Good vocabulary variety.");else if(words)next.push("Use a wider range of topic words and less common expressions.");
  return {estimated_band:overall,criteria:[{name:"Fluency & Coherence",band:flu,evidence:clock(dur)+" · "+words+" words · "+fillers+" fillers"},{name:"Lexical Resource",band:lex,evidence:words?"vocabulary variety "+Math.round(uniqRatio*100)+"%":"no transcript"},{name:"Grammar Range & Accuracy",band:gra,evidence:sentences?sentences+" sentences · average "+Math.round(avgSent)+" words":"no transcript"},{name:"Pronunciation",band:flu,evidence:"timing proxy — full AI pronunciation needs server scoring"}],summary:"Built-in speaking checker based on your recording length, pace and transcript (when available). It is not an official band.",strengths:strengths,next_steps:next,transcript:tr};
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
  fetch("https://api.openai.com/v1/chat/completions",{method:"POST",headers:{"Content-Type":"application/json","Authorization":"Bearer "+personalKey()},body:JSON.stringify({model:"gpt-4o-mini",response_format:{type:"json_object"},messages:[{role:"system",content:"You are an IELTS speaking examiner. Return JSON only: estimated_band, criteria [{name,band,evidence}] for Fluency, Lexical Resource, Grammar, Pronunciation, summary, strengths [], next_steps [], transcript. Unofficial estimate."},{role:"user",content:"Cue: "+((C.speakingCues[ci]||{}).title||"practice")+"\nDuration seconds: "+recSec+"\nTranscript:\n"+lastTranscript}]})}).then(function(r){return r.json().then(function(x){if(!r.ok)throw Error((x.error&&x.error.message)||"AI request failed");return JSON.parse(x.choices[0].message.content);});}).then(function(a){a.transcript=a.transcript||lastTranscript;showSpeakingReport(a,"AI estimate");}).catch(function(e){toast(e.message||"AI failed — use the built-in checker.");});
}
function speechScore(){
  if(!blob)return;if(!csrf){if(personalKey()&&lastTranscript){aiSpeakingOnline();return;}showSpeakingReport(localSpeakingAssessment(),"Built-in checker");return;}
  if(!confirm("Send this audio for an unofficial IELTS speaking assessment?"))return;
  toast("Preparing the audio assessment…");
  blob.arrayBuffer().then(function(b){var ctx=new (window.AudioContext||window.webkitAudioContext)();return ctx.decodeAudioData(b).then(function(src){var rate=16000,len=Math.ceil(src.duration*rate),f=new Float32Array(len);for(var ch=0;ch<src.numberOfChannels;ch++){var a=src.getChannelData(ch);for(var i=0;i<len;i++){var p=i*src.sampleRate/rate,l=Math.floor(p),h=Math.min(l+1,a.length-1);f[i]+=(a[l]+(a[h]-a[l])*(p-l))/src.numberOfChannels;}}var out=new ArrayBuffer(44+len*2),v=new DataView(out),put=function(o,s){for(var j=0;j<s.length;j++)v.setUint8(o+j,s.charCodeAt(j));};put(0,"RIFF");v.setUint32(4,36+len*2,true);put(8,"WAVE");put(12,"fmt ");v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,rate,true);v.setUint32(28,rate*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);put(36,"data");v.setUint32(40,len*2,true);for(var k=0;k<len;k++)v.setInt16(44+k*2,Math.max(-32768,Math.min(32767,f[k]*32767)),true);ctx.close();var bytes=new Uint8Array(out),binary="";for(var z=0;z<bytes.length;z++)binary+=String.fromCharCode(bytes[z]);return btoa(binary);});}).then(function(audio){return fetch("/api/evaluate/speaking",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json","X-CSRF-Token":csrf},body:JSON.stringify({audio:audio,cue:(C.speakingCues[ci]||{}).title||"Part 1 practice"})});}).then(function(r){return r.json().then(function(x){if(!r.ok)throw Error(x.error);return x.assessment;});}).then(function(a){var bands=(a.criteria||[]).map(function(x){return Number(x.band);}).filter(Number.isFinite),score=bands.length?Math.round(bands.reduce(function(x,y){return x+y;},0)/bands.length*2)/2:Number(a.estimated_band||a.band);if(!Number.isFinite(score))throw Error("No estimated band returned.");S.attempts.unshift({id:"s"+Date.now(),skill:"Speaking",title:(C.speakingCues[ci]||{}).title,date:new Date().toISOString(),estimatedBand:score,assessment:a,official:false});save();speakingReport(a,score);}).catch(function(e){toast(e.message||"Assessment failed.");});
}
function speakingReport(a,score){var cs=(a.criteria||[]).map(function(x){return '<div class="criterion-row"><span>'+esc(x.name)+'</span><b>'+Number(x.band).toFixed(1)+'</b><small>'+esc(x.evidence||"")+'</small></div>';}).join("");app.innerHTML='<section class="assessment-hero"><div><span class="eyebrow">SPEAKING FEEDBACK · UNOFFICIAL</span><h1>Your response, reviewed.</h1><p>Feedback is based on your recording.</p></div><div class="assessment-band"><span>ESTIMATED BAND</span><b>'+score.toFixed(1)+'</b></div></section><div class="surface assessment-section"><span class="eyebrow">FOUR IELTS CRITERIA</span><div class="criteria-list">'+cs+'</div><p>'+esc(a.summary||"")+'</p>'+(a.transcript?'<h3>Transcript</h3><p>'+esc(a.transcript)+'</p>':"")+'<button class="btn btn-primary" data-page="results">My results →</button></div>';}
function plan(){
  var p=S.plan||{target:"",date:"",days:[]};
  var daysLeft = p.date ? Math.max(0, Math.ceil((new Date(p.date)-new Date())/86400000)) : 0;
  var skills=["Listening","Reading","Writing","Speaking"];
  var latestBySkill = skills.map(function(s){var a=latest(s);return {skill:s,band:a?Number(a.estimatedBand):null};});
  var weakest = latestBySkill.filter(function(x){return x.band!==null;}).sort(function(a,b){return a.band-b.band;})[0];
  var daysHtml = p.days.map(function(d,i){var bl=d.blocks?d.blocks.map(function(b){return '<span class="plan-block">'+esc(b.skill)+' \u00b7 '+esc(b.task)+' \u00b7 '+b.duration+'m</span>';}).join(""):esc(d.task);return '<div class="plan-day'+(d.done?" done":"")+'"><div><b>Day '+(i+1)+'</b><small>'+d.date+'</small></div><div><b>'+(d.blocks?d.duration+' min total':esc(d.skill))+'</b><small>'+bl+'</small></div><button data-action="plan-done" data-index="'+i+'">\u2713</button></div>';}).join("");
  app.innerHTML=heading(t('plan.kicker'),t('plan.title'),t('plan.subtitle'))+'<div class="plan-card"><div class="form-grid"><label>'+t('plan.targetScore')+'<select id="planTarget">'+["6.0","6.5","7.0","7.5","8.0","8.5","9.0"].map(function(x){return '<option '+(p.target===x?"selected":"")+'>'+x+'</option>';}).join("")+'</select></label><label>'+t('plan.examDate')+'<input id="planDate" type="date" value="'+esc(p.date)+'"></label><label>Daily study time<select id="planMinutes">'+[20,30,45,60,90,120,150,180].map(function(x){return '<option value="'+x+'" '+(((p.minutes||((S.profile||{}).minutes||60))===x)?"selected":"")+'>'+x+' min'+(x===60?" (1 hour)":x===120?" (2 hours)":x===180?" (3 hours)":"")+'</option>';}).join("")+'</select></label></div><div style="margin-top:14px">'+(p.date?'<span class="badge accent">'+daysLeft+' '+t('plan.daysLeft')+'</span> ':'')+(weakest?t('plan.weakSkill')+': <b>'+weakest.skill+'</b> ('+Number(weakest.band).toFixed(1)+')':'')+'</div><button class="btn btn-primary" data-action="generate-plan">'+t('plan.generatePlan')+'</button>'+(p.days.length?'<div style="margin-top:16px"><h3 style="margin:0 0 10px;font-size:13px">'+t('plan.today')+'</div>'+daysHtml+'</div>':'<div class="empty-box">'+t('plan.noPlan')+'</div>')+'</div>';
}
function vocab(){
  var now=Date.now(), due=S.vocab.filter(function(w){return w.nextReview<=now;});
  var cards=S.vocab.map(function(w){var overdue=w.nextReview<=now;return '<div class="vocab-card"><div class="vocab-word">'+esc(w.word)+' <button class="speak-btn" data-action="vocab-speak" data-id="'+w.id+'" title="Listen" aria-label="Listen to word">\u25b6</button></div><div class="vocab-translate">'+esc(w.translation||"")+'</div>'+(w.example?'<div class="vocab-example">'+esc(w.example)+'</div>':"")+'<div class="vocab-actions"><button data-action="vocab-review" data-id="'+w.id+'" class="btn btn-primary btn-sm">'+(overdue?'Review':'Known')+'</button><button data-action="vocab-delete" data-id="'+w.id+'" class="btn btn-outline btn-sm">Delete</button></div></div>';}).join("");
  app.innerHTML=heading(t('vocab.kicker'),t('vocab.title'),t('vocab.subtitle'))+'<div class="vocab-add-form"><label class="vocab-add-field"><input id="vocabWord" placeholder="Word"></label><label class="vocab-add-field"><input id="vocabTrans" placeholder="Translation"></label><label class="vocab-add-field"><input id="vocabEx" placeholder="Example"></label><button class="btn btn-primary" data-action="vocab-add">'+t('vocab.saveWord')+'</button></div><div class="vocab-grid">'+(S.vocab.length?cards:'<div class="empty-box">'+t('vocab.noWords')+'</div>')+'</div><div style="margin-top:14px"><span class="badge">'+S.vocab.length+' words</span><span class="badge accent">'+due.length+' due</span></div>';
}
var GAME_WORDS=[
  {w:"meticulous",d:"showing great attention to detail",x:["reluctant","spacious","temporary"]},
  {w:"abundant",d:"existing in large quantities",x:["scarce","fragile","willing"]},
  {w:"reluctant",d:"unwilling to do something",x:["eager","careless","polite"]},
  {w:"feasible",d:"possible to do successfully",x:["expensive","forbidden","sudden"]},
  {w:"tedious",d:"boring because it lasts too long",x:["thrilling","simple","noisy"]},
  {w:"vivid",d:"producing clear, strong images in the mind",x:["faint","ancient","formal"]},
  {w:"sustainable",d:"able to continue without damaging resources",x:["temporary","costly","popular"]},
  {w:"obsolete",d:"no longer used because something newer exists",x:["essential","modern","portable"]},
  {w:"concise",d:"giving information clearly in few words",x:["lengthy","vague","friendly"]},
  {w:"resilient",d:"able to recover quickly from difficulty",x:["fragile","stubborn","silent"]},
  {w:"ambiguous",d:"having more than one possible meaning",x:["obvious","precise","honest"]},
  {w:"innovative",d:"introducing new and original ideas",x:["traditional","expensive","cautious"]}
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
  game={mode:"nytree",left:90,score:0,i:0,locked:false,order:shuffle(NY_WORDS.slice()),tree:[]};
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
function startColloc(){
  clearInterval(gameTick);
  game={mode:"colloc",left:90,score:0,i:0,locked:false,order:shuffle(COLLOCATIONS.slice())};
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
function games(){
  app.innerHTML=heading(t('games.kicker'),t('games.title'),t('games.subtitle'))+'<div class="games-grid"><div class="game-card"><h3>IELTS Runner</h3><p>Reading speed game — spot the correct word before time runs out.</p><button class="btn btn-primary" data-action="game-runner">Play</button></div><div class="game-card"><h3>Speak or Die</h3><p>Quick speaking drills on a timer.</p><button class="btn btn-primary" data-action="game-speak">Play</button></div><div class="game-card"><h3>Speaking Challenge</h3><p>Answer cue-card questions under pressure.</p><button class="btn btn-primary" data-action="game-challenge">Play</button></div><div class="game-card ny-card"><h3 style="color:#b45309">✦ New Year Word Tree</h3><p>Educational New Year game — learn vocabulary and decorate the tree.</p><button class="btn btn-primary" data-action="game-nytree">Play</button></div><div class="game-card"><h3>Collocations</h3><p>Complete phrases with the word that fits best.</p><button class="btn btn-primary" data-action="game-colloc">Play</button></div></div>';
}
function tools(){
  app.innerHTML=heading(t('tools.kicker'),t('tools.title'),t('tools.subtitle'))+'<div class="tools-grid"><div class="tool-card"><h3>IELTS band score calculator</h3><p>Average your four skill bands.</p><div class="calc-row"><input id="calcL" placeholder="Listening 0-40"><input id="calcR" placeholder="Reading 0-40"></div><div class="calc-row"><input id="calcW" placeholder="Writing 0-9"><input id="calcS" placeholder="Speaking 0-9"></div><button class="btn btn-primary" data-action="calc-band">Calculate</button><div class="calc-result" id="calcResult"></div></div><div class="tool-card"><h3>Listening score calculator</h3><p>Get your Listening band from correct answers out of 40.</p><div class="calc-row"><input id="calcListening" placeholder="Correct answers 0-40"></div><button class="btn btn-primary" data-action="calc-listening">Calculate</button><div class="calc-result" id="calcListeningResult"></div></div><div class="tool-card"><h3>Reading score calculator</h3><p>Get your Academic Reading band from correct answers out of 40.</p><div class="calc-row"><input id="calcReading" placeholder="Correct answers 0-40"></div><button class="btn btn-primary" data-action="calc-reading">Calculate</button><div class="calc-result" id="calcReadingResult"></div></div></div>';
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
    +'<div class="cert-trf-title"><h2>Test Report Form</h2><span>MOCK \u00b7 PRACTICE CERTIFICATE \u00b7 NOT AN OFFICIAL IELTS RESULT</span></div>'
    +'<div class="cert-trf-mark"><span class="cert-mark-big">MOCK</span><small>Practice only</small></div></div>'
    +'<div class="cert-trf-body"><div class="cert-trf-photo">'+photoHtml+'</div>'
    +'<div class="cert-trf-fields"><div class="cert-field"><span>Candidate name</span><b>'+esc(certName())+'</b></div>'
    +'<div class="cert-field"><span>Test type</span><b>Alioth IELTS Mock (Academic)</b></div>'
    +'<div class="cert-field cert-field-wide"><span>Certificate date</span><b>'+esc(certDateStr())+'</b></div></div>'
    +'<div class="cert-trf-overall"><small>'+(hasProvisional?"Provisional Overall Band":"Overall Band Score")+'</small><b>'+bandTxt+'</b>'+(hasProvisional?'<span class="cert-prov">after 2+ mocks</span>':"")+'</div></div>'
    +'<div class="cert-trf-scores">'+chips+'</div>'
    +'<div class="cert-trf-foot"><p class="cert-trf-note">This is a <b>practice</b> certificate from Alioth mock tests. It is <b>not</b> an official IELTS result and cannot be used for university or visa applications. Official IELTS results are issued by IELTS partners (British Council / IDP / Cambridge).</p>'
    +'<div class="cert-trf-meta"><span>Attempts completed: <b>'+attempts+'</b></span><span>Overall: <b>'+scoreTxt+'</b></span><span>Issued: '+esc(certDateStr())+'</span></div>'
    +(hasBand?'<p class="cert-trf-ready">Band ready \u2014 share it with friends or print it as PDF.</p>':hasProvisional?'<p class="cert-trf-ready">Provisional band after 2+ mocks \u2014 complete all 4 skills for the final overall band.</p>':'<p class="cert-trf-ready">Complete at least 2 mocks to see a provisional band, or all 4 skills for the final overall band.</p>')
    +'<div class="cert-actions"><button class="btn btn-primary" data-action="share-cert">Share certificate</button><button class="btn btn-outline" data-action="print-cert">Print / Save PDF</button></div></div>'
    +'</section>';
}
function nextStepHTML(){
  var target=Number((S.profile&&S.profile.target)||7);
  var bySkill={};
  (S.attempts||[]).forEach(function(a){var b=Number(a.estimatedBand);if(!isFinite(b))return;(bySkill[a.skill]=bySkill[a.skill]||[]).push(b);});
  var avgs=Object.keys(bySkill).map(function(k){var arr=bySkill[k];return {skill:k,avg:arr.reduce(function(x,y){return x+y;},0)/arr.length,count:arr.length};}).sort(function(a,b){return a.avg-b.avg;});
  var weakest=avgs[0];
  var now=provisionalBand();
  var progress=now===null?0:Math.min(100,Math.round(now/target*100));
  var title,text,action,page;
  if(!S.attempts.length){title="Start with a full mock";text="One Listening or Reading mock gives you a baseline band and unlocks this report.";action="Open mock tests";page="mocks";}
  else if(weakest&&weakest.avg<target){title="Focus on "+weakest.skill;text="Your average "+weakest.skill+" band is "+weakest.avg.toFixed(1)+" across "+weakest.count+" attempt"+(weakest.count===1?"":"s")+". Target is "+target.toFixed(1)+" - practice this skill next.";action="Practice "+weakest.skill.toLowerCase();page=weakest.skill==="Writing"?"writing":weakest.skill==="Speaking"?"speaking":"mocks";}
  else{title="You are at your target level";text="Your provisional band is "+certBandText(now)+", at or above your target of "+target.toFixed(1)+". Keep the momentum with another full mock.";action="Take another mock";page="mocks";}
  return '<section class="next-step surface"><div class="next-step-top"><span class="eyebrow">RECOMMENDED NEXT STEP</span><span class="badge accent">target '+target.toFixed(1)+'</span></div><h2>'+title+'</h2><p>'+text+'</p><div class="next-progress" role="progressbar" aria-valuenow="'+progress+'" aria-valuemin="0" aria-valuemax="100"><i style="width:'+progress+'%"></i></div><div class="next-progress-label"><span>'+(now===null?"0.0":certBandText(now))+' now</span><span>'+target.toFixed(1)+' target</span></div><button class="btn btn-primary btn-sm" data-page="'+page+'">'+action+' →</button></section>';
}
function results(){
  var names=["Listening","Reading","Writing","Speaking"],cards=names.map(function(s){var x=latest(s);return '<div class="score-skill"><small>'+s.toUpperCase()+'</small><b>'+(x?Number(x.estimatedBand).toFixed(1):"—")+'</b><span>'+(x?"Latest · "+date(x.date):"No assessed practice")+'</span></div>';}).join("");
  var rows=S.attempts.map(function(x){return '<div class="history-row"><div class="history-date">'+date(x.date)+'</div><div class="history-main"><b>'+esc(x.title)+'</b><small>'+x.skill+(x.rawScore!=null?" · "+x.rawScore+" / 40":" · AI estimate")+'</small></div><strong>'+Number(x.estimatedBand).toFixed(1)+'</strong></div>';}).join("");
  app.innerHTML=heading(t('results.kicker'),t('results.title'),t('results.subtitle'))+'<div class="score-skill-grid">'+cards+'</div>'+certHTML()+nextStepHTML()+'<section class="history-panel surface"><span class="eyebrow">YOUR ATTEMPTS</span><h2>Practice history</h2>'+(rows||'<div class="empty-box">Complete a mock or request AI feedback to see a result.</div>')+'</section><p class="score-disclaimer">All scores are estimates, not official IELTS results.</p>';
}
function profile(){
  var p=S.profile||{name:"",target:"7.0",level:"",date:"",minutes:20};
  app.innerHTML=heading(t('profile.kicker'),t('profile.title'),t('profile.subtitle'))+'<form id="profileForm" class="profile-form surface"><span class="eyebrow">YOUR IELTS GOAL</span><div class="profile-avatar-row"><span class="avatar avatar-lg" id="profileAvatar">'+avatarInner(p)+'</span><div><b>'+esc(p.name||"Your profile")+(isVerified()?' <span class="verified-tick" title="Verified account">\u2713</span>':"")+'</b><small>'+(isVerified()?"Verified account":"Guest profile \u2014 create an email account to get the verified tick")+'</small><div class="photo-actions"><label class="btn btn-outline btn-sm photo-upload">Upload photo<input id="photoInput" type="file" accept="image/*"></label><button type="button" class="btn btn-outline btn-sm" data-action="remove-photo">Remove</button></div></div></div><div class="form-grid"><label>Your name<input name="name" value="'+esc(p.name)+'"></label><label>Target band<select name="target">'+["6.0","6.5","7.0","7.5","8.0","8.5","9.0"].map(function(x){return '<option '+(p.target===x?"selected":"")+'>'+x+'</option>';}).join("")+'</select></label><label>English level<select name="level">'+["Beginner","Elementary","Intermediate","Upper Intermediate","Advanced"].map(function(x){return '<option '+(p.level===x?"selected":"")+'>'+x+'</option>';}).join("")+'</select></label><label>Exam date<input name="date" type="date" value="'+esc(p.date)+'"></label><label>Daily study time<select name="minutes">'+[20,30,45,60,90,120,150,180].map(function(x){return '<option value="'+x+'" '+(Number(p.minutes)===x?"selected":"")+'>'+x+' min'+(x===60?" (1 hour)":x===120?" (2 hours)":x===180?" (3 hours)":"")+'</option>';}).join("")+'</select></label></div><button class="btn btn-primary">Save profile →</button></form>';
}
function settings(){
  app.innerHTML=heading(t('settings.kicker'),t('settings.title'),t('settings.subtitle'))+'<section class="settings-card surface"><h2>Accounts server</h2><p>Public site accounts are saved on the Alioth server when it is reachable. Paste your deployed API URL here (for example https://fluentpath-api.onrender.com) so sign-ups and results sync across devices. Leave empty for the built-in local server.</p><label class="ai-key-label">API server URL<input id="apiBaseInput" type="url" autocomplete="off" placeholder="https://fluentpath-api.onrender.com" value="'+esc(localStorage.getItem('fp.apiBase')||"")+'"></label><div class="ai-key-actions"><button class="btn btn-primary btn-sm" data-action="save-api-base">Save server URL</button><button class="btn btn-outline btn-sm" data-action="clear-api-base">Use local server</button></div><p class="fine-print" id="apiBaseStatus">'+(apiBase()?("Using API: "+esc(apiBase())):"Using built-in local server (same origin). Sign in to sync.")+'</p>'+(server?'<p class="fine-print admin-role-line">'+L("Access level:","Уровень доступа:","Kirish darajasi:")+' <b>'+(admin?"Owner / Admin":"Learner")+'</b>'+(admin?' · <button class="text-link" data-page="admin">'+L("Open owner dashboard →","Открыть панель владельца →","Egasi panelini ochish →")+'</button>':"")+'</p>':"")+'</section><section class="settings-card surface"><h2>Colour theme</h2><button class="btn btn-outline" data-action="theme" data-value="light">Light · forest and ivory</button> <button class="btn btn-outline" data-action="theme" data-value="dark">Dark · juniper and moss</button></section><section class="settings-card surface"><h2>Accent colour</h2><div class="accent-row"><button class="accent-swatch" data-action="accent" data-value="coral" title="Coral"><i style="background:#ff4d4d"></i><span>Coral</span></button><button class="accent-swatch" data-action="accent" data-value="violet" title="Violet"><i style="background:#7c3aed"></i><span>Violet</span></button><button class="accent-swatch" data-action="accent" data-value="ocean" title="Ocean"><i style="background:#2563eb"></i><span>Ocean</span></button><button class="accent-swatch" data-action="accent" data-value="teal" title="Teal"><i style="background:#0d9488"></i><span>Teal</span></button><button class="accent-swatch" data-action="accent" data-value="amber" title="Amber"><i style="background:#d97706"></i><span>Amber</span></button><button class="accent-swatch" data-action="accent" data-value="pink" title="Pink"><i style="background:#db2777"></i><span>Pink</span></button></div></section><section class="settings-card surface"><h2>Language</h2><button class="btn btn-outline" data-action="lang" data-value="en">English</button> <button class="btn btn-outline" data-action="lang" data-value="ru">Русский</button> <button class="btn btn-outline" data-action="lang" data-value="uz">O\u2018zbek</button></section><section class="settings-card surface"><h2>AI scoring</h2><p>'+(ai?"Configured on server ✓":"Public site: the built-in checker works instantly. For full AI, add your personal OpenAI key below (stored only in this browser) or run the server with OPENAI_API_KEY.")+'</p><label class="ai-key-label">Personal OpenAI API key<input id="aiKeyInput" type="password" autocomplete="off" placeholder="sk-... (optional)"></label><div class="ai-key-actions"><button class="btn btn-primary btn-sm" data-action="save-ai-key">Save key</button><button class="btn btn-outline btn-sm" data-action="clear-ai-key">Remove key</button></div></section><section class="settings-card surface"><h2>Clear local data</h2><button class="btn btn-danger" data-action="clear-data">Clear this browser\'s profile and attempts</button></section>';
}
var ACCENTS={coral:{a:"#ff4d4d",s:"#ffe6e6",p:"#a855f7"},violet:{a:"#7c3aed",s:"#ede9fe",p:"#ff4d4d"},ocean:{a:"#2563eb",s:"#dbeafe",p:"#06b6d4"},teal:{a:"#0d9488",s:"#ccfbf1",p:"#4f46e5"},amber:{a:"#d97706",s:"#fef3c7",p:"#e11d48"},pink:{a:"#db2777",s:"#fce7f3",p:"#8b5cf6"}};
function applyAccent(){
  var key=(S.settings&&S.settings.accent)||"coral";
  var ac=ACCENTS[key]||ACCENTS.coral;
  var r=document.documentElement.style;
  r.setProperty("--accent",ac.a);
  r.setProperty("--accent-soft",ac.s);
  r.setProperty("--accent-purple",ac.p);
  r.setProperty("--accent-purple-soft",ac.s);
}
function speakWord(w){
  if(!w)return;
  try{stopAudio(true);}catch(e){}
  speakExaminer(w,0.9);
}
function adminLocked(title,body){
  return '<div class="admin-locked surface"><div class="admin-locked-icon">\ud83d\udee1</div><h2>'+esc(title)+'</h2><p>'+body+'</p></div>';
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
function adminRoleLabel(role){
  return role==="owner"?L("Owner","Владелец","Egasi"):role==="admin"?L("Admin","Админ","Admin"):L("Learner","Ученик","O\u2018quvchi");
}
function adminPage(){
  var title=heading(L("Owner","Владелец","Egasi"),L("Admin dashboard","Админ-дашборд","Admin paneli"),L("Visitors, registrations and activity. Only the owner or an admin can see this page.","Посетители, регистрации и активность. Страница видна только владельцу или админу.","Tashrif buyuruvchilar, ro\u2018yxatdan o\u2018tishlar va faollik. Faqat egasi yoki admin ko\u2018radi."));
  if(!server){
    app.innerHTML=title+adminLocked(L("Owner dashboard needs the accounts server","Панель владельца требует сервер аккаунтов","Egasi paneli hisoblar serverini talab qiladi"),L("GitHub Pages is static and cannot see visitors. Deploy server.js (the Render blueprint is in the repo), then paste its URL in <b>Settings \u2192 Accounts server</b> and sign in.","GitHub Pages — статика и не видит посетителей. Разверните server.js (blueprint для Render уже в репозитории), вставьте его URL в <b>Settings \u2192 Accounts server</b> и войдите.","GitHub Pages statik va tashrif buyuruvchilarni ko\u2018ra olmaydi. server.js ni joylashtiring (Render blueprint mavjud), URL ni <b>Settings \u2192 Accounts server</b> ga kiriting va kiring."));
    return;
  }
  if(!admin){
    app.innerHTML=title+adminLocked(L("Owner access only","Только для владельца","Faqat egasi uchun"),L("This account is a learner. The dashboard is limited to the owner and admins.","Этот аккаунт — ученик. Дашборд доступен только владельцу и админам.","Bu hisob o\u2018quvchi. Panel faqat egasi va adminlarga ochiq."));
    return;
  }
  app.innerHTML=title+'<div class="admin-loading">'+L("Loading live data…","Загружаю данные…","Ma\u2018lumotlar yuklanmoqda…")+'</div>';
  serverFetch("/api/admin/overview").then(function(r){
    return r.json().then(function(x){if(!r.ok)throw new Error(x.error||"Could not load the dashboard.");return x;});
  }).then(function(d){if(page==="admin")renderAdminDashboard(d);}).catch(function(e){if(page==="admin")app.innerHTML=title+adminLocked(L("Could not load the dashboard","Не удалось загрузить дашборд","Panelni yuklab bo\u2018lmadi"),esc(e.message||""));});
}
function renderAdminDashboard(d){
  var t=d.totals||{},today=d.today||{},users=d.users||[],visits=d.recentVisits||[],daily=d.daily||[];
  var max=Math.max.apply(null,daily.map(function(x){return x.visits||0;}).concat([1]));
  var chart=daily.map(function(x){
    var h=Math.round((x.visits||0)/max*84);
    return '<div class="admin-bar" title="'+esc(x.day)+': '+x.visits+'"><i style="height:'+Math.max(2,h)+'px"></i><span>'+esc(x.day.slice(5))+'</span></div>';
  }).join("");
  function kpi(label,value,sub){
    return '<div class="admin-kpi"><span>'+esc(label)+'</span><b>'+esc(value)+'</b><small>'+esc(sub||"")+'</small></div>';
  }
  var kpis='<div class="admin-kpis">'
    +kpi(L("Visits today","Визитов сегодня","Bugungi tashriflar"),today.visits||0,L("page loads","загрузок страниц","sahifa yuklanishi"))
    +kpi(L("Visitors today","Посетителей сегодня","Bugun tashrifchilar"),today.visitors||0,L("unique devices","уникальных устройств","noyob qurilmalar"))
    +kpi(L("Registered users","Зарегистрировано","Ro\u2018yxatdan o\u2018tganlar"),t.users||0,"+"+(today.signups||0)+" "+L("today","сегодня","bugun"))
    +kpi(L("Active sessions","Активных сессий","Faol seanslar"),t.activeSessions||0,L("signed in","авторизованы","kirgan"))
    +kpi(L("Total visits","Всего визитов","Jami tashriflar"),t.visits||0,L("since launch","с запуска","boshlangandan beri"))
    +kpi(L("Unique visitors","Уникальных посетителей","Noyob tashrifchilar"),t.visitors||0,L("all time","за всё время","butun vaqt"))
    +'</div><div class="admin-open-console"><a class="btn btn-outline btn-sm" href="admin.html" target="_blank" rel="noopener">'+L("Open the full owner console ↗","Открыть полную консоль владельца ↗","To\u2018liq egasi konsolini ochish ↗")+'</a></div>';
  var visitRows=visits.length?visits.map(function(v){
    var ref="";try{ref=v.referrer?new URL(v.referrer).hostname:"";}catch(e){ref="";}
    return '<div class="admin-visit"><span class="admin-dot"></span><div class="admin-visit-main"><b>'+esc(v.email||L("Guest","Гость","Mehmon"))+'</b><small>'+timeAgo(v.ts)+' · '+esc(shortDevice(v.ua))+' · '+esc(v.ip||"local")+'</small></div>'+(ref?'<span class="admin-ref">'+esc(ref)+'</span>':"")+'</div>';
  }).join(""):'<div class="empty-box">'+L("No visits recorded yet.","Пока нет визитов.","Hozircha tashriflar yo\u2018q.")+'</div>';
  var userRows=users.length?users.map(function(u){
    var canEdit=u.role!=="owner";
    return '<div class="admin-user"><div class="admin-user-top"><b>'+esc(u.email)+'</b><span class="badge '+(u.role==="learner"?"":"accent")+'">'+esc(adminRoleLabel(u.role))+'</span></div>'
      +'<div class="admin-user-meta"><span>'+L("Joined","Регистрация","Qo\u2018shilgan")+' '+esc(String(u.joined||"").slice(0,10))+'</span><span>'+esc(u.attempts||0)+' '+L("attempts","попыток","urinish")+'</span>'+(u.avgBand?'<span>avg '+esc(u.avgBand)+'</span>':"")+(u.lastSession?'<span>'+L("last sign-in","вход","oxirgi kirish")+' '+timeAgo(u.lastSession)+'</span>':"")+'</div>'
      +(canEdit?'<button class="btn btn-outline btn-sm" data-action="admin-role" data-email="'+esc(u.email)+'" data-admin="'+(u.admin?"0":"1")+'">'+(u.admin?L("Remove admin","Снять админа","Adminni olib tashlash"):L("Make admin","Сделать админом","Admin qilish"))+'</button>':"")
      +'</div>';
  }).join(""):'<div class="empty-box">'+L("No accounts yet.","Пока нет аккаунтов.","Hozircha hisoblar yo\u2018q.")+'</div>';
  var sessions=(d.recentSessions||[]).length?'<div class="admin-sessions">'+d.recentSessions.map(function(s){return '<div class="admin-session"><b>'+esc(s.email)+'</b><span>'+timeAgo(s.created_at)+'</span></div>';}).join("")+'</div>':"";
  app.innerHTML=heading(L("Owner","Владелец","Egasi"),L("Admin dashboard","Админ-дашборд","Admin paneli"),L("Live data from the Alioth server.","Живые данные с сервера Alioth.","Alioth serveridan jonli ma\u2018lumotlar."))
    +kpis
    +'<section class="admin-panel surface"><div class="section-head"><div><span class="eyebrow">'+L("LAST 14 DAYS","ПОСЛЕДНИЕ 14 ДНЕЙ","OXIRGI 14 KUN")+'</span><h2>'+L("Visits and sign-ups","Визиты и регистрации","Tashriflar va ro\u2018yxatdan o\u2018tish")+'</h2></div><span class="badge">'+esc(d.retentionDays||180)+' '+L("day retention","дней хранения","kun saqlash")+'</span></div><div class="admin-chart">'+chart+'</div><div class="admin-legend"><span><i class="admin-legend-bar"></i>'+L("visits","визиты","tashriflar")+'</span><span>'+L("sign-ups are shown on each person card","регистрации — в карточках людей","ro\u2018yxatdan o\u2018tishlar odamlar kartalarida")+'</span></div></section>'
    +'<div class="admin-columns"><section class="admin-panel surface"><div class="section-head"><div><span class="eyebrow">'+L("RECENT","НЕДАВНИЕ","SO\u2018NGGI")+'</span><h2>'+L("Recent visitors","Последние посетители","So\u2018nggi tashrifchilar")+'</h2></div></div>'+visitRows+'</section>'
    +'<section class="admin-panel surface"><div class="section-head"><div><span class="eyebrow">'+L("PEOPLE","ЛЮДИ","ODAMLAR")+'</span><h2>'+L("Accounts and roles","Аккаунты и роли","Hisoblar va rollar")+'</h2></div></div>'+userRows+'</section></div>'
    +(sessions?'<section class="admin-panel surface"><div class="section-head"><div><span class="eyebrow">'+L("SIGN-INS","ВХОДЫ","KIRISHLAR")+'</span><h2>'+L("Recent sessions","Последние сессии","So\u2018nggi seanslar")+'</h2></div></div>'+sessions+'</section>':"")
    +'<p class="honesty-line">'+L("Visits store IP address and browser for a limited time; only the owner sees this data.","Визиты хранят IP-адрес и браузер ограниченное время; эти данные видит только владелец.","Tashriflar IP manzil va brauzerni cheklangan vaqt saqlaydi; bu ma\u2018lumotni faqat egasi ko\u2018radi.")+'</p>';
}
function render(){document.body.classList.toggle("in-exam",!!run);document.body.classList.remove("in-funnel");chrome();if(page==="home")home();else if(page==="mocks")mocks();else if(page==="writing")writing();else if(page==="speaking")speaking();else if(page==="plan")plan();else if(page==="vocab")vocab();else if(page==="games")games();else if(page==="tools")tools();else if(page==="results")results();else if(page==="profile")profile();else if(page==="quiz")quiz();else if(page==="pricing")pricing();else if(page==="admin")adminPage();else settings();document.querySelectorAll("[data-page]").forEach(function(b){b.onclick=function(){nav(b.dataset.page);};});}
document.addEventListener("click",function(e){
  var b=e.target.closest("[data-action]");if(!b)return;var a=b.dataset.action;
  if(a==="close"){if(b.classList.contains("modal-backdrop")&&e.target.closest(".modal"))return;modalRoot.innerHTML="";return;}
  if(a==="start-test"){startTest(b.dataset.id);return;}
  if(a==="mock-filter"){mockFilter=b.dataset.value;mocks();return;}
  if(a==="leave"){if(run&&!confirm("Leave this mock? Answers will not be submitted."))return;clearInterval(examTick);run=null;mocks();return;}
  if(a==="back-mocks"){nav("mocks");return;}
  if(a==="admin-role"){
    var roleEmail=b.dataset.email||"",makeAdmin=b.dataset.admin==="1";b.disabled=true;
    serverFetch("/api/admin/role",{method:"POST",headers:{"Content-Type":"application/json","X-CSRF-Token":csrf},body:JSON.stringify({email:roleEmail,admin:makeAdmin})})
      .then(function(r){return r.json().then(function(x){if(!r.ok)throw new Error(x.error||"Could not update access.");return x;});})
      .then(function(){toast(makeAdmin?"Admin access granted.":"Admin access removed.");adminPage();})
      .catch(function(e){toast(e.message||"Could not update access.");b.disabled=false;});
    return;
  }
  if(a==="answer"){var qa=Number(b.dataset.q);run.answers[qa]=Number(b.dataset.index);run.i=qa;var cardA=b.closest(".sheet-q");if(cardA){cardA.querySelectorAll(".answer-option").forEach(function(x){x.classList.toggle("chosen",x===b);});}var dq=document.querySelectorAll(".mini-map-dots .question-dot")[qa];if(dq)dq.classList.toggle("answered",true);updateAnsweredCount();return;}
  if(a==="multi-answer"){var qm=Number(b.dataset.q);run.answers[qm]=Array.isArray(run.answers[qm])?run.answers[qm]:[];var curM2=run.answers[qm].slice();var ixM2=Number(b.dataset.index);var posM2=curM2.indexOf(ixM2);if(posM2>=0)curM2.splice(posM2,1);else curM2.push(ixM2);run.answers[qm]=curM2;run.i=qm;var cardM=b.closest(".sheet-q");if(cardM){var optsM=cardM.querySelectorAll(".answer-option");optsM.forEach(function(x){x.classList.toggle("chosen",curM2.indexOf(Number(x.dataset.index))>=0);});}var dq2=document.querySelectorAll(".mini-map-dots .question-dot")[qm];if(dq2)dq2.classList.toggle("answered",curM2.length>0);updateAnsweredCount();return;}
  if(a==="jump"){var tJ=cur(),nJ=Number(b.dataset.index);run.i=nJ;var sJ=sec(tJ,nJ);if(sJ!==run.sec){run.sec=sJ;exam();}var rJ=sheetRange(tJ,sJ);var yJ=document.getElementById("q-"+nJ);if(yJ)window.scrollTo(0,Math.max(0,yJ.getBoundingClientRect().top+window.scrollY-180));return;}
  if(a==="jump-section"){run.sec=Number(b.dataset.section);run.i=sheetRange(cur(),run.sec)[0];exam();window.scrollTo(0,0);return;}
  if(a==="submit"){var ttSub=cur();var n=ttSub.questions.filter(function(qq,jj){return !hasAns(qq,run.answers[jj]);}).length;if(n&&!confirm(n+" unanswered questions. Submit anyway?"))return;finish(false);return;}
  if(a==="audio"){playAudio(Number(b.dataset.section));return;}
  if(a==="wtask"){wf=b.dataset.value;wcat="All";wq="";writing();return;}
  if(a==="wcat"){wcat=b.dataset.value;writing();return;}
  if(a==="open-write"){wp=getPrompt(b.dataset.id);writeLeft=wp.minutes*60;writing();return;}
  if(a==="write-back"){clearInterval(writeInt);wp=null;writing();return;}
  if(a==="clear-draft"){if(confirm("Clear this draft?")){S.drafts[wp.id]={text:""};save();editor();}return;}
  if(a==="eval-write"){writeScore();return;}
  if(a==="timer"){writeLeft=wp.minutes*60;clearInterval(writeInt);writeInt=setInterval(function(){writeLeft=Math.max(0,writeLeft-1);var x=document.getElementById("writeClock");if(x)x.textContent=clock(writeLeft);if(writeLeft===0){clearInterval(writeInt);toast("Writing time is up. Your draft is saved.");}},1000);b.textContent="Timer running";return;}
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
  if(a==="quiz-ans"){quizAns(Number(b.dataset.index));return;}
  if(a==="quiz-back"){if(QUIZ_STEP>0){QUIZ_STEP--;}quiz();return;}
  if(a==="quiz-next"){quizNext();return;}
  if(a==="plan-get-access"){planGetAccess();return;}
  if(a==="sale-enter"){planLoading();return;}
  if(a==="my-plan"){if(localStorage.getItem('fp.funnel')==='v2'){planResult();return;}QUIZ_STEP=0;QUIZ_ANS={};quiz();return;}
  if(a==="pricing-buy"){if(server||localStorage.getItem('fp.session')){toast("Оформление заказа… Скоро будет интеграция оплаты.");}else{showAuthGate("register");}return;}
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
  if(a==="share-cert"){var ob=overallBand();var txt="Alioth IELTS practice certificate \u00b7 "+certName()+" \u00b7 Overall practice band: "+(ob!==null?ob.toFixed(1):"\u2014")+" \u00b7 https://selavroco.github.io/fluentpath/";if(navigator.share){navigator.share({title:"Alioth certificate",text:txt}).catch(function(){});}else if(navigator.clipboard){navigator.clipboard.writeText(txt).then(function(){toast("Certificate text copied \u2014 paste it anywhere to share.");});}else{toast(txt);}return;}
  if(a==="print-cert"){window.print();return;}
  if(a==="theme"){S.settings.theme=b.dataset.value;save();render();return;}
  if(a==="lang"){setLang(b.dataset.value);return;}
  if(a==="setup-ai"){aiHelp();return;}
  if(a==="clear-data"){if(confirm("Clear this browser's profile, drafts and attempts?")){S=fresh();localStorage.removeItem(KEY);save();render();toast("Local data cleared.");}return;}
  if(a==="auth-gate-mode"){renderGateMode(b.dataset.value);return;}
  if(a==="signout-local"){flushSave().then(function(){localStorage.removeItem('fp.session');server=false;csrf="";account="";admin=false;modalRoot.innerHTML="";render();toast("Signed out.");showAuthGate("register");});return;}
  if(a==="remove-photo"){pendingPhoto="";if(S.profile)S.profile.photo="";updateLocalUser({photo:""});save();profile();return;}
  if(a==="account"){accountModal();return;}
  if(a==="auth-mode"){renderAuthMode(b.dataset.value);return;}
  if(a==="signout"){flushSave().then(function(){return serverFetch("/api/logout",{method:"POST",headers:{"X-CSRF-Token":csrf}}).catch(function(){});}).finally(function(){server=false;ai=false;csrf="";account="";admin=false;localStorage.removeItem('fp.session');modalRoot.innerHTML="";render();showAuthGate("register");});return;}
  if(a==="calc-band"){var l=Number(document.getElementById("calcL").value||0),r=Number(document.getElementById("calcR").value||0),w=Number(document.getElementById("calcW").value||0),s=Number(document.getElementById("calcS").value||0);var avg=((l/40*9)+(r/40*9)+w+s)/4;document.getElementById("calcResult").textContent="Estimated overall band: "+Math.round(avg*2)/2;return;}
  if(a==="calc-listening"){var n=Number(document.getElementById("calcListening").value||0);var b=bandRaw(n);document.getElementById("calcListeningResult").textContent="Estimated Listening band: "+b;return;}
  if(a==="calc-reading"){var n=Number(document.getElementById("calcReading").value||0);var b=bandRaw(n);document.getElementById("calcReadingResult").textContent="Estimated Reading band: "+b;return;}
  if(a==="vocab-add"){var word=document.getElementById("vocabWord").value.trim(),trans=document.getElementById("vocabTrans").value.trim(),ex=document.getElementById("vocabEx").value.trim();if(!word)return;S.vocab.push({id:"v"+Date.now(),word:word,translation:trans,example:ex,level:0,nextReview:Date.now(),lastReview:null});save();document.getElementById("vocabWord").value="";document.getElementById("vocabTrans").value="";document.getElementById("vocabEx").value="";vocab();return;}
  if(a==="vocab-review"){reviewWord(b.dataset.id,1);vocab();return;}
  if(a==="vocab-delete"){S.vocab=S.vocab.filter(function(w){return w.id!==b.dataset.id;});save();vocab();return;}
  if(a==="plan-done"){var i=Number(b.dataset.index);if(S.plan.days[i])S.plan.days[i].done=true;save();plan();return;}
  if(a==="generate-plan"){var target=document.getElementById("planTarget").value,date=document.getElementById("planDate").value;var minsEl=document.getElementById("planMinutes");var daily=minsEl?Number(minsEl.value)||60:60;if(!date){toast("Pick an exam date");return;}var days=Math.min(365,Math.max(1,Math.ceil((new Date(date)-new Date())/86400000)));
var bank=[["Listening","Section 1 \u00b7 form completion",15],["Reading","Passage 1 \u00b7 headings + True/False/Not Given",20],["Writing","Task 1 \u00b7 chart description",20],["Speaking","Part 1 \u00b7 interview questions",10],["Listening","Section 3 \u00b7 discussion + planning",20],["Reading","Passage 2 \u00b7 matching information",20],["Writing","Task 2 \u00b7 essay plan + introduction",15],["Speaking","Part 2 \u00b7 cue card + recording",15],["Vocabulary","Review due words + add 5 new words",10],["Listening","Section 4 \u00b7 lecture notes",20],["Reading","Passage 3 \u00b7 summary completion",20],["Writing","Task 2 \u00b7 full essay",40],["Speaking","Part 3 \u00b7 follow-up discussion",15],["Listening","Full mock \u00b7 40 questions",40],["Reading","Full mock \u00b7 40 questions",60]];
var wkList=["Listening","Reading","Writing","Speaking"].map(function(sk){var aa=latest(sk);return {skill:sk,band:aa?Number(aa.estimatedBand):null};}).filter(function(x){return x.band!==null;}).sort(function(a,b){return a.band-b.band;});
var weakestPlan=wkList.length?wkList[0].skill:null;
var planDays=[];
for(var i=0;i<days;i++){
  var seq=[],offset=(i*3)%bank.length;
  for(var k=0;k<bank.length;k++)seq.push(bank[(offset+k)%bank.length]);
  if(weakestPlan&&i%2===0){for(var wj=0;wj<seq.length;wj++){if(seq[wj][0]===weakestPlan){var mv=seq.splice(wj,1)[0];seq.unshift(mv);break;}}}
  var blocks=[],remaining=daily;
  for(var q2=0;q2<seq.length&&remaining>0;q2++){var bl=seq[q2];if(bl[2]<=remaining){blocks.push({skill:bl[0],task:bl[1],duration:bl[2]});remaining-=bl[2];}else if(remaining>=10){blocks.push({skill:bl[0],task:bl[1]+" (focused)",duration:remaining});remaining=0;}}
  if(remaining>0&&blocks.length)blocks[blocks.length-1].duration+=remaining;
  if(!blocks.length)blocks.push({skill:"Vocabulary",task:"Review due words",duration:daily});
  planDays.push({date:new Date(Date.now()+i*86400000).toISOString().slice(0,10),skill:blocks[0].skill,task:blocks.map(function(b){return b.task;}).join(" + "),duration:daily,blocks:blocks,done:false});
}
S.plan={target:target,date:date,minutes:daily,days:planDays};save();plan();return;}
});
document.addEventListener("input",function(e){
  if(e.target.classList&&e.target.classList.contains("fill-answer")&&run){var qf=Number(e.target.dataset.q);run.answers[qf]=e.target.value;var df=document.querySelectorAll(".mini-map-dots .question-dot")[qf];if(df)df.classList.toggle("answered",String(e.target.value).trim()!=="");updateAnsweredCount();return;}
  if(e.target.id==="essay"&&wp){var d=S.drafts[wp.id]||{text:""};d.text=e.target.value;d.updated=new Date().toISOString();S.drafts[wp.id]=d;clearTimeout(essaySaveT);essaySaveT=setTimeout(save,600);var x=document.getElementById("wordCount");if(x)x.textContent=wc(d.text);}
  if(e.target.id==="writeSearch"){wq=e.target.value;var p=e.target.selectionStart;writing();var x=document.getElementById("writeSearch");x.focus();x.setSelectionRange(p,p);}
  if(e.target.id==="cueSearch"){cq=e.target.value;var p=e.target.selectionStart;speaking();var x=document.getElementById("cueSearch");if(x){x.focus();x.setSelectionRange(p,p);}}
});
document.addEventListener("change",function(e){if(e.target.id==="essay"){clearTimeout(essaySaveT);save();}if(e.target.id==="topicSelect"){ci=Number(e.target.value);speaking();}if(e.target.id==="photoInput"&&e.target.files&&e.target.files[0])readPhotoFile(e.target.files[0]);});
document.addEventListener("submit",function(e){
  if(e.target.id==="profileForm"){e.preventDefault();var f=new FormData(e.target);S.profile={name:String(f.get("name")||"").trim(),target:f.get("target"),level:f.get("level"),date:f.get("date"),minutes:Number(f.get("minutes")),photo:(pendingPhoto!==null?pendingPhoto:(((S.profile||{}).photo)||""))};if(currentLocalUser())updateLocalUser({photo:S.profile.photo,name:S.profile.name});pendingPhoto=null;save();toast("Profile saved.");nav("home");}
  if(e.target.id==="accountForm"){e.preventDefault();saveAccount(e.target);}
  if(e.target.id==="gateForm"){e.preventDefault();serverAvailable().then(function(ok){if(ok){serverAuthSubmit(e.target,true);}else{saveLocalAccount(e.target,true);}});}
});
document.getElementById("themeToggle").onclick=function(){S.settings.theme=S.settings.theme==="dark"?"light":"dark";save();render();};
document.getElementById("accountButton").onclick=accountModal;
document.getElementById("sidebarToggle").onclick=function(){var x=document.body.classList.toggle("sidebar-collapsed");this.setAttribute("aria-expanded",String(!x));this.textContent=x?"›":"‹";};
window.addEventListener("hashchange",function(){var p=location.hash.slice(1);if(["home","mocks","writing","speaking","plan","vocab","games","tools","results","profile","quiz","plan","pricing","settings","admin"].indexOf(p)>=0){page=p;run=null;clearInterval(examTick);clearInterval(gameTick);clearInterval(pricingTick);clearInterval(planLoadTick);clearInterval(saleTick);render();}});
function localUsers(){try{return JSON.parse(localStorage.getItem('fp.users')||'{}');}catch(e){return {};}}
function saveLocalUsers(u){try{localStorage.setItem('fp.users',JSON.stringify(u));}catch(e){}}
function currentLocalUser(){var em=localStorage.getItem('fp.session');if(!em)return null;var u=localUsers()[em];return u?Object.assign({email:em},u):null;}
function isVerified(){return server?!!account:!!currentLocalUser();}
function updateLocalUser(patch){var em=localStorage.getItem('fp.session');if(!em)return;var us=localUsers();if(!us[em])return;Object.assign(us[em],patch);saveLocalUsers(us);}
async function hashPassword(email,pw){var salt=String(email||"").toLowerCase();if(window.crypto&&crypto.subtle){var buf=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(salt+"::"+pw));return Array.from(new Uint8Array(buf)).map(function(x){return x.toString(16).padStart(2,"0");}).join("");}var h=0,st=salt+"::"+pw;for(var i=0;i<st.length;i++)h=(h*31+st.charCodeAt(i))>>>0;return "h"+h;}
function avatarInner(p){var lu=currentLocalUser();var ph=(lu&&lu.photo)||(p&&p.photo)||"";if(ph)return '<img src="'+ph+'" alt="">';var n=(p&&p.name)||"";return esc(n?n.charAt(0).toUpperCase():"F");}
function readPhotoFile(file){var rd=new FileReader();rd.onload=function(){var img=new Image();img.onload=function(){var max=256,sc=Math.min(1,max/Math.max(img.width||1,img.height||1)),cv=document.createElement("canvas");cv.width=Math.max(1,Math.round((img.width||1)*sc));cv.height=Math.max(1,Math.round((img.height||1)*sc));cv.getContext("2d").drawImage(img,0,0,cv.width,cv.height);var data=cv.toDataURL("image/jpeg",0.85);pendingPhoto=data;if(S.profile){S.profile.photo=data;save();}updateLocalUser({photo:data});var av=document.getElementById("profileAvatar");if(av)av.innerHTML='<img src="'+data+'" alt="">';chrome();var av2=document.getElementById("profileAvatar");if(av2)av2.innerHTML='<img src="'+data+'" alt="">';};img.src=String(rd.result||"");};rd.readAsDataURL(file);}
function authGateHTML(mode){
  var create=mode!=="login";
  return '<div class="modal-backdrop auth-gate"><section class="modal auth-gate-card"><img class="auth-logo-img" src="assets/alioth-logo.png" alt="Alioth logo"><p class="eyebrow">FLUENTPATH \u00b7 BY SELVARO</p><h2>'+L("Welcome to Alioth","\u0414\u043e\u0431\u0440\u043e \u043f\u043e\u0436\u0430\u043b\u043e\u0432\u0430\u0442\u044c \u0432 Alioth","Aliothga xush kelibsiz")+'</h2><p class="modal-lead">'+L("Create an account with your email and a password to save your personal plan, progress and results.","Создайте аккаунт с email и паролем — персональный план и прогресс сохранятся.","Email va parol bilan hisob yarating — shaxsiy reja va natijalar saqlanadi.")+'</p><div class="account-tabs"><button class="'+(create?"active":"")+'" data-action="auth-gate-mode" data-value="register">'+L("Create account","\u0421\u043e\u0437\u0434\u0430\u0442\u044c \u0430\u043a\u043a\u0430\u0443\u043d\u0442","Hisob yaratish")+'</button><button class="'+(!create?"active":"")+'" data-action="auth-gate-mode" data-value="login">'+L("Sign in","\u0412\u043e\u0439\u0442\u0438","Kirish")+'</button></div><form id="gateForm" data-mode="'+(create?"register":"login")+'"><label>Email<input name="email" type="email" required placeholder="you@gmail.com" value="'+esc(QUIZ_ANS[1]||(S.profile&&S.profile.email)||"")+'"></label><label>'+L("Password (min. 9 characters)","\u041f\u0430\u0440\u043e\u043b\u044c (\u043c\u0438\u043d. 9 \u0441\u0438\u043c\u0432\u043e\u043b\u043e\u0438)","Parol (kamida 9 belgi)")+'<input name="password" type="password" minlength="9" required></label><button class="btn btn-primary full-width" id="gateSubmit">'+(create?L("Create account \u2192","\u0421\u043e\u0437\u0434\u0430\u0442\u044c \u0430\u043a\u043a\u0430\u0443\u043d\u0442 \u2192","Hisob yaratish \u2192"):L("Sign in \u2192","\u0412\u043e\u0439\u0442\u0438 \u2192","Kirish \u2192"))+'</button></form><button type="button" class="link-button" data-action="close" style="display:block;margin:10px auto 0">← Назад</button></form><p class="fine-print">'+L("By selvaro \u00b7 Accounts and results are saved on the server.","By selvaro \u00b7 \u0410\u043a\u043a\u0430\u0443\u043d\u0442 \u0438 \u0440\u0435\u0437\u0443\u043b\u044c\u0442\u0430\u0442\u044b \u0441\u043e\u0445\u0440\u0430\u043d\u044f\u044e\u0442\u0441\u044f \u043d\u0430 \u0441\u0435\u0440\u0432\u0435\u0440\u0435.","By selvaro \u00b7 Hisob va natijalar serverda saqlanadi.")+'</p></section></div>';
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
function accountModal(){
  if(server){modal("Account connected",'<p>Signed in as <b>'+esc(account)+'</b>. Your progress syncs with this server.</p><button class="btn btn-outline" data-action="signout">Sign out</button>');return;}
  var luAcc=currentLocalUser();if(luAcc){modal("Account connected \u2713",'<p>Signed in as <b>'+esc(luAcc.email)+'</b> <span class="verified-tick">\u2713</span></p><p class="fine-print">Local browser account. Use the server sign-in for cross-device accounts \u2014 your results stay saved here either way.</p><button class="btn btn-outline" data-action="signout-local">Sign out</button>');return;}
  modal("Save your progress",'<p class="modal-lead">Sign in or create an account. When the Alioth server is reachable, your account and all results are stored on the server and survive sign-out.</p><div class="account-tabs"><button class="active" data-action="auth-mode" data-value="login">Sign in</button><button data-action="auth-mode" data-value="register">Create account</button></div><form id="accountForm" data-mode="login"><label>Email<input name="email" type="email" required></label><label>Password<input name="password" type="password" minlength="9" required></label><button class="btn btn-primary full-width" id="authSubmit">Sign in & sync →</button></form><p class="fine-print">Local browser practice remains available without an account.</p>');
}
function renderAuthMode(m){authKind=m;var f=document.getElementById("accountForm");if(f)f.dataset.mode=m;var b=document.getElementById("authSubmit");if(b)b.textContent=m==="login"?"Sign in & sync →":"Create account & sync →";document.querySelectorAll(".account-tabs button").forEach(function(x){x.classList.toggle("active",x.dataset.value===m);});}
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
    var local=S;
    S=Object.assign(fresh(),x.data||{});
    S.settings=Object.assign({theme:"light"},S.settings||{});
    var srvAttempts=Array.isArray(S.attempts)?S.attempts:[];
    var locAttempts=Array.isArray(local.attempts)?local.attempts:[];
    if(srvAttempts.length>=locAttempts.length&&srvAttempts.length>0){ /* server copy wins */ }
    else if(locAttempts.length>srvAttempts.length){ S.attempts=locAttempts; }
    if((!S.profile||!S.profile.name)&&local.profile)S.profile=local.profile;
    if(!S.drafts||!Object.keys(S.drafts).length)S.drafts=local.drafts;
    if(!S.vocab||!S.vocab.length)S.vocab=local.vocab;
    save();modalRoot.innerHTML="";toast(L("Welcome! Account created \u2713","\u0414\u043e\u0431\u0440\u043e \u043f\u043e\u0436\u0430\u043b\u043e\u0432\u0430\u0442\u044c! \u0410\u043a\u043a\u0430\u0443\u043d\u0442 \u0441\u043e\u0437\u0434\u0430\u043d \u2713","Xush kelibsiz! Hisob yaratildi \u2713"));render();
  }catch(e){toast(e.message||"Could not connect to server.");if(b)b.disabled=false;}
}
var audioPlaying=false, audioSeq=0, audioIdx=0, audioFiles=[], audioTimer=null, audioObj=null, audioMidTimer=null, audioPreTimer=null, audioOnEnd=null, audioStatusFn=null;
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
  var el=document.getElementById("listenStatus");
  if(el)el.textContent=msg;
}
function playAudio(i){
  var t=cur(),s2=t&&t.sections[i];
  if(!s2){toast("Audio is not available for this section.");return;}
  if(audioPlaying){stopAudio(false);return;}
  if(window.speechSynthesis)speechSynthesis.cancel();
  var btn=document.querySelector('[data-action="audio"][data-section="'+i+'"]');
  var mySeq=++audioSeq;
  function setBtn(txt,sub){
    if(!btn)return;btn.disabled=false;
    var bEl=btn.querySelector("b");if(bEl)bEl.textContent=txt;
    var sm=btn.querySelector("small");if(sm)sm.textContent=sub;
  }
  audioPlaying=true;
  audioFiles=sectionAudioFiles(s2);
  audioIdx=0;
  if(audioTimer)clearTimeout(audioTimer);
  if(audioMidTimer)clearTimeout(audioMidTimer);
  if(audioPreTimer)clearTimeout(audioPreTimer);
  function step(){
    if(!audioPlaying||mySeq!==audioSeq)return;
    if(audioIdx>=audioFiles.length){
      audioPlaying=false;
      setBtn("Play section "+(i+1),"Natural voice \u00b7 tap Play to replay");
      listenStatus("Section finished. You can replay it or move to the next part.");
      return;
    }
    var f=audioFiles[audioIdx++];
    var a=new Audio();
    a.preload="auto";
    audioObj=a;
    var done=false;
    function fin(){
      if(done)return;done=true;
      if(!audioPlaying||mySeq!==audioSeq)return;
      if(audioIdx>=audioFiles.length){
        audioTimer=setTimeout(step,180);
      }else if(audioIdx===Math.ceil(audioFiles.length/2)){
        audioTimer=setTimeout(step,180);
      }else{
        audioTimer=setTimeout(step,180);
      }
    }
    a.onended=function(){
      if(!audioPlaying||mySeq!==audioSeq){fin();return;}
      if(audioIdx===Math.ceil(audioFiles.length/2)&&audioIdx<audioFiles.length){
        listenStatus("Pause \u2014 read the remaining questions ("+audioFiles.length+" parts in total).");
        audioMidTimer=setTimeout(function(){
          if(!audioPlaying||mySeq!==audioSeq)return;
          listenStatus("Audio continues\u2026");
          fin();
        },20000);
      }else{
        fin();
      }
    };
    a.onerror=fin;
    a.oncanplaythrough=function(){
      if(!audioPlaying||mySeq!==audioSeq){fin();return;}
      try{
        var pr=a.play();
        if(pr&&pr.catch)pr.catch(function(){});
      }catch(e){}
      var est=(a.duration&&isFinite(a.duration)?a.duration*1000+1500:9000);
      setTimeout(fin,est);
    };
    a.src=f;
    try{a.load();}catch(e){fin();}
    setTimeout(function(){
      if(done)return;
      try{var pr2=a.play();if(pr2&&pr2.catch)pr2.catch(function(){});}catch(e){}
      setTimeout(fin,9000);
    },1800);
  }
  if(btn){btn.disabled=false;var bEl0=btn.querySelector("b");if(bEl0)bEl0.textContent="Playing\u2026 tap to stop";}
  listenStatus("Reading time \u2014 look through the questions on this sheet\u2026");
  audioPreTimer=setTimeout(function(){
    if(!audioPlaying||mySeq!==audioSeq)return;
    listenStatus("Audio is playing\u2026 tap the button to stop.");
    step();
  },20000);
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
function bandRaw(n){var t=[[39,9],[37,8.5],[35,8],[32,7.5],[30,7],[27,6.5],[23,6],[19,5.5],[15,5],[13,4.5],[10,4],[8,3.5],[6,3],[4,2.5],[2,2],[1,1]];for(var i=0;i<t.length;i++)if(n>=t[i][0])return t[i][1];return 1;}

/* ================= AI ASSISTANT + NATURAL VOICE ================= */
var aiOpen=false,aiVoiceOn=false,aiBusy=false,aiChat=[],aiAssistantReady=false;
try{aiChat=JSON.parse(localStorage.getItem('fp.aiChat')||'[]');if(!Array.isArray(aiChat))aiChat=[];}catch(e){aiChat=[];}
try{aiVoiceOn=localStorage.getItem('fp.aiVoice')==='1';}catch(e){}
var AI_VOICE_MAP={"Do you live in a house or an apartment?":{"f":"ai-examiner.mp3","s":0,"e":1.448},"What do you like most about your home?":{"f":"ai-examiner.mp3","s":1.478,"e":2.95},"Which room do you spend the most time in?":{"f":"ai-examiner.mp3","s":2.98,"e":4.489},"Would you like to move in the future?":{"f":"ai-examiner.mp3","s":4.519,"e":5.859},"Do you work or are you a student?":{"f":"ai-examiner.mp3","s":5.889,"e":7.277},"What do you enjoy most about your work or studies?":{"f":"ai-examiner.mp3","s":7.307,"e":9.164},"What would you like to learn next?":{"f":"ai-examiner.mp3","s":9.194,"e":10.51},"Is there anything you would change about your daily routine?":{"f":"ai-examiner.mp3","s":10.54,"e":12.385},"Where is your hometown?":{"f":"ai-examiner.mp3","s":12.415,"e":13.526},"What do you like about living there?":{"f":"ai-examiner.mp3","s":13.556,"e":14.824},"Has your hometown changed much?":{"f":"ai-examiner.mp3","s":14.854,"e":16.206},"Would you recommend it to visitors?":{"f":"ai-examiner.mp3","s":16.236,"e":17.552},"What do you usually do in your free time?":{"f":"ai-examiner.mp3","s":17.582,"e":19.259},"Do you prefer indoor or outdoor activities?":{"f":"ai-examiner.mp3","s":19.289,"e":21.05},"Did you have the same hobbies as a child?":{"f":"ai-examiner.mp3","s":21.08,"e":22.612},"Is there a new hobby you would like to try?":{"f":"ai-examiner.mp3","s":22.642,"e":24.222},"What kind of food do you enjoy?":{"f":"ai-examiner.mp3","s":24.252,"e":25.689},"Do you prefer cooking at home or eating out?":{"f":"ai-examiner.mp3","s":25.719,"e":27.395},"Have your eating habits changed in recent years?":{"f":"ai-examiner.mp3","s":27.425,"e":29.246},"Is there a dish from your country that visitors should try?":{"f":"ai-examiner.mp3","s":29.276,"e":31.217},"How often do you travel?":{"f":"ai-examiner.mp3","s":31.247,"e":32.443},"Do you prefer travelling alone or with other people?":{"f":"ai-examiner.mp3","s":32.473,"e":34.197},"What is the best way to travel in your city?":{"f":"ai-examiner.mp3","s":34.227,"e":35.904},"Where would you like to go next?":{"f":"ai-examiner.mp3","s":35.934,"e":37.202},"Do you think this is important for everyone?":{"f":"ai-examiner.mp3","s":37.232,"e":38.716},"How has this changed over time?":{"f":"ai-examiner.mp3","s":38.746,"e":40.278},"What role does technology play in this?":{"f":"ai-examiner.mp3","s":40.308,"e":41.913},"Describe what the skill is":{"f":"ai-examiner.mp3","s":41.943,"e":43.235},"Describe when and how you learned it":{"f":"ai-examiner.mp3","s":43.265,"e":44.737},"Describe who helped you":{"f":"ai-examiner.mp3","s":44.767,"e":45.963},"Describe explain why it is useful":{"f":"ai-examiner.mp3","s":45.993,"e":47.597},"Describe where you went":{"f":"ai-examiner.mp3","s":47.627,"e":48.799},"Describe how you travelled":{"f":"ai-examiner.mp3","s":48.829,"e":50.109},"Describe who you went with":{"f":"ai-examiner.mp3","s":50.139,"e":51.323},"Describe explain why it was memorable":{"f":"ai-examiner.mp3","s":51.353,"e":53.029},"Describe who the person is":{"f":"ai-examiner.mp3","s":53.059,"e":54.339},"Describe how you know them":{"f":"ai-examiner.mp3","s":54.369,"e":55.553},"Describe what they have achieved":{"f":"ai-examiner.mp3","s":55.583,"e":56.959},"Describe explain how they influenced you":{"f":"ai-examiner.mp3","s":56.989,"e":58.702},"Describe what it is":{"f":"ai-examiner.mp3","s":58.732,"e":59.88},"Describe when you started using it":{"f":"ai-examiner.mp3","s":59.91,"e":61.394},"Describe what you use it for":{"f":"ai-examiner.mp3","s":61.424,"e":62.824},"Describe where it is":{"f":"ai-examiner.mp3","s":62.854,"e":63.99},"Describe how often you go there":{"f":"ai-examiner.mp3","s":64.02,"e":65.348},"Describe what you do there":{"f":"ai-examiner.mp3","s":65.378,"e":66.562},"Describe explain why it helps you relax":{"f":"ai-examiner.mp3","s":66.592,"e":68.292},"Describe what you ate":{"f":"ai-examiner.mp3","s":68.322,"e":69.446},"Describe where you were":{"f":"ai-examiner.mp3","s":69.476,"e":70.648},"Describe who you were with":{"f":"ai-examiner.mp3","s":70.678,"e":71.886},"Describe explain why you remember it":{"f":"ai-examiner.mp3","s":71.916,"e":73.484},"Describe what the decision was":{"f":"ai-examiner.mp3","s":73.514,"e":74.866},"Describe when you made it":{"f":"ai-examiner.mp3","s":74.896,"e":76.104},"Describe who was involved":{"f":"ai-examiner.mp3","s":76.134,"e":77.426},"Describe explain why it was important":{"f":"ai-examiner.mp3","s":77.456,"e":79.121},"Describe how you found it":{"f":"ai-examiner.mp3","s":79.151,"e":80.418},"Describe how often you use it":{"f":"ai-examiner.mp3","s":80.448,"e":81.849},"Describe what people do there":{"f":"ai-examiner.mp3","s":81.879,"e":83.183},"Describe how it has changed":{"f":"ai-examiner.mp3","s":83.213,"e":84.541},"Describe explain why you like it":{"f":"ai-examiner.mp3","s":84.571,"e":86.055},"Describe who the teacher was":{"f":"ai-examiner.mp3","s":86.085,"e":87.377},"Describe what subject they taught":{"f":"ai-examiner.mp3","s":87.407,"e":88.879},"Describe what made them special":{"f":"ai-examiner.mp3","s":88.909,"e":90.237},"Describe explain how they affected you":{"f":"ai-examiner.mp3","s":90.267,"e":91.872},"Describe who you helped":{"f":"ai-examiner.mp3","s":91.902,"e":93.025},"Describe what the situation was":{"f":"ai-examiner.mp3","s":93.055,"e":94.516},"Describe what you did":{"f":"ai-examiner.mp3","s":94.546,"e":95.645},"Describe explain how you felt about it":{"f":"ai-examiner.mp3","s":95.675,"e":97.316},"Describe where you got it":{"f":"ai-examiner.mp3","s":97.346,"e":98.518},"Describe when you wear it":{"f":"ai-examiner.mp3","s":98.548,"e":99.767},"Good start! Try adding a reason and one example — that is what moves you from 6.0 to 7.0.":{"f":"ai-examiner.mp3","s":99.797,"e":104.106},"Nice answer. Watch your tense consistency and use a linker like \"in addition\" or \"however\".":{"f":"ai-examiner.mp3","s":104.136,"e":107.819},"Well developed! To sound more natural, use a couple of collocations instead of single words.":{"f":"ai-examiner.mp3","s":107.849,"e":111.305},"Strong response. In Part 3, give a general point first, then explain with a concrete example.":{"f":"ai-examiner.mp3","s":111.335,"e":115.223},"Great work — you kept speaking without long pauses. That is exactly what Fluency rewards.":{"f":"ai-examiner.mp3","s":115.253,"e":118.948},"Try to stretch this answer a little — two or three connected sentences with a reason will help your Fluency score.":{"f":"ai-examiner.mp3","s":118.978,"e":122.505},"Hello, I am your IELTS speaking examiner. Let us begin.":{"f":"ai-examiner.mp3","s":122.535,"e":125.462},"Nice to meet you. I will ask you a few IELTS Speaking questions.":{"f":"ai-examiner.mp3","s":125.492,"e":128.575},"Voice is on. Let us practise IELTS Speaking.":{"f":"ai-examiner.mp3","s":128.605,"e":131.219},"Чтобы выйти на 7.0, сфокусируйтесь на трёх вещах: 1) Writing Task 2 — чёткая структура и аргументы с примерами (без абстрактных общих фраз). 2) Speaking Part 2 и 3 — говорите 1,5–2 минуты без пауз, развивайте ответ причинами и примерами. 3) Reading — тайминг 60 минут на 3 текста, сначала вопросы, потом текст. Пройдите 2–3 полных мок-теста в разделе Mock tests и посмотрите, какая секция слабее.":{"f":"ai-assistant.mp3","s":0,"e":17.853},"Для Speaking 7.0+: отвечайте развёрнуто (не «yes/no»), добавляйте reason + example, используйте связки however, in addition, as a result. В Part 2 говорите по карточкам ровно 1–2 минуты, не заучивайте текст. Нажмите «AI-экзаменатор» в разделе Speaking — я задам вопросы голосом и помогу отработать ответы.":{"f":"ai-assistant.mp3","s":17.883,"e":31.037},"Writing Task 2: вступление с собственной позицией → 2 абзаца с тезисом, объяснением и примером → заключение. Цель 250+ слов за 40 минут. Task 1: overview (главный тренд) обязателен, 150+ слов за 20 минут. После отправки ответа встроенный проверщик или AI даст разбор по 4 критериям.":{"f":"ai-assistant.mp3","s":31.067,"e":43.908},"Listening: читайте вопросы до включения аудио, underlined keywords и синонимы, следите за исправлениями («actually», «but»). В Section 4 часто встречаются переформулировки. Прослушайте полную секцию на Alioth и разберите ошибки по номерам.":{"f":"ai-assistant.mp3","s":43.938,"e":53.714},"Reading: не читайте весь текст целиком — сначала прочитайте вопросы, найдите ключевые слова, затем сканируйте абзацы. На True/False/Not Given отличайте «не сказано» от «противоречит». Тайминг: 20 минут на каждый passage.":{"f":"ai-assistant.mp3","s":53.744,"e":64.639},"Учите лексику в контексте фраз, а не отдельными словами: «make a decision», «strong argument», «significant increase». Для 7.0 важны точные коллокации и синонимы к частым темам (education, technology, environment, health). Добавляйте новые слова в раздел Vocabulary и повторяйте по напоминаниям.":{"f":"ai-assistant.mp3","s":64.669,"e":76.789},"Оптимальный план: 2–4 недели при базе 5.5–6.0 или 8–12 недель при цели 7.0+. В день 60–90 минут: 20 мин Listening/Reading, 25 мин Writing или Speaking, 15 мин повторение лексики. Раз в неделю — один полный мок-тест с разбором ошибок.":{"f":"ai-assistant.mp3","s":76.819,"e":88.807},"Частые ошибки на 6.0–6.5: артикли (a/an/the), согласование времён в Narrative, conditional (if + would), предлоги (in/on/at), punctuation. Пишите короткие предложения точно, затем добавляйте сложные структуры — точность важнее длины.":{"f":"ai-assistant.mp3","s":88.837,"e":99.912},"Привет! Я Alioth AI — ваш помощник по IELTS. Спросите меня про ANY секцию, нужный банд, план подготовки или грамматику. Могу даже провести устную практику голосом 🎙":{"f":"ai-assistant.mp3","s":99.942,"e":107.687},"В разделе Speaking есть кнопка «AI-экзаменатор»: я задам вопросы настоящим естественным голосом, выслушаю ваш ответ и дам совет. Голос можно переключить кнопкой «Сменить голос» на самый приятный на вашем устройстве.":{"f":"ai-assistant.mp3","s":107.717,"e":116.064},"Хороший вопрос! По IELTS могу помочь с: • целевым бандом и планом подготовки, • Writing Task 1 / Task 2, • Speaking Part 1–3 (включая голосовую практику), • Listening, Reading и грамматикой. Напишите, какая секция или тема вас сейчас интересует — и если в Настройках вставить персональный OpenAI-ключ, я отвечу ещё подробнее.":{"f":"ai-assistant.mp3","s":116.094,"e":129.163},"Привет! Я Alioth AI, ваш помощник по IELTS. Спросите про нужный банд, план подготовки, Writing, Speaking, Reading или Listening — и я дам конкретный совет.":{"f":"ai-assistant.mp3","s":129.193,"e":136.206},"С 5.5 на 6.0 быстрее всего растут Listening и Reading: учитесь читать вопросы заранее, ловить синонимы и не тратить время на полный перевод. В Writing начните с чёткой структуры из четырёх абзацев, а в Speaking отвечайте не одним предложением, а причиной и примером.":{"f":"ai-assistant.mp3","s":136.236,"e":146.457},"Для 7.0 ключевое слово — developer, то есть раскрытие идей. В Writing Task 2 каждый тезис подкрепляйте объяснением и конкретным примером, а не общими фразами. В Speaking Part 2 говорите ровно одну две минуты без заучивания, а в Part 3 давайте развёрнутые ответы с аргументами.":{"f":"ai-assistant.mp3","s":146.487,"e":157.322},"На уровне 7.5 и выше важны точность, гибкость и естественность: низкочастотная лексика в контексте, сложные структуры без ошибок, которые не звучат заученно, и уверенная речь с минимальными паузами. Разбирайте каждую ошибку из мок-тестов и переписывайте слабые предложения заново.":{"f":"ai-assistant.mp3","s":157.352,"e":168.066},"За две недели делайте упор на стратегию: один полный мок-тест каждые два дня, разбор ошибок по номерам, две Writing Task 2 в неделю с проверкой по критериям и ежедневная Speaking практика голосом по 15 минут.":{"f":"ai-assistant.mp3","s":168.096,"e":175.457},"За месяц реально прибавить полбалла при регулярности: 60 минут в день — 20 минут Listening или Reading, 25 минут Writing или Speaking и 15 минут повторения лексики. Раз в неделю проходите полный мок-тест и разбирайте ошибки.":{"f":"ai-assistant.mp3","s":175.487,"e":184.41},"За три месяца стройте трёхэтапный план: первый месяц — база и структура всех секций, второй — отработка слабых секций и расширение лексики, третий — только полные мок-тесты в условиях тайминга и доводка до целевого банда.":{"f":"ai-assistant.mp3","s":184.44,"e":192.763},"В Writing Task 1 обязателен overview: одно предложение о главном тренде или отличии. Для графика пишите 150 плюс слов за 20 минут, группируйте похожие данные, не перечисляйте каждую цифру и сравнивайте показатели.":{"f":"ai-assistant.mp3","s":192.793,"e":201.476},"Writing Task 2: вступление с собственной позицией, два абзаца с тезисом, объяснением и примером, затем заключение. Цель 250 плюс слов за 40 минут. Перед написанием потратьте три минуты на план и не используйте заученные шаблоны.":{"f":"ai-assistant.mp3","s":201.506,"e":211.15},"Для Coherence and Cohesion каждый абзац должен развивать одну идею: тезис, объяснение, пример, связь с предыдущим. Используйте связки по смыслу — however для контраста, therefore для вывода, for example для иллюстрации — а не просто список connectors.":{"f":"ai-assistant.mp3","s":211.18,"e":220.921},"Для Lexical Resource учите слова в фразах: make a decision, a significant increase, play a vital role. Для седьмого банда важнее точность и уместность, чем редкие слова. Ведите список по темам education, technology, environment, health и повторяйте интервально.":{"f":"ai-assistant.mp3","s":220.951,"e":231.112},"Частые ошибки на 6.0: артикли, согласование времён, условные предложения и предлоги. Пишите короткие точные предложения, затем добавляйте сложные структуры: relative clauses, passive voice, conditionals. Точность всегда важнее длины предложения.":{"f":"ai-assistant.mp3","s":231.142,"e":241.736},"В Speaking Part 1 отвечайте двумя-тремя связанными предложениями: прямой ответ, причина, короткий пример. Не ограничивайтесь yes или no. Тренируйтесь отвечать на вопросы о доме, работе, увлечениях и городе без долгих пауз.":{"f":"ai-assistant.mp3","s":241.766,"e":250.762},"В Speaking Part 2 у вас одна минута на подготовку и до двух минут на ответ. Запишите четыре пункта из карточки, говорите по ним последовательно, добавьте личную историю и причину. Цель — не замолчать раньше полутора минут.":{"f":"ai-assistant.mp3","s":250.792,"e":259.294},"В Speaking Part 3 дайте общий тезис, объясните причину, приведите пример и при необходимости сравните или посмотрите на будущее. Здесь ценят развёрнутые аргументы и связки on the one hand, however, as a result.":{"f":"ai-assistant.mp3","s":259.324,"e":267.455},"Для Pronunciation важны не британский акцент, а понятность, ударения в словах, интонация и connected speech. Слушайте носителей, повторяйте фразы следом, записывайте себя и сверяйте ударные слова в каждой фразе.":{"f":"ai-assistant.mp3","s":267.485,"e":275.831},"Fluency страдает от долгих пауз и слова um. Вместо паузы используйте естественные разговорные связки well, actually, let me think, и продолжайте фразу. Регулярная голосовая практика по 10 минут в день даёт больший эффект, чем заучивание.":{"f":"ai-assistant.mp3","s":275.861,"e":285.433},"Listening: читайте вопросы до старта, подчёркивайте ключевые слова и помните о переформулировках. Следите за исправлениями типа actually, sorry, but. В Section 4 конспектируйте по словам, а не пытайтесь записать каждую фразу.":{"f":"ai-assistant.mp3","s":285.463,"e":294.82},"Reading: сначала вопросы, затем сканирование текста по ключевым словам. В True, False, Not Given различайте противоречие и отсутствие информации. На matching headings ищите главную идею абзаца, а не отдельное совпадение слов.":{"f":"ai-assistant.mp3","s":294.85,"e":304.17},"Тайминг IELTS: Listening 30 минут плюс 10 на перенос, Reading 60 минут на три текста по 20 минут, Writing 20 минут на Task 1 и 40 на Task 2. Тренируйтесь с таймером на каждом мок-тесте, чтобы выработать автоматизм.":{"f":"ai-assistant.mp3","s":304.2,"e":313.291},"В день экзамена возьмите паспорт, распечатанное подтверждение и придите заранее. Не меняйте привычки в последнюю ночь: выспитесь, легко позавтракайте и сделайте одну короткую разминку по Speaking. Волнение нормально — опора на отработанный алгоритм помогает.":{"f":"ai-assistant.mp3","s":313.321,"e":323.362},"Проходите полные мок-тесты в условиях экзамена, затем разбирайте каждую ошибку: почему выбрали неверно, какое слово в аудио или тексте было подсказкой. Ведите таблицу ошибок — это даёт рост быстрее, чем просто решать тесты один за другим.":{"f":"ai-assistant.mp3","s":323.392,"e":332.604},"Пришлите конкретное английское предложение или короткий абзац — я разберу артикли, времена, порядок слов и подскажу более естественный вариант по критериям IELTS.":{"f":"ai-assistant.mp3","s":332.634,"e":338.577},"Прогресс в IELTS редко бывает линейным: сначала растёт понимание, потом балл. Сфокусируйтесь на одной слабой секции на этой неделе и фиксируйте маленькие победы — 2 недели стабильной практики заметно меняют результат.":{"f":"ai-assistant.mp3","s":338.607,"e":346.629},"Я помогаю с IELTS: объясняю критерии и стратегии, составляю план под ваш срок и цель, разбираю Writing и грамматику, тренирую Speaking живым голосом. Просто задайте вопрос по любой секции или пришлите предложение для разбора.":{"f":"ai-assistant.mp3","s":346.659,"e":355.102}};
var neuralAudio=null,voiceSeq=[];
function normVoiceKey(t){return String(t||'').replace(/\s+/g,' ').trim();}
function voiceClip(t){
  var k=normVoiceKey(t),m=AI_VOICE_MAP[k];
  if(!m)return null;
  var path=location.pathname.replace(/[^/]*$/,'')+'audio/'+m.f;
  return {src:path,start:m.s,end:m.e,ms:Math.max(300,Math.round((m.e-m.s)*1000))};
}
function playVoiceClip(c,cb){
  if(!c)return false;
  stopAllVoice();
  var a=new Audio(c.src);
  var done=false;
  function fin(){if(done)return;done=true;try{a.pause();}catch(e){}if(neuralAudio===a)neuralAudio=null;if(cb)cb();}
  a.addEventListener('loadedmetadata',function(){try{a.currentTime=c.start;}catch(e){}});
  a.addEventListener('timeupdate',function(){if(a.currentTime>=c.end)fin();});
  a.addEventListener('ended',fin);
  a.addEventListener('error',fin);
  neuralAudio=a;
  a.play().catch(fin);
  return true;
}
function stopAllVoice(){
  clearTimeout(voiceSeq);
  if(neuralAudio){try{neuralAudio.pause();neuralAudio=null;}catch(e){}}
  if(window.speechSynthesis)speechSynthesis.cancel();
}
function speakExaminer(text){var c=voiceClip(text);return c?Promise.resolve(playVoiceClip(c)):Promise.resolve(false);}
var AI_KB=[{"id":"greet","keys":["привет","здравств","hello","hi","салам","assalom"],"text":"Привет! Я Alioth AI, ваш помощник по IELTS. Спросите про нужный банд, план подготовки, Writing, Speaking, Reading или Listening — и я дам конкретный совет."},{"id":"band55","keys":["5.5","6.0","шесть","повысить с 5","с 5.5","с 6.0"],"text":"С 5.5 на 6.0 быстрее всего растут Listening и Reading: учитесь читать вопросы заранее, ловить синонимы и не тратить время на полный перевод. В Writing начните с чёткой структуры из четырёх абзацев, а в Speaking отвечайте не одним предложением, а причиной и примером."},{"id":"band65","keys":["6.5","7.0","семь","с 6.5","на 7"],"text":"Для 7.0 ключевое слово — developer, то есть раскрытие идей. В Writing Task 2 каждый тезис подкрепляйте объяснением и конкретным примером, а не общими фразами. В Speaking Part 2 говорите ровно одну две минуты без заучивания, а в Part 3 давайте развёрнутые ответы с аргументами."},{"id":"band75","keys":["7.5","8.0","восемь","на 8","максимальн"],"text":"На уровне 7.5 и выше важны точность, гибкость и естественность: низкочастотная лексика в контексте, сложные структуры без ошибок, которые не звучат заученно, и уверенная речь с минимальными паузами. Разбирайте каждую ошибку из мок-тестов и переписывайте слабые предложения заново."},{"id":"plan2w","keys":["2 недел","две недел","двух недел","срочно","быстро"],"text":"За две недели делайте упор на стратегию: один полный мок-тест каждые два дня, разбор ошибок по номерам, две Writing Task 2 в неделю с проверкой по критериям и ежедневная Speaking практика голосом по 15 минут."},{"id":"plan1m","keys":["месяц","1 месяц","30 дн"],"text":"За месяц реально прибавить полбалла при регулярности: 60 минут в день — 20 минут Listening или Reading, 25 минут Writing или Speaking и 15 минут повторения лексики. Раз в неделю проходите полный мок-тест и разбирайте ошибки."},{"id":"plan3m","keys":["3 месяц","три месяц","долгосроч","постепен"],"text":"За три месяца стройте трёхэтапный план: первый месяц — база и структура всех секций, второй — отработка слабых секций и расширение лексики, третий — только полные мок-тесты в условиях тайминга и доводка до целевого банда."},{"id":"task1","keys":["task 1","task1","график","chart","diagram","letter","письмо"],"text":"В Writing Task 1 обязателен overview: одно предложение о главном тренде или отличии. Для графика пишите 150 плюс слов за 20 минут, группируйте похожие данные, не перечисляйте каждую цифру и сравнивайте показатели."},{"id":"task2","keys":["task 2","task2","эссе","сочинен","essay"],"text":"Writing Task 2: вступление с собственной позицией, два абзаца с тезисом, объяснением и примером, затем заключение. Цель 250 плюс слов за 40 минут. Перед написанием потратьте три минуты на план и не используйте заученные шаблоны."},{"id":"coherence","keys":["coherence","связ","логик","переход","абзац"],"text":"Для Coherence and Cohesion каждый абзац должен развивать одну идею: тезис, объяснение, пример, связь с предыдущим. Используйте связки по смыслу — however для контраста, therefore для вывода, for example для иллюстрации — а не просто список connectors."},{"id":"lexical","keys":["лексик","vocab","словар","синоним","collocation","коллокац"],"text":"Для Lexical Resource учите слова в фразах: make a decision, a significant increase, play a vital role. Для седьмого банда важнее точность и уместность, чем редкие слова. Ведите список по темам education, technology, environment, health и повторяйте интервально."},{"id":"grammar","keys":["граммат","ошибк в предлож","артикл","времен","conditional","conditional","gerund","предлог"],"text":"Частые ошибки на 6.0: артикли, согласование времён, условные предложения и предлоги. Пишите короткие точные предложения, затем добавляйте сложные структуры: relative clauses, passive voice, conditionals. Точность всегда важнее длины предложения."},{"id":"part1","keys":["part 1","part1","первая часть","интервью"],"text":"В Speaking Part 1 отвечайте двумя-тремя связанными предложениями: прямой ответ, причина, короткий пример. Не ограничивайтесь yes или no. Тренируйтесь отвечать на вопросы о доме, работе, увлечениях и городе без долгих пауз."},{"id":"part2","keys":["part 2","part2","карточк","cue card","вторая часть","long turn"],"text":"В Speaking Part 2 у вас одна минута на подготовку и до двух минут на ответ. Запишите четыре пункта из карточки, говорите по ним последовательно, добавьте личную историю и причину. Цель — не замолчать раньше полутора минут."},{"id":"part3","keys":["part 3","part3","третья часть","follow-up","дискусс"],"text":"В Speaking Part 3 дайте общий тезис, объясните причину, приведите пример и при необходимости сравните или посмотрите на будущее. Здесь ценят развёрнутые аргументы и связки on the one hand, however, as a result."},{"id":"pronunciation","keys":["произношен","pronunciation","акцент","интонац","ударен"],"text":"Для Pronunciation важны не британский акцент, а понятность, ударения в словах, интонация и connected speech. Слушайте носителей, повторяйте фразы следом, записывайте себя и сверяйте ударные слова в каждой фразе."},{"id":"fluency","keys":["fluency","пауз","заик","быстро говор","бегл"],"text":"Fluency страдает от долгих пауз и слова um. Вместо паузы используйте естественные разговорные связки well, actually, let me think, и продолжайте фразу. Регулярная голосовая практика по 10 минут в день даёт больший эффект, чем заучивание."},{"id":"listening","keys":["listening","аудио","слуш","section 1","section 2","section 3","section 4"],"text":"Listening: читайте вопросы до старта, подчёркивайте ключевые слова и помните о переформулировках. Следите за исправлениями типа actually, sorry, but. В Section 4 конспектируйте по словам, а не пытайтесь записать каждую фразу."},{"id":"reading","keys":["reading","чтени","passage","true false","not given","заголовк","heading"],"text":"Reading: сначала вопросы, затем сканирование текста по ключевым словам. В True, False, Not Given различайте противоречие и отсутствие информации. На matching headings ищите главную идею абзаца, а не отдельное совпадение слов."},{"id":"timing","keys":["тайминг","врем","минут","успева","не успева","speed"],"text":"Тайминг IELTS: Listening 30 минут плюс 10 на перенос, Reading 60 минут на три текста по 20 минут, Writing 20 минут на Task 1 и 40 на Task 2. Тренируйтесь с таймером на каждом мок-тесте, чтобы выработать автоматизм."},{"id":"examday","keys":["экзамен","день экзамена","билет","паспорт","волну","нерв","стресс"],"text":"В день экзамена возьмите паспорт, распечатанное подтверждение и придите заранее. Не меняйте привычки в последнюю ночь: выспитесь, легко позавтракайте и сделайте одну короткую разминку по Speaking. Волнение нормально — опора на отработанный алгоритм помогает."},{"id":"mock","keys":["мок","mock","пробник","проверка прогресс","результат"],"text":"Проходите полные мок-тесты в условиях экзамена, затем разбирайте каждую ошибку: почему выбрали неверно, какое слово в аудио или тексте было подсказкой. Ведите таблицу ошибок — это даёт рост быстрее, чем просто решать тесты один за другим."},{"id":"correction","keys":["исправ","проверь предлож","перевед","правильно ли","ошибка в"],"text":"Пришлите конкретное английское предложение или короткий абзац — я разберу артикли, времена, порядок слов и подскажу более естественный вариант по критериям IELTS."},{"id":"motivation","keys":["не получает","устал","сдаваться","трудно","страшно","мотивац"],"text":"Прогресс в IELTS редко бывает линейным: сначала растёт понимание, потом балл. Сфокусируйтесь на одной слабой секции на этой неделе и фиксируйте маленькие победы — 2 недели стабильной практики заметно меняют результат."},{"id":"help","keys":["что ты уме","помощ","как работать","функц","who are you","кто ты"],"text":"Я помогаю с IELTS: объясняю критерии и стратегии, составляю план под ваш срок и цель, разбираю Writing и грамматику, тренирую Speaking живым голосом. Просто задайте вопрос по любой секции или пришлите предложение для разбора."}];
var aiLastTopic=null;
function localTextReview(q){
  var text=String(q||'').trim();
  var words=text.split(/\s+/).filter(Boolean);
  if(words.length<9||!/[A-Za-z]{3}/.test(text))return null;
  var issues=[];
  if(/\b(a|an)\s+[A-Z]/.test(text)&&!/\b(a|an)\s+(university|unique|user|one|European)/i.test(text))issues.push('Проверьте артикль перед словом: используйте a/an по звуку, а не по букве.');
  if(/\b(he|she|it)\s+(go|do|have|make|like|want)\b/.test(text))issues.push('В Present Simple с he/she/it глагол получает -s/-es.');
  if(/\b(yesterday|last week|in 2020|two days ago)\b/i.test(text)&&!/\b(was|were|had|did|went|made|took|got|lived|worked|studied|visited)\b/i.test(text))issues.push('Для прошедшего времени используйте Past Simple, не Present.');
  if(/\bmore better|more easier|most best|very unique\b/i.test(text))issues.push('Избегайте двойных сравнений: better, easier, the best, unique.');
  if(!/[.,!?]$/.test(text))issues.push('Добавьте точку в конце — пунктуация влияет на Grammatical Range & Accuracy.');
  var linkers=(text.match(/\b(because|however|although|therefore|in addition|for example|since|while)\b/gi)||[]).length;
  var band=Math.max(5.0,Math.min(7.5,5.5+Math.min(1.0,words.length/35)+Math.min(0.5,linkers/3)-issues.length*0.25));
  return 'Разбор вашего текста ('+words.length+' слов, примерный банд '+band.toFixed(1)+'):\n'
    +(issues.length?'• '+issues.slice(0,3).join('\n• ')+'\n':'• Грамматических ошибок почти нет.\n')
    +'• '+(linkers>=2?'Хорошие связки: сохраняйте логику абзацев.':'Добавьте because / however / for example, чтобы связать идеи.')
    +'\nДля точной проверки всего эссе отправьте его в раздел Writing.';
}
function aiLocalReply(q){
  var t=String(q||'').toLowerCase().trim();
  var review=localTextReview(q);
  if(review&&!/\b(ielts|band|writing|speaking|listening|reading|task|вопрос|как|что|совет|план)\b/.test(t))return review;
  var best=null,bestScore=0;
  for(var i=0;i<AI_KB.length;i++){
    var sc=0;
    for(var k=0;k<AI_KB[i].keys.length;k++){
      var key=AI_KB[i].keys[k].toLowerCase();
      if(t.indexOf(key)>=0)sc+=key.length>=5?3:2;
    }
    if(sc>bestScore){bestScore=sc;best=AI_KB[i];}
  }
  if(best&&bestScore>=2){aiLastTopic=best.id;return best.text;}
  if(/(почему|зачем|объясни|приведи пример|ещё|подробнее|как именно|more|example|why)/.test(t)&&aiLastTopic){
    var more=AI_KB.find(function(x){return x.id===aiLastTopic;});
    if(more)return more.text+'\n\nПрактический шаг: возьмите один вопрос/задание по этой теме на Alioth, выполните его с таймером и сравните с критериями IELTS.';
  }
  var target=(S.profile&&S.profile.target)||'7.0';
  return 'Хороший вопрос! Я могу помочь по всем секциям IELTS и под вашу цель '+target+'. Выберите тему или спросите конкретно:\n'
    +'• Как поднять балл с 5.5 / 6.0 / 6.5 до '+target+'\n'
    +'• Writing Task 1 или Task 2: структура и ошибки\n'
    +'• Speaking Part 1 / 2 / 3 и произношение\n'
    +'• Listening, Reading, тайминг и план на 2 недели / месяц\n'
    +'Можно также пришлите английское предложение — разберу ошибки.';
}
async function llmReply(text,history){
  var key=personalKey();
  var quick=aiLocalReply(text);
  if(!key&&quick&&quick.indexOf('Хороший вопрос! Я могу помочь')!==0)return quick;
  if(key){
    try{
      var r=await fetch('https://api.openai.com/v1/chat/completions',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+key},body:JSON.stringify({model:'gpt-4o-mini',messages:[{role:'system',content:'You are Alioth AI, a warm, concise IELTS assistant by selvaro. Reply in the user\'s language (Russian, Uzbek or English), under 110 words, with practical IELTS advice. Never claim to issue an official IELTS score.'}].concat(history||[]).concat([{role:'user',content:text}])})});
      if(r.ok){var j=await r.json();var out=j&&j.choices&&j.choices[0]&&j.choices[0].message&&j.choices[0].message.content;if(out)return String(out).trim();}
    }catch(e){}
  }
  try{
    var p=await fetch('https://text.pollinations.ai/openai',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({model:'openai',messages:[{role:'system',content:'You are Alioth AI, a concise IELTS tutor by selvaro. CRITICAL: if the user writes in Russian, reply ONLY in Russian; if Uzbek, in Uzbek; if English, in English. Under 110 words, plain text only, NO markdown asterisks or headers. Give concrete IELTS advice; never claim to issue an official band score.'}].concat((history||[]).slice(-6)).concat([{role:'user',content:text}]),max_tokens:260}),signal:AbortSignal.timeout(6500)});
    if(p.ok){var pj=await p.json();var po=pj&&pj.choices&&pj.choices[0]&&pj.choices[0].message&&pj.choices[0].message.content;if(po&&String(po).trim().length>20)return String(po).trim().replace(/\*\*/g,'');}
  }catch(e){}
  if(aiAssistantReady||ai){
    try{
      var sr=await serverFetch('/api/assistant',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message:text,history:history||[]})});
      if(sr.ok){var x=await sr.json();if(x&&x.reply)return String(x.reply).trim();}
    }catch(e){}
  }
  return aiLocalReply(text);
}
function aiRenderMsgs(){
  var box=document.getElementById('aiMsgs');if(!box)return;
  if(!aiChat.length)box.innerHTML='<div class="ai-msg ai-msg-bot"><b>Привет! ✦</b><br>Я Alioth AI — ваш помощник по IELTS. Спросите про нужный банд, план, Writing, Speaking или грамматику.</div>';
  else box.innerHTML=aiChat.map(function(m){return '<div class="ai-msg '+(m.role==='user'?'ai-msg-user':'ai-msg-bot')+'">'+esc(m.text).replace(/\n/g,'<br>')+'</div>';}).join('');
  box.scrollTop=box.scrollHeight;
}
function aiSend(text){
  text=String(text||'').trim();if(!text||aiBusy)return;
  aiChat.push({role:'user',text:text});aiChat=aiChat.slice(-30);
  try{localStorage.setItem('fp.aiChat',JSON.stringify(aiChat));}catch(e){}
  aiRenderMsgs();
  aiBusy=true;
  var box=document.getElementById('aiMsgs');
  if(box){var t=document.createElement('div');t.className='ai-msg ai-msg-bot ai-typing';t.id='aiTyping';t.textContent='печатает…';box.appendChild(t);box.scrollTop=box.scrollHeight;}
  var hist=aiChat.slice(-7,-1);
  llmReply(text,hist).then(function(reply){
    aiBusy=false;
    var typ=document.getElementById('aiTyping');if(typ)typ.remove();
    aiChat.push({role:'assistant',text:reply});aiChat=aiChat.slice(-30);
    try{localStorage.setItem('fp.aiChat',JSON.stringify(aiChat));}catch(e){}
    aiRenderMsgs();if(aiVoiceOn){
    var c=voiceClip(reply);
    if(c)playVoiceClip(c);
  }
  }).catch(function(){aiBusy=false;var typ=document.getElementById('aiTyping');if(typ)typ.remove();});
}
function initAiDock(){
  if(document.getElementById('aiDock'))return;
  var pos={};try{pos=JSON.parse(localStorage.getItem('fp.assistantPos')||'null')||{};}catch(e){}
  var w=Math.min(window.innerWidth-70,Math.max(16,Number(pos.x)||window.innerWidth-80));
  var h=Math.min(window.innerHeight-70,Math.max(16,Number(pos.y)||window.innerHeight-90));
  var dock=document.createElement('div');dock.id='aiDock';dock.className='ai-dock';
  dock.style.left=w+'px';dock.style.top=h+'px';
  dock.innerHTML='<div class="ai-panel" id="aiPanel" hidden>'
    +'<div class="ai-panel-head"><span class="ai-avatar">✦</span><div class="ai-title"><b>Alioth AI</b><small>Ваш IELTS-помощник</small></div>'
    +'<button type="button" class="ai-icon-btn" id="aiVoiceBtn" title="Озвучивать ответы">'+(aiVoiceOn?'🔊':'🔇')+'</button>'
    +'<button type="button" class="ai-icon-btn" id="aiClearBtn" title="Очистить чат">↺</button>'
    +'<button type="button" class="ai-icon-btn" id="aiCloseBtn" title="Закрыть">×</button></div>'
    +'<div class="ai-msgs" id="aiMsgs"></div>'
    +'<div class="ai-quick"><button type="button" data-q="Как получить 7.0?">Как получить 7.0?</button><button type="button" data-q="Советы для Speaking">Speaking</button><button type="button" data-q="Как писать Task 2?">Task 2</button></div>'
    +'<form class="ai-form" id="aiForm"><input id="aiInput" placeholder="Спросите про IELTS…" autocomplete="off"><button type="submit">➤</button></form></div>'
    +'<button type="button" class="ai-bubble" id="aiBubble" aria-label="Alioth AI assistant">✦<span class="ai-bubble-dot"></span></button>';
  document.body.appendChild(dock);
  var bubble=dock.querySelector('#aiBubble'),panel=dock.querySelector('#aiPanel');
  aiRenderMsgs();
  function toggle(force){
    aiOpen=typeof force==='boolean'?force:!aiOpen;
    panel.hidden=!aiOpen;
    dock.classList.toggle('ai-open',aiOpen);
    if(aiOpen){var inp=dock.querySelector('#aiInput');if(inp)setTimeout(function(){inp.focus();},60);}
    else if(window.speechSynthesis)speechSynthesis.cancel();
  }
  dock.querySelector('#aiCloseBtn').onclick=function(e){e.stopPropagation();toggle(false);};
  dock.querySelector('#aiVoiceBtn').onclick=function(e){e.stopPropagation();aiVoiceOn=!aiVoiceOn;try{localStorage.setItem('fp.aiVoice',aiVoiceOn?'1':'0');}catch(err){}this.textContent=aiVoiceOn?'🔊':'🔇';if(aiVoiceOn)speakExaminer('Voice is on. Let us practise IELTS Speaking.',0.95);else stopAllVoice();};
  dock.querySelector('#aiClearBtn').onclick=function(e){e.stopPropagation();aiChat=[];try{localStorage.removeItem('fp.aiChat');}catch(err){}aiRenderMsgs();};
  dock.querySelector('#aiForm').onsubmit=function(e){e.preventDefault();var inp=dock.querySelector('#aiInput');aiSend(inp.value);inp.value='';};
  dock.querySelectorAll('.ai-quick button').forEach(function(b){b.onclick=function(){aiSend(b.dataset.q);};});
  var down=false,dragged=false,suppressClick=false,sx=0,sy=0,ox=0,oy=0;
  bubble.addEventListener('pointerdown',function(e){
    if(e.button!==0&&e.pointerType==='mouse')return;
    down=true;dragged=false;sx=e.clientX;sy=e.clientY;
    ox=parseFloat(dock.style.left)||0;oy=parseFloat(dock.style.top)||0;
    try{bubble.setPointerCapture(e.pointerId);}catch(err){}
  });
  bubble.addEventListener('pointermove',function(e){
    if(!down)return;
    var dx=e.clientX-sx,dy=e.clientY-sy;
    if(Math.abs(dx)>5||Math.abs(dy)>5)dragged=true;
    if(!dragged)return;
    var nx=Math.min(window.innerWidth-64,Math.max(4,ox+dx));
    var ny=Math.min(window.innerHeight-64,Math.max(4,oy+dy));
    dock.style.left=nx+'px';dock.style.top=ny+'px';
    dock.classList.toggle('ai-flip-x',nx<380);
    dock.classList.toggle('ai-flip-y',ny<540);
  });
  bubble.addEventListener('pointerup',function(){
    if(!down)return;down=false;
    if(dragged){
      suppressClick=true;
      try{localStorage.setItem('fp.assistantPos',JSON.stringify({x:parseFloat(dock.style.left),y:parseFloat(dock.style.top)}));}catch(err){}
      setTimeout(function(){dragged=false;suppressClick=false;},80);
    }
  });
  bubble.addEventListener('click',function(){if(suppressClick){suppressClick=false;return;}toggle();});
  dock.classList.toggle('ai-flip-x',w<380);
  dock.classList.toggle('ai-flip-y',h<540);
}
function examinerQuestions(){
  var tops=C.speakingPart1||[],cues=C.speakingCues||[];
  var topic=tops[ci%tops.length]||['Hometown','Where are you from?','What do you like about it?','Has it changed recently?'];
  var cue=cues[ci]||{};
  return [topic[1],topic[2],topic[3],(cue.part3||[])[0],(cue.part3||[])[1]].filter(Boolean).slice(0,5);
}
function examinerReply(ans,i){
  var words=String(ans||'').trim().split(/\s+/).filter(Boolean).length;
  var tips=[
    'Good start! Try adding a reason and one example — that is what moves you from 6.0 to 7.0.',
    'Nice answer. Watch your tense consistency and use a linker like "in addition" or "however".',
    'Well developed! To sound more natural, use a couple of collocations instead of single words.',
    'Strong response. In Part 3, give a general point first, then explain with a concrete example.',
    'Great work — you kept speaking without long pauses. That is exactly what Fluency rewards.'
  ];
  if(words<8)return 'Try to stretch this answer a little — 2–3 connected sentences with a reason will help your Fluency score.';
  return tips[i%tips.length];
}
function examinerQuestions(){
  var tops=C.speakingPart1||[],cues=C.speakingCues||[];
  var topic=tops[ci%tops.length]||['Hometown','Where is your hometown?','What do you like about it?','Has it changed much?'];
  var cue=cues[ci]||{};
  return [topic[1],topic[2],topic[3],(cue.part3||[])[0],(cue.part3||[])[1]].filter(Boolean).slice(0,5);
}
function scoreSpeaking(ans,times){
  var all=ans.join(' ').trim(),words=all.split(/\s+/).filter(Boolean);
  var clean=words.map(function(w){return w.toLowerCase().replace(/[^a-z']/g,'');}).filter(Boolean);
  var uniq={};clean.forEach(function(w){uniq[w]=1;});
  var avg=words.length/Math.max(1,ans.length);
  var diversity=Object.keys(uniq).length/Math.max(1,clean.length);
  var linkers=(all.match(/\b(because|however|also|and|but|so|for example|in addition|actually|although|when|that|which|since|therefore)\b/gi)||[]).length;
  var fillers=(all.match(/\b(um|uh|erm|like|basically|kind of|sort of)\b/gi)||[]).length;
  var avgTime=times&&times.length?times.reduce(function(a,b){return a+b;},0)/times.length:avg*0.5;
  var raw=4.5+Math.min(1.4,avg/16)+Math.min(0.9,diversity*1.3)+Math.min(0.5,linkers/10)+Math.min(0.4,avgTime/30)-Math.min(0.4,fillers/6);
  var band=Math.max(5.0,Math.min(8.5,Math.round(raw*2)/2));
  var fluency=avg>=18?'Отвечали развёрнуто, без долгих пауз — это хорошо для Fluency.':avg>=10?'Ответы понятные, но короткие: добавляйте причину и пример, чтобы звучать увереннее.':'Постарайтесь говорить 2–3 связанными предложениями в каждом ответе.';
  var lexical=diversity>=0.6?'Хорошее разнообразие лексики, повторов мало.':'Повторяются одни и те же слова — добавьте синонимы и устойчивые выражения.';
  var grammar=linkers>=4?'Связки и союзы делают речь логичной и связной.':'Используйте because, however, for example, in addition, чтобы связать идеи.';
  var next=band>=7.0?'Потренируйте Part 3: тезис → объяснение → конкретный пример.':'Потренируйте Part 2 на 1,5–2 минуты и добавляйте reason + example к каждому ответу.';
  var per=ans.map(function(a,i){
    if(/пропущено/.test(a))return 'Ответ '+(i+1)+': пропущено';
    var n=a.trim().split(/\s+/).filter(Boolean).length;
    var sec=times&&times[i]?Math.round(times[i])+' сек · ':'';
    var wordWord=n===1?' слово':(n>=2&&n<=4?' слова':' слов');
    return 'Ответ '+(i+1)+': '+sec+n+wordWord+(n<12?' — слишком коротко':n>28?' — отлично раскрыто':' — хорошо');
  });
  return {band:band,fluency:fluency,lexical:lexical,grammar:grammar,next:next,per:per};
}
var exState=null;
function exStopRec(){if(exState&&exState.recog){try{exState.recog.stop();}catch(e){}exState.recog=null;}}
function exStartListening(){
  if(!exState||exState.phase!=='speaking')return;
  var st=document.getElementById('exStatus'),mic=document.getElementById('exMic');
  var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR){if(st)st.textContent='Ответьте текстом ниже';return;}
  exStopRec();
  var rec=new SR();rec.lang='en-GB';rec.continuous=false;rec.interimResults=false;
  exState.recog=rec;
  if(mic)mic.classList.add('listening');
  if(st)st.textContent='Слушаю вас…';
  rec.onresult=function(ev){
    var txt='';for(var k=0;k<ev.results.length;k++)txt+=' '+ev.results[k][0].transcript;
    exState.transcript=(exState.transcript+' '+txt).trim();
    var tr=document.getElementById('exTranscript');if(tr)tr.textContent=exState.transcript;
    if(st)st.textContent='Ответ записан ✓';
    clearTimeout(exState.autoT);
    exState.autoT=setTimeout(function(){if(exState&&exState.phase==='speaking')exSubmit();},1100);
  };
  rec.onerror=function(){if(st)st.textContent='Микрофон недоступен — разрешите доступ в браузере';};
  rec.onend=function(){
    if(mic)mic.classList.remove('listening');
    if(exState){exState.recog=null;
      if(exState.transcript&&exState.phase==='speaking'){clearTimeout(exState.autoT);exState.autoT=setTimeout(function(){if(exState&&exState.phase==='speaking')exSubmit();},900);}
      else if(exState.phase==='speaking'&&st)st.textContent='Ничего не услышал — нажмите микрофон ещё раз';
    }
  };
  try{rec.start();}catch(e){}
}
function exSubmit(){
  if(!exState||exState.phase!=='speaking'||exState.busy)return;
  exState.busy=true;clearTimeout(exState.timer);clearTimeout(exState.autoT);exStopRec();
  var ans=(exState.transcript||'').trim();
  exState.answers.push(ans||'(пропущено)');
  exState.times.push(Math.max(1,(Date.now()-(exState.askedAt||Date.now()))/1000));
  exState.transcripts=exState.transcripts||[];exState.transcripts.push(ans);
  exState.i++;
  setTimeout(function(){if(exState&&exState.phase==='speaking'&&exState.ask)exState.ask();},350);
}
function aiExaminer(){
  var qs=examinerQuestions();if(!qs.length){toast('Нет вопросов для практики');return;}
  stopAllVoice();exStopRec();
  exState={i:0,answers:[],times:[],phase:'intro',recog:null,timer:null,ask:ask,askedAt:0};
  function ask(){
    if(!exState)return;
    if(exState.i>=qs.length){finish();return;}
    exState.phase='speaking';exState.askedAt=Date.now();
    var q=qs[exState.i],n=exState.i+1;
    modal('AI Speaking Practice',
      '<div class="ex"><div class="ex-progress"><span>Вопрос '+n+' / '+qs.length+'</span><div class="ex-progress-bar"><i style="width:'+(n/qs.length*100)+'%"></i></div></div>'
      +'<h3 class="ex-q">'+esc(q)+'</h3>'
      +'<div class="ex-status" id="exStatus">AI задаёт вопрос…</div>'
      +'<div class="ex-mic-wrap"><button type="button" class="ex-mic" data-action="ex-mic"><i></i></button></div>'
      +'<div class="ex-transcript" id="exTranscript"></div>'
      +'<button type="button" class="link-button ex-skip" data-action="ex-next">'+(n===qs.length?'Завершить →':'Пропустить вопрос →')+'</button></div>');
    clearTimeout(exState.autoT);exState.transcript='';exState.busy=false;exState.askedAt=Date.now();
    var clip=voiceClip(q);
    if(clip)playVoiceClip(clip,function(){if(exState&&exState.phase==='speaking')exStartListening();});
    else exState.timer=setTimeout(function(){if(exState&&exState.phase==='speaking')exStartListening();},900);
  }
  function finish(){
    exStopRec();stopAllVoice();
    var r=scoreSpeaking(exState.answers,exState.times);
    exState.phase='done';
    modal('Ваш результат · Speaking',
      '<div class="ex ex-result"><span class="ex-kicker">IELTS SPEAKING · ПРИМЕРНАЯ ОЦЕНКА</span>'
      +'<div class="ex-band"><small>ESTIMATED BAND</small><b>'+r.band.toFixed(1)+'</b></div>'
      +'<div class="ex-fb"><b>Fluency &amp; Coherence</b><p>'+esc(r.fluency)+'</p></div>'
      +'<div class="ex-fb"><b>Lexical Resource</b><p>'+esc(r.lexical)+'</p></div>'
      +'<div class="ex-fb"><b>Grammatical Range</b><p>'+esc(r.grammar)+'</p></div>'
      +'<div class="ex-fb ex-fb-next"><b>Что дальше</b><p>'+esc(r.next)+'</p></div>'
      +'<div class="ex-per"><b>По ответам</b>'+r.per.map(function(p){return '<span>'+esc(p)+'</span>';}).join('')+'</div>'
      +'<p class="ex-note">Неофициальная тренировочная оценка по вашим ответам.</p>'
      +'<div class="ex-actions"><button type="button" class="btn btn-primary" data-action="ex-retry">Ещё раз →</button><button type="button" class="btn btn-outline" data-action="close">Закрыть</button></div></div>');
  }
  modal('AI Speaking Practice',
    '<div class="ex"><span class="ex-kicker">IELTS SPEAKING · 5 ВОПРОСОВ</span>'
    +'<h3>Поговорите с AI голосом</h3>'
    +'<p class="ex-lead">AI задаст 5 вопросов живым голосом. Отвечайте вслух или текстом — после каждого ответа прозвучит следующий вопрос. В конце вы получите примерный балл и разбор.</p>'
    +'<button type="button" class="btn btn-primary full-width" data-action="ex-start">Начать →</button></div>');
}
document.addEventListener('click',function(e){
  var b=e.target.closest('[data-action]');if(!b)return;
  var a=b.dataset.action;
  if(a==='ai-examiner'){e.preventDefault();aiExaminer();return;}
  if(!exState)return;
  if(a==='ex-start'){e.preventDefault();e.stopPropagation();clearTimeout(exState.timer);if(exState.ask)exState.ask();}
  else if(a==='ex-next'){
    e.preventDefault();e.stopPropagation();exSubmit();
  }
  else if(a==='ex-mic'){e.preventDefault();e.stopPropagation();exStartListening();}
  else if(a==='ex-retry'){e.preventDefault();e.stopPropagation();aiExaminer();}
  else if(a==='close'){exStopRec();stopAllVoice();exState=null;}
});

async function init(){
  try{
    if(apiBase()!==null&&!location.search.includes("preview=local")){
      var r=await serverFetch("/api/session");
      if(r.ok){
        var x=await r.json();
        if(x.authenticated){
          server=true;csrf=x.csrf;account=x.user.email;admin=!!(x.user&&x.user.admin);ai=!!(x.features&&x.features.aiEvaluation);aiAssistantReady=!!(x.features&&x.features.aiAssistant);
          var d=await serverFetch("/api/data");
          if(d.ok){
            var q=await d.json();
            var srv=Object.assign(fresh(),q.data||{});
            srv.settings=Object.assign({theme:"light"},srv.settings||{});
            // Server copy wins when it has attempts; never wipe local attempts with an empty server state.
            var srvAttempts=Array.isArray(srv.attempts)?srv.attempts:[];
            var locAttempts=Array.isArray(S.attempts)?S.attempts:[];
            if(srvAttempts.length>=locAttempts.length){ S=srv; }
            else { S.attempts=locAttempts; if(srv.profile&&srv.profile.name)S.profile=srv.profile; }
            S.attempts=Array.isArray(S.attempts)?S.attempts:[];
            S.drafts=S.drafts||{};S.vocab=Array.isArray(S.vocab)?S.vocab:[];
            S.plan=S.plan||{target:"",date:"",days:[]};S.memo=S.memo||{};
            try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}
          }
        }else{server=false;aiAssistantReady=!!(x.features&&x.features.aiAssistant);}
      }
    }
  }catch(e){server=false;}
  if(/[?&]start=1(?:&|$)/.test(location.search)){
    try{localStorage.removeItem('fp.funnel');localStorage.removeItem('fp.stage');localStorage.removeItem('fp.quizState');}catch(e){}
    QUIZ_STEP=0;QUIZ_ANS={};wheelSpinning=false;page="home";
    try{history.replaceState(null,"",location.pathname+(location.hash||""));}catch(e){}
  }
  var p=location.hash.slice(1);
  if(["home","mocks","writing","speaking","plan","vocab","games","tools","results","profile","quiz","pricing","settings","admin"].indexOf(p)>=0)page=p;
  render();initAiDock();
}
document.addEventListener('visibilitychange',function(){
  document.body.classList.toggle('is-hidden',document.hidden);
  if(document.hidden){stopAllVoice();}
});
init();
})();

/* v6: band-score count-up (respects prefers-reduced-motion) */
(function(){
  if(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  var seen=new WeakSet(),queued=false;
  var SELECTOR=".latest-band,.skill-tile-band,.cert-band,.assessment-band,.result-band,.skill-score-grid b,.cert-trf-overall b,.cert-trf .cert-skill b";
  function countUp(el){
    var raw=(el.textContent||"").trim(),m=raw.match(/^(\d+(?:\.\d+)?)$/);
    if(!m)return;
    var target=parseFloat(m[1]),dec=(m[1].split(".")[1]||"").length;
    var tn=document.createTextNode((0).toFixed(dec));
    el.textContent="";el.appendChild(tn);
    var start=null,done=false;
    function finish(){if(done)return;done=true;tn.nodeValue=m[1];}
    function step(ts){
      if(done)return;
      if(start===null)start=ts;
      var p=Math.min(1,(ts-start)/750),eased=1-Math.pow(1-p,3);
      tn.nodeValue=(target*eased).toFixed(dec);
      if(p<1)requestAnimationFrame(step);else finish();
    }
    requestAnimationFrame(step);
    setTimeout(finish,1000);
  }
  function scan(){
    var nodes=document.querySelectorAll(SELECTOR);
    for(var i=0;i<nodes.length;i++){
      if(seen.has(nodes[i]))continue;
      seen.add(nodes[i]);countUp(nodes[i]);
    }
  }
  function schedule(){
    if(queued)return;queued=true;
    requestAnimationFrame(function(){queued=false;scan();});
  }
  new MutationObserver(schedule).observe(document.body,{childList:true,subtree:true});
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",schedule);
  else schedule();
})();

/* mobile: compact bottom nav + "all sections" sheet */
(function(){
  var btn=document.getElementById("mobileMoreBtn"),sheet=document.getElementById("mobileSheet"),
      back=document.getElementById("mobileSheetBackdrop"),close=document.getElementById("mobileSheetClose");
  if(!btn||!sheet||!back)return;
  var sheetPages=["plan","vocab","games","tools","results","profile","settings","admin"];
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
