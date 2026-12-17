// Every string on the page, in the app's eleven languages.
//
// {app} is replaced with the app's name; any other {name} is filled in by
// app.js. In a title, the words between *stars* are painted in the brand
// gradient — keep the stars around the words carrying the promise.
// Ghost Mode, Recovered and "Saved to gallery" follow the app's own wording
// (lib/config/translate/*.dart), so the page and the app use the same words.

window.GUIDE_I18N = {
  guide_title: {
    en: 'Welcome to {app}', tr: "{app}'ye hoş geldin", de: 'Willkommen bei {app}', id: 'Selamat datang di {app}', es: 'Bienvenido a {app}', pt: 'Boas-vindas ao {app}',
    ar: 'مرحبًا بك في {app}', fr: 'Bienvenue sur {app}', ms: 'Selamat datang ke {app}', hi: '{app} में आपका स्वागत है', af: 'Welkom by {app}',
  },
  continue: {
    en: 'Continue', tr: 'Devam Et', de: 'Weiter', id: 'Lanjutkan', es: 'Continuar', pt: 'Continuar',
    ar: 'متابعة', fr: 'Continuer', ms: 'Teruskan', hi: 'जारी रखें', af: 'Gaan voort',
  },
  get_started: {
    en: 'Start for free', tr: 'Ücretsiz başla', de: 'Kostenlos starten', id: 'Mulai gratis', es: 'Empezar gratis', pt: 'Começar grátis',
    ar: 'ابدأ مجانًا', fr: 'Commencer gratuitement', ms: 'Mula percuma', hi: 'मुफ़्त में शुरू करें', af: 'Begin gratis',
  },

  // ── The pages ──
  ob_download_title: {
    en: '*Never lose* a Reel you love', tr: 'Sevdiğin Reels’leri *asla kaybetme*', de: 'Nie wieder ein Lieblings-Reel *verlieren*',
    id: '*Jangan pernah kehilangan* Reels favoritmu', es: '*Nunca pierdas* un Reel que te encanta', pt: '*Nunca perca* um Reel que você ama',
    ar: '*لا تفقد أبدًا* أي ريل تحبه', fr: '*Ne perds plus jamais* un Reel que tu aimes', ms: 'Reels kegemaran anda, *tak hilang lagi*',
    hi: 'पसंदीदा Reel *कभी न खोएं*', af: 'Jou gunsteling-Reels, *nooit weer verlore*',
  },
  ob_download_desc: {
    en: 'Reels, Stories and Posts — saved in HD.', tr: 'Reels, hikâyeler ve gönderiler — HD kaydedilir.', de: 'Reels, Storys und Beiträge – in HD gespeichert.',
    id: 'Reels, Story, dan Postingan — tersimpan dalam HD.', es: 'Reels, historias y publicaciones, guardados en HD.', pt: 'Reels, Stories e posts — salvos em HD.',
    ar: 'الريلز والقصص والمنشورات — تُحفظ بجودة HD.', fr: 'Reels, stories et publications, enregistrés en HD.', ms: 'Reels, Story dan Siaran — disimpan dalam HD.',
    hi: 'Reels, Stories और Posts — HD में सेव।', af: 'Reels, Stories en plasings — in HD gestoor.',
  },
  ob_ghost_title: {
    en: 'Watch stories. *Stay unseen.*', tr: 'Hikâyeleri izle. *Görünmeden.*', de: 'Storys ansehen. *Ungesehen.*',
    id: 'Lihat story. *Tanpa ketahuan.*', es: 'Mira historias. *Sin que te vean.*', pt: 'Veja stories. *Sem ser visto.*',
    ar: 'شاهد القصص. *دون أن يراك أحد.*', fr: 'Regarde les stories. *Sans être vu.*', ms: 'Tonton story. *Tanpa dilihat.*',
    hi: 'स्टोरी देखें। *बिना दिखे।*', af: 'Kyk stories. *Bly ongesien.*',
  },
  ob_ghost_desc: {
    en: 'Off their viewer list. No “Seen” in chats.', tr: 'İzleyen listesinde yoksun. Sohbette “Görüldü” yok.', de: 'Nicht in der Zuschauerliste. Kein „Gesehen“ im Chat.',
    id: 'Tak ada di daftar penonton. Tanpa “Dilihat” di chat.', es: 'Fuera de su lista de vistas. Sin “Visto” en los chats.', pt: 'Fora da lista de visualizações. Sem “Visto” nas conversas.',
    ar: 'خارج قائمة المشاهدين. بلا “تمت المشاهدة” في المحادثات.', fr: 'Absent de la liste des vues. Pas de « Vu » dans les discussions.', ms: 'Tiada dalam senarai penonton. Tiada “Dilihat” dalam sembang.',
    hi: 'व्यूअर लिस्ट से बाहर। चैट में “Seen” नहीं।', af: 'Nie op hul kykerslys nie. Geen “Gesien” in kletse nie.',
  },
  ob_unsent_title: {
    en: 'What did they *unsend*?', tr: 'Neyi *geri aldı*?', de: 'Was haben sie *zurückgezogen*?', id: 'Apa yang *mereka tarik*?',
    es: '¿Qué mensaje *anularon*?', pt: 'O que eles *cancelaram*?', ar: 'ما الذي *ألغوا إرساله*؟', fr: 'Qu’ont-ils *retiré* ?',
    ms: 'Apa yang *mereka tarik balik*?', hi: 'उन्होंने क्या *अनसेंड* किया?', af: 'Wat het hulle *teruggetrek*?',
  },
  ob_unsent_desc: {
    en: '{app} keeps a copy before it’s gone.', tr: '{app}, silinmeden önce bir kopyasını saklar.', de: '{app} behält eine Kopie, bevor sie weg ist.',
    id: '{app} menyimpan salinannya sebelum hilang.', es: '{app} guarda una copia antes de que desaparezca.', pt: 'O {app} guarda uma cópia antes que suma.',
    ar: 'يحتفظ {app} بنسخة قبل أن تختفي.', fr: '{app} en garde une copie avant qu’il disparaisse.', ms: '{app} menyimpan salinan sebelum ia hilang.',
    hi: '{app} मिटने से पहले एक कॉपी रख लेता है।', af: '{app} hou ’n kopie voor dit weg is.',
  },
  ob_studio_title: {
    en: 'Post stories that *stand out*', tr: '*Göz alıcı* hikâyeler paylaş', de: 'Poste Storys, die *auffallen*',
    id: 'Posting story yang *mencuri perhatian*', es: 'Publica historias que *destacan*', pt: 'Poste stories que *chamam atenção*',
    ar: 'انشر قصصًا *تلفت الأنظار*', fr: 'Publie des stories qui *se démarquent*', ms: 'Siarkan story yang *menonjol*',
    hi: 'ऐसी Stories पोस्ट करें जो *सबसे अलग दिखें*', af: 'Plaas stories wat *uitstaan*',
  },
  ob_studio_desc: {
    en: 'Templates and AI captions, in seconds.', tr: 'Şablonlar ve yapay zekâ açıklamaları, saniyeler içinde.', de: 'Vorlagen und KI-Captions – in Sekunden.',
    id: 'Template dan caption AI, dalam hitungan detik.', es: 'Plantillas y textos con IA, en segundos.', pt: 'Modelos e legendas com IA, em segundos.',
    ar: 'قوالب وتعليقات بالذكاء الاصطناعي، في ثوانٍ.', fr: 'Modèles et légendes IA, en quelques secondes.', ms: 'Templat dan kapsyen AI, dalam beberapa saat.',
    hi: 'टेम्पलेट और AI कैप्शन, सेकंडों में।', af: 'Sjablone en KI-byskrifte, in sekondes.',
  },
  ob_templates_title: {
    en: 'Stories that *stand out*', tr: '*Göz alıcı* hikâyeler', de: 'Storys, die *auffallen*', id: 'Story yang *menonjol*',
    es: 'Historias que *destacan*', pt: 'Stories que *se destacam*', ar: 'قصص *لافتة للنظر*', fr: 'Des stories qui *se démarquent*',
    ms: 'Story yang *menyerlah*', hi: 'Stories जो *सबसे अलग* दिखें', af: 'Stories wat *uitstaan*',
  },
  ob_templates_desc: {
    en: 'Pick a template, add your photos and share.', tr: 'Bir şablon seç, fotoğraflarını ekle ve paylaş.', de: 'Wähle eine Vorlage, füge deine Fotos hinzu und teile sie.',
    id: 'Pilih template, tambahkan fotomu, lalu bagikan.', es: 'Elige una plantilla, añade tus fotos y comparte.', pt: 'Escolha um modelo, adicione suas fotos e compartilhe.',
    ar: 'اختر قالبًا وأضف صورك وشارك.', fr: 'Choisis un modèle, ajoute tes photos et partage.', ms: 'Pilih templat, tambah foto anda dan kongsi.',
    hi: 'टेम्पलेट चुनें, अपनी फ़ोटो जोड़ें और शेयर करें।', af: 'Kies ’n sjabloon, voeg jou foto’s by en deel.',
  },
  ob_captions_title: {
    en: 'Captions written *for you*', tr: 'Açıklamalar *senin için* yazılsın', de: 'Captions, *für dich* geschrieben', id: 'Caption ditulis *untukmu*',
    es: 'Textos escritos *para ti*', pt: 'Legendas escritas *para você*', ar: 'تعليقات مكتوبة *من أجلك*', fr: 'Des légendes écrites *pour toi*',
    ms: 'Kapsyen ditulis *untuk anda*', hi: 'कैप्शन *आपके लिए* लिखे गए', af: 'Byskrifte *vir jou* geskryf',
  },
  ob_captions_desc: {
    en: 'Get a caption and hashtags made from your photo.', tr: 'Fotoğrafından açıklama ve hashtag’ler al.', de: 'Erhalte eine Caption und Hashtags passend zu deinem Foto.',
    id: 'Dapatkan caption dan hashtag dari fotomu.', es: 'Obtén un texto y hashtags creados a partir de tu foto.', pt: 'Receba uma legenda e hashtags feitas a partir da sua foto.',
    ar: 'احصل على تعليق وهاشتاغات مستوحاة من صورتك.', fr: 'Obtiens une légende et des hashtags créés à partir de ta photo.', ms: 'Dapatkan kapsyen dan hashtag daripada foto anda.',
    hi: 'अपनी फ़ोटो से कैप्शन और हैशटैग पाएं।', af: 'Kry ’n byskrif en hutsmerke uit jou foto.',
  },
  ob_editor_title: {
    en: 'Edit videos *in seconds*', tr: 'Videoları *saniyeler içinde* düzenle', de: 'Videos *in Sekunden* bearbeiten', id: 'Edit video *dalam hitungan detik*',
    es: 'Edita videos *en segundos*', pt: 'Edite vídeos *em segundos*', ar: 'عدّل الفيديوهات *في ثوانٍ*', fr: 'Monte tes vidéos *en quelques secondes*',
    ms: 'Sunting video *dalam beberapa saat*', hi: 'वीडियो *सेकंडों में* एडिट करें', af: 'Redigeer video’s *in sekondes*',
  },
  ob_editor_desc: {
    en: 'Trim, add filters and music in a few taps.', tr: 'Birkaç dokunuşla kırp, filtre ve müzik ekle.', de: 'Schneiden, Filter und Musik hinzufügen – mit wenigen Tipps.',
    id: 'Potong, tambahkan filter dan musik dengan beberapa ketukan.', es: 'Recorta, añade filtros y música en pocos toques.', pt: 'Corte, adicione filtros e música em poucos toques.',
    ar: 'قصّ وأضف الفلاتر والموسيقى ببضع لمسات.', fr: 'Coupe, ajoute des filtres et de la musique en quelques touches.', ms: 'Potong, tambah penapis dan muzik dengan beberapa ketikan.',
    hi: 'कुछ ही टैप में ट्रिम करें, फ़िल्टर और म्यूज़िक जोड़ें।', af: 'Knip, voeg filters en musiek by met ’n paar tikke.',
  },

  // ── Inside the scenes ──
  s_saved: {
    en: 'Saved to gallery', tr: 'Galeriye kaydedildi', de: 'In Galerie gespeichert', id: 'Disimpan ke galeri', es: 'Guardado en la galería', pt: 'Salvo na galeria',
    ar: 'تم الحفظ في المعرض', fr: 'Enregistré dans la galerie', ms: 'Disimpan ke galeri', hi: 'गैलरी में सहेजा गया', af: 'Gestoor na galery',
  },
  s_ghost: {
    en: 'Ghost Mode', tr: 'Hayalet Modu', de: 'Geistermodus', id: 'Mode Hantu', es: 'Modo fantasma', pt: 'Modo fantasma',
    ar: 'وضع الشبح', fr: 'Mode fantôme', ms: 'Mod Hantu', hi: 'घोस्ट मोड', af: 'Spookmodus',
  },
  s_on: { en: 'On', tr: 'Açık', de: 'An', id: 'Aktif', es: 'Activado', pt: 'Ativado', ar: 'مفعّل', fr: 'Activé', ms: 'Hidup', hi: 'चालू', af: 'Aan' },
  s_off: { en: 'Off', tr: 'Kapalı', de: 'Aus', id: 'Nonaktif', es: 'Desactivado', pt: 'Desativado', ar: 'متوقف', fr: 'Désactivé', ms: 'Mati', hi: 'बंद', af: 'Af' },
  s_not_viewer: {
    en: 'Not in their viewers', tr: 'İzleyenlerde yoksun', de: 'Nicht bei den Zuschauern',
    id: 'Tak ada di penonton', es: 'No sales en sus vistas', pt: 'Fora das visualizações',
    ar: 'لست بين المشاهدين', fr: 'Absent des vues', ms: 'Tiada dalam penonton',
    hi: 'व्यूअर्स में नहीं', af: 'Nie onder kykers nie',
  },
  s_reply: {
    en: 'Send message', tr: 'Mesaj gönder', de: 'Nachricht senden',
    id: 'Kirim pesan', es: 'Enviar mensaje', pt: 'Enviar mensagem',
    ar: 'إرسال رسالة', fr: 'Envoyer un message', ms: 'Hantar mesej',
    hi: 'मैसेज भेजें', af: 'Stuur boodskap',
  },
  s_active: { en: 'Active now', tr: 'Şu an aktif', de: 'Jetzt aktiv', id: 'Aktif sekarang', es: 'Activa ahora', pt: 'Online agora', ar: 'نشطة الآن', fr: 'En ligne', ms: 'Aktif sekarang', hi: 'अभी एक्टिव', af: 'Nou aktief' },
  s_msg1: {
    en: 'Did you see my story?', tr: 'Hikâyemi gördün mü?', de: 'Hast du meine Story gesehen?', id: 'Udah lihat story aku?', es: '¿Viste mi historia?', pt: 'Viu meu story?',
    ar: 'هل شاهدت قصتي؟', fr: 'Tu as vu ma story ?', ms: 'Dah tengok story saya?', hi: 'मेरी स्टोरी देखी?', af: 'Het jy my storie gesien?',
  },
  s_msg2: {
    en: 'Okay, I have to tell you something…', tr: 'Tamam, sana bir şey söylemem lazım…', de: 'Okay, ich muss dir was sagen…', id: 'Oke, aku harus bilang sesuatu…',
    es: 'Vale, tengo que contarte algo…', pt: 'Tá, preciso te contar uma coisa…', ar: 'حسنًا، يجب أن أخبرك بشيء…', fr: 'Bon, je dois te dire un truc…',
    ms: 'Okey, saya kena beritahu sesuatu…', hi: 'अच्छा, तुम्हें कुछ बताना है…', af: 'Okay, ek moet jou iets vertel…',
  },
  s_unsent: {
    en: '{name} unsent a message', tr: '{name} bir mesajı geri aldı', de: '{name} hat eine Nachricht zurückgezogen', id: '{name} menarik pesan',
    es: '{name} anuló el envío de un mensaje', pt: '{name} cancelou o envio de uma mensagem', ar: 'ألغى {name} إرسال رسالة', fr: '{name} a retiré un message',
    ms: '{name} menarik balik mesej', hi: '{name} ने एक मैसेज अनसेंड किया', af: '{name} het ’n boodskap teruggetrek',
  },
  s_recovered: {
    en: 'Recovered', tr: 'Kurtarıldı', de: 'Gerettet', id: 'Dipulihkan', es: 'Recuperado', pt: 'Recuperada',
    ar: 'تمت الاستعادة', fr: 'Récupéré', ms: 'Dipulihkan', hi: 'रिकवर किया गया', af: 'Herstel',
  },
  s_ai_caption: {
    en: 'AI caption', tr: 'Yapay zekâ açıklaması', de: 'KI-Caption', id: 'Caption AI', es: 'Texto con IA', pt: 'Legenda com IA',
    ar: 'تعليق بالذكاء الاصطناعي', fr: 'Légende IA', ms: 'Kapsyen AI', hi: 'AI कैप्शन', af: 'KI-byskrif',
  },
  s_caption: {
    en: 'Chasing sunsets and slow evenings.', tr: 'Gün batımları ve sakin akşamlar peşinde.', de: 'Sonnenuntergängen und ruhigen Abenden hinterher.',
    id: 'Mengejar senja dan malam yang tenang.', es: 'Persiguiendo atardeceres y tardes tranquilas.', pt: 'Atrás de pores do sol e fins de tarde tranquilos.',
    ar: 'نطارد الغروب والأمسيات الهادئة.', fr: 'À la poursuite des couchers de soleil et des soirées tranquilles.', ms: 'Mengejar matahari terbenam dan petang yang tenang.',
    hi: 'ढलती शामों और सुकून भरे पलों की तलाश में।', af: 'Op soek na sonsondergange en stil aande.',
  },
  s_canvas: {
    en: 'Golden hour', tr: 'Altın saat', de: 'Goldene Stunde', id: 'Golden hour', es: 'Hora dorada', pt: 'Hora dourada',
    ar: 'الساعة الذهبية', fr: 'Heure dorée', ms: 'Waktu keemasan', hi: 'गोल्डन आवर', af: 'Goue uur',
  },
  s_trim: { en: 'Trim', tr: 'Kırp', de: 'Kürzen', id: 'Potong', es: 'Recortar', pt: 'Cortar', ar: 'قصّ', fr: 'Couper', ms: 'Potong', hi: 'ट्रिम', af: 'Knip' },
  s_filters: { en: 'Filters', tr: 'Filtreler', de: 'Filter', id: 'Filter', es: 'Filtros', pt: 'Filtros', ar: 'فلاتر', fr: 'Filtres', ms: 'Penapis', hi: 'फ़िल्टर', af: 'Filters' },
  s_music: { en: 'Music', tr: 'Müzik', de: 'Musik', id: 'Musik', es: 'Música', pt: 'Música', ar: 'موسيقى', fr: 'Musique', ms: 'Muzik', hi: 'म्यूज़िक', af: 'Musiek' },

  // ── The promises ── Keep every one true of the app.
  p_local: {
    en: 'Your saves stay on your phone', tr: 'Kaydettiklerin telefonunda kalır', de: 'Deine Downloads bleiben auf deinem Handy', id: 'Simpananmu tetap di ponselmu',
    es: 'Lo que guardas se queda en tu teléfono', pt: 'O que você salva fica no seu celular', ar: 'ما تحفظه يبقى على هاتفك', fr: 'Tes enregistrements restent sur ton téléphone',
    ms: 'Simpanan anda kekal di telefon anda', hi: 'आपकी सेव की गई चीज़ें आपके फ़ोन में ही रहती हैं', af: 'Wat jy stoor, bly op jou foon',
  },
  p_drafts: {
    en: 'Your drafts stay on your phone', tr: 'Taslakların telefonunda kalır', de: 'Deine Entwürfe bleiben auf deinem Handy', id: 'Drafmu tetap di ponselmu',
    es: 'Tus borradores se quedan en tu teléfono', pt: 'Seus rascunhos ficam no seu celular', ar: 'مسوداتك تبقى على هاتفك', fr: 'Tes brouillons restent sur ton téléphone',
    ms: 'Draf anda kekal di telefon anda', hi: 'आपके ड्राफ़्ट आपके फ़ोन में ही रहते हैं', af: 'Jou konsepte bly op jou foon',
  },

  // ── Under the button ──
  f_disclaimer: {
    en: '{app} is an independent app, not affiliated with Instagram.', tr: '{app} bağımsız bir uygulamadır, Instagram ile bağlantılı değildir.',
    de: '{app} ist eine unabhängige App und nicht mit Instagram verbunden.', id: '{app} adalah aplikasi independen, tidak berafiliasi dengan Instagram.',
    es: '{app} es una app independiente, sin relación con Instagram.', pt: 'O {app} é um app independente, sem vínculo com o Instagram.',
    ar: '{app} تطبيق مستقل وغير تابع لـ Instagram.', fr: '{app} est une app indépendante, non affiliée à Instagram.',
    ms: '{app} ialah aplikasi bebas, tidak bergabung dengan Instagram.', hi: '{app} एक स्वतंत्र ऐप है, Instagram से संबद्ध नहीं है।',
    af: '{app} is ’n onafhanklike app, nie verbonde aan Instagram nie.',
  },
  f_pay: {
    en: 'Secure payments through {store}', tr: '{store} üzerinden güvenli ödeme', de: 'Sichere Zahlung über {store}', id: 'Pembayaran aman melalui {store}',
    es: 'Pagos seguros a través de {store}', pt: 'Pagamentos seguros pela {store}', ar: 'دفع آمن عبر {store}', fr: 'Paiement sécurisé via {store}',
    ms: 'Pembayaran selamat melalui {store}', hi: '{store} के ज़रिए सुरक्षित भुगतान', af: 'Veilige betalings deur {store}',
  },
};
