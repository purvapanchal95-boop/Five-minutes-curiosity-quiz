// Languages: add a new one by adding an entry here and in STR below.
export const LANGS = [
  { code: 'en', label: 'English', ai: 'English' },
  { code: 'gu', label: 'ગુજરાતી', ai: 'Gujarati' },
  { code: 'hi', label: 'हिन्दी', ai: 'Hindi' },
  { code: 'es', label: 'Español', ai: 'Spanish' },
  { code: 'fr', label: 'Français', ai: 'French' },
];

export const STR = {
  en: { courses: 'Courses', quizAny: 'Quiz me on anything', ph: 'e.g. Volcanoes, Roman Empire', gen: 'Generate quiz', daily: 'Daily Quiz', dailySub: 'Your daily challenge is waiting!', min: '5 min', back: '← Courses', time: 'Time left:', choose: 'Choose the correct answer', next: 'Next', see: 'See results', right: 'Correct. ', wrong: 'Not quite. ', result: '{a} of {b} correct', streak1: 'Streak: {n} day', streakN: 'Streak: {n} days', again: 'Play again', home: 'Back to courses', back2: '← Back', settings: 'Settings', keep: 'Categories to keep', keepHelp: 'Only these show in your list and get used by AI Surprise.', language: 'Language', audience: 'Quiz for', kid: 'Kids', adult: 'Adults',
    cats: {}, courseNames: {} },
  gu: { courses: 'અભ્યાસક્રમો', quizAny: 'કોઈપણ વિષય પર ક્વિઝ', ph: 'દા.ત. જ્વાળામુખી, રોમન સામ્રાજ્ય', gen: 'ક્વિઝ બનાવો', daily: 'દૈનિક ક્વિઝ', dailySub: 'તમારો રોજનો પડકાર રાહ જુએ છે!', min: '૫ મિનિટ', back: '← અભ્યાસક્રમો', time: 'બાકી સમય:', choose: 'સાચો જવાબ પસંદ કરો', next: 'આગળ', see: 'પરિણામ જુઓ', right: 'સાચું. ', wrong: 'બરાબર નથી. ', result: '{b} માંથી {a} સાચા', streak1: 'સ્ટ્રીક: {n} દિવસ', streakN: 'સ્ટ્રીક: {n} દિવસ', again: 'ફરી રમો', home: 'અભ્યાસક્રમો પર પાછા', back2: '← પાછા', settings: 'સેટિંગ્સ', keep: 'રાખવાની શ્રેણીઓ', keepHelp: 'ફક્ત આ તમારી યાદીમાં દેખાશે અને AI સરપ્રાઇઝમાં વપરાશે.', language: 'ભાષા', audience: 'ક્વિઝ કોના માટે', kid: 'બાળકો', adult: 'મોટા',
    cats: { Science: 'વિજ્ઞાન', Nature: 'પ્રકૃતિ', Writing: 'લેખન', History: 'ઇતિહાસ', Technology: 'ટેકનોલોજી', Geography: 'ભૂગોળ', Food: 'ખોરાક', Music: 'સંગીત' },
    courseNames: { animals: ['પ્રાણીઓની ઝડપી હકીકતો', 'મધમાખી, જિરાફ અને વધુ'], space: ['૫ મિનિટમાં અવકાશ', 'ગ્રહો અને તારા'], writing: ['વધુ સારું લેખન', 'વ્યાકરણ અને શૈલી'], history: ['ઇતિહાસના નાસ્તા', 'મોટા પ્રસંગો, ઝડપથી'] } },
  hi: { courses: 'कोर्स', quizAny: 'किसी भी विषय पर क्विज़', ph: 'जैसे ज्वालामुखी, रोमन साम्राज्य', gen: 'क्विज़ बनाएँ', daily: 'डेली क्विज़', dailySub: 'आपकी रोज़ की चुनौती इंतज़ार कर रही है!', min: '5 मिनट', back: '← कोर्स', time: 'बचा समय:', choose: 'सही उत्तर चुनें', next: 'आगे', see: 'नतीजे देखें', right: 'सही। ', wrong: 'ठीक नहीं। ', result: '{b} में से {a} सही', streak1: 'स्ट्रीक: {n} दिन', streakN: 'स्ट्रीक: {n} दिन', again: 'फिर खेलें', home: 'कोर्स पर वापस', back2: '← वापस', settings: 'सेटिंग्स', keep: 'रखने वाली श्रेणियाँ', keepHelp: 'सिर्फ़ यही आपकी सूची में दिखेंगी और AI सरप्राइज़ में इस्तेमाल होंगी।', language: 'भाषा', audience: 'क्विज़ किसके लिए', kid: 'बच्चे', adult: 'बड़े',
    cats: { Science: 'विज्ञान', Nature: 'प्रकृति', Writing: 'लेखन', History: 'इतिहास', Technology: 'तकनीक', Geography: 'भूगोल', Food: 'खान-पान', Music: 'संगीत' },
    courseNames: { animals: ['जानवरों के तेज़ तथ्य', 'मधुमक्खी, जिराफ़ और बहुत कुछ'], space: ['5 मिनट में अंतरिक्ष', 'ग्रह और तारे'], writing: ['बेहतर लेखन', 'व्याकरण और शैली'], history: ['इतिहास के छोटे किस्से', 'बड़े पल, जल्दी में'] } },
  es: { courses: 'Cursos', quizAny: 'Pregúntame de lo que sea', ph: 'p. ej. Volcanes, Imperio romano', gen: 'Crear cuestionario', daily: 'Reto diario', dailySub: '¡Tu reto de hoy te espera!', min: '5 min', back: '← Cursos', time: 'Tiempo restante:', choose: 'Elige la respuesta correcta', next: 'Siguiente', see: 'Ver resultados', right: 'Correcto. ', wrong: 'No exactamente. ', result: '{a} de {b} correctas', streak1: 'Racha: {n} día', streakN: 'Racha: {n} días', again: 'Jugar de nuevo', home: 'Volver a cursos', back2: '← Atrás', settings: 'Ajustes', keep: 'Categorías a mantener', keepHelp: 'Solo estas aparecen en tu lista y las usa la sorpresa con IA.', language: 'Idioma', audience: 'Cuestionario para', kid: 'Niños', adult: 'Adultos',
    cats: { Science: 'Ciencia', Nature: 'Naturaleza', Writing: 'Escritura', History: 'Historia', Technology: 'Tecnología', Geography: 'Geografía', Food: 'Comida', Music: 'Música' },
    courseNames: { animals: ['Datos rápidos de animales', 'Abejas, jirafas y más'], space: ['El espacio en 5 minutos', 'Planetas y estrellas'], writing: ['Escribe mejor', 'Gramática y estilo'], history: ['Historia en bocados', 'Grandes momentos, rápido'] } },
  fr: { courses: 'Cours', quizAny: "Quiz sur n'importe quel sujet", ph: 'ex. Volcans, Empire romain', gen: 'Créer le quiz', daily: 'Quiz du jour', dailySub: 'Votre défi du jour vous attend !', min: '5 min', back: '← Cours', time: 'Temps restant :', choose: 'Choisissez la bonne réponse', next: 'Suivant', see: 'Voir les résultats', right: 'Exact. ', wrong: 'Pas tout à fait. ', result: '{a} sur {b} correctes', streak1: 'Série : {n} jour', streakN: 'Série : {n} jours', again: 'Rejouer', home: 'Retour aux cours', back2: '← Retour', settings: 'Réglages', keep: 'Catégories à garder', keepHelp: "Seules celles-ci apparaissent dans votre liste et servent à la surprise IA.", language: 'Langue', audience: 'Quiz pour', kid: 'Enfants', adult: 'Adultes',
    cats: { Science: 'Sciences', Nature: 'Nature', Writing: 'Écriture', History: 'Histoire', Technology: 'Technologie', Geography: 'Géographie', Food: 'Cuisine', Music: 'Musique' },
    courseNames: { animals: ['Faits rapides sur les animaux', 'Abeilles, girafes et plus'], space: ["L'espace en 5 minutes", 'Planètes et étoiles'], writing: ['Mieux écrire', 'Grammaire et style'], history: ['Histoire en bref', 'Grands moments, vite fait'] } },
};

