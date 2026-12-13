// ===== Midad demo data =====
const PH = {
  headMac: '1513258496099-48168024aec0', bookFloat: '1532012197267-da84d127e765', classTeach: '1509062522246-3755977927d7',
  mic: '1478737270239-2f02b77fc618', podcast: '1559523161-0fc0d8b38a7a', headMic: '1589903308904-1010c2294adc',
  notes: '1434030216411-0b793f4b4173', curlyHead: '1593698054469-2bb6fdf4b512', shelves: '1524995997946-a1c2e315a42f',
  bookStack: '1543002588-bfa74002ed7e', boyWrite: '1588072432836-e10032774350', whiteboard: '1580894732444-8ecded7900cd',
  childRead: '1583468982228-19f19164aee2', window: '1517971129774-8a2b38fa128e', apple: '1503676260728-1c00da094a0b',
  scrabble: '1673515335586-f9f662c01482', readHold: '1506880018603-83d5b814b5a6', girlRead: '1553729784-e91953dec042',
  lecture: '1524178232363-1fb2b075b655', hoodie: '1610484826917-0f101a7bf7f4', laptop: '1452830978618-d6feae7d0ffa',
  study: '1600195077077-7c815f540a3d', openLot: '1457369804613-52c61a468e7d', mountainBook: '1541963463532-d68292c34b19',
  studio: '1590602847861-f357a9332bbc', brownBooks: '1513185041617-8ab03f83d6c5'
};
const img = (k, w = 800) => `https://images.unsplash.com/photo-${PH[k] || k}?auto=format&fit=crop&w=${w}&q=72`;
const ytThumb = (id, q = 'hqdefault') => `https://i.ytimg.com/vi/${id}/${q}.jpg`;

const LANGS_ALL = {
  ar: { name: 'العربية', native: 'العربية', flag: 'ع', dir: 'rtl' },
  en: { name: 'English', native: 'English', flag: 'EN', dir: 'ltr' },
  fr: { name: 'Français', native: 'Français', flag: 'FR', dir: 'ltr' },
  tr: { name: 'Türkçe', native: 'Türkçe', flag: 'TR', dir: 'ltr' },
  ur: { name: 'اردو', native: 'اردو', flag: 'اُ', dir: 'rtl' },
  id: { name: 'Bahasa Indonesia', native: 'Bahasa', flag: 'ID', dir: 'ltr' },
  es: { name: 'Español', native: 'Español', flag: 'ES', dir: 'ltr' }
};

const CATS = [
  { id: 'study', icon: 'spark', c: '#2563eb', t: { ar: 'مهارات المذاكرة', en: 'Study skills', fr: 'Méthodes d’étude', tr: 'Çalışma becerileri' } },
  { id: 'lang', icon: 'globe', c: '#0d9488', t: { ar: 'اللغات', en: 'Languages', fr: 'Langues', tr: 'Diller' } },
  { id: 'science', icon: 'atom', c: '#7c3aed', t: { ar: 'العلوم', en: 'Science', fr: 'Sciences', tr: 'Bilim' } },
  { id: 'kids', icon: 'star', c: '#f97316', t: { ar: 'الأطفال', en: 'Kids', fr: 'Enfants', tr: 'Çocuklar' } },
  { id: 'talks', icon: 'mic', c: '#e11d48', t: { ar: 'البودكاست', en: 'Podcast', fr: 'Podcast', tr: 'Podcast' } }
];

