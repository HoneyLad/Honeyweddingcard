export type InviteLang = 'en' | 'gu';

export interface RoyalCeremony {
  id: string;
  dayGroup: 1 | 2;
  titleEn: string;
  titleGu: string;
  dateEn: string;
  dateGu: string;
  timeEn: string;
  timeGu: string;
  hostsEn: string[];
  hostsGu: string[];
  venueEn: string;
  venueGu: string;
  imageSrc: string;
  mapsUrl: string;
}

export interface ElderPair {
  leftGu: string;
  rightGu: string;
  leftEn: string;
  rightEn: string;
}

export const KANKOTRI_DATA = {
  invocationsGu: '॥ ઓમ સાંઈ ॥   •   ॥ શ્રી ગણેશાય નમઃ ॥   •   ॥ જય અંબે માં ॥',
  invocationsEn: 'Om Sai   •   Shree Ganeshay Namah   •   Jai Ambe Maa',
  shlokaGu:
    'રિધ્ધિ, સિધ્ધિ સહિત પધારજો, ગૌરીનંદન ગણેશ, સહકુટુંબ પધારજો બ્રહ્મા, વિષ્ણુ, મહેશ ॥',
  shlokaEn:
    'May Lord Ganesha grace our home with Riddhi & Siddhi, and may Brahma, Vishnu, and Mahesh bless this sacred union.',
  gate: {
    mantra: '॥ શ્રી ગણેશાય નમઃ ॥',
    shlokLinesGu: [
      'વેળા મિલનની આવી છે વેળા કીધા મહેમાનોના તેડાં રે..,',
      'જાન જોડીને આવ્યા રે રાજા રાણી રૂપાળાને લેવા રે..',
    ],
    shlokLinesEn: [
      'The auspicious hour of union has arrived; beloved guests are warmly invited,',
      'With joyous hearts we gather to celebrate the sacred bond of bride and groom.',
    ],
    ctaEn: 'Tap to Open',
    ctaGu: 'નિમંત્રણ ખોલો',
    audioHintGu: '♪ મધુર લગ્ન સંગીત સાથે',
    audioHintEn: '♪ With Wedding Music',
  },
  couple: {
    brideEn: 'Honey',
    groomEn: 'Raj',
    brideGu: 'ચિ. હની',
    groomGu: 'ચિ. રાજ',
    sangGu: 'સંગ',
    brideParentsEn: 'Daughter of Late Smt. Hemlataben & Shri Piyushbhai Balubhai Lad',
    brideParentsGu: 'સ્વ. હેમલતાબેન તથા શ્રી પિયુષભાઈ બાલુભાઈ લાડની સુપુત્રી',
    groomParentsEn: 'Son of Smt. Parvatiben & Shri Kantibhai Somabhai Mistri (Jahangirpura)',
    groomParentsGu:
      'જહાંગીરપુરા નિવાસી અ.સૌ. પાર્વતીબેન તથા શ્રી કાંતિભાઈ સોમાભાઈ મિસ્ત્રીના સુપુત્ર',
    inviteLineEn:
      'Together with our families, we joyfully invite you to celebrate the beginning of our forever story.',
    inviteLineGu:
      'ના હાથે સેંથામાં સિંદુર પુરી પારકાને પોતાના કરવા સંવત ૨૦૮૩ના મહા વદ બીજને સોમવાર તા. ૨૨-૨-૨૦૨૭ ના રોજ શુભ લગ્ન નિર્ધારેલ છે.',
  },
  weddingDate: {
    day: '22',
    month: 'February',
    year: '2027',
    fullEn: 'Monday, 22 February 2027 · Vikram Samvat 2083',
    fullGu: 'સોમવાર, તા. ૨૨-૨-૨૦૨૭ · સંવત ૨૦૮૩ મહા વદ બીજ',
    targetYear: 2027,
    targetMonthIndex: 1,
    targetDay: 22,
  },
  nimantrak: {
    titleEn: 'With Warm Regards — Hosts',
    titleGu: '॥ :: નિમંત્રક :: ॥',
    namesGu: [
      'શ્રી બાલુભાઈ નાથુભાઈ લાડ',
      'સ્વ. પાર્વતીબેન બાલુભાઈ લાડ',
      'શ્રી પિયુષભાઈ બાલુભાઈ લાડ',
      'સ્વ. હેમલતાબેન પિયુષભાઈ લાડ',
    ],
    namesEn: [
      'Shri Balubhai Nathubhai Lad',
      'Late Smt. Parvatiben Balubhai Lad',
      'Shri Piyushbhai Balubhai Lad',
      'Late Smt. Hemlataben Piyushbhai Lad',
    ],
  },
  snehadhin: {
    titleEn: 'Soliciting Your Presence — Lad Parivar',
    titleGu: '॥ :: લિ. સ્નેહાધિન :: ॥',
    pairs: [
      {
        leftGu: 'સ્વ. નાથુભાઈ દલપતભાઈ લાડ',
        rightGu: 'સ્વ. મણીબેન નાથુભાઈ લાડ',
        leftEn: 'Late Shri Nathubhai Dalpatbhai Lad',
        rightEn: 'Late Smt. Maniben Nathubhai Lad',
      },
      {
        leftGu: 'સ્વ. રામુભાઈ નાથુભાઈ લાડ',
        rightGu: 'સ્વ. જમનાબેન રામુભાઈ લાડ',
        leftEn: 'Late Shri Ramubhai Nathubhai Lad',
        rightEn: 'Late Smt. Jamnaben Ramubhai Lad',
      },
      {
        leftGu: 'શ્રી બાલુભાઈ નાથુભાઈ લાડ',
        rightGu: 'સ્વ. પાર્વતીબેન બાલુભાઈ લાડ',
        leftEn: 'Shri Balubhai Nathubhai Lad',
        rightEn: 'Late Smt. Parvatiben Balubhai Lad',
      },
      {
        leftGu: 'શ્રી પિયુષભાઈ બાલુભાઈ લાડ',
        rightGu: 'સ્વ. હેમલતાબેન પિયુષભાઈ લાડ',
        leftEn: 'Shri Piyushbhai Balubhai Lad',
        rightEn: 'Late Smt. Hemlataben Piyushbhai Lad',
      },
      {
        leftGu: 'શ્રી હિતેશભાઈ બાલુભાઈ લાડ',
        rightGu: 'અ.સૌ. હેતલબેન હિતેશભાઈ લાડ',
        leftEn: 'Shri Hiteshbhai Balubhai Lad',
        rightEn: 'Smt. Hetalben Hiteshbhai Lad',
      },
      {
        leftGu: 'શ્રી ધનસુખભાઈ રામુભાઈ લાડ',
        rightGu: 'અ.સૌ. નયનાબેન ધનસુખભાઈ લાડ',
        leftEn: 'Shri Dhansukhbhai Ramubhai Lad',
        rightEn: 'Smt. Nayanaben Dhansukhbhai Lad',
      },
      {
        leftGu: 'શ્રી રાજેશભાઈ રામુભાઈ લાડ',
        rightGu: 'અ.સૌ. નિમિષાબેન રાજેશભાઈ લાડ',
        leftEn: 'Shri Rajeshbhai Ramubhai Lad',
        rightEn: 'Smt. Nimishaben Rajeshbhai Lad',
      },
      {
        leftGu: 'સ્વ. કેશવભાઈ રતનજીભાઈ લાડ',
        rightGu: 'ગં.સ્વ. મણીબેન કેશવભાઈ લાડ',
        leftEn: 'Late Shri Keshavbhai Ratanjibhai Lad',
        rightEn: 'Smt. Maniben Keshavbhai Lad',
      },
      {
        leftGu: 'સ્વ. ચંદ્રકાંતભાઈ રતનજીભાઈ લાડ',
        rightGu: 'ગં.સ્વ. વિજયાબેન ચંદ્રકાંતભાઈ લાડ',
        leftEn: 'Late Shri Chandrakantbhai Ratanjibhai Lad',
        rightEn: 'Smt. Vijayaben Chandrakantbhai Lad',
      },
      {
        leftGu: 'શ્રી કાંતિભાઈ ઈશ્વરભાઈ લાડ',
        rightGu: 'અ.સૌ. રેખાબેન કાંતિભાઈ લાડ',
        leftEn: 'Shri Kantibhai Ishwarbhai Lad',
        rightEn: 'Smt. Rekhaben Kantibhai Lad',
      },
      {
        leftGu: 'શ્રી વિનોદભાઈ ઈશ્વરભાઈ લાડ',
        rightGu: 'અ.સૌ. પુષ્પાબેન વિનોદભાઈ લાડ',
        leftEn: 'Shri Vinodbhai Ishwarbhai Lad',
        rightEn: 'Smt. Pushpaben Vinodbhai Lad',
      },
      {
        leftGu: 'શ્રી મહેશભાઈ ગોવિંદભાઈ લાડ',
        rightGu: 'અ.સૌ. ભારતીબેન મહેશભાઈ લાડ',
        leftEn: 'Shri Maheshbhai Govindbhai Lad',
        rightEn: 'Smt. Bhartiben Maheshbhai Lad',
      },
    ] as ElderPair[],
  },
  mosalPaksh: {
    titleEn: 'Mosal Paksh (Maternal Family)',
    titleGu: 'મોસાળ પક્ષ',
    membersGu: [
      'સ્વ. ચીમનભાઈ વલ્લભભાઈ લાડ',
      'ગં.સ્વ. મનુબેન ચીમનભાઈ લાડ',
      'શ્રી નિકેશકુમાર ચીમનભાઈ લાડ',
      'અ.સૌ. શિલ્પાબેન નિકેશકુમાર લાડ',
    ],
    membersEn: [
      'Late Shri Chimanbhai Vallabhbhai Lad',
      'Smt. Manuben Chimanbhai Lad',
      'Shri Nikeshkumar Chimanbhai Lad',
      'Smt. Shilpaben Nikeshkumar Lad',
    ],
  },
  mithoTahuko: {
    titleEn: 'A Sweet Note From the Little Ones',
    titleGu: 'મીઠો ટહુકો',
    verseGu:
      'પત્રિકા લેજો સંભાળીને, જો જો પડી ના જાય, ધીરે ધીરે વાંચજો, લીટી ભુલાય ના જાય, લગ્ન છે અમારા ફોઈ/માસી/દીદીના, જો... જો... આવવાનું ભુલાય ના જાય.',
    verseEn:
      'Hold this invitation close and read every line with care — it is our beloved Foi, Masi & Didi’s wedding, so please don’t forget to be there!',
    kidsGu: 'રાજવી  •  ફ્રેયા  •  ક્રેયા  •  પ્રવ્યા  •  સુયશ  •  અથર્વ',
    kidsEn: 'Rajvi  •  Freya  •  Kreya  •  Pravya  •  Suyash  •  Atharva',
  },
  parentsPoem: {
    titleGu: 'મમ્મી-પપ્પા',
    titleEn: 'A Letter From Mom & Dad',
    linesGu: [
      'જન્મી હતી જ્યારે તે મારા ઘરમાં, મારી એક મોટી ઈચ્છા પુરી થઈ ગઈ, ઈચ્છાઓ ઘણી બાકી હતી તેના માટે,',
      'પણ જોત જોતામાં દીકરી મોટી થઈ ગઈ, બાળપણ તેનું વીતતું ગયું, અને તે કોલેજ જવા જેવી થઈ ગઈ,',
      'ક્યારે સરકી ગયો સમય હાથમાંથી, ખબર ના પડી કે દીકરી મોટી થઈ ગઈ, વિશ્વાસ છે જ્યારે કહીશ વેવાઈને,',
      'મારી દીકરી તમારા ઘરની શોભા થઈ ગઈ, વેવાઈ હસતા કહેશે, કે તે ફક્ત શોભા નથી પણ મારા ઘરની',
      'હવે દીકરી થઈ ગઈ, નહિ છોડતા આ મોકો તમે, જો દીકરી તમારી હજુ કોઈની નથી થઈ ગઈ,',
      'વિતાવજો સમય સાથે, નહીં તો ખબર નહિ પડે કે ક્યારે દીકરી મોટી થઈ ગઈ....',
    ],
    linesEn: [
      'The day she was born in our home, one of life’s greatest wishes came true;',
      'Before we knew it, her childhood flew by and she grew into a graceful young woman.',
      'When we gently tell her new family that our daughter now adorns their home,',
      'They smile back and say she is not just an adornment, she is now our very own daughter.',
      'Cherish every moment together with love and joy, for time passes in the blink of an eye.',
    ],
  },
  ceremonies: [
    {
      id: 'ganesh-sthapana',
      dayGroup: 1,
      titleEn: 'Ganesh Sthapana',
      titleGu: 'ગણેશ સ્થાપના',
      dateEn: 'Sun, 21 Feb 2027',
      dateGu: 'રવિવાર, તા. ૨૧-૨-૨૦૨૭',
      timeEn: '8:30 AM',
      timeGu: 'સવારે ૮.૩૦ કલાકે',
      hostsEn: ['Chintan D. Lad · Minal K. Lad', 'Rudra R. Lad'],
      hostsGu: ['ચિંતન ડી. લાડ - મિનલ કે. લાડ', 'રુદ્ર આર. લાડ'],
      venueEn: '58, Patel Faliyu, Dindoli Gam, Surat',
      venueGu: '૫૮, પટેલ ફળિયું, ડીંડોલી ગામ, સુરત',
      imageSrc: '/assets/royal/ceremony-ganesh.jpg',
      mapsUrl:
        'https://www.google.com/maps/search/?api=1&query=58+Patel+Faliyu+Dindoli+Gam+Surat+Gujarat+India',
    },
    {
      id: 'mandap-muhurat',
      dayGroup: 1,
      titleEn: 'Mandap Muhurat',
      titleGu: 'મંડપ મુહુર્ત',
      dateEn: 'Sun, 21 Feb 2027',
      dateGu: 'રવિવાર, તા. ૨૧-૨-૨૦૨૭',
      timeEn: '9:30 AM',
      timeGu: 'સવારે ૯.૩૦ કલાકે',
      hostsEn: ['Satishkumar I. Lad', 'Hinaben S. Lad'],
      hostsGu: ['સતિષકુમાર આઈ. લાડ', 'હિનાબેન એસ. લાડ'],
      venueEn: '58, Patel Faliyu, Dindoli Gam, Surat',
      venueGu: '૫૮, પટેલ ફળિયું, ડીંડોલી ગામ, સુરત',
      imageSrc: '/assets/royal/ceremony-mandap.jpg',
      mapsUrl:
        'https://www.google.com/maps/search/?api=1&query=58+Patel+Faliyu+Dindoli+Gam+Surat+Gujarat+India',
    },
    {
      id: 'raas-garba',
      dayGroup: 1,
      titleEn: 'Raas Garba',
      titleGu: 'રાસ ગરબા',
      dateEn: 'Sun, 21 Feb 2027',
      dateGu: 'રવિવાર, તા. ૨૧-૨-૨૦૨૭',
      timeEn: '9:00 PM',
      timeGu: 'રાત્રે ૯.૦૦ કલાકે',
      hostsEn: ['Mayur A. Lad', 'Suchi M. Lad'],
      hostsGu: ['મયુર એ. લાડ', 'સુચિ એમ. લાડ'],
      venueEn: '58, Patel Faliyu, Dindoli Gam, Surat',
      venueGu: '૫૮, પટેલ ફળિયું, ડીંડોલી ગામ, સુરત',
      imageSrc: '/assets/royal/ceremony-garba.jpg',
      mapsUrl:
        'https://www.google.com/maps/search/?api=1&query=58+Patel+Faliyu+Dindoli+Gam+Surat+Gujarat+India',
    },
    {
      id: 'grahshanti',
      dayGroup: 2,
      titleEn: 'Grahshanti',
      titleGu: 'ગ્રહશાંતિ',
      dateEn: 'Mon, 22 Feb 2027',
      dateGu: 'સોમવાર, તા. ૨૨-૨-૨૦૨૭',
      timeEn: '2:00 PM',
      timeGu: 'બપોરે ૨.૦૦ કલાકે',
      hostsEn: ['Smit P. Lad · Deep H. Lad', 'Preet H. Lad'],
      hostsGu: ['સ્મિત પી. લાડ - દીપ એચ. લાડ', 'પ્રીત એચ. લાડ'],
      venueEn: '58, Patel Faliyu, Dindoli Gam, Surat',
      venueGu: '૫૮, પટેલ ફળિયું, ડીંડોલી ગામ, સુરત',
      imageSrc: '/assets/royal/ceremony-grahshanti.jpg',
      mapsUrl:
        'https://www.google.com/maps/search/?api=1&query=58+Patel+Faliyu+Dindoli+Gam+Surat+Gujarat+India',
    },
    {
      id: 'bhojan-samarambh',
      dayGroup: 2,
      titleEn: 'Bhojan Samarambh',
      titleGu: 'ભોજન સમારંભ',
      dateEn: 'Mon, 22 Feb 2027',
      dateGu: 'સોમવાર, તા. ૨૨-૨-૨૦૨૭',
      timeEn: '5:00 PM',
      timeGu: 'સાંજે ૫.૦૦ કલાકે',
      hostsEn: ['Vaibhav S. Lad', 'Nisha V. Lad'],
      hostsGu: ['વૈભવ એસ. લાડ', 'નિશા વી. લાડ'],
      venueEn: '58, Patel Faliyu, Dindoli Gam, Surat',
      venueGu: '૫૮, પટેલ ફળિયું, ડીંડોલી ગામ, સુરત',
      imageSrc: '/assets/royal/ceremony-bhojan.jpg',
      mapsUrl:
        'https://www.google.com/maps/search/?api=1&query=58+Patel+Faliyu+Dindoli+Gam+Surat+Gujarat+India',
    },
    {
      id: 'hast-melap',
      dayGroup: 2,
      titleEn: 'Hast Melap',
      titleGu: 'હસ્ત મેળાપ',
      dateEn: 'Mon, 22 Feb 2027',
      dateGu: 'સોમવાર, તા. ૨૨-૨-૨૦૨૭',
      timeEn: '6:00 PM',
      timeGu: 'સાંજે ૬.૦૦ કલાકે',
      hostsEn: ['Akshay M. Lad', 'Feny A. Lad'],
      hostsGu: ['અક્ષય એમ. લાડ', 'ફેની એ. લાડ'],
      venueEn: '58, Patel Faliyu, Dindoli Gam, Surat',
      venueGu: '૫૮, પટેલ ફળિયું, ડીંડોલી ગામ, સુરત',
      imageSrc: '/assets/royal/ceremony-hastmelap.jpg',
      mapsUrl:
        'https://www.google.com/maps/search/?api=1&query=58+Patel+Faliyu+Dindoli+Gam+Surat+Gujarat+India',
    },
  ] as RoyalCeremony[],
  storyFrames: {
    leftImage: '/assets/images/gallery-011.jpg',
    leftCaptionEn: 'How it started',
    leftCaptionGu: 'પ્રેમની શરૂઆત',
    centerQuoteEn:
      'Our story began with a beautiful coincidence at a family celebration. Through four wonderful years of togetherness, we chose each other every day — two hearts, one love, two families, one beautiful beginning.',
    centerQuoteGu:
      'એક પારિવારિક પ્રસંગથી શરૂ થયેલી અમારી સુંદર મુલાકાત, ચાર વર્ષના વિશ્વાસ અને પ્રેમ પછી હવે પરિવારના આશીર્વાદ સાથે જીવનભરના સાથમાં ફેરવાઈ રહી છે.',
    rightImage: '/assets/images/gallery-010.jpg',
    rightCaptionEn: 'Together forever',
    rightCaptionGu: 'જીવનભરનો સાથ',
    extraGallery: [
      {
        src: '/assets/images/gallery-011.jpg',
        caption: '011 — Together',
      },
      {
        src: '/assets/images/gallery-010.jpg',
        caption: '010 — With love',
      },
      {
        src: '/assets/images/eng-234a1595.jpg',
        caption: 'Raj & Honey — Joyful Moments',
      },
      {
        src: '/assets/images/eng-234a1517.jpg',
        caption: 'Raj & Honey — Effortlessly Together',
      },
      {
        src: '/assets/images/eng-234a1642.jpg',
        caption: 'Raj & Honey — Close to the Heart',
      },
      {
        src: '/assets/images/eng-234a1505.jpg',
        caption: 'Raj & Honey — Wrapped in Love',
      },
      {
        src: '/assets/images/eng-234a1554.jpg',
        caption: 'Raj & Honey — Quietly in Love',
      },
      {
        src: '/assets/images/eng-234a1666.jpg',
        caption: 'Raj & Honey — Hand in Hand',
      },
      {
        src: '/assets/images/eng-234a1656.jpg',
        caption: 'Raj & Honey — Forever Promise',
      },
      {
        src: '/assets/images/eng-234a1697.jpg',
        caption: 'Raj & Honey — Stepping Into Forever',
      },
      {
        src: '/assets/images/hero-couple.jpg',
        caption: 'Raj & Honey',
      },
      {
        src: '/assets/images/story-001.jpg',
        caption: '001 — Our Story',
      },
    ],
  },
  venue: {
    titleEn: 'Shubh Sthal (Wedding Venue)',
    titleGu: '॥ શુભ સ્થળ ॥',
    addressEn: '58, Patel Faliyu, Dindoli Gam, Surat, Gujarat, India',
    addressGu: '૫૮, પટેલ ફળિયું, ડીંડોલી ગામ, સુરત.',
    phones: [
      { display: '+91 84694 74816', gu: '૮૪૬૯૪ ૭૪૮૧૬', tel: '+918469474816' },
      { display: '+91 90548 52037', gu: '૯૦૫૪૮ ૫૨૦૩૭', tel: '+919054852037' },
    ],
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=58+Patel+Faliyu+Dindoli+Gam+Surat+Gujarat+India',
    easelHeadlineEn: 'Your Presence Means the World to Us',
    easelHeadlineGu: 'આપના આગમનના અભિલાષી — લાડ પરિવાર',
  },
} as const;
