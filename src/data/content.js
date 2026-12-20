/**
 * ============================================================================
 *  A LITTLE UNIVERSE — PERSONALISATION CONFIGURATION
 * ============================================================================
 *  Edit this single file to personalise names, messages, letters, confessions,
 *  captions, photographs, and background music.
 *
 *  PHOTOGRAPH INVENTORY (14 photographs total in `public/photos/`):
 *  - photo-01.jpg : Page 2 — Her solo photograph (a favourite portrait)
 *  - photo-02.jpg : Page 2 — Couple photograph (a favourite picture of both of us)
 *  - photo-03.jpg : Page 3 — Couple photograph: one of our earliest pictures together
 *  - photo-04.jpg : Page 3 — Couple photograph: a memorable moment from our earlier years
 *  - photo-05.jpg : Page 3 — Her solo photograph: a favourite picture of her
 *  - photo-06.jpg : Page 3 — Couple photograph: a favourite outing or date
 *  - photo-07.jpg : Page 3 — Candid photograph: a funny or unexpected moment
 *  - photo-08.jpg : Page 3 — Couple photograph: a special occasion or celebration
 *  - photo-09.jpg : Page 3 — Her solo photograph: a beautiful candid or portrait
 *  - photo-10.jpg : Page 3 — Couple photograph: a recent favourite picture together
 *  - photo-11.jpg : Page 3 — Special memory: a screenshot, selfie or unusual moment we both remember
 *  - photo-12.jpg : Page 3 — Couple photograph: one of my most meaningful pictures with her
 *  - photo-13.jpg : Page 6 — Favourite couple photograph for the finale
 *  - photo-14.jpg : Page 6 — Another meaningful couple photograph or special photograph of her
 *
 *  MUSIC:
 *  Place your track at `public/music/our-song.mp3` (or update `music.filename`).
 * ============================================================================
 */