const COURSES = [
  { id: 'c1', cat: 'study', photo: 'notes', teacher: { ar: 'أ. سارة عبد الحميد', en: 'Sara Abdelhamid', fr: 'Sara Abdelhamid' }, rating: 4.9, students: 3240,
    t: { ar: 'أساسيات المذاكرة الذكية', en: 'Smart Study Basics', fr: 'Les bases d’une étude efficace', tr: 'Akıllı Çalışmanın Temelleri' },
    d: { ar: 'كورس قصير يعلّمك تذاكر أقل وتفهم أكثر: الأسئلة قبل القراءة، التركيز القصير، والمراجعة على فترات.', en: 'A short course on studying less and understanding more: questions first, short focus sprints and spaced review.', fr: 'Un cours court pour étudier moins et comprendre plus : questions d’abord, concentration courte et révisions espacées.' } },
  { id: 'c2', cat: 'lang', photo: 'scrabble', teacher: { ar: 'أ. دانيال بروكس', en: 'Daniel Brooks', fr: 'Daniel Brooks' }, rating: 4.8, students: 5120,
    t: { ar: 'الإنجليزي من الصفر', en: 'English From Zero', fr: 'L’anglais de zéro', tr: 'Sıfırdan İngilizce' },
    d: { ar: 'استماع يومي، كلمات أساسية، وقراءة بهدف. دروس صوتية تحمّلها وتسمعها في أي مكان.', en: 'Daily listening, core words and purposeful reading. Audio lessons you can download and play anywhere.', fr: 'Écoute quotidienne, mots essentiels et lecture ciblée. Des leçons audio à télécharger.' } },
  { id: 'c3', cat: 'science', photo: 'lecture', teacher: { ar: 'د. كريم منصور', en: 'Dr. Karim Mansour', fr: 'Dr Karim Mansour' }, rating: 4.7, students: 2210,
    t: { ar: 'العلوم ببساطة', en: 'Science Made Simple', fr: 'La science en toute simplicité', tr: 'Kolay Bilim' },
    d: { ar: 'فيديوهات قصيرة بتشرح أسئلة العلوم اللي بنسألها كل يوم.', en: 'Short videos explaining the science questions we ask every day.', fr: 'Des vidéos courtes sur les questions scientifiques du quotidien.' } },
  { id: 'c4', cat: 'kids', photo: 'childRead', teacher: { ar: 'أ. منى فؤاد', en: 'Mona Fouad', fr: 'Mona Fouad' }, rating: 5.0, students: 1870,
    t: { ar: 'حكايات قبل النوم', en: 'Bedtime Stories', fr: 'Histoires du soir', tr: 'Uyku Masalları' },
    d: { ar: 'حكايات صوتية هادية للأطفال، تتحمّل وتشتغل من غير إنترنت.', en: 'Calm audio stories for children, downloadable for offline play.', fr: 'Des histoires audio apaisantes, disponibles hors ligne.' } },
  { id: 'c5', cat: 'talks', photo: 'podcast', teacher: { ar: 'فريق مِداد', en: 'Midad team', fr: 'Équipe Midad' }, rating: 4.8, students: 4300,
    t: { ar: 'بودكاست مِداد', en: 'Midad Podcast', fr: 'Le podcast Midad', tr: 'Midad Podcast' },
    d: { ar: 'حلقات أسبوعية عن التعلّم والعادات الناجحة.', en: 'Weekly episodes about learning and good habits.', fr: 'Des épisodes hebdomadaires sur l’apprentissage.' } }
];