// Strings added in version 2. Order: en, gu, hi, es, fr.
const MORE = {
  tabHome: ['Home', 'હોમ', 'होम', 'Inicio', 'Accueil'],
  tabAi: ['Ask AI', 'AI ને પૂછો', 'AI से पूछें', 'IA', 'IA'],
  tabStats: ['Stats', 'આંકડા', 'आँकड़े', 'Datos', 'Stats'],
  settings: ['Settings', 'સેટિંગ્સ', 'सेटिंग्स', 'Ajustes', 'Réglages'],
  surprise: ['Surprise me', 'સરપ્રાઇઝ આપો', 'सरप्राइज़ दो', 'Sorpréndeme', 'Surprends-moi'],
  madeBy: ['Made by Purva Panchal', 'બનાવનાર: પૂર્વા પંચાલ', 'निर्माता: पूर्वा पंचाल', 'Creada por Purva Panchal', 'Créée par Purva Panchal'],
  ideaBy: ['Idea by Shlok Vaghela', 'વિચાર: શ્લોક વાઘેલા', 'विचार: श्लोक वाघेला', 'Idea de Shlok Vaghela', 'Idée de Shlok Vaghela'],
  aiHint: ['Ask me anything, or type a topic and tap Quiz.', 'કંઈ પણ પૂછો, અથવા વિષય લખીને ક્વિઝ દબાવો.', 'कुछ भी पूछें, या विषय लिखकर क्विज़ दबाएँ।', 'Pregunta lo que quieras o escribe un tema y toca Quiz.', 'Posez une question, ou saisissez un sujet puis touchez Quiz.'],
  aiPh: ['Message or topic', 'સંદેશ અથવા વિષય', 'संदेश या विषय', 'Mensaje o tema', 'Message ou sujet'],
  quizBtn: ['Quiz', 'ક્વિઝ', 'क्विज़', 'Quiz', 'Quiz'],
  send: ['Send', 'મોકલો', 'भेजें', 'Enviar', 'Envoyer'],
  sug1: ['Why is the sky blue?', 'આકાશ વાદળી કેમ દેખાય છે?', 'आसमान नीला क्यों दिखता है?', '¿Por qué el cielo es azul?', 'Pourquoi le ciel est-il bleu ?'],
  sug2: ['Tell me a fun fact', 'એક મજેદાર હકીકત કહો', 'एक मज़ेदार तथ्य बताओ', 'Cuéntame un dato curioso', 'Raconte-moi une anecdote'],
  sug3: ['Quiz me on volcanoes', 'Quiz me on volcanoes', 'Quiz me on volcanoes', 'Quiz me on volcanoes', 'Quiz me on volcanoes'],
  ready: ['Your quiz is ready.', 'તમારી ક્વિઝ તૈયાર છે.', 'आपकी क्विज़ तैयार है।', 'Tu quiz está listo.', 'Votre quiz est prêt.'],
  start: ['Start quiz', 'ક્વિઝ શરૂ કરો', 'क्विज़ शुरू करें', 'Empezar', 'Commencer'],
  thinking: ['Thinking…', 'વિચારી રહ્યું છે…', 'सोच रहा है…', 'Pensando…', 'Réflexion…'],
  making: ['Making your quiz…', 'ક્વિઝ બની રહી છે…', 'क्विज़ बन रही है…', 'Creando tu quiz…', 'Création du quiz…'],
  cancel: ['Cancel', 'રદ કરો', 'रद्द करें', 'Cancelar', 'Annuler'],
  aiFail: ['The free AI is busy or you are offline. Try again in a minute.', 'મફત AI વ્યસ્ત છે અથવા તમે ઑફલાઇન છો. એક મિનિટ પછી ફરી પ્રયાસ કરો.', 'मुफ़्त AI व्यस्त है या आप ऑफ़लाइन हैं। एक मिनट बाद फिर कोशिश करें।', 'La IA gratuita está ocupada o no hay conexión. Prueba en un minuto.', "L'IA gratuite est occupée ou vous êtes hors ligne. Réessayez dans une minute."],
  offlineNote: ['Showing an offline quiz in English.', 'અંગ્રેજીમાં ઑફલાઇન ક્વિઝ બતાવી છે.', 'अंग्रेज़ी में ऑफ़लाइन क्विज़ दिखाई गई है।', 'Se muestra un quiz sin conexión en inglés.', 'Quiz hors ligne affiché en anglais.'],
  review: ['Review answers', 'જવાબો તપાસો', 'उत्तर देखें', 'Revisar respuestas', 'Revoir les réponses'],
  noAnswer: ['Not answered', 'જવાબ આપ્યો નથી', 'उत्तर नहीं दिया', 'Sin responder', 'Sans réponse'],
  askWhy: ['Ask AI to explain', 'AI પાસે સમજો', 'AI से समझें', 'Pedir explicación', "Demander à l'IA"],
  share: ['Share score', 'સ્કોર શેર કરો', 'स्कोर शेयर करें', 'Compartir', 'Partager'],
  played: ['Quizzes played', 'રમેલી ક્વિઝ', 'खेली गई क्विज़', 'Quizzes jugados', 'Quiz joués'],
  accuracy: ['Accuracy', 'ચોકસાઈ', 'सटीकता', 'Aciertos', 'Précision'],
  streakL: ['Day streak', 'દિવસની સ્ટ્રીક', 'दिन की स्ट्रीक', 'Racha de días', 'Jours de suite'],
  best: ['Best scores', 'શ્રેષ્ઠ સ્કોર', 'सबसे अच्छे स्कोर', 'Mejores resultados', 'Meilleurs scores'],
  reset: ['Reset stats', 'આંકડા રીસેટ કરો', 'आँकड़े रीसेट करें', 'Borrar datos', 'Réinitialiser'],
  appearance: ['Appearance', 'દેખાવ', 'रूप', 'Apariencia', 'Apparence'],
  liquid: ['Liquid Glass', 'લિક્વિડ ગ્લાસ', 'लिक्विड ग्लास', 'Cristal líquido', 'Verre liquide'],
  perf: ['Better performance for glass', 'ઝડપી ગ્લાસ (ઓછી અસર)', 'तेज़ ग्लास (कम असर)', 'Mejor rendimiento', 'Meilleures performances'],
  blur: ['Glass Blur', 'ગ્લાસ બ્લર', 'ग्लास ब्लर', 'Desenfoque', 'Flou du verre'],
  tintL: ['Glass Tint', 'ગ્લાસ ટિન્ટ', 'ग्लास टिंट', 'Tinte', 'Teinte du verre'],
  refraction: ['Glass Refraction', 'ગ્લાસ રિફ્રેક્શન', 'ग्लास रिफ्रैक्शन', 'Refracción', 'Réfraction'],
  resetGlass: ['Reset glass controls', 'ગ્લાસ સેટિંગ રીસેટ કરો', 'ग्लास सेटिंग रीसेट करें', 'Restablecer cristal', 'Réinitialiser le verre'],
  aiSwitch: ['AI quizzes', 'AI ક્વિઝ', 'AI क्विज़', 'Quizzes con IA', 'Quiz par IA'],
  privacy: ['Free AI, no key needed. Your topics and chats are sent to public AI services (OVHcloud, LLM7 or Pollinations), so do not type personal details. AI can be wrong.', 'મફત AI, કી જરૂરી નથી. તમારા વિષયો અને ચેટ જાહેર AI સેવાઓ (OVHcloud, LLM7 અથવા Pollinations) ને મોકલાય છે, તેથી અંગત વિગતો લખશો નહીં. AI ભૂલ કરી શકે છે.', 'मुफ़्त AI, की की ज़रूरत नहीं। आपके विषय और चैट सार्वजनिक AI सेवाओं (OVHcloud, LLM7 या Pollinations) को भेजे जाते हैं, इसलिए निजी जानकारी न लिखें। AI गलत हो सकता है।', 'IA gratis sin clave. Tus temas y chats se envían a servicios públicos (OVHcloud, LLM7 o Pollinations): no escribas datos personales. La IA puede equivocarse.', "IA gratuite sans clé. Vos sujets et messages sont envoyés à des services publics (OVHcloud, LLM7 ou Pollinations) : pas d'informations personnelles. L'IA peut se tromper."],
  keep: ['Categories to keep', 'રાખવાની શ્રેણીઓ', 'रखने वाली श्रेणियाँ', 'Categorías a mantener', 'Catégories à garder'],
  keepHelp: ['Only these appear on Home and in Surprise me.', 'ફક્ત આ હોમ અને સરપ્રાઇઝમાં દેખાશે.', 'सिर्फ़ यही होम और सरप्राइज़ में दिखेंगी।', 'Solo estas aparecen en Inicio y en la sorpresa.', "Seules celles-ci apparaissent à l'accueil et dans la surprise."],
};
const NAMES = {
  gu: { tech: ['ટેક પાયા', 'કમ્પ્યુટર અને વેબ'], world: ['દુનિયાની સફર', 'સ્થળો અને નકશા'], food: ['ખોરાકની વાતો', 'રસોડાથી થાળી સુધી'], music: ['સંગીતની પળો', 'સૂર અને વાદ્યો'] },
  hi: { tech: ['टेक की बुनियाद', 'कंप्यूटर और वेब'], world: ['दुनिया की सैर', 'जगहें और नक्शे'], food: ['खाने की बातें', 'रसोई से थाली तक'], music: ['संगीत के पल', 'सुर और वाद्य'] },
  es: { tech: ['Tecnología básica', 'Ordenadores y web'], world: ['Vuelta al mundo', 'Lugares y mapas'], food: ['Datos de comida', 'De la cocina a la mesa'], music: ['Momentos musicales', 'Notas e instrumentos'] },
  fr: { tech: ['Les bases de la tech', 'Ordinateurs et web'], world: ['Autour du monde', 'Lieux et cartes'], food: ['Faits gourmands', 'De la cuisine à la table'], music: ['Moments musicaux', 'Notes et instruments'] },
};
['en', 'gu', 'hi', 'es', 'fr'].forEach((code, i) => {
  Object.entries(MORE).forEach(([key, values]) => { STR[code][key] = values[i]; });
  Object.assign(STR[code].courseNames, NAMES[code]);
});