export const siteContent = {
  recipientName: 'Deepu',
  senderName: 'Gudimella Prabodh Chandra',
  birthdayDate: '22 December',
  birthdayAge: 20,
  browserTitle: 'A Little Universe — Happy Birthday, Deepu',

  music: {
    // Filename inside `public/music/`
    filename: 'our-song.mp3',
    label: 'Our Song',
    volume: 0.45,
  },

  pagesMeta: [
    { id: 1, numeral: '01', shortTitle: '01', title: 'Happy Birthday, Deepu' },
    { id: 2, numeral: '02', shortTitle: '02', title: 'Happy Birthday, Deepu' },
    { id: 3, numeral: '03', shortTitle: '03', title: 'Happy Birthday, Deepu' },
    { id: 4, numeral: '04', shortTitle: '04', title: 'Happy Birthday, Deepu' },
    { id: 5, numeral: '05', shortTitle: '05', title: 'Happy Birthday, Deepu' },
    { id: 6, numeral: '06', shortTitle: '06', title: 'Happy Birthday, Deepu' },
  ],

  // --------------------------------------------------------------------------
  // PAGE 01 — OPENING
  // --------------------------------------------------------------------------
  page1: {
    greetingPrefix: 'Happy Birthday,',
    // Uses `recipientName` automatically after greetingPrefix
    subtitle: 'This time i am giving this world, I created, as your gift.',
    ctaLabel: 'Enter (y)our little world',
  },

  // --------------------------------------------------------------------------
  // PAGE 02 — BIRTHDAY MESSAGE
  // --------------------------------------------------------------------------
  page2: {
    headlinePrefix: 'Happy Birthday,',
    introNote: 'WhatsApp message replacement… lekin uniquely?',
    dateStamp: '22 December',
    letterSalutation: 'Deepu,',
    // Supports multiple paragraphs and `\n` line breaks inside strings.
    letterParagraphs: ['Happy birthday yar!! Kya hai yar tera hamesha ka.. bhaagjati h bas.. mera bday toh mast manati h.. mera time ata h toh chalijati h..I just so so soooo want to be with you and see u happy and lively aamne samne..wow like imagining is only soo greatt yarr. abhi nahi toh pura zindagi baki h.. happie happie happieee bday love.. You are so so sooooo special to me baby, i am just simply greatful to have you in my life.. I love you so muchhh.. I just want to see you happy and smiley and lively and bubbly and cutie and all the things that make you youu.. I love you baby..You know like,, I have literally seen you grow along with me baby, i mean its such a cool thingg..we have seen each other grow and change and evolve into the people we are today..and we are together in this..long long way to go..You are the most Mature person i have ever met..(generally baat karraha hu).. but specially tu bhi lawdi he h..maturely immature..You know like i have literally learnt so many things from you..The way i am right now.. good or bad..credit completely goes to you..tu mujhe acha manti h toh tere vajah se he.. bura maanti h toh vo bhi tere vajah se he..you have taught me how to value feelings.. jo tu abhi bhulgayi h vo choddete h abhi keliye..like u taught me the value of a relation.. whether mom, dad, brother, friend.. and you.. i swear i have become close to my parents only and only because of you..and this is not the first time i am telling u this..You are literally the ideal daughter which every parent wants..you are such a homely vibe such a greatt human being..and u r also an ideal partner which everyone hopes for the qualities and the vibe you have.. i am lucky enough to reserve my spot very early..You have inspired me to be a better person..and i am still learning..You are like my guru..my teacher..my friend..my partner..my lover..my everything..Kuch bhi karta hu mei, vo pehle ye sochke he karta hu ki tujhe acha lage..like abhi bhii i will be like.. i will try soo hard to impress you and get thosee marks and comments from you..and tu boldeti h kabhi kabar.. toh bapre mei have mei udta hu itna accha lagta h malumm..I just feel you have done so much for me bringing a good change in my life personally but i havent done anything for you, karunga deepu tereliye sab kuch..i am all yours baby..My deepu is my boss..Aaj kal mujhe pata chalraha h ki tu mere boht close competition mei arahi h ki who loves either more..but dw u are never ever going to win in this..Kyuki u have already won me babes..but ya srsly i love you 10x more than 1 month before, now..You have changed and i like this deepu..This is the lastt thing i am writing in this huge beautiful greeting webiste altho pehle section hai ye.. lekin last mei likha h.. so u have a lottt more feelings and memories ahead so i dont want to make this so long.. altho i think it has become..but anyways ilysm..21st year, a veryy crucial year baby may you just ace it with ease and wish you choose the right path for your career and may you get all what u wish for..coz you deserve it love..I am forever gonna be by your side and support you in all your dreams and lows & highs..Once again a veryy happy birthday baby!! Come sooon bitch.. Immaaa waitinggg for youuu to huggg youu sooo tight.. Keep loving me baby!.. I respect you, I adore you, I owe you, and baby i love you.. ye lifetime ka toh hogaya.. agle 2 janam iss date tak maanle ilyysmm!! Happy Birthday love! I love you deepu..'],
    letterSignOff: 'Yours,',
    signature: 'Gudimella Prabodh Chandra',
    photos: [
      {
        filename: 'photo-01.jpg',
        photoType: 'Her solo portrait',
        caption: 'Somebody turn on the AC pleasee..Ufff',
      },
      {
        filename: 'photo-02.jpg',
        photoType: 'Favourite couple photograph',
        caption: 'DIVA✨',
      },
    ],
    ctaLabel: 'CHAL CHAL CHAL',
  },

  // --------------------------------------------------------------------------
  // PAGE 03 — OUR MEMORIES (10 photographs representing 10 years)
  // --------------------------------------------------------------------------
  page3: {
    eyebrow: '',
    headline: '10 years ki pehchaan',
    introLine: '10 years from someone to everyone',
    instructionHint: 'Tap any frame to step closer.',
    photos: [
      {
        id: 'mem-03',
        filename: 'photo-03.jpg',
        frameNumber: '01',
        photoType: 'Couple photograph: one of our earliest pictures together',
        caption: 'Tera hone laga hoon.',
        description: '#FallingForYou',
        aspect: 'portrait',
      },
      {
        id: 'mem-04',
        filename: 'photo-04.jpg',
        frameNumber: '02',
        photoType: 'Couple photograph: a memorable moment from our earlier years',
        caption: 'Tum se hi din hota hai',
        description: '#MySafePlace',
        aspect: 'landscape',
      },
      {
        id: 'mem-05',
        filename: 'photo-05.jpg',
        frameNumber: '03',
        photoType: 'Her solo photograph: a favourite picture of her',
        caption: 'Kuch toh hai tujhse raabta',
        description: '#WrittenInTheStars',
        aspect: 'square',
      },
      {
        id: 'mem-06',
        filename: 'photo-06.jpg',
        frameNumber: '04',
        photoType: 'Couple photograph: a favourite outing or date',
        caption: 'Tujhko… main rakh loon wahaan',
        description: '#HomeIsYou',
        aspect: 'portrait',
      },
      {
        id: 'mem-07',
        filename: 'photo-07.jpg',
        frameNumber: '05',
        photoType: 'Candid photograph: a funny or unexpected moment',
        caption: 'Kesariya tera ishq hai piya',
        description: '#MyKind',
        aspect: 'landscape',
      },
      {
        id: 'mem-08',
        filename: 'photo-08.jpg',
        frameNumber: '06',
        photoType: 'Couple photograph: a special occasion or celebration',
        caption: 'Janam janam janam saath chalna yunhi',
        description: '#7Janam',
        aspect: 'portrait',
      },
      {
        id: 'mem-09',
        filename: 'photo-09.jpg',
        frameNumber: '07',
        photoType: 'Her solo photograph: a beautiful candid or portrait',
        caption: 'Apna bana le piya',
        description: '#MyForever',
        aspect: 'square',
      },
      {
        id: 'mem-10',
        filename: 'photo-10.jpg',
        frameNumber: '08',
        photoType: 'Couple photograph: a recent favourite picture together',
        caption: 'Dekho dekho kaisi baatein yahaan ki',
        description: '#LostInYou',
        aspect: 'landscape',
      },
      {
        id: 'mem-11',
        filename: 'photo-11.jpg',
        frameNumber: '09',
        photoType: 'Special memory: a screenshot, selfie or unusual moment we both remember',
        caption: 'O Sajni re',
        description: '#MyPerson',
        aspect: 'portrait',
      },
      {
        id: 'mem-12',
        filename: 'photo-12.jpg',
        frameNumber: '10',
        photoType: 'Couple photograph: one of my most meaningful pictures with her',
        caption: 'Tere pyaar mein',
        description: '#CrazyLove',
        aspect: 'square',
      },
    ],
    ctaLabel: 'CHAL CHAL CHAL',
  },

  // --------------------------------------------------------------------------
  // PAGE 04 — CONSTELLATION OF CONFESSIONS (20 medallions for turning 20)
  // --------------------------------------------------------------------------
  page4: {
    eyebrow: 'Turning 20',
    headline: 'Twenty Confessions',
    subtitle: '',
    confessions: [
      { id: 1, roman: 'I', cue: 'Confession 01', title: 'Even on ordinary days', description: ['Not everyday needs to be special but every day in my life needs you'] },
      { id: 2, roman: 'II', cue: 'Confession 02', title: 'Never had feelings for u', description: ['12th tak toh kuch nahi tha Gf wali feeling but ya eventually..Even now when u r my gf, i respect u as a woman, person more than anything else.'] },
      { id: 3, roman: 'III', cue: 'Confession 03', title: 'Expectations', description: ['I expect a lot of things from you..Leaving this, I just try so much or idk how to explain but do whatever to match YOUR expecations..because i know how important a feeling that is.'] },
      { id: 4, roman: 'IV', cue: 'Confession 04', title: 'If I could go back..', description: ['I would simply correct my regrets and mistakes done wrt us by me..I understand how much things have hurt us in such things..Although everyhting is a learning..And we are the best versions of ourselves at this moment..Everyday i promise you to be more.'] },
      { id: 5, roman: 'V', cue: 'Confession 05', title: 'Distance', description: ['Long distance for 1 or 2 months dosent change anything rather it increases the bond between us extremely high..Ofc we miss each other we want each other..But at this point i believe everyhting happens for a reason and I am extremely happy to have you..There is 0 scope of doubt in anything between us.'] },
      { id: 6, roman: 'VI', cue: 'Confession 06', title: 'If life gets difficult..', description: ['At any point in life..In any situation..Whatsoever it may be.. I promise to stand by you throughout the situation and the whole life. Just remember one thing for life that..Anybody will be there or not.. i am forever going to stay by your side..And honestly if you are fightinh with the world and you are morally wrong.. then too I will fucking support you..You are the only things that matters to me.'] },
      { id: 7, roman: 'VII', cue: 'Confession 07', title: 'Dreams', description: ['Before marriage or after marriage whatever it is..ATP i just feel marriage is just a formality, I am already married to you..I am gonna support you in whatever life decision you take and encourage and support you follow your dreams..the only thing is that u take decisions while discussing with me.'] },
      { id: 8, roman: 'VIII', cue: 'Confession 08', title: 'My favourite version', description: ['I love the way you are as always..but still i can compare you by you.. and trust me.. the way u are right now omg.. is the besttt version..i just feel more loved and special to witness this deepu.'] },
      { id: 9, roman: 'IX', cue: 'Confession 09', title: 'Understanding certain things', description: ['This is a kinda..Red flag in you..? Tu nahi samjhti hai aadhe cheeze.. Sometimes you act as if your thinking is very very veryy narrow..And there is no scope of even discussing or making you understand because u have already come to a conclusion in your end..Hopefully badlegi.'] },
      { id: 10, roman: 'X', cue: 'Confession 10', title: 'POV', description: ['Again.. at times you act soo bad. Like you fail to understand that there is a view after your pov also.. everyones pov cannot match ur pov.. its not about right or wrong.. first its about understanding the pov.'] },
      { id: 11, roman: 'XI', cue: 'Confession 11', title: 'Feelings', description: ['Feelings are what matter the most most most, to anybody of us, and they need to be valued the way the person feels needs it to be expressed or concerned.'] },
      { id: 12, roman: 'XII', cue: 'Confession 12', title: 'Your Smile', description: ['Uff..teri ada. I love when you are the happy with me..jo hasti hai.. honestly i become flat with your hasi.. like its not about physical appearance, but its about emotional connection, like literally i feel really happy when you are happy and when you smile, i feel like yeah this is what is the best part of a relationship.. to see my girl happy when she is with me..i ofc havent said this to you..but kabhi toh mahabalipuram mei ek baar idk you were just telling me sharing me kuch toh hashaske.. idk i literally went into the trans of happiness tujhe dekhke.'] },
      { id: 13, roman: 'XIII', cue: 'Confession 13', title: 'Self Observation', description: ['The thing i have noticed in myself is that..i try to think that i am not over protective, over-possesive about you.. but sochte h toh .. yeah i am..comes unknowingly..at times i also feel like i am trying to control you or something.. altho tu hoti nahi h but the fact that u might have got that feeling is a very bad thing for me.. ill try to reduce all of this.. i dont want to be toxic.'] },
      { id: 14, roman: 'XIV', cue: 'Confession 14', title: 'Jealosuy..?', description: ['Jealousy he kehte h ise ya what i dont know.. because the fact is that you are going to be with me for the rest of my life and i know it but phir bhi mujhe ajeeb lagta h boht baar..meri he galti hai.. but it really feels sad when u show less importance to me ok.. why is there even a chance of me to compare?'] },
      { id: 15, roman: 'XV', cue: 'Confession 15', title: 'You have no idea ', description: ['how much i love you, how much i respect you, how much i adore you, how much i want you.. jitna bhi i express, jitna bhi u understand.. its literally not even 10% of the whole thing.. just understand that i love you for life and i want you forever.. trust me this ill look after you the best.'] },
      { id: 16, roman: 'XVI', cue: 'Confession 16', title: 'You became a part of my life', description: ['This conclusion was made without any hurry or majboori.. everything took its own time. and now u have become my life.. and i am soo greatful bout it.'] },
      { id: 17, roman: 'XVII', cue: 'Confession 17', title: 'Lifelong Togetherness', description: ['I promise you from my side baby i will always be with you in good or bad, happy or sad times for the whole life.'] },
      { id: 18, roman: 'XVIII', cue: 'Confession 18', title: 'You are an emerging and improving creature..', description: ['After all these years, i still find little things about you that make me smile. New expressions, lawdapa,.. I do not cherish your first version i met, because i never want it to stop.. i want u to go on and keep changing and increasing love towards me.'] },
      { id: 19, roman: 'XIX', cue: 'Confession 19', title: 'Greatful to have you..', description: ['After 10 years, I still dont think i have found enough words to explain what you mean to me. Maybe i never will. but if there is one thing, I hope u carry with you after reading all of this, is that i am genuinely greatful that out of all the people life could have brought my way, it brought me to you.'] },
      { id: 20, roman: 'XX', cue: 'Confession 20', title: 'I LOVE YOUUUUUUUUUUUU', description: [''] },
    ],
    ctaLabel: 'CHAL CHAL CHAL',
  },

  // ----------------`----------------------------------------------------------
  // PAGE 05 — DIL KI BAATE (Five envelopes)
  // Supports long multi-paragraph messages and explicit `\n` line breaks.
  // --------------------------------------------------------------------------
  page5: {
    eyebrow: 'For Deepu',
    headline: 'Dil Ki Baate',
    letters: [
      {
        id: 'letter-1',
        label: 'The Story..',
        greeting: 'Deepu,',
        paragraphs: ['First saw you in the 5th grade, firstly conversed with you when vilma maam selected us for the skit and u were the narrator of your class and i was the narrtor and customer, which ofc u dont remember. The gurll who commented about me is now commenting with me. It started there, 10 years ago, and we have come a long long long way, covering all types of relations even which werent actually required (hehe). And now we have reached the phase where we have come to a clarity about us, and i am extremely happy about it. We have made immense memories and had a lot of fun togethernes, shared real happiness and sadness, lived the best times of my life with you, but this is nothing when compared to the life ahead. Hope our journey continues and this happy journey ends only by death in our old age.. i mean ur old age.. i am evergreen young.. Hmm so who proposed first? Answer hai? god knows.. mutual..? not technically though.. you were the one who has opened up first, you were the one who demanded clarity for peace of mind, even i wanted it but did not want to disturb existing things, so it was you, who started things hence u are the boss. altho i kissed you first and the most. Proud of it anyways because u dont have any problem. Hope to give u more and more and more hugs and kisses and just live the best lives together as we have seen many many many things in this relation, happiness, misunderstandings, mistakes, fun, sadness, joy, everyhthing..'],
        signOff: 'Yours,',
        signature: 'Gudimella Prabodh Chandra',
      },
      {
        id: 'letter-2',
        label: 'Things I adore about you..',
        greeting: 'Deepu,',
        paragraphs: ['Millionnn thingss.. Even if I spent my entire life telling you about them. I adore your beautiful smile, your eyes, your voice, your laugh, your little expressions, and even the tiniest things you probably dont realize, i notice.  I adore the way your face lights up when you are happy, DIVA GLOW..Your baate, excitement, sabbb kuchh. I loveee your childish side and ur stubborness..kabhi kabar he.. thoda cute lagta h.. baki time toh annoying lagta hai..You are most beautiful human being on this universe..what makes you this beautiful is everything that exists beyond your appearance. Your heart, your emotions, your care defines you as a person and this makes you a very  great person. After all these years, I somehow keep finding new things to like about you. And honestly, I hope you never stop being this cute.. I just want more of your time, more conversations, more hugs, more kisses, and more memories with you which we can show it to our kiddss. Also, you are my favourite even when you are being the most annoying person on this planet. Love you babes..'],
        signOff: 'Yours,',
        signature: 'Gudimella Prabodh Chandra',
      },
      {
        id: 'letter-3',
        label: 'Promises',
        greeting: 'Deepu,',
        paragraphs: ['Deepu, there are a lot of things I want to promise you.. and I hope I get enough years with you to fulfil every single one of them.  First, I promise to always be there for you, whether you need someone to listen to you.. someone to motivate you, or simply someone to sit with you and do absolutely nothing... I promise to support your dreams and ambitions, celebrate every little achievement of yours, and comfort you through every disappointment... I promise to always be honest with you.. even when the truth is hard to hear. I promise to make you laugh, even on your worst days, and to remind you of your worth when you forget it. I promise to love you unconditionally, through every high and low, and to never take our love for granted. I promise to grow with you, learn from you, and become a better person because of you. I promise to respect you, understand you, and never make you feel that your feelings dont matter. I know we will pakka have disagreements, lawdapa and all.. but I promise that I will never let my ego become more important than us. Time pakka deta rahunga even when we are busy, i want u to have your own space, own dreams and your happiness, and i want to be someone who adds to your happiness, not takes away from it. I promise to always be your biggest cheerleader, your confidant, and your best friend. I promise to love you more every day, and to never stop showing you how much you mean to me. I will keep choosing you baby.. On the good days, the bad days..everyday..I want to keep loving you in all the little ways that matter..aage maybe tu jab bhi padhegi ye sab and tu smile karegi and sochegi ki ha ye sabb kuch sahi chalraha h karke..it will be a very happy moment.'],
        signOff: 'Yours,',
        signature: 'Gudimella Prabodh Chandra',
      },
      {
        id: 'letter-4',
        label: 'THE PROPOSAL',
        greeting: 'Deepu,',
        paragraphs: ['Ahem ahem, zara gaur farmayiyee.. tere aakho ko dekhke sab bhuljata hu kyuki mei usi mei khojata hu..but sunn.. hai sayings love happens at first sight vagera vagera.. at my first sight towards you i found you very bossy and a gurl gang leader.. and i hated such girls with such attitude.. ok ab second sight mei toh tujhe maine behen he banadiya tha.. isko bhuljate h iss letter mei.. so anyways..I have had ten whole years to fall for you, and somehow I am still not done yet..bapre itnii sundar hai tu like i literally think ok ki tu mujhe kaise mili..?? mei mota sa baalless .. and i got u? oh my gawddd..You have the purest soul..I am myself only when i am with you.. not even when i am alone.. I love myself when i am with you..I love you more than anything else baby..Like the amount of trust i have on you is wayyy more than infinite..I love you for our happiness and peace..Will you be my heroine? Will you let me be yours and the guy who keeps falling for you everyday..Deepu, I want to take this moment to express my deepest feelings for you. From the moment we met, you have brought immense joy and love into my life. Your presence makes every day brighter.. and your smile is the light that guides me through even the darkest times.. I cherish every memory we have created together, and I look forward to building a future filled with love, laughter, and endless adventures with you. DEEPU, WILL YOU DO YOU DO ME THE HONOR OF BEING MY PARTNER FOR LIFE? WILL YOU MARRY ME..?'],
        signOff: 'Yours,',
        signature: 'Gudimella Prabodh Chandra',
      },
      {
        id: 'letter-5',
        label: 'Future Together',
        greeting: 'Deepu,',
        paragraphs: ['Whenever I think about the future.. i am imagining so many little things with you. Not just the big moments.. but all the random, everyday things that I hope we will get to experience together..aise he kb.. ham aise ghoomne jayenge waha jayenge ye khana khayenge vaise masti karenge blablabla..Future yani kya.. tomorrow is future, next second is future.. and i want to spend every single second of my future with you..I want to be there for you in every moment.. I want to create a life filled with love, laughter, and endless memories. I want to grow old with you.. I want to be your partner in every sense of the word, supporting you, loving you, and cherishing you for all the days of our lives..kal i want us to be happy making memories, after college i want our bonding to grow even more even when we wont be together.. future is gonna be tough honestly, long distance.. maybe a few years before marriage..but i trust us .. ham sab karlenge saath mei ache se..this is future.. future is our worklife, job, etcc.. We are gonna be super successful.. future is marriage.. future is kids.. future is our home.. future is our family.. future is our happiness.. future is our togetherness.. and i want to be with you in every single moment of it..I love you baby and i will always love you for life..'],
        signOff: 'Yours,',
        signature: 'Gudimella Prabodh Chandra',
      },
    ],
    ctaLabel: 'CHAL CHAL CHAL',
  },

  // --------------------------------------------------------------------------
  // PAGE 06 — FINAL SURPRISE
  // --------------------------------------------------------------------------
  page6: {
    eyebrow: '22 December · 2026',
    headline: 'Always, a little more.',
    dedicationParagraphs: ['Countless memories, and still so many things left to experience together. I made this little world for you.. but honestly, no website or whatever could ever hold everything I feel for you. I hope this makes you smile was more than it made me smile and cry while making this..and as much as you make me smile. You deserve all the happiness in the world, and I hope I get to be a part of it. ❤️'],
    birthdayWish: 'Happy birthday, my Diva gurll bestieee! I hope this year brings you happiness, success.. and everything your heart wishes for.. Keep smiling, keep being beautifully beautiful.. and never forget how loved you are. I cant wait to meet you.. Love you very very very very very much babyyy Deepu! ❤️',
    photos: [
      {
        filename: 'photo-13.jpg',
        photoType: 'Favourite couple photograph for the finale',
        caption: '',
      },
      {
        filename: 'photo-14.jpg',
        photoType: 'Another meaningful couple or solo photograph',
        caption: '',
      },
    ],
    secretButtonLabel: 'One last thing...',
    secretReveal: {
      eyebrow: 'chal ab bata',
      paragraphs: ['Ab tu yaha tak aa he gayi h matlab sab padhliya hoga hai na.. toh chal ab tujhe mei website toh banane nahi bolunga reply keliye.. toh whastapp pe likh kaisa laga dekhke.. best work so far for youu.. maza aya banate..iskeliye toh mei boht saree huggies aur kissies toh deserve karta he hu.. de he degii..chal ja soja ab..Sleep well babyy..I love youu very very very veryy much my cutiepiee babyy lovelyyy sundarrrrr deeepuuuuu jaaannn.. Gnsdtcilyyy deeepuu.. ilyvmm.. I miss you baby..and whatever 4 5 emojis jo tu mujhe ofc kabhi pehle likhne nahi deti..I love you. Happy Birthday Deepu❤️.'],
      signature: 'Yours always, Gudimella Prabodh Chandra',
    },
    replayLabel: 'Start over',
  },
};