// type: audio | video | yt | pdf
const ITEMS = [
  { id: 'a1', type: 'audio', course: 'c1', src: 'media/lesson-a.m4a', dur: 64, photo: 'curlyHead', size: 0.5,
    t: { ar: 'ابدأ بالسؤال قبل الإجابة', en: 'Ask before you read', fr: 'Posez la question avant de lire', tr: 'Okumadan önce sor' } },
  { id: 'a2', type: 'audio', course: 'c1', src: 'media/lesson-b.m4a', dur: 56, photo: 'headMac', size: 0.5,
    t: { ar: 'قاعدة الخمسة والعشرين دقيقة', en: 'The 25-minute rule', fr: 'La règle des 25 minutes', tr: '25 dakika kuralı' } },
  { id: 'v1', type: 'video', course: 'c1', src: 'media/lesson-video.mp4', poster: 'media/lesson-video.jpg', dur: 26, photo: 'whiteboard', size: 0.6,
    t: { ar: 'المراجعة على فترات (فيديو)', en: 'Spaced review (video)', fr: 'Révisions espacées (vidéo)', tr: 'Aralıklı tekrar (video)' } },
  { id: 'y1', type: 'yt', course: 'c1', yt: 'f2O6mQkFiiw', dur: 286,
    t: { ar: 'إزاي تتمرّن بفاعلية على أي حاجة', en: 'How to practice effectively', fr: 'Comment s’entraîner efficacement', tr: 'Etkili pratik nasıl yapılır' } },
  { id: 'p1', type: 'pdf', course: 'c1', book: 'book-ar', pages: 6, size: 0.5,
    t: { ar: 'دليل المذاكرة الذكية', en: 'Smart Study Guide', fr: 'Guide d’étude efficace', tr: 'Akıllı Çalışma Rehberi' } },

  { id: 'a3', type: 'audio', course: 'c2', src: 'media/lesson-b.m4a', dur: 56, photo: 'hoodie', size: 0.5,
    t: { ar: 'اسمع قبل ما تتكلم', en: 'Listen before you speak', fr: 'Écoutez avant de parler', tr: 'Konuşmadan önce dinle' } },
  { id: 'a4', type: 'audio', course: 'c2', src: 'media/lesson-a.m4a', dur: 64, photo: 'laptop', size: 0.5,
    t: { ar: 'أهم ١٠٠ كلمة', en: 'The 100 words that matter', fr: 'Les 100 mots essentiels', tr: 'En önemli 100 kelime' } },
  { id: 'y2', type: 'yt', course: 'c2', yt: 'MMmOLN5zBLY', dur: 324,
    t: { ar: 'فوايد المخ اللي بيتكلم لغتين', en: 'The benefits of a bilingual brain', fr: 'Les avantages d’un cerveau bilingue', tr: 'İki dilli beynin faydaları' } },
  { id: 'p2', type: 'pdf', course: 'c2', book: 'book-en', pages: 5, size: 0.5,
    t: { ar: 'تعلّم أي لغة أسرع', en: 'Learn Any Language Faster', fr: 'Apprendre une langue plus vite', tr: 'Her Dili Daha Hızlı Öğren' } },

  { id: 'y3', type: 'yt', course: 'c3', yt: 'dqONk48l5vY', dur: 291,
    t: { ar: 'إيه اللي يحصل لو ما نمتش؟', en: 'What would happen if you didn’t sleep?', fr: 'Et si vous ne dormiez pas ?', tr: 'Uyumasaydınız ne olurdu?' } },
  { id: 'y4', type: 'yt', course: 'c3', yt: '2tM1LFFxeKg', dur: 270,
    t: { ar: 'إزاي العضلات بتكبر؟', en: 'What makes muscles grow?', fr: 'Comment les muscles grossissent-ils ?', tr: 'Kaslar nasıl büyür?' } },
  { id: 'y5', type: 'yt', course: 'c3', yt: 'R0JKCYZ8hng', dur: 285,
    t: { ar: 'العزف على آلة موسيقية بيفيد مخّك إزاي', en: 'How playing an instrument benefits your brain', fr: 'Jouer d’un instrument et le cerveau', tr: 'Enstrüman çalmak beyne nasıl yarar' } },
  { id: 'v2', type: 'video', course: 'c3', src: 'media/lesson-video.mp4', poster: 'media/lesson-video.jpg', dur: 26, photo: 'apple', size: 0.6,
    t: { ar: 'منحنى النسيان', en: 'The forgetting curve', fr: 'La courbe de l’oubli', tr: 'Unutma eğrisi' } },

  { id: 'a5', type: 'audio', course: 'c4', src: 'media/lesson-a.m4a', dur: 64, photo: 'girlRead', size: 0.5,
    t: { ar: 'النجمة اللي ضاعت', en: 'The lost little star', fr: 'La petite étoile perdue', tr: 'Kayıp küçük yıldız' } },
  { id: 'a6', type: 'audio', course: 'c4', src: 'media/lesson-b.m4a', dur: 56, photo: 'mountainBook', size: 0.5,
    t: { ar: 'رحلة القمر', en: 'The moon’s journey', fr: 'Le voyage de la lune', tr: 'Ayın yolculuğu' } },

  { id: 'a7', type: 'audio', course: 'c5', src: 'media/lesson-b.m4a', dur: 56, photo: 'mic', size: 0.5,
    t: { ar: 'الحلقة ١٢: عادات المتفوقين', en: 'Ep. 12: Habits of top students', fr: 'Ép. 12 : Les habitudes des meilleurs', tr: 'Bölüm 12: Başarılıların alışkanlıkları' } },
  { id: 'a8', type: 'audio', course: 'c5', src: 'media/lesson-a.m4a', dur: 64, photo: 'headMic', size: 0.5,
    t: { ar: 'الحلقة ١١: إزاي تتغلب على التأجيل', en: 'Ep. 11: Beating procrastination', fr: 'Ép. 11 : Vaincre la procrastination', tr: 'Bölüm 11: Ertelemeyi yenmek' } },
  { id: 'y6', type: 'yt', course: 'c5', yt: 'p7HKvqRI_Bo', dur: 263,
    t: { ar: 'البورصة بتشتغل إزاي؟', en: 'How does the stock market work?', fr: 'Comment fonctionne la bourse ?', tr: 'Borsa nasıl çalışır?' } }
];

const BOOK_COVERS = { 'book-ar': 'bookFloat', 'book-en': 'openLot' };

const PICK_PHOTOS = ['notes', 'curlyHead', 'headMac', 'bookStack', 'whiteboard', 'mic', 'window', 'girlRead', 'study', 'shelves', 'readHold', 'boyWrite'];
