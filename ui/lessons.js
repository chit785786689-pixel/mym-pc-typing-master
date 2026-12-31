// MYM-PC Typing Master v1.1 - Expanded Progressive Curriculum, Sentences & Game Pools

(function (global) {
  'use strict';

  const LESSONS = {
    my: [
      {
        id: 'my-1',
        level: 1,
        badge: 'အခြေခံ ၁',
        title: 'အလယ်တန်း နှင့် အခြေခံဗျည်းများ',
        subtitle: 'Home Row • က ပ န တ မ + ေ ိ ု ူ ါ ့ း',
        keysFocus: 'a d f g h k l ; u y e w r',
        text: 'ကေ ကိ ကု ကူ ကါ က့ ကး ပေ ပိ ပု ပူ နာ နေ နိ နု တာ တေ တိ တု မာ မေ မိ မု'
      },
      {
        id: 'my-2',
        level: 2,
        badge: 'အခြေခံ ၂',
        title: 'အပေါ်တန်း ဗျည်းများ',
        subtitle: 'Top Row • ဆ တ န မ အ ပ က င သ စ ဟ',
        keysFocus: 'q w e r t y u i o p [',
        text: 'ဆ တ န မ အ ပ က င သ စ ဟ ဆရာ တမာ နမူနာ အမေ ပန်း ကလေး ငါး သစ် စကား ဟင်း'
      },
      {
        id: 'my-3',
        level: 3,
        badge: 'အခြေခံ ၃',
        title: 'အောက်တန်း ဗျည်းများ နှင့် ပုဒ်မ',
        subtitle: 'Bottom Row • ဖ ထ ခ လ ဘ ည ာ ယ ။',
        keysFocus: 'z x c v b n m , /',
        text: 'ဖ ထ ခ လ ဘ ည ယ ဖေဖေ ထမင်း ခရီး လမ်း ဘဝ ညနေ ယနေ့ လှပ ခန္ဓာ ဖတ်စာ။'
      },
      {
        id: 'my-4',
        level: 4,
        badge: 'စကားလုံး ၁',
        title: 'နေ့စဉ်သုံး ရိုးရှင်းသော စကားလုံးများ',
        subtitle: 'Everyday Words • အသတ် (်) နှင့် သရတွဲများ',
        keysFocus: 'f a m d k l h ;',
        text: 'အမေ အဖေ အစ်ကို အစ်မ စာအုပ် ခဲတံ စားပွဲ ထိုင်ခုံ ကျောင်းသား ဆရာမ မနက်ခင်း ညနေခင်း နေကောင်းလား။'
      },
      {
        id: 'my-5',
        level: 5,
        badge: 'ဗျည်းတွဲ ၁',
        title: 'ယပင့် (ျ) နှင့် ရရစ် (ြ) လေ့ကျင့်ခန်း',
        subtitle: 'Medials • s (ျ) နှင့် j (ြ)',
        keysFocus: 's j',
        text: 'ကျောင်း ကျေးဇူး ကျန်းမာ ချစ်ခင် ပျော်ရွှင် မြန်မာ ပြည်သူ ကြယ်စင် ခြေလှမ်း မြစ်ကမ်း မြို့တော် ကြီးမား။'
      },
      {
        id: 'my-6',
        level: 6,
        badge: 'ဗျည်းတွဲ ၂',
        title: 'ဝဆွဲ (ွ) နှင့် ဟထိုး (ှ) — Shift လေ့ကျင့်ခန်း',
        subtitle: 'Shifted Medials • Shift+G (ွ) နှင့် Shift+S (ှ)',
        keysFocus: 'Shift+G Shift+S',
        text: 'ကွမ်း သွားလာ ပွင့်လန်း ချွေးထွက် လှပ မှာကြား နှလုံးသား ရှာဖွေ ရွှေရောင် မြွေ ကြွေပန်းကန် ကျွမ်းကျင်။'
      },
      {
        id: 'my-7',
        level: 7,
        badge: 'Shift ခလုတ်',
        title: 'Shift အက္ခရာများ နှင့် သရများ',
        subtitle: 'Shift Keys • ဝ(W) ရ(&) ဂ(*) ဒ(K) ဓ(L) ီ(D) ံ(H) ဲ(J)',
        keysFocus: 'W & * K L D H J',
        text: 'ဝမ်းသာ ရန်ကုန် ဂုဏ်ယူ ဒေသ ဓာတ်ပုံ ကြီးမား အိမ်ထောင် လဲလှယ် ဝယ်ယူ ရေကန် ဂီတ ဒီနေ့ အရမ်းကောင်းတယ်။'
      },
      {
        id: 'my-8',
        level: 8,
        badge: 'ပါဠ်ဆင့်',
        title: 'စာလုံးဆင့် နှင့် ကင်းစီး (Shift+F)',
        subtitle: 'Stacked Consonants • Shift+F (္)',
        keysFocus: 'Shift+F',
        text: 'မင်္ဂလာပါ စက္ကူ မန္တလေး တက္ကသိုလ် သင်္ဘော ဗုဒ္ဓဘာသာ ပညာရေး ကျန်းမာရေး အင်္ဂလိပ်စာ မိတ္တူ စတုတ္ထ။'
      },
      {
        id: 'my-9',
        level: 9,
        badge: 'ဂဏန်းများ',
        title: 'မြန်မာဂဏန်းများ လေ့ကျင့်ခန်း',
        subtitle: 'Myanmar Numerals • ၁ ၂ ၃ ၄ ၅ ၆ ၇ ၈ ၉ ၀',
        keysFocus: '1 2 3 4 5 6 7 8 9 0',
        text: '၁၂၃၄၅ ၆၇၈၉၀ ၂၀၂၆ ခုနှစ် ၁၀၀ ကျပ် ၅၀၀၀ ကျပ် နံနက် ၈ နာရီ ၃၀ မိနစ် ဖုန်းနံပါတ် ၀၉ ၁၂၃ ၄၅၆ ၇၈၉။'
      },
      {
        id: 'my-10',
        level: 10,
        badge: 'စာကြောင်း ၁',
        title: 'နေ့စဉ်သုံး မြန်မာစာကြောင်းများ',
        subtitle: 'Daily Sentences • စာကြောင်းရှည် ရိုက်နှိပ်ခြင်း',
        keysFocus: 'All Keys',
        text: 'မင်္ဂလာနံနက်ခင်းပါ။ ဒီနေ့ ရာသီဥတု အရမ်းသာယာပါတယ်။ ကွန်ပျူတာ လက်ကွက်ကို နေ့စဉ် မှန်မှန် လေ့ကျင့်မယ်ဆိုရင် မကြာခင် မြန်မြန်ဆန်ဆန် ရိုက်နိုင်လာမှာပါ။'
      },
      {
        id: 'my-11',
        level: 11,
        badge: 'စကားပုံ',
        title: 'မြန်မာ့ရိုးရာ စကားပုံများ',
        subtitle: 'Myanmar Proverbs • လှပသော စကားပုံများ',
        keysFocus: 'All Keys',
        text: 'အစကောင်းမှ အနှောင်းသေချာ။ ပညာရွှေအိုး လူမခိုး။ ကြိုးစားလျှင် ဘုရားတောင် ဖြစ်နိုင်သည်။ တစ်ယောက်အားဖြင့် ယူသော်မရ တစ်သောင်းအားဖြင့် ယူသော်ရ၏။'
      },
      {
        id: 'my-12',
        level: 12,
        badge: 'စာပိုဒ်ရှည်',
        title: 'အမြန်နှုန်း စမ်းသပ်စာပိုဒ်',
        subtitle: 'Speed Paragraph • မြန်မာစာ ကျွမ်းကျင်မှု စစ်ဆေးခြင်း',
        keysFocus: 'Full Mastery',
        text: 'နည်းပညာခေတ်တွင် ကွန်ပျူတာစာရိုက်မြန်ဆန်ခြင်းသည် အလုပ်အကိုင်နှင့် ပညာရေးအတွက် အလွန်အရေးပါသော ကျွမ်းကျင်မှုတစ်ခု ဖြစ်ပါသည်။ လက်ချောင်းဆယ်ချောင်းလုံးကို မှန်ကန်သော နေရာတွင်ထားပြီး စခရင်ကိုသာ ကြည့်၍ ရိုက်နှိပ်လေ့ကျင့်ပါက တိကျမှုနှင့် အမြန်နှုန်း နှစ်မျိုးလုံး တိုးတက်လာမည် ဖြစ်ပါသည်။'
      },
      {
        id: 'my-13',
        level: 13,
        badge: 'ရုံးသုံးစာ',
        title: 'ရုံးသုံး နှင့် စီးပွားရေး စာကြောင်းများ',
        subtitle: 'Office & Business • စာရင်းဇယား နှင့် ဆက်သွယ်ရေး',
        keysFocus: 'Business Sentences',
        text: 'လူကြီးမင်းခင်ဗျာ။ မှာယူထားသော ပစ္စည်းများကို ယနေ့ ညနေ ၅ နာရီမတိုင်မီ အရောက်ပို့ဆောင်ပေးပါမည်။ ငွေရှင်းပြေစာနှင့် စာရင်းအသေးစိတ်ကို စစ်ဆေးပြီး လက်မှတ်ရေးထိုးပေးပါရန် မေတ္တာရပ်ခံအပ်ပါသည်။'
      },
      {
        id: 'my-14',
        level: 14,
        badge: 'နည်းပညာ',
        title: 'ကွန်ပျူတာ နှင့် ဖုန်းဆိုင်သုံး စာကြောင်းများ',
        subtitle: 'Tech & Service • နေ့စဉ် နည်းပညာ ဝေါဟာရများ',
        keysFocus: 'Tech Sentences',
        text: 'ဖုန်းဆော့ဖ်ဝဲ အသစ်တင်ခြင်း ဘက်ထရီလဲလှယ်ခြင်းနှင့် မှန်ကွဲပြုပြင်ခြင်း ဝန်ဆောင်မှုများကို အာမခံဖြင့် ဆောင်ရွက်ပေးနေပါသည်။ အချက်အလက်များ မပျောက်ဆုံးစေရန် ကြိုတင်သိမ်းဆည်းထားရန် အကြံပြုအပ်ပါသည်။'
      },
      {
        id: 'my-15',
        level: 15,
        badge: 'ခွန်အားစာ',
        title: 'စိတ်ဓာတ်ခွန်အားပေး စာကြောင်းများ',
        subtitle: 'Motivational Quotes • နေ့စဉ် ကြိုးစားမှု စိတ်ဓာတ်',
        keysFocus: 'Inspiring Sentences',
        text: 'အောင်မြင်မှုဆိုသည်မှာ နေ့စဉ်ပြုလုပ်သော သေးငယ်သည့် ကြိုးစားမှုလေးများ စုပေါင်းထားခြင်း ဖြစ်ပါသည်။ အမှားလုပ်မိမှာ မကြောက်ဘဲ တစ်နေ့ထက်တစ်နေ့ ပိုကောင်းအောင် ဆက်လက်လေ့ကျင့်သွားပါ။'
      },
      {
        id: 'my-16',
        level: 16,
        badge: 'ခရီးသွား',
        title: 'မြန်မာ့ယဉ်ကျေးမှု နှင့် ခရီးသွား စာပိုဒ်',
        subtitle: 'Culture & Travel • ပုဂံ ၊ အင်းလေး ၊ မန္တလေး',
        keysFocus: 'Full Paragraph',
        text: 'ပုဂံရှေးဟောင်းယဉ်ကျေးမှုနယ်မြေ၏ နေဝင်ချိန်အလှသည် ကမ္ဘာလှည့်ခရီးသွားတိုင်းကို ဖမ်းစားနိုင်ပါသည်။ ရှမ်းပြည်နယ်ရှိ အင်းလေးကန်၏ အေးမြသော ရာသီဥတုနှင့် ခြေထောက်ဖြင့် လှေလှော်သော ဓလေ့မှာလည်း ထူးခြားလှပလှပါသည်။'
      }
    ],

    en: [
      {
        id: 'en-1',
        level: 1,
        badge: 'Basic 1',
        title: 'Home Row Foundation',
        subtitle: 'a s d f g h j k l ;',
        keysFocus: 'a s d f g h j k l ;',
        text: 'asdf jkl; asdf jkl; dad sad lad fall hall ask flask glass half dash flash salad'
      },
      {
        id: 'en-2',
        level: 2,
        badge: 'Basic 2',
        title: 'Top Row Reach',
        subtitle: 'q w e r t y u i o p',
        keysFocus: 'q w e r t y u i o p',
        text: 'quiet power water paper tower write type route quote poetry pretty quality report'
      },
      {
        id: 'en-3',
        level: 3,
        badge: 'Basic 3',
        title: 'Bottom Row Flow',
        subtitle: 'z x c v b n m , . /',
        keysFocus: 'z x c v b n m , . /',
        text: 'zoom box cave vibe name moon zero next climb brave music cabin, ocean. breeze.'
      },
      {
        id: 'en-4',
        level: 4,
        badge: 'Words 1',
        title: 'Common Everyday Words',
        subtitle: 'Building smooth rhythm across all rows',
        keysFocus: 'All lowercase',
        text: 'the quick brown fox jumps over the lazy dog while bright stars shine across the night sky'
      },
      {
        id: 'en-5',
        level: 5,
        badge: 'Shift Keys',
        title: 'Capital Letters & Proper Nouns',
        subtitle: 'Practicing Left & Right Shift ergonomics',
        keysFocus: 'Shift + A-Z',
        text: 'Yangon, Mandalay, Bagan, and Inle Lake are famous places in Myanmar. Practice makes Progress!'
      },
      {
        id: 'en-6',
        level: 6,
        badge: 'Numbers',
        title: 'Numbers & Symbols',
        subtitle: '0-9, punctuation, and office symbols',
        keysFocus: '1-0 - = , . ? !',
        text: 'Order #2026: 15 laptops, 48 cables, and 90% accuracy target. Call 09-123-456-789 at 8:30 AM.'
      },
      {
        id: 'en-7',
        level: 7,
        badge: 'Sentences',
        title: 'Daily Conversations',
        subtitle: 'Natural English flow and punctuation',
        keysFocus: 'Sentences',
        text: 'Good morning! How is your day going so far? Consistent daily practice for fifteen minutes builds effortless muscle memory.'
      },
      {
        id: 'en-8',
        level: 8,
        badge: 'Tech & Office',
        title: 'Computer & Software Vocabulary',
        subtitle: 'Modern workplace and IT terminology',
        keysFocus: 'Tech terms',
        text: 'Keyboard shortcuts, clean software design, cloud storage, wireless networks, and fast typing speed boost daily productivity.'
      },
      {
        id: 'en-9',
        level: 9,
        badge: 'Quotes',
        title: 'Inspirational Quotes',
        subtitle: 'Accuracy first, speed follows naturally',
        keysFocus: 'Quotes',
        text: 'Success is the sum of small efforts repeated day in and day out. Stay focused, keep your wrists relaxed, and trust the rhythm.'
      },
      {
        id: 'en-10',
        level: 10,
        badge: 'Mastery',
        title: 'Full Speed Paragraph Test',
        subtitle: 'Complete English touch-typing benchmark',
        keysFocus: 'Full Mastery',
        text: 'Touch typing is one of the most valuable digital skills you can master. When your fingers find every key automatically without looking down, your thoughts flow straight onto the screen with clarity, confidence, and remarkable speed.'
      },
      {
        id: 'en-11',
        level: 11,
        badge: 'Office',
        title: 'Business & Customer Emails',
        subtitle: 'Professional replies, scheduling, and notes',
        keysFocus: 'Business Writing',
        text: 'Dear Customer, thank you for visiting our shop today. Your device repair is complete and ready for pickup before 6:00 PM. Please let us know if you need any further support.'
      },
      {
        id: 'en-12',
        level: 12,
        badge: 'Daily Life',
        title: 'Everyday Practical Sentences',
        subtitle: 'Smooth full-sentence rhythm practice',
        keysFocus: 'Practical Sentences',
        text: 'A warm cup of tea on a quiet morning helps me focus on my work. Before starting a busy schedule, I always write down three clear goals for the day.'
      },
      {
        id: 'en-13',
        level: 13,
        badge: 'Wisdom',
        title: 'Proverbs & Timeless Wisdom',
        subtitle: 'Classic sayings for accuracy & cadence',
        keysFocus: 'Proverbs',
        text: 'A journey of a thousand miles begins with a single step. Slow and steady wins the race. Knowledge is a treasure that follows its owner everywhere.'
      },
      {
        id: 'en-14',
        level: 14,
        badge: 'Story',
        title: 'Travel & Storytelling Paragraph',
        subtitle: 'Extended endurance typing challenge',
        keysFocus: 'Story Paragraph',
        text: 'Golden sunlight drifted over the ancient temples of Bagan as hot air balloons rose gently into the cool morning sky. Down by the river, fishermen cast their nets in peaceful silence while the town slowly woke up to a brand new day.'
      }
    ]
  };

  // Expanded Timed Speed Test pools (20 Myanmar + 20 English sentences)
  const TIMED_POOLS = {
    my: [
      'မင်္ဂလာပါ။ ဒီနေ့ လက်ကွက်လေ့ကျင့်ဖို့ အဆင်သင့်ဖြစ်ပြီလား။',
      'မြန်မာစာ ယူနီကုဒ်ကို မှန်ကန်တိကျစွာ ရိုက်နှိပ်တတ်ခြင်းသည် အလွန်အသုံးဝင်ပါသည်။',
      'နေ့စဉ် ဆယ့်ငါးမိနစ်ခန့် ပုံမှန်လေ့ကျင့်ပေးပါက လက်ချောင်းများ သွက်လက်လာမည်။',
      'ရန်ကုန် မန္တလေး ပုဂံ အင်းလေး စသော မြို့များသည် မြန်မာနိုင်ငံ၏ လှပသော နေရာများ ဖြစ်ကြသည်။',
      'ကွန်ပျူတာ စခရင်ကိုသာ ကြည့်ပြီး လက်ကွက်မကြည့်ဘဲ ရိုက်နှိပ်နိုင်အောင် ကြိုးစားပါ။',
      'ပညာရွှေအိုး လူမခိုး ဟူသော မြန်မာစကားပုံအတိုင်း ပညာကို အစဉ်အမြဲ ရှာဖွေလေ့လာသင့်သည်။',
      'အမြန်နှုန်းထက် တိကျမှန်ကန်မှုကို အရင်ဦးစားပေးပါက အမြန်နှုန်းသည် အလိုအလျောက် တက်လာမည်။',
      'မနက်ခင်း လေနုအေးလေးကို ရှူရှိုက်ရင်း လန်းဆန်းတက်ကြွစွာ အလုပ်စတင်ကြပါစို့။',
      'စာအုပ်စာပေ လူ့မိတ်ဆွေ ဖြစ်သည့်အတွက် နေ့စဉ် စာဖတ်ခြင်းဖြင့် ဗဟုသုတ တိုးပွားစေသည်။',
      'နည်းပညာအသစ်များကို လေ့လာအသုံးချနိုင်ခြင်းသည် ခေတ်မီလူငယ်တိုင်းအတွက် အခွင့်အလမ်းကောင်း ဖြစ်သည်။',
      'လက်ညှိုးနှစ်ချောင်းကို အလယ်တန်းရှိ အဖုလေးပေါ်တွင် အမြဲအခြေချထားပါ။',
      'အချိန်ကို တန်ဖိုးထားသူတိုင်းသည် မိမိ၏ ရည်မှန်းချက်ကို မကြာခင် ရောက်ရှိနိုင်ပါသည်။',
      'ကျန်းမာရေးကောင်းမွန်စေရန် အိပ်ရေးဝအောင်အိပ်ပြီး ရေများများ သောက်ပေးသင့်ပါသည်။',
      'မိသားစုနှင့်အတူ ညစာစားရသော အချိန်လေးသည် ဘဝတွင် အပျော်ရွှင်ဆုံး အခိုက်အတန့် ဖြစ်သည်။',
      'ရွှေတိဂုံစေတီတော်ကြီးသည် ရန်ကုန်မြို့၏ ကျက်သရေဆောင် ရှေးဟောင်းစေတီတော်ကြီး ဖြစ်ပါသည်။',
      'စိတ်ရှည်သည်းခံခြင်းနှင့် ဇွဲလုံ့လရှိခြင်းသည် အခက်အခဲတိုင်းကို ကျော်လွှားနိုင်သော စွမ်းအားဖြစ်သည်။',
      'ကွန်ပျူတာဖြင့် စာရင်းဇယားများ ပြုစုရာတွင် စာရိုက်မြန်ဆန်ပါက အချိန်များစွာ သက်သာစေသည်။',
      'သန့်ရှင်းသပ်ရပ်သော အလုပ်စားပွဲလေးသည် စိတ်ကြည်လင်ပြီး အလုပ်တွင်ကျယ်စေပါသည်။',
      'မိတ်ဆွေကောင်းများနှင့် ပေါင်းသင်းခြင်းဖြင့် ဘဝခရီးလမ်း ပိုမိုသာယာဖြောင့်ဖြူးစေသည်။',
      'ယနေ့ ကြိုးစားသင်ယူထားသော ပညာရပ်များသည် မနက်ဖြန်အတွက် အကောင်းဆုံး ရင်းနှီးမြှုပ်နှံမှု ဖြစ်သည်။'
    ],
    en: [
      'Touch typing lets your ideas flow smoothly onto the screen without ever looking down at the keys.',
      'Focus on steady accuracy first, and your typing speed will naturally climb week after week.',
      'Warm light falls across the wooden desk as crisp mechanical keystrokes set a calm morning rhythm.',
      'Practicing both Myanmar and English typing makes communication faster in every workplace and school.',
      'Keep your shoulders relaxed, place your index fingers on F and J, and return to the home row often.',
      'Small improvements made consistently every single day lead to extraordinary mastery over time.',
      'Clean software feels effortless to use when typography, spacing, and tactile feedback work in harmony.',
      'Reading great books and writing clear messages sharpen both your thinking and your typing fluency.',
      'From Yangon to Mandalay, learners everywhere are building strong digital skills for the future.',
      'Take a deep breath, keep your eyes on the upcoming word, and let your fingers dance across the board.',
      'Every expert typist started slowly, learning one key at a time with patience and steady focus.',
      'Use the opposite pinky finger for the Shift key so your hands always stay balanced and relaxed.',
      'Good posture keeps your wrists comfortable even during long afternoon study or office sessions.',
      'Clear communication saves time, prevents mistakes, and builds lasting trust with every customer.',
      'Fresh morning air, a tidy desk, and a clear checklist turn big projects into joyful daily wins.',
      'Technology moves quickly, yet timeless habits like curiosity and discipline never go out of style.',
      'Type with a light, even touch instead of pressing hard so your fingers glide effortlessly.',
      'When you make a mistake, calmly tap Backspace, keep your rhythm, and finish the sentence strong.',
      'Golden lanterns glow softly above the quiet street as the evening breeze cools the tropical air.',
      'Practice for ten focused minutes today and watch your speed record climb higher tomorrow.'
    ]
  };

  // Dedicated Sentence Race game sentences (crisp, fun, well-paced lengths!)
  const RACE_SENTENCES = {
    my: [
      'မင်္ဂလာပါ။ ကွန်ပျူတာ လက်ကွက်ကို မြန်မြန်ဆန်ဆန် ရိုက်နိုင်အောင် အတူတူ လေ့ကျင့်ကြပါစို့။',
      'ပညာရွှေအိုး လူမခိုး ဟူသော စကားပုံအတိုင်း နေ့စဉ် ဗဟုသုတ အသစ်များ ရှာဖွေလေ့လာပါ။',
      'ရန်ကုန် မန္တလေး ပုဂံ နှင့် အင်းလေးကန်တို့သည် မြန်မာနိုင်ငံ၏ အလှဆုံး နေရာများ ဖြစ်ကြသည်။',
      'လက်ချောင်းဆယ်ချောင်းလုံးကို မှန်ကန်စွာ အသုံးပြုပြီး စခရင်ကိုသာ ကြည့်၍ ရိုက်နှိပ်လေ့ကျင့်ပါ။',
      'အမြန်နှုန်းထက် တိကျမှန်ကန်မှုကို ဦးစားပေးလေ့ကျင့်ပါက မကြာခင် ကျွမ်းကျင်လာပါမည်။',
      'မနက်ခင်း နေရောင်ခြည်အောက်တွင် လန်းဆန်းတက်ကြွစွာဖြင့် အလုပ်သစ်များကို စတင်လိုက်ပါ။',
      'နည်းပညာခေတ်တွင် မြန်မာစာနှင့် အင်္ဂလိပ်စာ နှစ်မျိုးလုံး ကျွမ်းကျင်စွာ ရိုက်တတ်ခြင်းသည် အားသာချက် ဖြစ်သည်။',
      'ကြိုးစားမှုနှင့် ဇွဲလုံ့လရှိသူတိုင်းသည် မိမိ၏ ပန်းတိုင်သို့ အောင်မြင်စွာ ရောက်ရှိနိုင်ပါသည်။',
      'စာအုပ်စာပေသည် လူ့မိတ်ဆွေကောင်း ဖြစ်သဖြင့် အားလပ်ချိန်တိုင်း စာဖတ်သင့်ပါသည်။',
      'သန့်ရှင်းသပ်ရပ်သော စားပွဲပေါ်တွင် စိတ်အေးချမ်းသာစွာ လက်ကွက်လေ့ကျင့်ခြင်းသည် အလွန်ပျော်စရာကောင်းသည်။'
    ],
    en: [
      'Keep your eyes on the road ahead and let your fingers fly smoothly across the home row keys.',
      'Golden sunlight shines over the quiet hills as your racing car speeds toward the checkered flag.',
      'Steady accuracy beats frantic rushing every single time in a true championship typing race.',
      'Mastering both Myanmar and English keyboards unlocks faster work and effortless communication.',
      'Place your index fingers on F and J, relax your wrists, and enjoy the rhythm of every keystroke.',
      'Small daily practice sessions build muscle memory that stays with you for an entire lifetime.',
      'From Yangon to Bagan, technology connects bright minds and creative builders everywhere.',
      'Stay calm when a tricky word appears, trust your finger placement, and surge past the finish line.',
      'Clean design, fast reflexes, and crisp typography make every minute of practice feel rewarding.',
      'Every champion began as a beginner who refused to quit and practiced a little bit every day.'
    ]
  };

  // Word Rain Mini-Game pools (Easy / Medium / Hard)
  const GAME_WORDS = {
    my: {
      easy: ['မေမေ', 'ဖေဖေ', 'စာအုပ်', 'ရေ', 'လမ်း', 'အိမ်', 'ပန်း', 'မိုး', 'နေ', 'လ', 'ငါး', 'ကလေး', 'စကား', 'ဆရာ', 'သစ်', 'တော', 'တောင်', 'ညနေ', 'မနက်', 'လှပ', 'စားပွဲ', 'ပန်းသီး', 'မီးအိမ်', 'အလင်း'],
      medium: ['မြန်မာ', 'ကျောင်း', 'ရန်ကုန်', 'မန္တလေး', 'ပျော်ရွှင်', 'ကျေးဇူး', 'ကွန်ပျူတာ', 'လက်ကွက်', 'ရွှေရောင်', 'ကြယ်စင်', 'နှလုံးသား', 'သာယာ', 'မြို့တော်', 'ထိုင်ခုံ', 'ခရီးသွား', 'ပုဂံ', 'အင်းလေး', 'အောင်မြင်', 'သီချင်း', 'မိတ်ဆွေ'],
      hard: ['မင်္ဂလာပါ', 'တက္ကသိုလ်', 'သင်္ဘော', 'ကျွမ်းကျင်', 'နေကောင်းလား', 'နည်းပညာ', 'ပညာရေး', 'ကျန်းမာရေး', 'လေ့ကျင့်ခန်း', 'စကားပုံ', 'အမြန်နှုန်း', 'တိကျမှု', 'ယဉ်ကျေးမှု', 'ရွှေတိဂုံ', 'ဝန်ဆောင်မှု', 'အင်္ဂလိပ်စာ']
    },
    en: {
      easy: ['sun', 'sky', 'tea', 'code', 'book', 'star', 'gold', 'jade', 'wind', 'rain', 'home', 'desk', 'lamp', 'note', 'fast', 'flow', 'hand', 'type', 'word', 'calm', 'tree', 'bird', 'moon', 'glow'],
      medium: ['typing', 'rhythm', 'garden', 'bright', 'silver', 'pagoda', 'breeze', 'smooth', 'master', 'window', 'screen', 'planet', 'forest', 'coffee', 'modern', 'laptop', 'golden', 'rocket', 'sprint', 'melody'],
      hard: ['keyboard', 'accuracy', 'myanmar', 'velocity', 'practice', 'harmony', 'shortcut', 'discipline', 'elephant', 'mountain', 'sunshine', 'creative', 'champion', 'adventure', 'brilliant', 'confident']
    }
  };

  // Balloon Pop Mini-Game pools (Easy = single letters/consonants, Medium = short words, Hard = complex words)
  const BALLOON_POOLS = {
    my: {
      easy: ['က', 'ခ', 'င', 'စ', 'ဆ', 'ည', 'တ', 'ထ', 'န', 'ပ', 'ဖ', 'ဗ', 'ဘ', 'မ', 'ယ', 'ရ', 'လ', 'ဝ', 'သ', 'ဟ', 'အ', 'ဒ', 'ဓ', 'ဂ'],
      medium: ['ကေ', 'မာ', 'နေ', 'ရေ', 'လမ်း', 'ပန်း', 'အိမ်', 'မိုး', 'စာ', 'ကား', 'နာ', 'သား', 'ငါး', 'တောင်', 'မြစ်', 'ကြယ်', 'လှ', 'ရွှေ'],
      hard: ['ကျောင်း', 'မြန်မာ', 'ရန်ကုန်', 'မင်္ဂလာ', 'လက်ကွက်', 'ပျော်ရွှင်', 'ကွန်ပျူတာ', 'စက္ကူ', 'သင်္ဘော', 'မန္တလေး', 'ကျေးဇူး', 'တက္ကသိုလ်']
    },
    en: {
      easy: ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', 'q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p', 'z', 'x', 'c', 'v', 'b', 'n', 'm'],
      medium: ['cat', 'sun', 'joy', 'run', 'sky', 'key', 'win', 'top', 'gem', 'cup', 'red', 'day', 'fun', 'zen', 'fly', 'ace', 'pop', 'art'],
      hard: ['flash', 'spark', 'swift', 'crown', 'pearl', 'flame', 'glide', 'focus', 'bloom', 'cloud', 'storm', 'magic', 'dream', 'light']
    }
  };

  function generateTimedPassage(lang, sentenceCount) {
    const pool = TIMED_POOLS[lang] || TIMED_POOLS.en;
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    const chosen = [];
    for (let i = 0; i < (sentenceCount || 6); i++) {
      chosen.push(shuffled[i % shuffled.length]);
    }
    return chosen.join(' ');
  }

  function pickRaceSentence(lang, excludeText) {
    const pool = RACE_SENTENCES[lang] || RACE_SENTENCES.en;
    const filtered = pool.filter((s) => s !== excludeText);
    const list = filtered.length ? filtered : pool;
    return list[Math.floor(Math.random() * list.length)];
  }

  global.TypingCurriculum = {
    LESSONS,
    TIMED_POOLS,
    RACE_SENTENCES,
    GAME_WORDS,
    BALLOON_POOLS,
    generateTimedPassage,
    pickRaceSentence
  };
})(typeof window !== 'undefined' ? window : globalThis);