// Strings added with themes and the two new categories. Order: en, gu, hi, es, fr.
['en', 'gu', 'hi', 'es', 'fr'].forEach((code, i) => {
  STR[code].theme = ['Theme', 'થીમ', 'थीम', 'Tema', 'Thème'][i];
  STR[code].sound = ['Sounds', 'અવાજ', 'आवाज़', 'Sonidos', 'Sons'][i];
  STR[code].cats.Riddles = ['Riddles', 'ઉખાણાં', 'पहेलियाँ', 'Acertijos', 'Énigmes'][i];
  STR[code].cats.Mythology = ['Mythology', 'પૌરાણિક કથાઓ', 'पौराणिक कथाएँ', 'Mitología', 'Mythologie'][i];
  const names = {
    riddles: [['Mind Riddles', 'Think it through'], ['દિમાગી ઉખાણાં', 'વિચારીને જવાબ આપો'], ['दिमागी पहेलियाँ', 'सोचकर बताओ'], ['Acertijos', 'Piénsalo bien'], ['Énigmes', 'Réfléchissez bien']],
    myths: [['Mythology', 'Gods and legends'], ['પૌરાણિક કથાઓ', 'દેવો અને દંતકથાઓ'], ['पौराणिक कथाएँ', 'देवता और कथाएँ'], ['Mitología', 'Dioses y leyendas'], ['Mythologie', 'Dieux et légendes']],
  };
  Object.entries(names).forEach(([id, list]) => { STR[code].courseNames[id] = list[i]; });
});
['en', 'gu', 'hi', 'es', 'fr'].forEach((code, i) => {
  STR[code].newQuiz = ['New AI quiz', 'નવી AI ક્વિઝ', 'नई AI क्विज़', 'Nuevo quiz con IA', 'Nouveau quiz IA'][i];
});
['en', 'gu', 'hi', 'es', 'fr'].forEach((code, i) => {
  STR[code].cats.Cartoons = ['Cartoons', 'કાર્ટૂન', 'कार्टून', 'Dibujos animados', 'Dessins animés'][i];
  STR[code].courseNames.toons = [['Cartoon Time', 'Favourite shows'], ['કાર્ટૂન ટાઇમ', 'મનગમતા શો'], ['कार्टून टाइम', 'पसंदीदा शो'], ['Hora de dibujos', 'Series favoritas'], ['Place aux dessins animés', 'Séries préférées']][i];
});
