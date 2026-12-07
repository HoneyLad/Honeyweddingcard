import { ElderPair, InviteLang, KANKOTRI_DATA } from './kankotri.data';

export interface RajCeremony {
  id: string;
  dayGroup: 1 | 2 | 3;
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

const JAHANGIRPURA_MAPS =
  'https://www.google.com/maps/search/?api=1&query=Shagun+Residency+Ashram+Road+Jahangirpura+Surat+Gujarat+India';
const DINDOLI_MAPS =
  'https://www.google.com/maps/search/?api=1&query=58+Patel+Faliyu+Dindoli+Gam+Surat+Gujarat+India';

export const RAJ_KANKOTRI_DATA = {
  invocationsGu: '॥ શ્રી જય અંબે માતાજી ॥   •   ॥ શ્રી ગણેશાય નમઃ ॥   •   ॥ જય સ્વામિનારાયણ ॥',
  invocationsEn: 'Shree Jai Ambe Mataji   •   Shree Ganeshay Namah   •   Jai Swaminarayan',
  shlokaGu: 'વક્રતુંડ મહાકાય સૂર્યકોટી સમપ્રભઃ । નિર્વિઘ્નં કુરુ મે દેવ સર્વકાર્યેષુ સર્વદા ॥',
  shlokaEn:
    'Vakratunda Mahakaya Suryakoti Samaprabha — O Lord Ganesha, bless every auspicious beginning without any obstacle.',
  gate: {
    mantra: '॥ શ્રી ગણેશાય નમઃ ॥',
    shlokLinesGu: [
      'વેળા મિલનની આવી છે વેળા કીધા મહેમાનોના તેડાં રે..,',
      'જાન જોડીને આવ્યા રે રાજા રાણી રૂપાળાને લેવા રે..',
    ],
    shlokLinesEn: [
      'The auspicious hour of union has arrived; beloved guests are warmly invited,',
      'With joyous hearts the baraat sets forth to celebrate Raj & Honey’s sacred bond.',
    ],
    ctaEn: 'Tap to Open',
    ctaGu: 'નિમંત્રણ ખોલો',
    audioHintGu: '♪ મધુર લગ્ન સંગીત સાથે',
    audioHintEn: '♪ With Wedding Music',
  },
  couple: {
    groomEn: 'Raj',
    brideEn: 'Honey',
    groomGu: 'ચિ. રાજ',
    brideGu: 'ચિ. હની',
    sangGu: 'સંગ',
    groomParentsEn: 'Son of Smt. Parvatiben & Shri Kantibhai Somabhai Mistri',
    groomParentsGu: 'અ.સૌ. પાર્વતીબેન તથા શ્રી કાંતિભાઈ સોમાભાઈ મિસ્ત્રીના સુપુત્ર',
    brideParentsEn: 'Daughter of Late Smt. Hemlataben & Shri Piyushbhai Balubhai Lad (Dindoli)',
    brideParentsGu: 'ડિંડોલી નિવાસી સ્વ. હેમલતાબેન તથા શ્રી પિયુષભાઈ બાલુભાઈ લાડની સુપુત્રી',
    inviteMessageGu:
      'સવિનય સહ જણાવતા આનંદ થાય છે કે શ્રી ગણેશ ભગવાનની અસીમ કૃપાથી અમારે ત્યાં અ.સૌ. પાર્વતીબેન તથા શ્રી કાંતિભાઈ સોમાભાઈ મિસ્ત્રીના સુપુત્ર ચિ. રાજ ના શુભ લગ્ન ચિ. હની (ડિંડોલી નિવાસી સ્વ. હેમલતાબેન તથા શ્રી પિયુષભાઈ બાલુભાઈ લાડ) ની સુપુત્રી સાથે સંવત ૨૦૮૩ના મહા વદ બીજ ને સોમવાર તા. ૨૨-૦૨-૨૦૨૭ ના શુભ દિને નિરધાર્યા છે. તો આ શુભ પ્રસંગે નવદંપતિને આશીર્વાદ આપવા સહકુટુંબ પધારી શોભામાં અભિવૃદ્ધિ કરશોજી.',
    inviteMessageEn:
      'With immense joy and the divine blessings of Lord Ganesha, Smt. Parvatiben & Shri Kantibhai Somabhai Mistri cordially invite you and your family to bless the auspicious wedding of their beloved son Raj with Honey (daughter of Late Smt. Hemlataben & Shri Piyushbhai Balubhai Lad of Dindoli) on Monday, 22 February 2027 (Vikram Samvat 2083).',
  },
  weddingDate: {
    day: '22',
    month: 'February',
    year: '2027',
    fullEn: 'Monday, 22 February 2027 · Vikram Samvat 2083',
    fullGu: 'સોમવાર, તા. ૨૨-૦૨-૨૦૨૭ · સંવત ૨૦૮૩ મહા વદ બીજ',
    targetYear: 2027,
    targetMonthIndex: 1,
    targetDay: 22,
  },
  nimantrak: {
    titleEn: 'With Warm Regards — Hosts',
    titleGu: '॥ :: નિમંત્રક :: ॥',
    namesGu: [
      'શ્રી કાંતિભાઈ સોમાભાઈ મિસ્ત્રી',
      'અ.સૌ. પાર્વતીબેન કાંતિભાઈ મિસ્ત્રી',
    ],
    namesEn: [
      'Shri Kantibhai Somabhai Mistri',
      'Smt. Parvatiben Kantibhai Mistri',
    ],
    addressGu: '૪/૧૦૧, શગુન રેસિડેન્સી, આશ્રમ રોડ, જહાંગીરપુરા, સુરત - ૩૯૫૦૦૫',
    addressEn: '4/101, Shagun Residency, Ashram Road, Jahangirpura, Surat - 395005',
  },
  snehadhin: {
    titleEn: 'Soliciting Your Presence — Mistri Parivar',
    titleGu: '॥ :: લિ. સ્નેહાધિન :: ॥',
    grandparentsGu: [
      'સ્વ. સોમાભાઈ જગજીવનભાઈ મિસ્ત્રી',
      'સ્વ. શાંતિબેન સોમાભાઈ મિસ્ત્રી',
    ],
    grandparentsEn: [
      'Late Shri Somabhai Jagjivanbhai Mistri',
      'Late Smt. Shantiben Somabhai Mistri',
    ],
    pairs: [
      {
        leftGu: 'સ્વ. છીતુભાઈ વલ્લભભાઈ મિસ્ત્રી',
        rightGu: 'સ્વ. શાંતિબેન છીતુભાઈ મિસ્ત્રી',
        leftEn: 'Late Shri Chhitubhai Vallabhbhai Mistri',
        rightEn: 'Late Smt. Shantiben Chhitubhai Mistri',
      },
      {
        leftGu: 'શ્રી ચંપકભાઈ સોમાભાઈ મિસ્ત્રી',
        rightGu: 'અ.સૌ. નીરુબેન ચંપકભાઈ મિસ્ત્રી',
        leftEn: 'Shri Champakbhai Somabhai Mistri',
        rightEn: 'Smt. Niruben Champakbhai Mistri',
      },
      {
        leftGu: 'શ્રી દિપકભાઈ ચંપકભાઈ મિસ્ત્રી',
        rightGu: 'અ.સૌ. વંદનાબેન દિપકભાઈ મિસ્ત્રી',
        leftEn: 'Shri Dipakbhai Champakbhai Mistri',
        rightEn: 'Smt. Vandanaben Dipakbhai Mistri',
      },
      {
        leftGu: 'સ્વ. બળવંતભાઈ છીતુભાઈ મિસ્ત્રી',
        rightGu: 'ગં.સ્વ. ગીતાબેન બળવંતભાઈ મિસ્ત્રી',
        leftEn: 'Late Shri Balvantbhai Chhitubhai Mistri',
        rightEn: 'Smt. Gitaben Balvantbhai Mistri',
      },
      {
        leftGu: 'શ્રી રાહુલભાઈ બળવંતભાઈ મિસ્ત્રી',
        rightGu: 'અ.સૌ. તેજલબેન રાહુલભાઈ મિસ્ત્રી',
        leftEn: 'Shri Rahulbhai Balvantbhai Mistri',
        rightEn: 'Smt. Tejalben Rahulbhai Mistri',
      },
      {
        leftGu: 'સ્વ. જયંતિભાઈ છગનભાઈ મિસ્ત્રી',
        rightGu: 'સ્વ. શારદાબેન જયંતિભાઈ મિસ્ત્રી',
        leftEn: 'Late Shri Jayantibhai Chhaganbhai Mistri',
        rightEn: 'Late Smt. Shardaben Jayantibhai Mistri',
      },
      {
        leftGu: 'શ્રી હિતેશભાઈ જયંતિભાઈ મિસ્ત્રી',
        rightGu: 'અ.સૌ. નીતાબેન હિતેશભાઈ મિસ્ત્રી',
        leftEn: 'Shri Hiteshbhai Jayantibhai Mistri',
        rightEn: 'Smt. Nitaben Hiteshbhai Mistri',
      },
      {
        leftGu: 'શ્રી તેજસભાઈ જયંતિભાઈ મિસ્ત્રી',
        rightGu: 'અ.સૌ. રશ્મીબેન તેજસભાઈ મિસ્ત્રી',
        leftEn: 'Shri Tejasbhai Jayantibhai Mistri',
        rightEn: 'Smt. Rashmiben Tejasbhai Mistri',
      },
    ] as ElderPair[],
  },
  baalKalarav: {
    titleEn: 'Joyful Invite From the Little Ones',
    titleGu: '॥ :: બાળ કલરવ :: ॥',
    linesGu: [
      'સમયની ઘડી છે ન્યારી, કુદરતની કૃપા છે પ્યારી,',
      'અતિ આનંદ છે અમોને, રાહ જોઈ રહ્યા છે તમારી',
      'તો હવે કરોને મારા મામા/કાકાના લગ્નમાં આવવાની તૈયારી....',
    ],
    linesEn: [
      'The moments are magical, blessed by nature’s grace,',
      'Our hearts overflow with joy as we await your warm embrace —',
      'So get ready to celebrate our beloved Mama & Kaka’s wedding day!',
    ],
    kidsGu:
      'મિતાંશ  •  માલવિકા  •  કનિકા  •  પ્રિંજલ  •  ક્રિષા  •  આરૂષી  •  મિતાલી  •  પ્રાંશી  •  હર્ષિવ  •  રિયાંશી',
    kidsEn:
      'Mitansh  •  Malvika  •  Kanika  •  Prinjal  •  Krisha  •  Aarushi  •  Mitali  •  Pranshi  •  Harshiv  •  Riyanshi',
  },
  mosalPaksh: {
    titleEn: 'Mosal Paksh (Maternal Family)',
    titleGu: '॥ :: મોસાળ પક્ષ :: ॥',
    pairs: [
      {
        leftGu: 'સ્વ. ગોવિંદભાઈ જગજીવનભાઈ લાડ',
        rightGu: 'ગં.સ્વ. લક્ષ્મીબેન ગોવિંદભાઈ લાડ',
        leftEn: 'Late Shri Govindbhai Jagjivanbhai Lad',
        rightEn: 'Smt. Laxmiben Govindbhai Lad',
      },
      {
        leftGu: 'શ્રી ઈશ્વરભાઈ ગોવિંદભાઈ લાડ',
        rightGu: 'અ.સૌ. આશાબેન ઈશ્વરભાઈ લાડ',
        leftEn: 'Shri Ishwarbhai Govindbhai Lad',
        rightEn: 'Smt. Ashaben Ishwarbhai Lad',
      },
      {
        leftGu: 'શ્રી કનૈયાભાઈ ગોવિંદભાઈ લાડ',
        rightGu: 'અ.સૌ. કલ્પનાબેન કનૈયાભાઈ લાડ',
        leftEn: 'Shri Kanaiyabhai Govindbhai Lad',
        rightEn: 'Smt. Kalpanaben Kanaiyabhai Lad',
      },
      {
        leftGu: 'શ્રી સુખદેવભાઈ ગોવિંદભાઈ લાડ',
        rightGu: 'અ.સૌ. દક્ષાબેન સુખદેવભાઈ લાડ',
        leftEn: 'Shri Sukhdevbhai Govindbhai Lad',
        rightEn: 'Smt. Dakshaben Sukhdevbhai Lad',
      },
      {
        leftGu: 'શ્રી દિપકભાઈ ભગવતિભાઈ લાડ',
        rightGu: 'અ.સૌ. નિરૂબેન દિપકભાઈ લાડ',
        leftEn: 'Shri Dipakbhai Bhagvatibhai Lad',
        rightEn: 'Smt. Niruben Dipakbhai Lad',
      },
      {
        leftGu: 'સ્વ. કૈલાશભાઈ ભગવતિભાઈ લાડ',
        rightGu: 'ગં.સ્વ. મધુબેન કૈલાશભાઈ લાડ',
        leftEn: 'Late Shri Kailashbhai Bhagvatibhai Lad',
        rightEn: 'Smt. Madhuben Kailashbhai Lad',
      },
    ] as ElderPair[],
  },
  darshanabhilashi: {
    titleEn: 'Eagerly Awaiting Your Blessings',
    titleGu: '॥ :: દર્શનાભિલાષી :: ॥',
    pairs: [
      {
        leftGu: 'શ્રી હિતેન્દ્રભાઈ રતિલાલભાઈ મિસ્ત્રી',
        rightGu: 'અ.સૌ. જયશ્રીબેન હિતેન્દ્રભાઈ મિસ્ત્રી',
        leftEn: 'Shri Hitendrabhai Ratilalbhai Mistri',
        rightEn: 'Smt. Jayshriben Hitendrabhai Mistri',
      },
      {
        leftGu: 'શ્રી ભુપેન્દ્રભાઈ ધનસુખભાઈ લાડ',
        rightGu: 'અ.સૌ. પિનલબેન ભુપેન્દ્રભાઈ લાડ',
        leftEn: 'Shri Bhupendrabhai Dhansukhbhai Lad',
        rightEn: 'Smt. Pinalben Bhupendrabhai Lad',
      },
    ] as ElderPair[],
  },
  ceremonies: [
    {
      id: 'mandap-muhurat',
      dayGroup: 1,
      titleEn: 'Mandap Muhurat',
      titleGu: 'મંડપ મુહૂર્ત',
      dateEn: 'Sat, 20 Feb 2027',
      dateGu: 'શનિવાર, તા. ૨૦-૨-૨૦૨૭',
      timeEn: '3:00 PM',
      timeGu: 'બપોરે ૩.૦૦ કલાકે',
      hostsEn: ['Harsh H. Mistri'],
      hostsGu: ['હર્ષ એચ. મિસ્ત્રી'],
      venueEn: '4/101, Shagun Residency, Jahangirpura, Surat',
      venueGu: '૪/૧૦૧, શગુન રેસિડેન્સી, જહાંગીરપુરા, સુરત',
      imageSrc: '/assets/royal/ceremony-mandap.jpg',
      mapsUrl: JAHANGIRPURA_MAPS,
    },
    {
      id: 'grahshanti',
      dayGroup: 2,
      titleEn: 'Grahshanti',
      titleGu: 'ગ્રહશાંતિ',
      dateEn: 'Sun, 21 Feb 2027',
      dateGu: 'રવિવાર, તા. ૨૧-૨-૨૦૨૭',
      timeEn: '2:00 PM',
      timeGu: 'બપોરે ૨.૦૦ કલાકે',
      hostsEn: ['Hiren K. Mistri'],
      hostsGu: ['હિરેન કે. મિસ્ત્રી'],
      venueEn: '4/101, Shagun Residency, Jahangirpura, Surat',
      venueGu: '૪/૧૦૧, શગુન રેસિડેન્સી, જહાંગીરપુરા, સુરત',
      imageSrc: '/assets/royal/ceremony-grahshanti.jpg',
      mapsUrl: JAHANGIRPURA_MAPS,
    },
    {
      id: 'bhojan-samarambh',
      dayGroup: 2,
      titleEn: 'Bhojan Samarambh',
      titleGu: 'ભોજન સમારંભ',
      dateEn: 'Sun, 21 Feb 2027',
      dateGu: 'રવિવાર, તા. ૨૧-૨-૨૦૨૭',
      timeEn: '5:00 PM',
      timeGu: 'સાંજે ૫.૦૦ કલાકે',
      hostsEn: ['Kishan B. Lad'],
      hostsGu: ['કિશન બી. લાડ'],
      venueEn: '4/101, Shagun Residency, Jahangirpura, Surat',
      venueGu: '૪/૧૦૧, શગુન રેસિડેન્સી, જહાંગીરપુરા, સુરત',
      imageSrc: '/assets/royal/ceremony-bhojan.jpg',
      mapsUrl: JAHANGIRPURA_MAPS,
    },
    {
      id: 'raas-garba',
      dayGroup: 2,
      titleEn: 'Raas Garba',
      titleGu: 'રાસ ગરબા',
      dateEn: 'Sun, 21 Feb 2027',
      dateGu: 'રવિવાર, તા. ૨૧-૨-૨૦૨૭',
      timeEn: '8:00 PM',
      timeGu: 'રાત્રે ૮.૦૦ કલાકે',
      hostsEn: ['Twisha B. Lad'],
      hostsGu: ['ટવીશા બી. લાડ'],
      venueEn: '4/101, Shagun Residency, Jahangirpura, Surat',
      venueGu: '૪/૧૦૧, શગુન રેસિડેન્સી, જહાંગીરપુરા, સુરત',
      imageSrc: '/assets/royal/ceremony-garba.jpg',
      mapsUrl: JAHANGIRPURA_MAPS,
    },
    {
      id: 'varyatra',
      dayGroup: 3,
      titleEn: 'Varyatra (Baraat)',
      titleGu: 'વરયાત્રા',
      dateEn: 'Mon, 22 Feb 2027',
      dateGu: 'સોમવાર, તા. ૨૨-૨-૨૦૨૭',
      timeEn: '2:00 PM',
      timeGu: 'બપોરે ૨.૦૦ કલાકે',
      hostsEn: ['Mistri Parivar'],
      hostsGu: ['મિસ્ત્રી પરિવાર'],
      venueEn: 'Departs from Jahangirpura to Dindoli, Surat',
      venueGu: 'જહાંગીરપુરાથી નીકળી ડિંડોલી મુકામે જશે.',
      imageSrc: '/assets/royal/ceremony-hastmelap.jpg',
      mapsUrl: DINDOLI_MAPS,
    },
  ] as RajCeremony[],
  storyFrames: KANKOTRI_DATA.storyFrames,
  venue: {
    titleEn: 'Shubh Sthal (Groom Residence)',
    titleGu: '॥ શુભ સ્થળ ॥',
    addressEn: '4/101, Shagun Residency, Ashram Road, Jahangirpura, Surat - 395005',
    addressGu: '૪/૧૦૧, શગુન રેસિડેન્સી, આશ્રમ રોડ, જહાંગીરપુરા, સુરત - ૩૯૫૦૦૫',
    phones: [
      { display: '+91 99090 17067', gu: '૯૯૦૯૦ ૧૭૦૬૭', tel: '+919909017067' },
      { display: '+91 89807 43920', gu: '૮૯૮૦૭ ૪૩૯૨૦', tel: '+918980743920' },
      { display: '+91 97277 90434', gu: '૯૭૨૭૭ ૯૦૪૩૪', tel: '+919727790434' },
    ],
    mapsUrl: JAHANGIRPURA_MAPS,
    easelHeadlineEn: 'Warmly Awaiting Your Presence — Mistri Parivar',
    easelHeadlineGu: 'આપના આગમનના અભિલાષી — મિસ્ત્રી પરિવાર',
  },
} as const;

export type { InviteLang };
