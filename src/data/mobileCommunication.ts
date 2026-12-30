import { Course } from '../types/course';

export const mobileCommunicationCourse: Course = {
  slug: 'mobile-communication',
  code: 'CS404',
  title: {
    en: 'Mobile Communication Systems',
    ar: 'نظم الاتصالات المتنقلة (Mobile Communication)',
  },
  shortDescription: {
    en: '1G–5G-Advanced, Wi-Fi 1–7, IoT, waveforms & QPSK, dB/dBm, antennas, Friis & 2-Ray, Doppler, MRC, MIMO/Alamouti, OFDM, and cellular queueing.',
    ar: 'أجيال 1G–5G، معايير Wi-Fi 1–7، إنترنت الأشياء، الموجات و QPSK، الديسبل، الهوائيات، Friis و 2-Ray، دوبلر، MRC، MIMO/Alamouti، OFDM، والخلايا والطوابير.',
  },
  lecturer: {
    en: 'Prof. Dr. Hassan Al-Mahdi',
    ar: 'أ.د. حسن المهدي',
  },
  lectureCount: 8,
  examCoverage: {
    en: 'Lectures 1–8 + Midterms (24–27) + Finals (24–26) + 50 MCQ Test Bank + 10 Worked Problems',
    ar: 'المحاضرات ١–٨ + ميدترم (٢٤–٢٧) + فاينال (٢٤–٢٦) + بنك ٥٠ سؤال + ١٠ مسائل محلولة',
  },
  pageEstimate: {
    en: '~22 pages',
    ar: '~٢٢ صفحة',
  },
  accentEmoji: '📡',
  badges: [
    { en: '8 Lectures + Finals', ar: '٨ محاضرات + تجميعة الفاينال' },
    { en: '10 Worked Problems', ar: '١٠ مسائل امتحان محلولة' },
    { en: '12 Visual Diagrams', ar: '١٢ مخطط توضيحي' },
  ],
  sections: [
    // =========================================================================
    // SECTION 1: LECTURE 1
    // =========================================================================
    {
      id: 'mc-lec-1',
      numberLabel: { en: 'Lecture 1', ar: 'المحاضرة ١' },
      title: {
        en: 'Wireless Evolution, Wi-Fi 1–7, IoT, Topologies & Channel Basics',
        ar: 'تطور الشبكات اللاسلكية و Wi-Fi 1–7 و IoT والطوبولوجيا وأساسيات القناة',
      },
      subtitle: {
        en: '1G–5G-Advanced services, Wi-Fi 6/6E vs. 5G, IoT workflow, network topologies, and channel gain.',
        ar: 'خدمات الأجيال 1G–5G، تكامل Wi-Fi 6/6E مع 5G، خطوات IoT، طوبولوجيا الشبكات، وكسب القناة.',
      },
      sectionType: 'lecture',
      estimatedReadMinutes: 10,
      blocks: [
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Why Wireless Communication & Cellular Generations (1G to 5G-Advanced)',
            ar: 'لماذا الاتصالات اللاسلكية وتطور الأجيال الخلوية (1G إلى 5G-Advanced)',
          },
          examTag: 'repeated',
          examSource: 'Midterm 2025/26 Q3 & Test Bank Q1–Q6',
        },
        {
          type: 'bullets',
          items: [
            {
              text: {
                en: '**Key Wireless Advantages**: Driven by mobile devices, IoT, wearables, and connected/autonomous vehicles — providing **mobility and flexibility**, **seamless mobility** (staying connected while moving), and **rapid, cost-effective deployment** where cabling is expensive or impossible.',
                ar: '**أهم مزايا الاتصالات اللاسلكية**: مدفوعة بالهواتف الذكية و IoT والأجهزة القابلة للارتداء والسيارات الذكية؛ وتوفر **الحركة والمرونة**، و**الاتصال المستمر أثناء الحركة (Seamless Mobility)**، و**التركيب السريع منخفض التكلفة** في الأماكن التي يصعب فيها تمديد الكابلات.',
              },
              examTag: 'repeated',
              examSource: 'Midterm 2025/26 Q3, Test Bank Q1–Q6',
            },
            {
              text: {
                en: '**1G (1980s) & 2G (1990s)**: **1G** was analog voice-only using FM and FDMA (AMPS, NMT, TACS). **2G** introduced digital cellular for Voice + SMS using TDMA & CDMA (GSM, GPRS, EDGE).',
                ar: '**الجيل الأول 1G والثاني 2G**: اعتمد **1G** على الصوت التناظري فقط بتقنية FM و FDMA (مثل AMPS). بينما نقل **2G** الشبكات للعصر الرقمي لدعم الصوت و SMS باستخدام TDMA و CDMA (مثل GSM و EDGE).',
              },
            },
            {
              text: {
                en: '**3G (2000s) & 4G (2010s)**: **3G** delivered mobile broadband and multimedia internet via WCDMA / UMTS. **4G** introduced an **All-IP network** with high-speed mobile internet via LTE and OFDMA.',
                ar: '**الجيل الثالث 3G والرابع 4G**: قدّم **3G** الإنترنت والوسائط المتعددة عبر WCDMA / UMTS، بينما أسس **4G** شبكة **All-IP** كاملة بسرعات عالية عبر LTE و OFDMA.',
              },
            },
            {
              text: {
                en: '**5G (2020s) & 5G-Advanced**: Built on Massive MIMO, mmWave, and AI-enhanced networks, divided into 3 core service categories:',
                ar: '**الجيل الخامس 5G و 5G-Advanced**: يعتمد على Massive MIMO و mmWave والشبكات المعززة بالذكاء الاصطناعي، وينقسم إلى ٣ فئات خدمات رئيسية:',
              },
              examTag: 'repeated',
              examSource: 'Midterm 2026/27 & Test Bank Q13',
            },
            {
              text: {
                en: '**5G 3 Service Pillars**: **eMBB** (enhanced Mobile Broadband: multi-Gbps, AR/VR, 4K/8K), **URLLC** (Ultra-Reliable Low-Latency: sub-ms for autonomous driving, robotics, tele-surgery), and **mMTC** (massive Machine-Type Communication: ultra-dense low-power IoT sensors).',
                ar: '**أعمدة خدمات 5G الثلاثة**: **eMBB** (نطاق عريض بسرعات جيجابت للبث والواقع الافتراضي)، و**URLLC** (موثوقية فائقة وزمن تأخير أقل من مللي ثانية للسيارات ذاتية القيادة والجراحة عن بُعد)، و**mMTC** (كثافة ضخمة من مستشعرات IoT منخفضة الطاقة).',
              },
              examTag: 'repeated',
              examSource: 'Test Bank Q13, Midterm 2026/27',
            },
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Wi-Fi Standards (Wi-Fi 1 to Wi-Fi 7) & 5G Complementarity',
            ar: 'معايير Wi-Fi (من Wi-Fi 1 إلى Wi-Fi 7) والتكامل مع 5G',
          },
          examTag: 'repeated',
          examSource: 'Test Bank Q7–Q14, Midterm 2026/27',
        },
        {
          type: 'table',
          caption: {
            en: 'IEEE 802.11 / Wi-Fi Generations Comparison',
            ar: 'مقارنة أجيال شبكات IEEE 802.11 / Wi-Fi',
          },
          examTag: 'on-exam',
          examSource: 'Test Bank Q7–Q12, Lec 8 Slide 60',
          headers: [
            { en: 'Standard (Wi-Fi)', ar: 'المعيار (Wi-Fi)' },
            { en: 'Frequency Band', ar: 'نطاق التردد' },
            { en: 'Key Features & Max Rate', ar: 'أهم المميزات والسرعة القصوى' },
          ],
          rows: [
            [
              { en: '`802.11b` (Wi-Fi 1)', ar: '`802.11b` (Wi-Fi 1)' },
              { en: '$2.4\\text{ GHz}$', ar: '$2.4\\text{ GHz}$' },
              { en: 'Up to $11\\text{ Mbps}$ (*Test Bank Q7*)', ar: 'يصل إلى $11\\text{ Mbps}$ (*بنك الأسئلة Q7*)' },
            ],
            [
              { en: '`802.11a` (Wi-Fi 2)', ar: '`802.11a` (Wi-Fi 2)' },
              { en: '$5\\text{ GHz}$', ar: '$5\\text{ GHz}$' },
              { en: 'Up to $54\\text{ Mbps}$, OFDM (*Test Bank Q8*)', ar: 'يصل إلى $54\\text{ Mbps}$ بتقنية OFDM (*بنك الأسئلة Q8*)' },
            ],
            [
              { en: '`802.11g` (Wi-Fi 3)', ar: '`802.11g` (Wi-Fi 3)' },
              { en: '$2.4\\text{ GHz}$', ar: '$2.4\\text{ GHz}$' },
              { en: 'Up to $54\\text{ Mbps}$, backward compatible with `802.11b`', ar: 'يصل إلى $54\\text{ Mbps}$ ومتوافق مع `802.11b`' },
            ],
            [
              { en: '`802.11n` (Wi-Fi 4)', ar: '`802.11n` (Wi-Fi 4)' },
              { en: 'Dual-band ($2.4 / 5\\text{ GHz}$)', ar: 'ثنائي النطاق ($2.4 / 5\\text{ GHz}$)' },
              { en: 'Introduced **MIMO**, up to $600\\text{ Mbps}$', ar: 'قدّم تقنية **MIMO** وسرعة حتى $600\\text{ Mbps}$' },
            ],
            [
              { en: '`802.11ac` (Wi-Fi 5)', ar: '`802.11ac` (Wi-Fi 5)' },
              { en: '$5\\text{ GHz}$', ar: '$5\\text{ GHz}$' },
              { en: 'Wider channels, MU-MIMO, multi-Gbps', ar: 'قنوات أعرض و MU-MIMO وسرعات متعددة الجيجابت' },
            ],
            [
              { en: '`802.11ax` (Wi-Fi 6)', ar: '`802.11ax` (Wi-Fi 6)' },
              { en: '$2.4 / 5\\text{ GHz}$', ar: '$2.4 / 5\\text{ GHz}$' },
              { en: 'OFDMA + **Target Wake Time (TWT)** for battery saving (*Repeated!*)', ar: 'تقنية OFDMA + **Target Wake Time (TWT)** لجدولة النوم وتوفير البطارية (*متكرر!*)' },
            ],
            [
              { en: 'Wi-Fi 6E', ar: 'Wi-Fi 6E' },
              { en: '$2.4 / 5 /$ $6\\text{ GHz}$', ar: '$2.4 / 5 /$ $6\\text{ GHz}$' },
              { en: 'Adds the $6\\text{ GHz}$ unlicensed band (*Test Bank Q9*)', ar: 'يضيف نطاق $6\\text{ GHz}$ غير المرخص (*بنك الأسئلة Q9*)' },
            ],
            [
              { en: '`802.11be` (Wi-Fi 7)', ar: '`802.11be` (Wi-Fi 7)' },
              { en: '$2.4 / 5 / 6\\text{ GHz}$', ar: '$2.4 / 5 / 6\\text{ GHz}$' },
              { en: 'Next-generation multi-link Wi-Fi (*Lec 8 Slide 60*)', ar: 'الجيل الأحدث متعدد الروابط Multi-Link (*محاضرة 8*)' },
            ],
          ],
        },
        {
          type: 'callout',
          variant: 'repeated-exam',
          title: {
            en: 'Wi-Fi 6 vs. 5G Complementarity & TWT',
            ar: 'التكامل بين Wi-Fi 6 و 5G وميزة TWT',
          },
          body: {
            en: 'Wi-Fi 6 and 5G are **complementary**, not replacements: Wi-Fi 6 handles **high-capacity indoor local access** on **unlicensed spectrum**, while 5G handles **wide-area outdoor mobility and cellular handoff** on **licensed spectrum**. Wi-Fi 6 uses **TWT (Target Wake Time)** to schedule sleep/wake cycles and extend IoT/mobile battery life.',
            ar: 'شبكتا Wi-Fi 6 و 5G **مكمّلتان لبعضهما**: يتولى Wi-Fi 6 **الوصول المحلي عالي السعة داخل المباني** على **ترددات غير مرخصة**، بينما يتولى 5G **التنقل واسع النطاق في الخارج والـ Handoff** على **ترددات مرخصة**. كما يعتمد Wi-Fi 6 على **TWT** لتوفير طاقة البطارية.',
          },
          examSource: 'Test Bank Q10–Q14 & Midterm 2026/27',
          isExamQuestion: true,
        },
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Internet of Things (IoT), Topologies & Channel Basics',
            ar: 'إنترنت الأشياء (IoT) وطوبولوجيا الشبكات وأساسيات القناة',
          },
          examTag: 'repeated',
          examSource: 'Midterm 2024/25, 2025/26, 2026/27',
        },
        {
          type: 'bullets',
          items: [
            {
              text: {
                en: '**4-Step IoT Workflow**: **Sense** (1st step!) $\\rightarrow$ **Communicate** $\\rightarrow$ **Analyze** $\\rightarrow$ **Act**.',
                ar: '**خطوات عمل IoT الأربع**: **Sense (الاستشعار - الخطوة الأولى!)** $\\rightarrow$ **Communicate** $\\rightarrow$ **Analyze** $\\rightarrow$ **Act**.',
              },
              examTag: 'on-exam',
              examSource: 'Test Bank Q16',
            },
            {
              text: {
                en: '**IoT Wireless Selection**: ID & access cards $\\rightarrow$ **RFID / NFC**; smart-home sensors & wearables $\\rightarrow$ **BLE, Zigbee, Thread**; battery sensor sending tiny data over $10\\text{ km}$ $\\rightarrow$ **LPWAN (low data rate, long range)**.',
                ar: '**اختيار تقنية IoT**: بطاقات الهوية والدخول $\\rightarrow$ **RFID / NFC**؛ مستشعرات المنزل الذكي والأجهزة القابلة للارتداء $\\rightarrow$ **BLE, Zigbee, Thread**؛ مستشعر بطارية يرسل بيانات صغيرة لمسافة $10\\text{ km}$ $\\rightarrow$ **LPWAN (معدل بيانات منخفض ومدى طويل)**.',
              },
              examTag: 'on-exam',
              examSource: 'Test Bank Q17–Q19',
            },
            {
              text: {
                en: '**4 Wireless Topologies**: (1) **Infrastructure, Single-Hop** (phone to Wi-Fi AP / Base Station wired to ISP), (2) **Infrastructure, Multi-Hop (Wireless Mesh)** (APs relay wirelessly and **self-heal** around failed links), (3) **No Infrastructure, Single-Hop** (direct P2P like Bluetooth), (4) **No Infrastructure, Multi-Hop (Ad-Hoc / MANET / VANET)** (cars in a **VANET** self-organize and forward safety packets).',
                ar: '**طوبولوجيا الشبكات اللاسلكية الأربع**: (1) **بنية تحتية بوثبة واحدة (Infrastructure Single-Hop)** مثل الهاتف مع الراوتر، (2) **بنية تحتية متعددة الوثبات (Wireless Mesh)** تعيد التوجيه ذاتياً (**Self-healing**) عند تعطل رابط، (3) **بدون بنية تحتية بوثبة واحدة** مثل Bluetooth، (4) **بدون بنية تحتية متعددة الوثبات (Ad-Hoc / MANET / VANET)** حيث تتعاون السيارات في **VANET** ذاتياً لتمرير الرسائل.',
              },
              examTag: 'repeated',
              examSource: 'Midterm 2025/26 Q4–Q5, Midterm 2026/27 Q16–18, Test Bank Q25',
            },
            {
              text: {
                en: '**Mobile vs. Nomadic**: A **mobile** system keeps communication alive *while moving* (handoff); a **nomadic** system only operates when stationary.',
                ar: '**النظام المتنقل (Mobile) مقابل الموضعي (Nomadic)**: يحافظ النظام **المتنقل** على الاتصال *أثناء الحركة* (عبر Handoff)، أما **Nomadic** فيعمل فقط أثناء الثبات.',
              },
              examTag: 'on-exam',
              examSource: 'Test Bank Q24',
            },
            {
              text: {
                en: '**Channel Gain**: Ratio $P_r / P_t$ measuring how strongly a signal is received (used for **link adaptation**). Trap: $-60\\text{ dB}$ is **higher (stronger)** than $-80\\text{ dB}$!',
                ar: '**كسب القناة (Channel Gain)**: النسبة $P_r / P_t$ وتقيس قوة استقبال الإشارة (وتُستخدم في **Link Adaptation**). انتبه: $-60\\text{ dB}$ **أعلى وأقوى** من $-80\\text{ dB}$!',
              },
              examTag: 'repeated',
              examSource: 'Midterm 2025/26 Q1–Q2, Test Bank Q20–Q23',
            },
            {
              text: {
                en: '**4 Factors Influencing Channel Gain**: (1) **Path Loss** (distance attenuation), (2) **Shadowing** (large obstacles: buildings, hills, trees), (3) **Multipath Fading** (interference of reflected/diffracted/scattered waves), (4) **Doppler Shift** (relative Tx/Rx motion).',
                ar: '**العوامل الأربعة المؤثرة على كسب القناة**: (1) **فقد المسار (Path Loss)** مع المسافة، (2) **التظليل (Shadowing)** بسبب المباني والتلال، (3) **تلاشي تعدد المسارات (Multipath Fading)**، (4) **إزاحة دوبلر (Doppler Shift)** بسبب الحركة النسبية.',
              },
              examTag: 'repeated',
              examSource: 'Midterm 2024/25 Q3 & Test Bank Q22',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SECTION 2: LECTURE 2
    // =========================================================================
    {
      id: 'mc-lec-2',
      numberLabel: { en: 'Lecture 2', ar: 'المحاضرة ٢' },
      title: {
        en: 'Digital Comm Chain, Sinusoids, Fourier, Modulation & QPSK',
        ar: 'مخطط الاتصالات الرقمية والموجات الجيبية وفورييه والتضمين و QPSK',
      },
      subtitle: {
        en: 'Block diagram, phase-to-time shift, odd harmonics, baud vs. bit rate, QPSK I-Q mapping, and pulse shaping.',
        ar: 'مخطط النظام الرقمي، العلاقة بين الطور والزمن، التوافقيات الفردية، معدل البت والبود، QPSK، وتشكيل النبضات.',
      },
      sectionType: 'lecture',
      estimatedReadMinutes: 12,
      blocks: [
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Digital Communication System Block Diagram & RF Chain',
            ar: 'مخطط نظام الاتصالات الرقمية وسلسلة الترددات الراديوية (RF Chain)',
          },
          examTag: 'repeated',
          examSource: 'Midterm 2024/25 Q1–Q2 & Test Bank Q47–Q48',
        },
        {
          type: 'math',
          caption: {
            en: 'End-to-End Digital Communication Chain (Exam Essay Favorite)',
            ar: 'سلسلة نظام الاتصالات الرقمية كاملة (سؤال مقالي متكرر في الميدترم)',
          },
          examTag: 'repeated',
          examSource: 'Midterm 2024/25 Q1–Q2',
          isExamQuestion: true,
          latex: String.raw`\text{Source} \rightarrow \text{Source Enc} \rightarrow \text{Channel Enc} \rightarrow \text{Modulator} \rightarrow \text{Channel (+Noise)} \rightarrow \text{Demodulator} \rightarrow \text{Channel Dec} \rightarrow \text{Source Dec} \rightarrow \text{Sink}`,
        },
        {
          type: 'bullets',
          items: [
            {
              text: {
                en: '**Input Transducer**: Converts physical quantity (sound, temperature) into an electrical signal. **Transmitter** encodes, modulates, and shapes bits into RF signals. **Channel** adds path loss, noise, and interference. **Receiver** demodulates and decodes back to original baseband data.',
                ar: '**محول الدخل (Input Transducer)**: يحوّل الكمية الفيزيائية (كالصوت والحرارة) إلى إشارة كهربائية. يقوم **المرسل** بالترميز والتضمين للـ RF، وتضيف **القناة** الفقد والضوضاء، ويستعيد **المستقبل** البيانات الأصلية.',
              },
              examTag: 'on-exam',
              examSource: 'Test Bank Q47–Q48',
            },
            {
              text: {
                en: '**Analog Repeater vs. Digital Regenerator**: Analog repeaters amplify **both signal and noise** together; digital regenerators detect $0/1$ bits and **rebuild a clean signal** (enabling error correction, compression, and encryption).',
                ar: '**المكرر التناظري مقابل المجدد الرقمي**: المكرر التناظري يضخم **الإشارة والضوضاء معاً**، أما المجدد الرقمي فيستخلص البتات $0/1$ و**يعيد بناء إشارة نظيفة** (مما يتيح تصحيح الأخطاء والضغط والتشفير).',
              },
            },
          ],
        },
        {
          type: 'image',
          src: '/assets/mobcom_sys_architecture_rf.png',
          alt: {
            en: 'Digital Communication Architecture, RF Chain, and Analog vs Digital Regeneration',
            ar: 'معمارية الاتصالات الرقمية وسلسلة RF والمقارنة بين التناظري والرقمي',
          },
          caption: {
            en: 'Lecture 2: Digital communication block diagram, RF front-end chain, and analog vs. digital regeneration.',
            ar: 'المحاضرة ٢: مخطط الاتصالات الرقمية وسلسلة RF والفرق بين التكرار التناظري وإعادة التوليد الرقمي.',
          },
          examTag: 'repeated',
          examSource: 'Midterm 2024/25',
        },
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Waveforms, Sinusoids & Phase-to-Time Shift',
            ar: 'الأشكال الموجية والدالة الجيبية وإزاحة الطور',
          },
          examTag: 'repeated',
          examSource: 'Midterm 2025/26 Q6–Q7, Midterm 2026/27 Q19–21, Test Bank Q26–30',
        },
        {
          type: 'bullets',
          items: [
            {
              text: {
                en: '**Waveform vs. Signal Waveform**: A *waveform* is any time-varying physical quantity; a *signal waveform* deliberately **conveys, represents, or measures information** (ECG, Morse tone, digital HIGH/LOW). *Every signal waveform is a waveform, not vice versa.*',
                ar: '**الشكل الموجي (Waveform) مقابل إشارة المعلومات (Signal Waveform)**: الـ Waveform هو أي تغيّر زمني، أما الـ Signal Waveform فيحمل أو يقيس **معلومة مقصودة** (مثل ECG أو النبضات الرقمية). *كل إشارة هي شكل موجي وليس العكس.*',
              },
            },
            {
              text: {
                en: '**Decaying Sinusoid**: Its **amplitude decreases over time** (unlike a pure sinusoid). Phase comparison between two waves is meaningful **only when they have the same frequency**.',
                ar: '**الموجة الجيبية المتضائلة (Decaying Sinusoid)**: **تتناقص سعتها (Amplitude) مع الزمن**. ومقارنة الطور (Phase) بين موجتين لها معنى **فقط إذا تساوى ترددهما**.',
              },
              examTag: 'on-exam',
              examSource: 'Test Bank Q26 & Q30',
            },
            {
              text: {
                en: '**5 Key Points on One Cycle**: $0^\\circ (0)$, $90^\\circ (+A)$, $135^\\circ (\\sin 135^\\circ = \\frac{\\sqrt{2}}{2} \\approx 0.707A)$, $180^\\circ (0)$, $270^\\circ (-A)$, $360^\\circ (0)$.',
                ar: '**أهم ٥ نقاط في الدورة الواحدة**: $0^\\circ (0)$، $90^\\circ (+A)$، $135^\\circ (0.707A)$، $180^\\circ (0)$، $270^\\circ (-A)$، $360^\\circ (0)$.',
              },
            },
          ],
        },
        {
          type: 'math',
          caption: {
            en: 'Sinusoid Equation, Frequency-Period & Phase-to-Time Shift',
            ar: 'معادلة الموجة الجيبية والعلاقة بين التردد والزمن الدوري وإزاحة الطور',
          },
          examTag: 'repeated',
          examSource: 'Midterm 2025/26 Q6–7, Test Bank Q29',
          isFormula: true,
          latex: String.raw`x(t) = A\sin(2\pi f t + \phi), \qquad f = \frac{1}{T}\;(1\text{ GHz} = 10^9\text{ Hz}), \qquad \Delta t = \left(\frac{\theta}{360^\circ}\right) T`,
        },
        {
          type: 'image',
          src: '/assets/mobcom_wave_sinusoid_decay.png',
          alt: {
            en: 'Waveforms, Sinusoid Key Points, Decaying Sinusoid, and Phase Shifts',
            ar: 'الأشكال الموجية ونقاط الدورة الجيبية والموجة المتضائلة وإزاحات الطور',
          },
          caption: {
            en: 'Sinusoid key cycle points (0°, 90°, 135°, 180°, 270°), decaying amplitude, and phase shift vs. time delay.',
            ar: 'النقاط الأساسية للموجة الجيبية، وتلاشي السعة، وإزاحة الطور مقارنة بالتأخير الزمني.',
          },
        },
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Time vs. Frequency Domain, Fourier Transform & Square Wave Odd Harmonics',
            ar: 'المجال الزمني مقابل الترددي وتحويل فورييه والتوافقيات الفردية للموجة المربعة',
          },
          examTag: 'repeated',
          examSource: 'Midterm 2026/27 Q23–24, Test Bank Q39–45',
        },
        {
          type: 'bullets',
          items: [
            {
              text: {
                en: '**Time vs. Frequency Domain & Fourier Transform**: Time domain shows amplitude vs. time $x(t)$; Frequency domain shows strength of each frequency component $X(f)$. **Fourier Transform** converts between the two.',
                ar: '**المجال الزمني والترددي وتحويل Fourier**: يوضح المجال الزمني تغيّر السعة مع الزمن $x(t)$، بينما يوضح المجال الترددي قوة كل تردد $X(f)$، ويربط بينهما **تحويل Fourier**.',
              },
              examTag: 'repeated',
              examSource: 'Midterm 2026/27 Q23–24, Test Bank Q39–41',
            },
            {
              text: {
                en: '**Pure Sine & Square Wave Odd Harmonics**: A pure sine wave appears as **one single spectral line** at $f$ with height $A$. A square wave sums **odd harmonics** ($f, 3f, 5f, 7f, \\dots$) with amplitude $A_{2k-1} = \\frac{4A}{(2k-1)\\pi}$ — adding more harmonics approaches an ideal square wave, and amplitude **decreases** as harmonic order rises.',
                ar: '**الموجة الجيبية والمربعة**: تظهر الموجة الجيبية كـ **خط طيفي واحد** عند $f$ بارتفاع $A$. أما الموجة المربعة فتتكون من **التوافقيات الفردية** ($f, 3f, 5f, 7f, \\dots$) بسعة $A_{2k-1} = \\frac{4A}{(2k-1)\\pi}$؛ وكلما زادت التوافقيات اقتربت من المربع المثالي وتناقصت سعتها.',
              },
              examTag: 'on-exam',
              examSource: 'Test Bank Q42–45',
            },
          ],
        },
        {
          type: 'image',
          src: '/assets/mobcom_wave_time_freq_square.png',
          alt: {
            en: 'Time Domain vs Frequency Domain and Square Wave Odd Harmonics',
            ar: 'المجال الزمني مقابل المجال الترددي والتوافقيات الفردية للموجة المربعة',
          },
          caption: {
            en: 'Fourier duality: pure sine produces a single frequency spike; square wave builds from odd harmonics.',
            ar: 'ازدواجية Fourier: الموجة الجيبية خط واحد في الطيف، والموجة المربعة مجموع توافقيات فردية.',
          },
        },
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Baseband Modulation, ASK/FSK/PSK, Baud vs. Bit Rate, QPSK & Pulse Shaping',
            ar: 'تضمين النطاق الأساسي و ASK/FSK/PSK ومعدل البود والبت و QPSK وتشكيل النبضات',
          },
          examTag: 'repeated',
          examSource: 'Midterm 2024/25 Q4, Q9–10, Midterm 2025/26 Q8, Q10–13, Test Bank Q35–50',
        },
        {
          type: 'bullets',
          items: [
            {
              text: {
                en: '**Why Modulate Baseband?**: Low-frequency baseband signals ($3\\text{–}10\\text{ kHz}$ voice) have huge wavelengths ($\\lambda = 30\\text{ km}$ at $10\\text{ kHz}$), needing **impractically huge antennas** ($L \\approx \\lambda/4 = 7.5\\text{ km}$). Modulating onto a high carrier $f_c$ shrinks $\\lambda$ ($L \\propto \\frac{1}{f_c + f_m}$), enabling compact mobile antennas.',
                ar: '**لماذا نضّمن إشارة الـ Baseband؟**: إشارة الصوت المنخفضة ($3\\text{–}10\\text{ kHz}$) طولها الموجي ضخم ($\\lambda = 30\\text{ km}$)، ما يتطلب هوائياً عملاقاً ($\\lambda/4 = 7.5\\text{ km}$). التحميل على تردد حامل عالٍ $f_c$ يصغّر الهوائي ($L \\propto \\frac{1}{f_c + f_m}$).',
              },
              examTag: 'repeated',
              examSource: 'Midterm 2024/25 Q4 & Q10, Midterm 2025/26 Q8 & Q13, Test Bank Q35',
            },
            {
              text: {
                en: '**ASK / FSK / PSK**: **ASK** varies **amplitude**; **FSK** varies **frequency**; **PSK** varies **phase** while amplitude and frequency stay constant.',
                ar: '**ASK / FSK / PSK**: يغيّر **ASK** السعة (Amplitude)، ويغيّر **FSK** التردد (Frequency)، ويغيّر **PSK** الطور (Phase) مع ثبات السعة والتردد.',
              },
              examTag: 'on-exam',
              examSource: 'Midterm 2026/27 Q26, Test Bank Q36–37',
            },
            {
              text: {
                en: '**Higher-Order Modulation Tradeoff (16/64/256-QAM)**: Carrying more bits per symbol (e.g., 64-QAM = $6\\text{ bits/symbol}$) gives **higher spectral efficiency (bit rate)**, but constellation points pack closer so it **requires higher SNR** for reliable detection.',
                ar: '**مقايضة التضمين عالي الرتبة (16/64/256-QAM)**: إرسال بتات أكثر في الرمز الواحد (مثل 64-QAM = $6\\text{ bits/symbol}$) يعطي **كفاءة طيفية ومعدل بت أعلى**، لكنه يتطلب **نسبة SNR أعلى** لتجنب الأخطاء.',
              },
              examTag: 'repeated',
              examSource: 'Midterm 2026/27 Q29, Test Bank Q49, Practice Q9 & Q138',
            },
          ],
        },
        {
          type: 'math',
          caption: {
            en: 'Baud Rate vs. Bit Rate & QPSK I–Q Quadrature Synthesis',
            ar: 'معادلة معدل البت والبود وصيغة QPSK المركبة (I–Q)',
          },
          examTag: 'repeated',
          examSource: 'Midterm 2024/25 Q9, Midterm 2025/26 Q10–11, Midterm 2026/27 Q27–28',
          isFormula: true,
          latex: String.raw`R_b = R_s \times \log_2(M), \qquad L = 2^{\text{bits/symbol}}, \qquad s(t) = I(t)\cos(2\pi f_c t) + Q(t)\sin(2\pi f_c t)`,
        },
        {
          type: 'image',
          src: '/assets/mobcom_wave_modulation_ask_fsk_psk.png',
          alt: {
            en: 'ASK, FSK, PSK and Baseband Modulation Waveforms',
            ar: 'أشكال موجات التضمين الرقمي ASK و FSK و PSK',
          },
          caption: {
            en: 'Comparison of ASK (amplitude), FSK (frequency), and PSK (phase) keying over a carrier.',
            ar: 'مقارنة التضمين الرقمي عبر تغيير السعة (ASK) أو التردد (FSK) أو الطور (PSK).',
          },
        },
        {
          type: 'callout',
          variant: 'exam-trap',
          title: {
            en: 'QPSK I–Q Constellation Mapping (Test Bank Q38) & Pulse Shaping',
            ar: 'خريطة QPSK I–Q (سؤال بنك الأسئلة Q38) وتشكيل النبضات',
          },
          body: {
            en: 'QPSK carries **2 bits/symbol** using orthogonal $I$ ($\\cos$) and $Q$ ($\\sin$) separated by $90^\\circ$. Lecture 2 bit-to-phase mapping: `11` $\\to 45^\\circ$ ($+1+j1$), `01` $\\to 135^\\circ$ ($-1+j1$), `00` $\\to 225^\\circ$ ($-1-j1$), **`10`** $\\to 315^\\circ$ ($+1-j1$). Pulse shaping uses **Raised Cosine (RC)**, **Root Raised Cosine (RRC)**, or **Gaussian** filters (GSM) to **limit bandwidth and reduce ISI**.',
            ar: 'ينقل QPSK **بتين لكل رمز** عبر مركبتين متعامدتين $I$ و $Q$ بينهما $90^\\circ$: `11` $\\to 45^\\circ$، `01` $\\to 135^\\circ$، `00` $\\to 225^\\circ$، و**`10`** $\\to 315^\\circ$. وتُستخدم مرشحات **RC** و **RRC** و **Gaussian** في **تشكيل النبضات (Pulse Shaping)** لتقليل عرض النطاق وتقليص تداخل الرموز **ISI**.',
          },
          examSource: 'Test Bank Q38 & Q50, Midterm 2026/27 Q27–30',
          isExamQuestion: true,
        },
        {
          type: 'image',
          src: '/assets/mobcom_wave_qpsk_iq_pulse.png',
          alt: {
            en: 'QPSK I-Q Constellation, Waveform Synthesis, and Pulse Shaping',
            ar: 'كوكبة QPSK I-Q وتشكيل النبضات',
          },
          caption: {
            en: 'QPSK I-Q constellation diagram (11→45°, 01→135°, 00→225°, 10→315°) and RC/RRC/Gaussian pulse shaping.',
            ar: 'كوكبة QPSK وتوزيع البتات على الأرباع الأربعة وتأثير مرشحات تشكيل النبضات.',
          },
          examTag: 'on-exam',
          examSource: 'Test Bank Q38 & Q50',
        },
      ],
    },

    // =========================================================================
    // SECTION 3: LECTURE 3
    // =========================================================================
    {
      id: 'mc-lec-3',
      numberLabel: { en: 'Lecture 3', ar: 'المحاضرة ٣' },
      title: {
        en: 'Decibels (dB/dBm), Nyquist & Shannon, Mixing, Multiple Access & ISM',
        ar: 'الديسبل (dB/dBm) ونيكوست وشانون والمزج وتعدد الوصول ونطاقات ISM',
      },
      subtitle: {
        en: 'Law of 3s & 10s, power budgets, sidebands, channel capacity, FDD/TDD, FDMA/TDMA/CDMA/OFDMA, and Hidden Node.',
        ar: 'قانون الـ 3 والـ 10، موازنة القدرة، النطاقات الجانبية، سعة القناة، FDD/TDD، تقنيات تعدد الوصول، ومشكلة العقدة المخفية.',
      },
      sectionType: 'lecture',
      estimatedReadMinutes: 10,
      blocks: [
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Decibel Mathematics (dB, dBm, dBW) & Power Budget',
            ar: 'حسابات الديسبل (dB, dBm, dBW) وموازنة القدرة',
          },
          examTag: 'repeated',
          examSource: 'Midterm 2024/25 Q7–8, Midterm 2025/26 Written',
        },
        {
          type: 'math',
          caption: {
            en: 'Decibel Gain/Loss, dBm Conversion & Link Power Budget',
            ar: 'قوانين الديسبل والتحويل إلى dBm وموازنة قدرة الوصلة',
          },
          examTag: 'repeated',
          examSource: 'Midterm 2024/25 & 2025/26',
          isFormula: true,
          latex: String.raw`\text{Gain/Loss (dB)} = 10\log_{10}\!\left(\frac{P_2}{P_1}\right), \qquad P_{\text{dBm}} = 10\log_{10}\!\left(\frac{P_{\text{mW}}}{1\,\text{mW}}\right), \qquad P_{rx}(\text{dBm}) = P_{tx}(\text{dBm}) + \text{Gains} - \text{Losses}`,
        },
        {
          type: 'table',
          caption: {
            en: 'Law of 3s & 10s + Mandatory Exam dBm Benchmarks',
            ar: 'اختصارات قانون الـ 3 والـ 10 وقيم dBm الأساسية في الامتحانات',
          },
          examTag: 'repeated',
          examSource: 'Midterm 2024/25 Q7, Practice Q24 & Q83',
          headers: [
            { en: 'dBm / dB Value', ar: 'القيمة بـ dBm / dB' },
            { en: 'Linear Power / Ratio', ar: 'القدرة / النسبة الخطية' },
            { en: 'Exam Note', ar: 'ملاحظة امتحانية' },
          ],
          rows: [
            [
              { en: '$+3\\text{ dB} \\;/\\; -3\\text{ dB}$', ar: '$+3\\text{ dB} \\;/\\; -3\\text{ dB}$' },
              { en: '$2\\times \\;/\\; 0.5\\times$ power', ar: 'الضعف $2\\times$ / النصف $0.5\\times$' },
              { en: 'Law of 3s shortcut', ar: 'اختصار قاعدة الـ 3' },
            ],
            [
              { en: '$+10\\text{ dB} \\;/\\; -10\\text{ dB}$', ar: '$+10\\text{ dB} \\;/\\; -10\\text{ dB}$' },
              { en: '$10\\times \\;/\\; 0.1\\times$ power', ar: '$10\\times$ / $0.1\\times$ من القدرة' },
              { en: 'Law of 10s ($-20\\text{ dB} = 0.01\\times$)', ar: 'قاعدة الـ 10 ($-20\\text{ dB} = 0.01\\times$)' },
            ],
            [
              { en: '$0\\text{ dBm}$', ar: '$0\\text{ dBm}$' },
              { en: '$1\\text{ mW}$', ar: '$1\\text{ mW}$' },
              { en: 'Reference level (dBW uses $1\\text{ W}$)', ar: 'المرجع القياسي (dBW مرجعه $1\\text{ W}$)' },
            ],
            [
              { en: '$20\\text{ dBm}$', ar: '$20\\text{ dBm}$' },
              { en: '$100\\text{ mW} = 0.1\\text{ W}$', ar: '$100\\text{ mW} = 0.1\\text{ W}$' },
              { en: '*Midterm 2024/25 Q7, Practice Q83*', ar: '*ميدترم ٢٠٢٤/٢٥ Q7*' },
            ],
            [
              { en: '$-20\\text{ dBm}$', ar: '$-20\\text{ dBm}$' },
              { en: '$0.01\\text{ mW}$', ar: '$0.01\\text{ mW}$' },
              { en: '$20\\text{ dB}$ below $1\\text{ mW}$ (*Practice Q24*)', ar: 'أقل بـ $20\\text{ dB}$ عن $1\\text{ mW}$' },
            ],
            [
              { en: '$30\\text{ dBm} \\;/\\; 33\\text{ dBm}$', ar: '$30\\text{ dBm} \\;/\\; 33\\text{ dBm}$' },
              { en: '$1\\text{ W} \\;/\\; 2\\text{ W}$', ar: '$1\\text{ W} \\;/\\; 2\\text{ W}$' },
              { en: 'Notice $30 + 3 = 33\\text{ dBm} = 2\\text{ W}$', ar: 'لاحظ $30 + 3 = 33\\text{ dBm} = 2\\text{ W}$' },
            ],
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Up-Conversion Mixing, Fourier Pairs & Channel Capacity',
            ar: 'المزج (Mixing) وأزواج فورييه وسعة القناة (Nyquist vs. Shannon)',
          },
          examTag: 'repeated',
          examSource: 'Midterm 2025/26 Q12, Practice Q6, Q32–33',
        },
        {
          type: 'bullets',
          items: [
            {
              text: {
                en: '**Mixing & Sidebands**: Multiplying $\\cos(2\\pi f_c t)\\cos(2\\pi f_m t) = \\frac{1}{2}[\\cos(2\\pi(f_c - f_m)t) + \\cos(2\\pi(f_c + f_m)t)]$ creates **two sidebands** at $f_c - f_m$ and $f_c + f_m$.',
                ar: '**المزج والنطاقات الجانبية (Sidebands)**: ضرب إشارتي جيب التمام يولّد **نطاقين جانبيين** عند $f_c - f_m$ و $f_c + f_m$.',
              },
              examTag: 'on-exam',
              examSource: 'Midterm 2025/26 Q12',
            },
            {
              text: {
                en: '**Fourier Scaling & Shift Rules**: Multiplying $x(t)$ by $e^{j2\\pi f_c t}$ in time **shifts its spectrum** by $f_c$. Making a rectangular pulse **narrower in time** produces a **wider spectrum in frequency**.',
                ar: '**خصائص فورييه**: الضرب في $e^{j2\\pi f_c t}$ زمنياً **يزيح الطيف الترددي** بمقدار $f_c$؛ وتقليص عرض النبضة زمنياً يؤدي إلى **اتساع طيفها الترددي**.',
              },
              examTag: 'on-exam',
              examSource: 'Practice Q6 & Q33',
            },
          ],
        },
        {
          type: 'math',
          caption: {
            en: 'Nyquist (Noiseless) vs. Shannon (Noisy) Channel Capacity',
            ar: 'سعة القناة عند Nyquist (بدون ضوضاء) مقابل Shannon (مع الضوضاء)',
          },
          examTag: 'repeated',
          examSource: 'Lec 3 Slide 33, Practice Q32 & Prob 3',
          isFormula: true,
          latex: String.raw`R_{\max} = 2 B \log_2(M)\;\text{bps}, \qquad C = B \log_2\!\left(1 + \frac{S}{N}\right)\;\text{bps}, \qquad \left(\frac{S}{N}\right)_{\text{linear}} = 10^{\text{SNR}_{\text{dB}}/10}`,
        },
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Duplexing, Multiple Access, Spread Spectrum & ISM Bands',
            ar: 'الاتصال المزدوج (FDD/TDD) وتعدد الوصول والطيف المنتشر ونطاقات ISM',
          },
          examTag: 'repeated',
          examSource: 'Midterm 2025/26 Q9, Test Bank Q46, Practice Q5, Q18, Q38, Q43, Q50, Q69',
        },
        {
          type: 'table',
          caption: {
            en: 'Duplexing & Multiple Access Comparison',
            ar: 'مقارنة تقنيات الإرسال المزدوج وتعدد الوصول',
          },
          headers: [
            { en: 'Technique', ar: 'التقنية' },
            { en: 'How Users / Links Share Medium', ar: 'آلية مشاركة الوسط' },
            { en: 'Key Exam Fact', ar: 'نقطة الامتحان' },
          ],
          rows: [
            [
              { en: '**FDD vs. TDD**', ar: '**FDD مقابل TDD**' },
              { en: 'FDD: two separate frequency bands; TDD: same band, alternating time slots', ar: 'FDD: ترددان منفصلان؛ TDD: نفس التردد في فترات زمنية متبادلة' },
              { en: 'FDD allows simultaneous full-duplex Tx & Rx (*Practice Q18, Q102*)', ar: 'FDD يسمح بالإرسال والاستقبال في وقت واحد' },
            ],
            [
              { en: '**FDMA**', ar: '**FDMA**' },
              { en: 'Distinct frequency sub-bands per user', ar: 'نطاق ترددي مستقل لكل مستخدم' },
              { en: 'Channels separated by **band-pass filters** (*Practice Q43*)', ar: 'تُفصل القنوات بمرشحات **Band-Pass Filters**' },
            ],
            [
              { en: '**TDMA / Dynamic TDMA**', ar: '**TDMA / Dynamic TDMA**' },
              { en: 'Shared frequency, divided into time slots', ar: 'تردد مشترك مقسم إلى فتحات زمنية' },
              { en: '**Dynamic TDMA** assigns slots only to active users so idle slots are not wasted (*Practice Q50, Q108*)', ar: 'النوع **Dynamic TDMA** يخصص الفتحات للنشطين فقط فلا تُهدر الفتحات الفارغة' },
            ],
            [
              { en: '**CDMA**', ar: '**CDMA**' },
              { en: 'Same time & frequency simultaneously', ar: 'نفس الزمن ونفس التردد معاً' },
              { en: 'Users separated by **unique orthogonal spreading codes** (*Practice Q38*)', ar: 'يُفصل المستخدمون عبر **أكواد نشر متعامدة**' },
            ],
            [
              { en: '**OFDMA**', ar: '**OFDMA**' },
              { en: 'Orthogonal subcarriers in time-frequency blocks', ar: 'حاملات فرعية متعامدة في كتل زمنية-ترددية' },
              { en: 'Used in 4G LTE, 5G, and Wi-Fi 6 (`802.11ax`)', ar: 'مستخدمة في 4G LTE و 5G و Wi-Fi 6' },
            ],
          ],
        },
        {
          type: 'bullets',
          items: [
            {
              text: {
                en: '**Spread Spectrum (DSSS vs. FHSS)**: Used by 802.11 PHY in ISM bands to resist interference. **DSSS** multiplies bits by a high-rate chip sequence (larger spreading factor $N$ $\\implies$ **wider bandwidth & higher processing gain**). **FHSS** hops Tx and Rx together across carrier frequencies using a shared pseudo-random sequence.',
                ar: '**الطيف المنتشر (DSSS مقابل FHSS)**: تضرب **DSSS** البتات في تسلسل رفيع (زيادة معامل الانتشار $N$ تعطي **عرض نطاق أوسع وكسب معالجة أعلى**)، بينما تقفز **FHSS** بالمرسل والمستقبل معاً عبر الترددات بتسلسل شبه عشوائي مشترك.',
              },
              examTag: 'on-exam',
              examSource: 'Practice Q5, Q69, Q112',
            },
            {
              text: {
                en: '**Licensed vs. Unlicensed ISM Bands**: Licensed bands grant exclusive government-assigned access (*Test Bank Q46*). Unlicensed ISM bands include $900\\text{ MHz}$, $2.4\\text{ GHz}$ (shared by Wi-Fi, Bluetooth, ZigBee, microwave ovens), $5\\text{ GHz}$, and $6\\text{ GHz}$.',
                ar: '**النطاقات المرخصة مقابل ISM غير المرخصة**: الترددات المرخصة حصرية بتصريح حكومي، أما **نطاقات ISM غير المرخصة** فتشمل $900\\text{ MHz}$ و $2.4\\text{ GHz}$ (المشترك بين Wi-Fi و Bluetooth و ZigBee والميكروويف) و $5\\text{ GHz}$ و $6\\text{ GHz}$.',
              },
              examTag: 'repeated',
              examSource: 'Midterm 2025/26 Q9, Test Bank Q46, Practice Q142',
            },
            {
              text: {
                en: '**Hidden Node Problem**: Two nodes cannot hear each other and collide at a common AP; solved via **RTS/CTS** handshake in IEEE 802.11.',
                ar: '**مشكلة العقدة المخفية (Hidden Node)**: جهازان لا يسمعان بعضهما ويتصادمان عند نقطة الوصول AP؛ وتُحل عبر تبادل **RTS/CTS** في معيار IEEE 802.11.',
              },
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SECTION 4: LECTURE 4
    // =========================================================================
    {
      id: 'mc-lec-4',
      numberLabel: { en: 'Lecture 4', ar: 'المحاضرة ٤' },
      title: {
        en: 'EM Waves, Propagation Modes, Antennas & Radiation Patterns',
        ar: 'الموجات الكهرومغناطيسية وأنماط الانتشار والهوائيات وأنماط الإشعاع',
      },
      subtitle: {
        en: 'Transverse EM waves, photon energy, Ground/Sky/LOS, antenna efficiency, Dipole/Yagi/Horn, HPBW, and Nulls.',
        ar: 'الموجات المستعرضة، طاقة الفوتون، الانتشار الأرضي والسماوي والبصري، كفاءة الهوائي، Dipole و Yagi و Horn، و Nulls.',
      },
      sectionType: 'lecture',
      estimatedReadMinutes: 11,
      blocks: [
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Electromagnetic Wave Physics & Propagation Modes',
            ar: 'فيزياء الموجات الكهرومغناطيسية وأنماط الانتشار',
          },
          examTag: 'repeated',
          examSource: 'Midterm 2024/25 Q6, Midterm 2025/26 Q14, Midterm 2026/27 Q22, Test Bank Q28–34',
        },
        {
          type: 'bullets',
          items: [
            {
              text: {
                en: '**Transverse EM Wave**: Oscillating electric $\\vec{E}$ and magnetic $\\vec{B}$ fields are **perpendicular to each other and perpendicular to the direction of propagation**; requires **no material medium** (travels in vacuum).',
                ar: '**الموجة الكهرومغناطيسية المستعرضة**: يتعامد المجالان الكهربائي $\\vec{E}$ والمغناطيسي $\\vec{B}$ على بعضهما **وعلى اتجاه الانتشار**، ولا تحتاج إلى وسط مادي للانتقال.',
              },
              examTag: 'repeated',
              examSource: 'Midterm 2025/26 Q14, Practice Q98',
            },
            {
              text: {
                en: '**Speed, Wavelength & Photon Power**: $c = 3 \\times 10^8\\text{ m/s}$ and $\\lambda = c/f$ (higher $f \\implies$ shorter $\\lambda$; at $2.4\\text{ GHz}$, $\\lambda = 0.125\\text{ m} = 12.5\\text{ cm}$). Photon energy is $E = hf$ and power is $P = N h f$, so at equal power a $1\\text{ GHz}$ signal emits $10\\times$ **more photons/sec** than $10\\text{ GHz}$.',
                ar: '**السرعة والطول الموجي وطاقة الفوتون**: $c = 3 \\times 10^8\\text{ m/s}$ و $\\lambda = c/f$ (عند $2.4\\text{ GHz}$ يكون $\\lambda = 12.5\\text{ cm}$). طاقة الفوتون $E = hf$ والقدرة $P = N h f$، لذا عند تساوي القدرة ترسل موجة $1\\text{ GHz}$ فوتونات أكثر بـ $10\\times$ من $10\\text{ GHz}$.',
              },
              examTag: 'repeated',
              examSource: 'Test Bank Q28, Q31–34, Practice Q29, Q104, Q131',
            },
            {
              text: {
                en: '**3 Propagation Modes**: **Ground Wave** ($<2\\text{ MHz}$) follows Earth’s curvature; **Sky Wave** ($3\\text{–}30\\text{ MHz}$) bounces off the **Ionosphere**; **Line-of-Sight** ($>30\\text{ MHz}$) travels along a direct path limited by Earth’s curvature.',
                ar: '**أنماط الانتشار الثلاثة**: **الموجة الأرضية** ($<2\\text{ MHz}$) تتبع انحناء الأرض، و**الموجة السماوية** ($3\\text{–}30\\text{ MHz}$) تنعكس عن **طبقة الأيونوسفير**، و**خط البصر LOS** ($>30\\text{ MHz}$) يسير في خط مباشر يحدّه انحناء الأرض.',
              },
              examTag: 'on-exam',
              examSource: 'Practice Q123',
            },
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Antenna Equivalent Circuit, Radiation Efficiency & Reciprocity',
            ar: 'الدائرة المكافئة للهوائي وكفاءة الإشعاع ومبدأ التبادلية (Reciprocity)',
          },
          examTag: 'repeated',
          examSource: 'Midterm 2024/25 Q11, Midterm 2025/26 Written, Practice Q23, Q49, Q78, Q116',
        },
        {
          type: 'math',
          caption: {
            en: 'Antenna Radiated Power, Loss & Radiation Efficiency',
            ar: 'قدرة الإشعاع والمفاقيد وكفاءة الهوائي (ثابتة في مسائل الميدترم)',
          },
          examTag: 'repeated',
          examSource: 'Midterm 2024/25 Q11 & Midterm 2025/26 Written',
          isFormula: true,
          latex: String.raw`P_{rad} = I^2 R_r, \qquad P_{loss} = I^2 R_l, \qquad P_{in} = I^2 (R_r + R_l), \qquad \eta = \frac{P_{rad}}{P_{in}} = \frac{R_r}{R_r + R_l}`,
        },
        {
          type: 'bullets',
          items: [
            {
              text: {
                en: '**Antenna Function & Reciprocity**: Converts guided RF electrical currents to free-space EM waves and back. By **Reciprocity**, a passive linear antenna has identical gain/pattern in both Tx and Rx modes.',
                ar: '**وظيفة الهوائي والتبادلية (Reciprocity)**: يحوّل التيار الكهربائي لـ RF إلى موجات كهرومغناطيسية والعكس، وبمبدأ التبادلية يمتلك الهوائي الخطي نفس الخصائص في الإرسال والاستقبال.',
              },
              examTag: 'on-exam',
              examSource: 'Practice Q23 & Q103',
            },
            {
              text: {
                en: '**Polarization Matching**: Aligning Tx and Rx antenna polarization (e.g., both vertical) maximizes received power.',
                ar: '**تطابق الاستقطاب (Polarization Matching)**: محاذاة استقطاب هوائي الإرسال والاستقبال تعظّم القدرة المستقبلة.',
              },
              examTag: 'on-exam',
              examSource: 'Practice Q116',
            },
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Antenna Types, Radiation Pattern Anatomy & Nulls',
            ar: 'أنواع الهوائيات وتشريح مخطط الإشعاع وأهمية الـ Nulls',
          },
          examTag: 'repeated',
          examSource: 'Midterm 2024/25 Q5, Midterm 2025/26 Q15, Practice Q61–120',
        },
        {
          type: 'bullets',
          items: [
            {
              text: {
                en: '**Isotropic vs. Half-Wave Dipole** ($\\lambda/2$) **vs. Monopole** ($\\lambda/4$): **Isotropic** is an ideal point source radiating equally in all directions ($G = 1 = 0\\text{ dBi}$). **Half-Wave Dipole** has $G \\approx 1.64$ ($2.15\\text{ dBi}$), a **3D doughnut** pattern, a **figure-8 elevation cut** (nulls along axis), and an **omnidirectional circle azimuth cut**. **Quarter-Wave Monopole** has length $\\lambda/4$ over a ground plane.',
                ar: '**المتجانس (Isotropic) وثنائي القطب** ($\\lambda/2$) **وأحادي القطب** ($\\lambda/4$): الهوائي **Isotropic** نظري يشع بالتساوي في كل الاتجاهات ($0\\text{ dBi}$). أما **Dipole** ($\\lambda/2$) فكسبه $2.15\\text{ dBi}$ ($1.64$) وشكله ثلاثي الأبعاد **Doughnut** (في الـ Elevation شكل **Figure-8** وفي الـ Azimuth **دائرة شاملة**). و**Monopole** طوله $\\lambda/4$ فوق سطح أرضي.',
              },
              examTag: 'on-exam',
              examSource: 'Practice Q28, Q72, Q75, Q96, Q111, Q120',
            },
            {
              text: {
                en: '**Yagi-Uda & Horn / Parabolic Reflector**: **Yagi-Uda** combines a reflector behind + driven dipole + directors in front for **high directional gain & narrow beamwidth**. **Horn / Parabolic** dishes achieve ultra-high gain for satellite/microwave links.',
                ar: '**هوائي Yagi-Uda و Horn / Parabolic**: يتكون **Yagi-Uda** من عاكس خلفي وعنصر مغذّى وموجهات أمامية لتحقيق **كسب اتجاهي عالٍ وحزمة ضيقة**، بينما توفر أطباق **Horn / Parabolic** كسباً فائقاً للاتصالات الفضائية والميكروويف.',
              },
              examTag: 'repeated',
              examSource: 'Midterm 2024/25 Q5, Practice Q61, Q66, Q106',
            },
            {
              text: {
                en: '**Pattern Key Terms**: Outer circle = $0\\text{ dB}$ max radiation; $-20\\text{ dB}$ circle = $1/100$ of max power; **HPBW (Half-Power Beamwidth)** = angle between $-3\\text{ dB}$ points (higher gain $\\implies$ narrower beamwidth). **Nulls** are directions of zero radiation — **most useful for suppressing/canceling interference!**',
                ar: '**مصطلحات مخطط الإشعاع**: الدائرة الخارجية تمثل $0\\text{ dB}$، ودائرة $-20\\text{ dB}$ تمثل $1/100$ من أقصى قدرة، و**HPBW** هي الزاوية بين نقطتي نصف القدرة ($-3\\text{ dB}$). أما **الـ Nulls** فهي اتجاهات انعدام الإشعاع وهي **الأكثر فائدة لإلغاء التداخل (Interference)!**',
              },
              examTag: 'repeated',
              examSource: 'Midterm 2025/26 Q15, Practice Q63, Q86, Q95, Q113',
            },
          ],
        },
        {
          type: 'image',
          src: '/assets/mobcom_em_wave_antennas.png',
          alt: {
            en: 'EM Wave Propagation Modes and Dipole vs Yagi Radiation Patterns',
            ar: 'أنماط انتشار الموجات الكهرومغناطيسية وأنماط إشعاع Dipole و Yagi',
          },
          caption: {
            en: 'EM propagation modes (Ground, Sky, LOS) and 2D radiation patterns for Dipole vs. directional Yagi-Uda.',
            ar: 'أنماط الانتشار (الأرضي والسماوي والبصري) ومقارنة مخطط Dipole مع Yagi الاتجاهي.',
          },
        },
        {
          type: 'image',
          src: '/assets/image_1794048320997_0.png',
          alt: {
            en: 'Dipole Azimuth Plane Omnidirectional Circle Pattern',
            ar: 'مخطط الإشعاع الدائري الأفقي لهوائي Dipole (Azimuth Plane)',
          },
          caption: {
            en: 'Dipole Azimuth Plane (H-plane): omnidirectional circular radiation around the vertical axis.',
            ar: 'مستوى السمت (Azimuth) لهوائي Dipole: دائرة شاملة متساوية في كل الاتجاهات الأفقية.',
          },
        },
        {
          type: 'image',
          src: '/assets/image_1794048338210_0.png',
          alt: {
            en: 'Dipole Elevation Plane Figure-8 Pattern',
            ar: 'مخطط الإشعاع الرأسي Figure-8 لهوائي Dipole (Elevation Plane)',
          },
          caption: {
            en: 'Dipole Elevation Plane (E-plane): classic figure-8 pattern with nulls directly along the antenna axis.',
            ar: 'المستوى الرأسي (Elevation) لهوائي Dipole: شكل الرقم 8 مع نقاط Null على امتداد محور الهوائي.',
          },
        },
        {
          type: 'image',
          src: '/assets/image_1794048364872_0.png',
          alt: {
            en: 'Yagi-Uda Directional Radiation Pattern',
            ar: 'مخطط الإشعاع الاتجاهي لهوائي Yagi-Uda',
          },
          caption: {
            en: 'Yagi-Uda Directional Pattern: focused main lobe forward with reflector suppressing back radiation.',
            ar: 'مخطط هوائي Yagi الاتجاهي: فص رئيسي مركز للأمام مع تقليص الإشعاع الخلفي.',
          },
          examTag: 'on-exam',
          examSource: 'Midterm 2024/25 Q5',
        },
        {
          type: 'image',
          src: '/assets/image_1794048174694_0.png',
          alt: {
            en: 'Radiation Pattern Anatomy: Main Lobe, Side Lobes, Back Lobe, HPBW and Nulls',
            ar: 'تشريح مخطط الإشعاع: الفص الرئيسي والجانبي والخلفي و HPBW و Nulls',
          },
          caption: {
            en: 'Radiation Pattern Anatomy: Main Lobe, Side Lobes, Back Lobe, -3 dB HPBW, -20 dB ring, and Nulls.',
            ar: 'تشريح مخطط الإشعاع: الفص الرئيسي والفصوص الجانبية والخلفية وزاوية HPBW ونقاط Null.',
          },
          examTag: 'repeated',
          examSource: 'Midterm 2025/26 Q15',
        },
      ],
    },

    // =========================================================================
    // SECTION 5: LECTURE 5
    // =========================================================================
    {
      id: 'mc-lec-5',
      numberLabel: { en: 'Lecture 5', ar: 'المحاضرة ٥' },
      title: {
        en: 'Noise Sources, Path Loss (Friis & 2-Ray), Sensitivity & Multipath',
        ar: 'مصادر الضوضاء ونماذج الفقد (Friis و 2-Ray) والحساسية وتعدد المسارات',
      },
      subtitle: {
        en: '7 noise types & AWGN, pilot channel estimation, Friis vs. 2-Ray d^-4, wave interference phase rule, and multipath effects.',
        ar: 'أنواع الضوضاء السبعة و AWGN، تقدير القناة بالـ Pilot، معادلة Friis و 2-Ray، قاعدة الطور، وتأثيرات تعدد المسارات.',
      },
      sectionType: 'lecture',
      estimatedReadMinutes: 11,
      blocks: [
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'The 7 Noise Sources, AWGN & LTV Channel Estimation',
            ar: 'مصادر الضوضاء السبعة ونموذج AWGN وتقدير القناة',
          },
          examTag: 'repeated',
          examSource: 'Practice Q4, Q12, Q16, Q44, Q47, Q71, Q90, Q132',
        },
        {
          type: 'table',
          caption: {
            en: '7 Noise Types & Key Statistical Characteristics',
            ar: 'مصادر الضوضاء السبعة وخصائصها الإحصائية',
          },
          headers: [
            { en: 'Noise Type', ar: 'نوع الضوضاء' },
            { en: 'Physical Origin & Distribution', ar: 'المصدر والتوزيع الإحصائي' },
          ],
          rows: [
            [
              { en: '**1. Thermal Noise**', ar: '**١. الضوضاء الحرارية (Thermal)**' },
              { en: 'Random electron motion in conductors; **Gaussian** distribution, **white** (flat across all frequencies) (*Practice Q90*)', ar: 'حركة الإلكترونات العشوائية؛ توزيع **Gaussian** وطيف **أبيض** مسطح لكل الترددات' },
            ],
            [
              { en: '**2. Shot Noise**', ar: '**٢. ضوضاء الطلقات (Shot)**' },
              { en: 'Discrete charge carriers in semiconductors (**Poisson** distribution)', ar: 'تدفّق الشحنات المتقطع في أشباه الموصلات (توزيع **Poisson**)' },
            ],
            [
              { en: '**3. Atmospheric Noise**', ar: '**٣. الضوضاء الجوية (Atmospheric)**' },
              { en: 'Lightning discharges and thunderstorms', ar: 'البرق والعواصف الرعدية' },
            ],
            [
              { en: '**4. Man-Made Noise**', ar: '**٤. الضوضاء الصناعية (Man-Made)**' },
              { en: 'Urban electric motors, vehicles, and power machinery (*Practice Q12*)', ar: 'المحركات الكهربائية والسيارات والمعدات الحضرية' },
            ],
            [
              { en: '**5. Intermodulation Noise**', ar: '**٥. ضوضاء التشكيل البيني (Intermodulation)**' },
              { en: 'Two+ signals mixing in a **nonlinear device (amplifier)** producing $2f_1 - f_2$ (*Practice Q4*)', ar: 'امتزاج إشارتين في **عنصر غير خطي (مكبر)** لإنتاج ترددات مثل $2f_1 - f_2$' },
            ],
            [
              { en: '**6. Crosstalk**', ar: '**٦. التداخل المتبادل (Crosstalk)**' },
              { en: 'Unwanted electrical coupling/leakage between adjacent wires or channels', ar: 'تسرب أو اقتران غير مرغوب بين قنوات أو أسلاك متجاورة' },
            ],
            [
              { en: '**7. Impulse (Impact) Noise**', ar: '**٧. الضوضاء النبضية (Impulse)**' },
              { en: 'Short high-amplitude spikes/bursts causing digital bit errors (*Practice Q47*)', ar: 'نبضات قصيرة عالية السعة تسبب أخطاء في البتات الرقمية' },
            ],
          ],
        },
        {
          type: 'bullets',
          items: [
            {
              text: {
                en: '**AWGN Model**: $r(t) = \\alpha s(t) + n(t)$ with $n(t) \\sim \\mathcal{N}(0, \\sigma^2)$; models additive noise only while ignoring fading and interference. Channel capacity: $C = B\\log_2(1 + \\frac{P_r}{N_0 B})$.',
                ar: '**نموذج AWGN**: $r(t) = \\alpha s(t) + n(t)$ حيث $n(t) \\sim \\mathcal{N}(0, \\sigma^2)$؛ يركز على الضوضاء الجمعية فقط ويهمل التلاشي والتداخل.',
              },
              examTag: 'on-exam',
              examSource: 'Practice Q16, Q71, Q132',
            },
            {
              text: {
                en: '**LTV Channel & Pilot Estimation**: Continuous $y(t) = \\int h(t,\\tau)x(t-\\tau)d\\tau + n(t)$ and discrete Tapped Delay Line $y[n] = \\sum_{l=0}^{L-1} h_l[n]x[n-l] + w[n]$. Receivers use known **pilot / reference signals** to estimate channel attenuation, phase shift, and noise.',
                ar: '**القناة المتغيرة زمنياً وتقدير القناة**: تستخدم المستقبلات **إشارات مرجعية معروفة (Pilots)** لتقدير التوهين وإزاحة الطور والضوضاء بدقة.',
              },
              examTag: 'on-exam',
              examSource: 'Practice Q44',
            },
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Friis Free-Space vs. 2-Ray Ground Reflection & Receiver Sensitivity',
            ar: 'معادلة Friis للفضاء الحر مقابل نموذج 2-Ray وحساسية المستقبل',
          },
          examTag: 'repeated',
          examSource: 'Final 2025/26 Written, Practice Q45–46, Q55, Q89, Q119',
        },
        {
          type: 'math',
          caption: {
            en: 'Friis Free-Space (1/d²) vs. 2-Ray Ground Reflection (1/d⁴)',
            ar: 'معادلات Friis في الفضاء الحر (1/d²) ونموذج الانعكاس الأرضي 2-Ray (1/d⁴)',
          },
          examTag: 'repeated',
          examSource: 'Final 2025/26 Written & Practice Prob 5',
          isFormula: true,
          latex: String.raw`P_R = P_T G_T G_R \left(\frac{\lambda}{4\pi d}\right)^2, \qquad \text{PL}_{\text{FS}}(\text{dB}) = 20\log_{10}(d) + 20\log_{10}(f) - 147.55`,
        },
        {
          type: 'math',
          caption: {
            en: '2-Ray Path Loss Beyond Critical Distance (40 dB/decade)',
            ar: 'فقد المسار في نموذج 2-Ray بعد النقطة الحرجة (40 dB/decade)',
          },
          examTag: 'on-exam',
          examSource: 'Practice Q89 & Prob 5',
          isFormula: true,
          latex: String.raw`\text{PL}_{\text{2-Ray}}(\text{dB}) = 40\log_{10}(d) - 10\log_{10}(G_t) - 10\log_{10}(G_r) - 20\log_{10}(h_t) - 20\log_{10}(h_r)`,
        },
        {
          type: 'bullets',
          items: [
            {
              text: {
                en: '**2-Ray Regions**: Before the critical distance, received power oscillates between Max $= +6\\text{ dB}$ and Min $= -\\infty\\text{ dB}$ (deep destructive nulls). Beyond the critical distance, power decays rapidly as $P_r \\propto d^{-4}$ ($40\\text{ dB/decade}$).',
                ar: '**مناطق نموذج 2-Ray**: قبل النقطة الحرجة تتذبذب القدرة بين $+6\\text{ dB}$ و $-\\infty\\text{ dB}$، وبعدها تتناقص بسرعة وفق $P_r \\propto d^{-4}$ ($40\\text{ dB/decade}$).',
              },
              examTag: 'on-exam',
              examSource: 'Practice Q89',
            },
            {
              text: {
                en: '**Receiver Sensitivity**: Minimum RSSI required to decode a signal (e.g., Bluetooth $-70\\text{ to }-82\\text{ dBm}$). A link succeeds iff $P_t - P_L = P_r \\ge \\text{Sensitivity}$.',
                ar: '**حساسية المستقبل (Receiver Sensitivity)**: أقل مستوى إشارة RSSI لازم لفك التشفير (مثل Bluetooth من $-70$ إلى $-82\\text{ dBm}$). ينجح الاتصال إذا كان $P_r \\ge \\text{Sensitivity}$.',
              },
              examTag: 'on-exam',
              examSource: 'Practice Q119',
            },
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Multipath Mechanisms, Wave Interference Phase Rule & 4 Effects',
            ar: 'آليات تعدد المسارات وقاعدة تداخل الموجات والآثار الأربعة',
          },
          examTag: 'repeated',
          examSource: 'Practice Q1, Q15, Q25, Q27, Q34, Q48, Q73, Q129',
        },
        {
          type: 'math',
          caption: {
            en: 'Wave Interference Phase Rule (Path Difference ΔL)',
            ar: 'قانون فرق الطور لتداخل الموجات بدلالة فرق المسار ΔL',
          },
          examTag: 'repeated',
          examSource: 'Lec 7 Slides 8–9, Practice Q1, Q15, Q25, Q48, Q73',
          isFormula: true,
          latex: String.raw`\Delta\phi = \frac{2\pi\,\Delta L}{\lambda} = 360^\circ\!\left(\frac{\Delta L}{\lambda}\right)`,
        },
        {
          type: 'bullets',
          items: [
            {
              text: {
                en: '**3 Propagation Mechanisms** (+ Penetration): **Reflection** (large smooth surfaces), **Diffraction** (bending around sharp edges), **Scattering** (rough/small objects like foliage/trees).',
                ar: '**آليات الانتشار الثلاث** (+ الاختراق): **الانعكاس (Reflection)** عن الأسطح الكبيرة الملساء، **الحيود (Diffraction)** حول الحواف الحادة، **التشتت (Scattering)** على الأجسام الخشنة أو الصغيرة.',
              },
              examTag: 'on-exam',
              examSource: 'Practice Q129',
            },
            {
              text: {
                en: '**Interference Outcomes**: $\\Delta L = 0, \\lambda, 2\\lambda \\implies \\Delta\\phi = 0, 2\\pi \\implies$ **Constructive** ($A_{res} = 2A$); $\\Delta L = \\lambda/4 \\implies 90^\\circ \\implies$ **Intermediate** ($\\sqrt{2}A \\approx 1.41A$); $\\Delta L = \\lambda/2, 1.5\\lambda \\implies 180^\\circ\\ (\\pi) \\implies$ **Destructive Cancellation** ($A_{res} = 0$).',
                ar: '**نتائج التداخل**: عند $\\Delta L = 0, \\lambda$ يحدث **تداخل بنّاء** ($2A$)؛ وعند $\\lambda/4$ ($90^\\circ$) يكون متوسطاً ($\\sqrt{2}A$)؛ وعند $\\lambda/2, 1.5\\lambda$ ($180^\\circ$) يحدث **تلاشي هدام كامل** ($0$).',
              },
              examTag: 'repeated',
              examSource: 'Practice Q1, Q15, Q25, Q48, Q73',
            },
            {
              text: {
                en: '**4 Key Multipath Effects**: (1) **Fading**, (2) **Inter-Symbol Interference (ISI)**, (3) **Reduced SNR / Higher BER**, (4) **Channel Dispersion**.',
                ar: '**الآثار الأربعة لتعدد المسارات**: (1) **التلاشي (Fading)**، (2) **تداخل الرموز (ISI)**، (3) **انخفاض SNR وزيادة معدل الخطأ BER**، (4) **تشتت القناة (Channel Dispersion)**.',
              },
              examTag: 'on-exam',
              examSource: 'Practice Q27 & Q34',
            },
          ],
        },
        {
          type: 'image',
          src: '/assets/mobcom_channel_fading_2ray.png',
          alt: {
            en: '2-Ray Model, Wave Interference by Path Difference, and Flat vs Frequency-Selective Fading',
            ar: 'نموذج 2-Ray وتداخل الموجات حسب فرق المسار والتلاشي المسطح والانتقائي للتردد',
          },
          caption: {
            en: '2-Ray d^-4 roll-off, constructive vs. destructive interference at λ/2, and Flat vs. Frequency-Selective fading.',
            ar: 'انحدار 2-Ray بمعدل d^-4، والتداخل البنّاء والهدّام عند λ/2، والفرق بين Flat و Frequency-Selective Fading.',
          },
        },
      ],
    },

    // =========================================================================
    // SECTION 6: LECTURE 6
    // =========================================================================
    {
      id: 'mc-lec-6',
      numberLabel: { en: 'Lecture 6', ar: 'المحاضرة ٦' },
      title: {
        en: 'Fading Classification, Delay Spread, Coherence BW/Time & Doppler',
        ar: 'تصنيف التلاشي وتشتت التأخير وعرض وزمن التماسك وإزاحة دوبلر',
      },
      subtitle: {
        en: 'Large vs. small scale, PDP formulas, Flat vs. Freq-Selective, Cyclic Prefix, Doppler 3-step proof, and Rayleigh vs. Rician.',
        ar: 'التلاشي واسع وضيق النطاق، حسابات PDP، Flat مقابل Freq-Selective، الـ Cyclic Prefix، إثبات دوبلر في ٣ خطوات، و Rayleigh مقابل Rician.',
      },
      sectionType: 'lecture',
      estimatedReadMinutes: 12,
      blocks: [
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Large-Scale vs. Small-Scale Fading & Power Delay Profile (PDP)',
            ar: 'التلاشي واسع النطاق مقابل ضيق النطاق وبروفايل تأخير القدرة (PDP)',
          },
          examTag: 'repeated',
          examSource: 'Final 2024/25 & 2025/26, Practice Q14, Q21, Q31, Q40, Q51, Q97, Q110, Q140',
        },
        {
          type: 'bullets',
          items: [
            {
              text: {
                en: '**Large-Scale vs. Small-Scale Fading**: **Large-scale** varies slowly over hundreds/thousands of meters due to **Path Loss** and **Log-Normal Shadowing**. **Small-scale** fluctuates rapidly over short distances ($\\sim \\lambda/2$) due to **Delay Spread** (multipath) and **Doppler Spread** (motion).',
                ar: '**Large-Scale مقابل Small-Scale Fading**: التلاشي **واسع النطاق** بطيء على مئات/آلاف الأمتار بسبب **Path Loss** و**Log-Normal Shadowing**. أما **ضيق النطاق** فسريع على مسافات $\\sim \\lambda/2$ بسبب **Delay Spread** و**Doppler Spread**.',
              },
              examTag: 'on-exam',
              examSource: 'Practice Q110 & Q140',
            },
            {
              text: {
                en: '**Coherence Bandwidth** ($B_c$): Frequency span where the channel stays nearly flat; larger RMS delay spread $\\sigma_\\tau \\implies$ smaller $B_c$. Approximate $B_c \\approx \\frac{1}{5\\sigma_\\tau}$; conservative $B_c \\approx \\frac{1}{50\\sigma_\\tau}$ (note: some MCQs like Final 2025/26 Q32 use order-of-magnitude $1/\\sigma_\\tau$).',
                ar: '**عرض نطاق التماسك** ($B_c$): النطاق الترددي الذي تبدو فيه القناة ثابتة تقريباً؛ زيادة تشتت التأخير $\\sigma_\\tau$ تعني صِغَر $B_c$. الصيغة التقريبية $\\frac{1}{5\\sigma_\\tau}$ والتحفظية $\\frac{1}{50\\sigma_\\tau}$.',
              },
              examTag: 'repeated',
              examSource: 'Final 2025/26 Q32, Practice Q14, Q40, Q97',
            },
            {
              text: {
                en: '**Flat vs. Frequency-Selective Fading**: **Flat Fading** ($B_s < B_c$ or $T_s \\gg 10\\sigma_\\tau$): all frequencies fade together, no ISI. **Frequency-Selective Fading** ($B_s > B_c$ or $T_s < 10\\sigma_\\tau$): spectral distortion and **ISI**!',
                ar: '**Flat مقابل Frequency-Selective Fading**: في **Flat Fading** ($B_s < B_c$) تتلاشى كل الترددات معاً دون تداخل رموز. في **Frequency-Selective** ($B_s > B_c$) يحدث تشويه طيفي وتداخل رموز **ISI**.',
              },
              examTag: 'repeated',
              examSource: 'Practice Q21, Q82, Q88, Q133',
            },
            {
              text: {
                en: '**Guard Interval vs. Cyclic Prefix (CP)**: Guard intervals separate symbols but waste spectral efficiency. **Cyclic Prefix (CP)** copies the **end of a symbol and pastes it at the beginning** to eliminate ISI!',
                ar: '**فترة الحماية مقابل الـ Cyclic Prefix**: فترة الحماية تهدر الكفاءة الطيفية، أما **Cyclic Prefix (CP)** فينسخ **نهاية الرمز ويضعه في بدايته** لمنع تداخل الرموز **ISI**.',
              },
              examTag: 'repeated',
              examSource: 'Final 2025/26 Q20, Practice Q115',
            },
          ],
        },
        {
          type: 'math',
          caption: {
            en: 'Mean Excess Delay, RMS Delay Spread & Coherence Bandwidth',
            ar: 'متوسط التأخير الزائد وتشتت التأخير الجذري وعرض نطاق التماسك',
          },
          examTag: 'repeated',
          examSource: 'Final 2024/25, Practice Q14, Q31, Q51, Prob 6',
          isFormula: true,
          latex: String.raw`\bar{\tau} = \frac{\sum P_i \tau_i}{\sum P_i}, \qquad \sigma_\tau = \sqrt{\frac{\sum P_i (\tau_i - \bar{\tau})^2}{\sum P_i}}, \qquad B_c \approx \frac{1}{5\sigma_\tau}\;\text{(approx)}\;\text{vs.}\;\frac{1}{50\sigma_\tau}\;\text{(conservative)}`,
        },
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Doppler Shift (3-Step Essay Proof), Coherence Time & Rayleigh vs. Rician',
            ar: 'إزاحة دوبلر (إثبات ٣ خطوات) وزمن التماسك و Rayleigh مقابل Rician',
          },
          examTag: 'repeated',
          examSource: 'Final 2024/25 Essay Proof, Finals 24–26 MCQs',
        },
        {
          type: 'callout',
          variant: 'repeated-exam',
          title: {
            en: 'Doppler Shift 3-Step Essay Derivation (Final 2024/25!)',
            ar: 'إثبات قانون إزاحة دوبلر في ٣ خطوات (سؤال مقالي في الفاينال!)',
          },
          body: {
            en: 'Memorize all three steps from Lecture 6 Slide 38 — tested directly as a written essay proof.',
            ar: 'احفظ الخطوات الثلاث بالترتيب من محاضرة ٦ شريحة ٣٨ لأنها جاءت سؤال إثبات مقالي في الفاينال.',
          },
          examSource: 'Final 2024/25 Essay & Lec 6 Slide 38',
          isExamQuestion: true,
          isFormula: true,
          items: [
            {
              en: '**Step 1 (Path Length Change)**: Over time interval $\\Delta t$, the path length changes by $\\Delta L = v\\,\\Delta t\\,\\cos\\theta_i$.',
              ar: '**الخطوة ١ (تغيّر طول المسار)**: خلال زمن $\\Delta t$ يتغير طول المسار بمقدار $\\Delta L = v\\,\\Delta t\\,\\cos\\theta_i$.',
            },
            {
              en: '**Step 2 (Phase Change)**: The corresponding phase change is $\\Delta\\phi = \\frac{2\\pi\\,\\Delta L}{\\lambda} = \\frac{2\\pi\\,v\\,\\Delta t\\,\\cos\\theta_i}{\\lambda}$.',
              ar: '**الخطوة ٢ (تغيّر الطور)**: ينتج تغير في الطور قدره $\\Delta\\phi = \\frac{2\\pi\\,\\Delta L}{\\lambda} = \\frac{2\\pi\\,v\\,\\Delta t\\,\\cos\\theta_i}{\\lambda}$.',
            },
            {
              en: '**Step 3 (Frequency Shift)**: Differentiating phase gives $f_{Di} = \\frac{1}{2\\pi}\\lim_{\\Delta t \\to 0}\\frac{\\Delta\\phi}{\\Delta t} = \\frac{v}{\\lambda}\\cos\\theta_i = \\frac{v f_c}{c}\\cos\\theta_i$.',
              ar: '**الخطوة ٣ (إزاحة التردد)**: بالاشتقاق نحصل على $f_{Di} = \\frac{1}{2\\pi}\\lim_{\\Delta t \\to 0}\\frac{\\Delta\\phi}{\\Delta t} = \\frac{v}{\\lambda}\\cos\\theta_i = \\frac{v f_c}{c}\\cos\\theta_i$.',
            },
          ],
        },
        {
          type: 'bullets',
          items: [
            {
              text: {
                en: '**Doppler Extremes**: $\\theta = 0^\\circ$ (moving toward Tx) $\\implies +f_{\\max}$; $\\theta = 90^\\circ$ (perpendicular) or zero relative velocity $\\implies 0\\text{ Hz}$; $\\theta = 180^\\circ$ (moving away) $\\implies -f_{\\max}$.',
                ar: '**الحالات الحدية لدوبلر**: عند $\\theta = 0^\\circ$ (اقتراب) تكون $+f_{\\max}$، وعند $90^\\circ$ (عمودي) أو تساوي السرعتين تكون $0\\text{ Hz}$، وعند $180^\\circ$ (ابتعاد) تكون $-f_{\\max}$.',
              },
              examTag: 'on-exam',
              examSource: 'Practice Q37, Q64, Q67, Q85, Q125',
            },
            {
              text: {
                en: '**Coherence Time** ($T_c \\approx 1/f_{\\max}$), **Fast vs. Slow Fading**: **Fast Fading** ($T_c < T_s$): channel changes within a single symbol. **Slow Fading** ($T_c > T_s$): channel stays constant across many symbols.',
                ar: '**زمن التماسك** ($T_c \\approx 1/f_{\\max}$): في **Fast Fading** ($T_c < T_s$) تتغير القناة داخل الرمز الواحد، وفي **Slow Fading** ($T_c > T_s$) تبقى ثابتة عبر رموز عديدة.',
              },
              examTag: 'on-exam',
              examSource: 'Practice Q13 & Q19',
            },
            {
              text: {
                en: '**Rayleigh vs. Rician Fading**: **Rayleigh** applies when there is **no dominant LOS path (NLOS)**; **Rician** applies when a **strong dominant LOS path** exists alongside scattered paths.',
                ar: '**توزيع Rayleigh مقابل Rician**: يُستخدم **Rayleigh** عند غياب خط الرؤية المباشر (**NLOS**)، بينما يُستخدم **Rician** عند وجود مسار رؤية مباشر قوي (**LOS**) بجانب المسارات المشتتة.',
              },
              examTag: 'repeated',
              examSource: 'Finals 2024/25 & 2025/26',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SECTION 7: LECTURE 7
    // =========================================================================
    {
      id: 'mc-lec-7',
      numberLabel: { en: 'Lecture 7', ar: 'المحاضرة ٧' },
      title: {
        en: 'Diversity Techniques, Interleaving & SIMO Combining (SC, EGC, MRC)',
        ar: 'تقنيات التنوع (Diversity) والـ Interleaving وتجميع الإشارات (SC, EGC, MRC)',
      },
      subtitle: {
        en: 'Reliability scaling p^L, 4 diversity domains, row/column interleaving, and optimal Maximal-Ratio Combining (MRC).',
        ar: 'تحسن الموثوقية p^L، مجالات التنوع الأربعة، جدولة الصفوف والأعمدة، والتجميع الأمثل MRC.',
      },
      sectionType: 'lecture',
      estimatedReadMinutes: 9,
      blocks: [
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Diversity Reliability & The Four Diversity Domains',
            ar: 'موثوقية التنوع ومجالات التنوع الأربعة',
          },
          examTag: 'repeated',
          examSource: 'Practice Q10, Q20, Q35, Q39, Q42, Q59, Q91, Q101, Q117, Q127, Q143',
        },
        {
          type: 'math',
          caption: {
            en: 'Diversity Outage Probability Across L Independent Branches',
            ar: 'احتمال فشل الوصلة عبر L من المسارات المستقلة',
          },
          examTag: 'repeated',
          examSource: 'Practice Q10, Q59, Q101',
          isFormula: true,
          latex: String.raw`P_{\text{failure}} = p^L \propto \frac{1}{\text{SNR}^L}, \qquad P_{\text{success}} = 1 - p^L`,
        },
        {
          type: 'bullets',
          items: [
            {
              text: {
                en: '**BER Curve Slope**: Increasing the diversity order $L$ makes the BER-vs-SNR curve **steeper**, dramatically reducing outage probability.',
                ar: '**ميل منحنى BER**: زيادة رتبة التنوع $L$ تجعل منحنى معدل الخطأ أكثر انحداراً نحو الأسفل مع زيادة SNR.',
              },
              examTag: 'on-exam',
              examSource: 'Practice Q10, Q59, Q101',
            },
            {
              text: {
                en: '**1. Time Diversity** ($\\Delta t > T_c$): Uses **Interleaving**, **ARQ**, **THSS**, and **TDMA**. **Interleaving Rule**: write coded blocks by **rows**, transmit by **columns** — with $N$ blocks interleaved, a burst of up to $N$ consecutive symbols causes at most **1 error per block**.',
                ar: '**١. التنوع الزمني** ($\\Delta t > T_c$): يستخدم **Interleaving** و ARQ و THSS و TDMA. **قاعدة الـ Interleaving**: تُكتب الكتل في **صفوف** وتُرسل **أعمدة**؛ وبدمج $N$ كتلة فإن أي انفجار خطأ بطول $N$ يسبب **خطأً واحداً كحد أقصى في كل كتلة**.',
              },
              examTag: 'repeated',
              examSource: 'Practice Q20, Q35, Q39, Q127, Q143',
            },
            {
              text: {
                en: '**2. Frequency Diversity** ($\\Delta f > B_c$): Separates carriers wider than coherence bandwidth (FHSS, DSSS, OFDM).',
                ar: '**٢. التنوع الترددي** ($\\Delta f > B_c$): يفصل الحاملات بمسافة أكبر من عرض نطاق التماسك (مثل FHSS و DSSS و OFDM).',
              },
              examTag: 'on-exam',
              examSource: 'Practice Q91',
            },
            {
              text: {
                en: '**3. Space (Antenna) Diversity** ($d > d_c \\ge \\lambda/2$): Needs spacing $\\ge \\lambda/2$ ($\\approx 7.5\\text{ cm}$ at $2\\text{ GHz}$; base stations need tens of $\\lambda$). **4. Polarization Diversity**: Uses orthogonal Vertical & Horizontal polarizations.',
                ar: '**٣. التنوع المكاني** ($d \\ge \\lambda/2$): يتطلب تباعداً $\\ge \\lambda/2$ ($\\approx 7.5\\text{ cm}$ عند $2\\text{ GHz}$). **٤. تنوع الاستقطاب**: يستخدم استقطاباً رأسياً وأفقياً متعامدين.',
              },
              examTag: 'on-exam',
              examSource: 'Practice Q42 & Q117',
            },
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'SIMO Combining: SC vs. EGC vs. Optimal MRC',
            ar: 'تجميع SIMO: الاختيار SC مقابل التساوي EGC مقابل التجميع الأمثل MRC',
          },
          examTag: 'repeated',
          examSource: 'Practice Q30, Q54, Q65, Q105, Q126',
        },
        {
          type: 'table',
          caption: {
            en: 'SIMO Receiver Combining Techniques (y = x·h + n)',
            ar: 'مقارنة طرق تجميع الإشارات في مستقبل SIMO',
          },
          examTag: 'repeated',
          examSource: 'Practice Q30, Q54, Q65, Q105, Q126',
          headers: [
            { en: 'Method', ar: 'الطريقة' },
            { en: 'Mechanism & Weights', ar: 'الآلية والأوزان' },
            { en: 'Performance & Tradeoff', ar: 'الأداء والمقايضة' },
          ],
          rows: [
            [
              { en: '**SC (Selection Combining)**', ar: '**SC (التجميع بالاختيار)**' },
              { en: 'Picks single branch with $\\max_i |h_i|^2 P / N_0$', ar: 'يختار الفرع الوحيد صاحب أعلى SNR' },
              { en: 'Low complexity (only 1 RF chain), but **discards energy** of the other $N-1$ branches (*Practice Q65*)', ar: 'تعقيد منخفض (سلسلة RF واحدة) لكنه **يهدر طاقة** بقية الفروع' },
            ],
            [
              { en: '**EGC (Equal-Gain Combining)**', ar: '**EGC (التجميع متساوي الكسب)**' },
              { en: 'Co-phases all branches and sums with **equal weights**', ar: 'يوحّد طور كل الفروع ويجمعها **بأوزان متساوية**' },
              { en: 'Outperforms SC without estimating amplitude weights (*Practice Q126*)', ar: 'يتفوق على SC دون الحاجة لتقدير أوزان السعة' },
            ],
            [
              { en: '**MRC (Maximal-Ratio Combining)**', ar: '**MRC (التجميع بنسبة الكسب القصوى — الأمثل)**' },
              { en: 'Co-phases & weights by $w_i = h_i^*$ (requires **CSI**)', ar: 'يوحّد الطور ويضرب في مرافق القناة $w_i = h_i^*$ (يتطلب **CSI**)' },
              { en: '**Optimal!** Sums linear SNRs: $\\text{SNR}_{\\text{MRC}} = \\sum \\gamma_i$ (*Practice Q30, Q54, Q105*)', ar: '**الأمثل رياضياً!** يجمع نسب SNR الخطية: $\\text{SNR}_{\\text{MRC}} = \\sum \\gamma_i$' },
            ],
          ],
        },
        {
          type: 'math',
          caption: {
            en: 'MRC Optimal Combining & SNR Addition Example (10 + 5 + 2 = 17)',
            ar: 'معادلات MRC ومثال جمع نسب SNR الخطية (10 + 5 + 2 = 17)',
          },
          examTag: 'repeated',
          examSource: 'Practice Q30, Q54, Q105',
          isFormula: true,
          latex: String.raw`y_{\text{MRC}} = \sum_{i=1}^N h_i^* y_i, \qquad \hat{x} = \frac{y_{\text{MRC}}}{\sum_{i=1}^N |h_i|^2}, \qquad \text{SNR}_{\text{MRC}} = \sum_{i=1}^N \gamma_i \;\;(\text{e.g. } 10 + 5 + 2 = 17)`,
        },
      ],
    },

    // =========================================================================
    // SECTION 8: LECTURE 8
    // =========================================================================
    {
      id: 'mc-lec-8',
      numberLabel: { en: 'Lecture 8', ar: 'المحاضرة ٨' },
      title: {
        en: 'MIMO, Alamouti STBC, Beamforming, OFDM & IEEE 802.11 Channels',
        ar: 'تقنيات MIMO و Alamouti STBC وتشكيل الحزمة و OFDM وقنوات Wi-Fi',
      },
      subtitle: {
        en: 'Spatial multiplexing vs. STC vs. beamforming, Alamouti 2×1, OFDM orthogonality Δf = 1/T, and 2.4/5 GHz Wi-Fi channels.',
        ar: 'التعدد المكاني و STC و Beamforming، شفرة Alamouti 2×1، تعامد OFDM، وقنوات Wi-Fi 2.4 و 5 GHz.',
      },
      sectionType: 'lecture',
      estimatedReadMinutes: 11,
      blocks: [
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'MIMO Model, 3 Core Techniques & 4 Limitations',
            ar: 'نموذج MIMO والتقنيات الثلاث الأساسية والقيود الأربعة',
          },
          examTag: 'repeated',
          examSource: 'Practice Q17, Q52, Q56, Q128, Q139',
        },
        {
          type: 'math',
          caption: {
            en: 'MIMO Matrix System Model (N Tx × L Rx)',
            ar: 'المعادلة المصفوفية لنظام MIMO',
          },
          isFormula: true,
          latex: String.raw`\mathbf{y} = \mathbf{H}\mathbf{x} + \mathbf{n}, \qquad \mathbf{y}\in\mathbb{C}^{L\times 1},\;\mathbf{H}\in\mathbb{C}^{L\times N},\;\mathbf{x}\in\mathbb{C}^{N\times 1},\;\mathbf{n}\in\mathbb{C}^{L\times 1}`,
        },
        {
          type: 'bullets',
          items: [
            {
              text: {
                en: '**1. Spatial Multiplexing (SM)**: Sends up to $\\min(N, L)$ independent parallel streams $\\implies$ **increases data rate** ($R \\to \\min(N, L) \\cdot R$) and spectral efficiency.',
                ar: '**١. التعدد المكاني (Spatial Multiplexing)**: يرسل حتى $\\min(N, L)$ تيارات مستقلة متوازية $\\implies$ **يزيد معدل البيانات** والكفاءة الطيفية.',
              },
              examTag: 'on-exam',
              examSource: 'Practice Q56',
            },
            {
              text: {
                en: '**2. Space-Time Coding (STC / Alamouti)**: Transmits redundant copies across antennas and time slots $\\implies$ **increases link reliability**.',
                ar: '**٢. الترميز المكاني-الزماني (STC / Alamouti)**: يرسل نسخاً مكررة عبر الهوائيات والفترات الزمنية $\\implies$ **يرفع موثوقية الوصلة**.',
              },
            },
            {
              text: {
                en: '**3. Beamforming**: Weights $w_i$ steer energy toward the user $\\implies$ **array gain** $N$ (doubles power $= +3\\text{ dB}$ per $2\\times$ antennas). **Requires CSI at the Transmitter!**',
                ar: '**٣. تشكيل الحزمة (Beamforming)**: يوجّه الطاقة نحو المستخدم بكسب مصفوفة $N$ ($+3\\text{ dB}$ عند مضاعفة الهوائيات)، و**يتطلب معرفة CSI عند المرسل**.',
              },
              examTag: 'on-exam',
              examSource: 'Practice Q17',
            },
            {
              text: {
                en: '**4 MIMO Limitations**: (1) **Channel Correlation** (needs $d \\ge \\lambda/2$), (2) **Hardware Complexity/Cost** (1 RF chain per antenna), (3) **Power Consumption**, (4) **High-Dimensional Signal Processing** (inverting $\\mathbf{H}$).',
                ar: '**قيود MIMO الأربعة**: (1) **ارتباط القنوات** (يتطلب $d \\ge \\lambda/2$)، (2) **تكلفة وتعقيد العتاد** (سلسلة RF لكل هوائي)، (3) **استهلاك الطاقة**، (4) **تعقيد المعالجة الرياضية** لمصفوفة $\\mathbf{H}$.',
              },
              examTag: 'on-exam',
              examSource: 'Practice Q52 & Q139',
            },
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Alamouti Space-Time Block Coding (2 Tx × 1 Rx, 2 Time Slots)',
            ar: 'ترميز Alamouti المكاني-الزماني (2 Tx × 1 Rx في فترتين زمنيتين)',
          },
          examTag: 'repeated',
          examSource: 'Practice Q8, Q58, Q118, Q124, Prob 11',
        },
        {
          type: 'math',
          caption: {
            en: 'Alamouti Transmission Schedule & Orthogonal Combining',
            ar: 'جدول إرسال Alamouti ومعادلات الاسترجاع المتعامد',
          },
          examTag: 'repeated',
          examSource: 'Practice Q8, Q58, Q118, Q124',
          isFormula: true,
          latex: String.raw`\begin{aligned} t_1:\;(x_1, x_2) &\implies y_1 = h_1 x_1 + h_2 x_2 + n_1, & \hat{x}_1 &= h_1^* y_1 + h_2 y_2^*, \\ t_2:\;(-x_2^*, x_1^*) &\implies y_2 = -h_1 x_2^* + h_2 x_1^* + n_2, & \hat{x}_2 &= h_2^* y_1 - h_1 y_2^*, \qquad x_i = \frac{\hat{x}_i}{|h_1|^2 + |h_2|^2} \end{aligned}`,
        },
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'OFDM Orthogonality & IEEE 802.11 (2.4 GHz vs. 5 GHz) Channels',
            ar: 'تعامد OFDM وقنوات معيار IEEE 802.11 (2.4 GHz مقابل 5 GHz)',
          },
          examTag: 'repeated',
          examSource: 'Practice Q53, Q84, Q87, Q99, Q107, Q130',
        },
        {
          type: 'bullets',
          items: [
            {
              text: {
                en: '**OFDM Evolution & Orthogonality**: Single Carrier (causes **ISI**) $\\to$ FDM (causes **ICI**) $\\to$ Guard Bands (**wastes bandwidth**) $\\to$ **OFDM**. Orthogonality $\\int_0^T x(t)y(t)\\,dt = 0$ holds when subcarrier spacing is $\\Delta f = 1/T$. **ICI** arises when **Doppler shift** or **oscillator frequency/phase offset** breaks orthogonality.',
                ar: '**تطور OFDM والتعامد**: يتحقق تعامد الحاملات الفرعية عند $\\Delta f = 1/T$، مما يمنع تداخل الحاملات **ICI** دون إهدار الطيف بـ Guard Bands. ويحدث **ICI** إذا كسرت **إزاحة دوبلر** أو **انحراف المذبذب** هذا التعامد.',
              },
              examTag: 'repeated',
              examSource: 'Practice Q84, Q87, Q99, Q107, Q130',
            },
            {
              text: {
                en: '**IEEE 802.11 vs. Wi-Fi Alliance**: IEEE defines the technical standard (`802.11n/ac/ax/be`); Wi-Fi Alliance provides interoperability certification (`Wi-Fi 4/5/6/7`).',
                ar: '**IEEE 802.11 مقابل تحالف Wi-Fi**: تضع IEEE المواصفة التقنية (`802.11n/ac/ax/be`)، بينما يمنح Wi-Fi Alliance شهادة التوافق بأسماء (`Wi-Fi 4/5/6/7`).',
              },
            },
            {
              text: {
                en: '**2.4 GHz Channels**: **14 channels**, each $22\\text{ MHz}$ wide, spaced $5\\text{ MHz}$ apart (Ch 1: $2412$, Ch 6: $2437$, Ch 11: $2462\\text{ MHz}$). Only **3 non-overlapping channels (`1, 6, 11`)** exist; most routers default to **Channel 6**.',
                ar: '**قنوات 2.4 GHz**: عددها **14 قناة**، عرض كل قناة $22\\text{ MHz}$ وتبعد مراكزها $5\\text{ MHz}$ عن بعضها؛ لذا توجد **٣ قنوات فقط غير متداخلة (`1, 6, 11`)** وتُضبط معظم الراوترات افتراضياً على **القناة 6**.',
              },
              examTag: 'repeated',
              examSource: 'Lecture 8',
            },
            {
              text: {
                en: '**5 GHz Channels & DFS**: Uses $20\\text{ MHz}$ **non-overlapping channels** and relies on **DFS (Dynamic Frequency Selection)** to switch channels automatically if military/weather radar is detected.',
                ar: '**قنوات 5 GHz و DFS**: تستخدم قنوات $20\\text{ MHz}$ **غير متداخلة**، وتعتمد على **DFS (Dynamic Frequency Selection)** للانتقال التلقائي عند رصد إشارات الرادار.',
              },
              examTag: 'on-exam',
              examSource: 'Practice Q53',
            },
          ],
        },
        {
          type: 'image',
          src: '/assets/mobcom_isi_cp_ofdm_mimo.png',
          alt: {
            en: 'Cyclic Prefix, OFDM Orthogonal Subcarriers, MIMO Alamouti, and Cellular Cluster N=7',
            ar: 'الـ Cyclic Prefix وتعامد OFDM و Alamouti MIMO وعنقود الخلايا N=7',
          },
          caption: {
            en: 'Cyclic Prefix ISI guard, OFDM orthogonal subcarriers (Δf = 1/T), Alamouti 2×1 MIMO, and N=7 cellular reuse.',
            ar: 'إزالة ISI عبر Cyclic Prefix، وتعامد OFDM عند Δf = 1/T، ومصفوفة Alamouti، وإعادة استخدام التردد N=7.',
          },
        },
      ],
    },

    // =========================================================================
    // SECTION 9: CELLULAR ENGINEERING & QUEUEING THEORY (FINALS SYNTHESIS)
    // =========================================================================
    {
      id: 'mc-finals-cellular-queueing',
      numberLabel: { en: 'Finals Synthesis', ar: 'تجميعة الفاينال' },
      title: {
        en: 'Cellular Engineering & Queueing Theory (Finals 24/25 & 25/26)',
        ar: 'هندسة الشبكات الخلوية ونظرية الطوابير (امتحانات الفاينال ٢٤/٢٥ و٢٥/٢٦)',
      },
      subtitle: {
        en: 'Hexagonal geometry, N=i²+ij+j² reuse, Hard vs. Soft handoff, Erlang traffic, M/M/1, and M/M/c/c (Erlang-B).',
        ar: 'الخلايا السداسية، حجم العنقود N، الـ Handoff الصلب والناعم، كثافة المرور Erlang، وطوابير M/M/1 و M/M/c/c.',
      },
      sectionType: 'lecture',
      estimatedReadMinutes: 8,
      blocks: [
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Cellular Concept, Frequency Reuse & Handoff',
            ar: 'مفهوم الخلايا وإعادة استخدام التردد والـ Handoff',
          },
          examTag: 'repeated',
          examSource: 'Finals 2024/25 & 2025/26',
        },
        {
          type: 'math',
          caption: {
            en: 'Hexagonal Cell Area, Cluster Size N & System Capacity',
            ar: 'مساحة الخلية السداسية وحجم العنقود N وسعة النظام الخلوي',
          },
          examTag: 'repeated',
          examSource: 'Finals 2024/25 & 2025/26',
          isFormula: true,
          latex: String.raw`A_{\text{cell}} = \frac{3\sqrt{3}}{2} R^2 \approx 2.598\,R^2, \qquad N = i^2 + ij + j^2 \in \{1, 3, 4, 7, 12, \dots\}, \qquad C_{\text{cell}} = \frac{\text{Total Channels}}{N}`,
        },
        {
          type: 'math',
          caption: {
            en: 'Total System Capacity & Total Coverage Area',
            ar: 'السعة الكلية للنظام والمساحة الكلية للتغطية',
          },
          examTag: 'repeated',
          examSource: 'Finals 2024/25 & 2025/26',
          isFormula: true,
          latex: String.raw`\text{System Capacity} = M_{\text{cells}} \times C_{\text{cell}}, \qquad \text{Total Area} = M_{\text{cells}} \times A_{\text{cell}}`,
        },
        {
          type: 'bullets',
          items: [
            {
              text: {
                en: '**Why Hexagons?**: Tessellates the 2D plane without gaps or overlaps while closely approximating circular antenna coverage.',
                ar: '**لماذا الشكل السداسي؟**: يغطي المستوى ثنائي الأبعاد بلا فجوات أو تداخل مع قربه من التغطية الدائرية المثالية.',
              },
            },
            {
              text: {
                en: '**Hard vs. Soft Handoff**: **Hard Handoff** (*break-before-make*, 1G/2G GSM) drops the old link before connecting to the new BS; **Soft Handoff** (*make-before-break*, 3G CDMA) connects to the new BS before releasing the old one.',
                ar: '**Hard مقابل Soft Handoff**: في **Hard Handoff** (*اقطع قبل أن تصل* — 1G/2G GSM) ينقطع الاتصال القديم أولاً، أما **Soft Handoff** (*صِل قبل أن تقطع* — 3G CDMA) فيتصل بالبرج الجديد قبل ترك القديم.',
              },
              examTag: 'on-exam',
              examSource: 'Finals 2024/25 & 2025/26',
            },
            {
              text: {
                en: '**Channels & Architecture Nodes**: Forward channel (BS $\\to$ MS), Reverse channel (MS $\\to$ BS), Control channels; **MSC** (Mobile Switching Center) coordinates cells and PSTN; **Pico-cells** serve dense indoor hotspots like shopping malls.',
                ar: '**القنوات وعقد الشبكة**: القناة الأمامية (BS $\\to$ MS)، القناة العكسية (MS $\\to$ BS)، وقنوات التحكم؛ يدير **MSC** التبديل والتنقل، وتُستخدم **Pico-cells** داخل المولات والمطارات.',
              },
            },
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Telecommunications Queueing Theory (Erlang, M/M/1 & M/M/c/c)',
            ar: 'نظرية الطوابير في الاتصالات (Erlang و M/M/1 و M/M/c/c)',
          },
          examTag: 'repeated',
          examSource: 'Final 2025/26 MCQs',
        },
        {
          type: 'math',
          caption: {
            en: 'Traffic Intensity (Erlang) & M/M/1 Utilization',
            ar: 'كثافة المرور (Erlang) ومعامل الاستغلال في M/M/1',
          },
          examTag: 'repeated',
          examSource: 'Final 2025/26',
          isFormula: true,
          latex: String.raw`A = \lambda \cdot H\;\text{(Erlangs)}, \qquad \rho = \frac{\lambda}{\mu}\;\text{(M/M/1 utilization)}`,
        },
        {
          type: 'bullets',
          items: [
            {
              text: {
                en: '**Traffic Intensity (Erlang)**: $A = \\lambda \\cdot H$, where $1\\text{ Erlang}$ equals $1$ channel busy continuously for $1\\text{ hour}$.',
                ar: '**كثافة المرور (Erlang)**: $A = \\lambda \\cdot H$، حيث يساوي $1\\text{ Erlang}$ انشغال قناة واحدة بشكل متواصل لمدة ساعة.',
              },
            },
            {
              text: {
                en: '**M/M/1 Queue**: Poisson arrivals ($\\lambda$), Exponential service ($\\mu$), $1$ server, infinite buffer; server utilization $\\rho = \\lambda / \\mu$ (stable iff $\\rho < 1$).',
                ar: '**طابور M/M/1**: وصول Poisson ($\\lambda$) وخدمة Exponential ($\\mu$) وخادم واحد ومخزن لا نهائي؛ معامل الاستغلال $\\rho = \\lambda / \\mu$.',
              },
              examTag: 'repeated',
              examSource: 'Final 2025/26',
            },
            {
              text: {
                en: '**M/M/c/c (Erlang-B Loss System)**: $c$ servers and total system capacity $c$ (**NO queue** — blocked calls are cleared immediately). Exam trap: the second `c` means **system capacity = number of channels**!',
                ar: '**نظام M/M/c/c (Erlang-B)**: عدد $c$ من الخوادم وسعة كلية $c$ (**بدون طابور انتظار** — تُرفض المكالمات المحجوبة فوراً). فخ امتحان: الحرف `c` الثاني يمثل **سعة النظام الكلية = عدد القنوات**.',
              },
              examTag: 'trap',
              examSource: 'Final 2025/26',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SECTION 10: ALL 10 WORKED EXAM PROBLEMS & FORMULA MASTER SHEET
    // =========================================================================
    {
      id: 'mc-worked-problems-cheat-sheet',
      numberLabel: { en: 'Worked Problems & Cheat Sheet', ar: 'المسائل المحلولة وورقة القوانين' },
      title: {
        en: 'All 10 Worked Exam Problems & Formula Master Sheet',
        ar: 'المسائل الامتحانية العشر المحلولة وملخص القوانين الشامل',
      },
      subtitle: {
        en: 'Every recurring midterm, final, and practice bank numerical problem solved step-by-step with KaTeX + final formula sheet.',
        ar: 'حل تفصيلي بالخطوات لجميع المسائل العشر المتكررة في الميدترم والفاينال وبنك الأسئلة + ورقة القوانين النهائية.',
      },
      sectionType: 'worked-problems',
      estimatedReadMinutes: 15,
      blocks: [
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Problem 1: Baud Rate & Signal Levels',
            ar: 'المسألة ١: معدل البود ومستويات الإشارة',
          },
          examTag: 'repeated',
          examSource: 'Midterm 2024/25 Q9 & Midterm 2025/26 Q11',
          isExamQuestion: true,
        },
        {
          type: 'math',
          caption: {
            en: 'Given M = 16 at 250 kbaud; and finding levels L for 4 bits/symbol',
            ar: 'حساب معدل البت لـ M=16 عند 250 kbaud وعدد المستويات لـ 4 بت/رمز',
          },
          examTag: 'repeated',
          examSource: 'Midterm 2024/25 Q9, Midterm 2025/26 Q11',
          isExamQuestion: true,
          isFormula: true,
          latex: String.raw`\begin{aligned} R_b &= 250\,\text{kbaud} \times \log_2(16) = 250\text{k} \times 4 = \mathbf{1\text{ Mbps}}, \\ L &= 2^{\text{bits/symbol}} = 2^4 = \mathbf{16\text{ levels}} \end{aligned}`,
        },
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Problem 2: Wavelength & Antenna Length (Baseband vs. RF)',
            ar: 'المسألة ٢: الطول الموجي وطول الهوائي (Baseband مقابل RF)',
          },
          examTag: 'repeated',
          examSource: 'Midterm 2024/25 Q6 & Q10, Practice Prob 1',
          isExamQuestion: true,
        },
        {
          type: 'math',
          caption: {
            en: 'Wavelengths & λ/2 Dipole / λ/4 Monopole Lengths at 100 MHz, 10 kHz, 900 MHz & 2.4 GHz',
            ar: 'حساب الطول الموجي وأطوال Dipole و Monopole عند ترددات الامتحان',
          },
          examTag: 'repeated',
          examSource: 'Midterm 2024/25 Q6 & Q10',
          isExamQuestion: true,
          isFormula: true,
          latex: String.raw`\begin{aligned} f = 100\text{ MHz}:\;& \lambda = \frac{3\times 10^8}{10^8} = \mathbf{3\text{ m}} \\ f = 10\text{ kHz (baseband)}:\;& \lambda = \frac{3\times 10^8}{10^4} = 30{,}000\text{ m} \implies L_{\lambda/4} = \mathbf{7{,}500\text{ m}\;(7.5\text{ km})} \\ f = 900\text{ MHz}:\;& \lambda = 0.333\text{ m} \implies \frac{\lambda}{2} = \mathbf{16.7\text{ cm}},\quad \frac{\lambda}{4} = \mathbf{8.33\text{ cm}} \\ f = 2.4\text{ GHz}:\;& \lambda = 12.5\text{ cm} \implies \frac{\lambda}{2} = \mathbf{6.25\text{ cm}},\quad \frac{\lambda}{4} = \mathbf{3.125\text{ cm}} \end{aligned}`,
        },
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Problem 3: Decibels & Link Power Budget',
            ar: 'المسألة ٣: الديسبل وموازنة قدرة الوصلة',
          },
          examTag: 'repeated',
          examSource: 'Midterm 2024/25 Q8, Midterm 2025/26 Written, Practice Prob 4',
          isExamQuestion: true,
        },
        {
          type: 'math',
          caption: {
            en: 'Three Classic Exam dB/dBm Calculations',
            ar: 'ثلاث مسائل متكررة في الديسبل وموازنة القدرة',
          },
          examTag: 'repeated',
          examSource: 'Midterm 2024/25 Q8, Midterm 2025/26 Written',
          isExamQuestion: true,
          isFormula: true,
          latex: String.raw`\begin{aligned} \text{(a) } P_t = 10\text{ W},\; \text{Loss} = -8\text{ dB} &\implies P_r = 10 \times 10^{-8/10} = \mathbf{1.585\text{ W}} \\ \text{(b) } P_t = 100\text{ mW},\; P_r = 1\text{ mW} &\implies \text{Gain/Loss} = 10\log_{10}\!\left(\frac{1}{100}\right) = \mathbf{-20\text{ dB}} \\ \text{(c) } P_t = 2\text{ W} = 2000\text{ mW} = 33\text{ dBm},\; &+10\text{ dB amp} - 3\text{ dB cable} - 90\text{ dB path} = \mathbf{-50\text{ dBm}} = 10^{-5}\text{ mW} \end{aligned}`,
        },
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Problem 4: Antenna Radiation Resistance & Efficiency',
            ar: 'المسألة ٤: مقاومة الإشعاع وكفاءة الهوائي',
          },
          examTag: 'repeated',
          examSource: 'Midterm 2024/25 Q11, Midterm 2025/26 Written, Practice Prob 2',
          isExamQuestion: true,
        },
        {
          type: 'math',
          caption: {
            en: 'Solving for R_r and Radiation Efficiency η',
            ar: 'حساب مقاومة الإشعاع R_r والكفاءة η',
          },
          examTag: 'repeated',
          examSource: 'Midterm 2024/25 Q11 & Midterm 2025/26 Written',
          isExamQuestion: true,
          isFormula: true,
          latex: String.raw`\begin{aligned} \text{(a) } P_{rad} = 100\text{ W},\; I = 2\text{ A} &\implies R_r = \frac{100}{2^2} = \mathbf{25\ \Omega} \\ \text{(b) } R_r = 50\ \Omega,\; R_l = 10\ \Omega,\; I = 2\text{ A} &\implies P_{rad} = 200\text{ W},\; P_{loss} = 40\text{ W},\; P_{in} = 240\text{ W},\; \eta = \frac{200}{240} = \mathbf{83.3\%} \end{aligned}`,
        },
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Problem 5: Nyquist vs. Shannon Capacity Feasibility',
            ar: 'المسألة ٥: مقارنة حد Nyquist وسعة Shannon',
          },
          examTag: 'on-exam',
          examSource: 'Lecture 3 Slide 33 & Practice Prob 3',
          isExamQuestion: true,
        },
        {
          type: 'math',
          caption: {
            en: 'B = 1 MHz, 16-QAM (M = 16), SNR = 20 dB = 100 (Linear)',
            ar: 'التحقق من إمكانية نقل 16-QAM عند SNR = 20 dB',
          },
          examTag: 'on-exam',
          examSource: 'Lec 3 Slide 33, Practice Prob 3',
          isExamQuestion: true,
          isFormula: true,
          latex: String.raw`\begin{aligned} R_{\max,\text{Nyquist}} &= 2(10^6)\log_2(16) = \mathbf{8\text{ Mbps}} \\ C_{\text{Shannon}} &= 10^6 \log_2(1 + 100) = 10^6 \log_2(101) \approx \mathbf{6.658\text{ Mbps}} \\ \text{Conclusion: } & R_{\max} > C_{\text{Shannon}} \implies \textbf{Cannot carry 8 Mbps reliably at 20 dB SNR!} \end{aligned}`,
        },
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Problem 6: Friis Free-Space & 2-Ray Ground Reflection',
            ar: 'المسألة ٦: فقد الفضاء الحر Friis ونموذج الانعكاس الأرضي 2-Ray',
          },
          examTag: 'repeated',
          examSource: 'Final 2025/26 Written & Practice Prob 5',
          isExamQuestion: true,
        },
        {
          type: 'math',
          caption: {
            en: 'Friis (Pt=10W, 2 GHz, 200m) & 2-Ray (ht=20m, hr=1.5m, d=1000m, Pt=40 dBm)',
            ar: 'حساب القدرة المستقبلة في نموذجي Friis و 2-Ray',
          },
          examTag: 'repeated',
          examSource: 'Final 2025/26 Written, Practice Prob 5',
          isExamQuestion: true,
          isFormula: true,
          latex: String.raw`\begin{aligned} \text{Friis: } \lambda &= \frac{3\times 10^8}{2\times 10^9} = 0.15\text{ m} \implies P_R = 10\left(\frac{0.15}{4\pi\cdot 200}\right)^2 \approx \mathbf{3.56 \times 10^{-8}\text{ W}}\;(\approx \mathbf{-44.5\text{ dBm}}) \\ \text{2-Ray: } \text{PL} &= 40\log_{10}(1000) - 20\log_{10}(20 \times 1.5) = 120 - 29.54 = \mathbf{90.46\text{ dB}} \\ \implies P_r &= 40 - 90.46 = \mathbf{-50.46\text{ dBm}} \end{aligned}`,
        },
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Problem 7: Mean Excess Delay, RMS Delay Spread & Coherence Bandwidth',
            ar: 'المسألة ٧: متوسط التأخير الزائد وتشتت التأخير وعرض نطاق التماسك',
          },
          examTag: 'repeated',
          examSource: 'Final 2024/25 & Practice Prob 6 & 8',
          isExamQuestion: true,
        },
        {
          type: 'math',
          caption: {
            en: 'Delays (0, 1, 3 μs) with Powers (5, 3, 2 mW) and 1 MHz Signal Classification',
            ar: 'حساب τ̄ و σ_τ و B_c وتحديد نوع التلاشي لإشارة عرضها 1 MHz',
          },
          examTag: 'repeated',
          examSource: 'Final 2024/25, Practice Prob 6 & 8',
          isExamQuestion: true,
          isFormula: true,
          latex: String.raw`\begin{aligned} \sum P_i &= 5 + 3 + 2 = 10\text{ mW}, \qquad \bar{\tau} = \frac{5(0) + 3(1) + 2(3)}{10} = \mathbf{0.9\ \mu\text{s}} \\ \sigma_\tau &= \sqrt{\frac{5(0 - 0.9)^2 + 3(1 - 0.9)^2 + 2(3 - 0.9)^2}{10}} = \sqrt{\frac{4.05 + 0.03 + 8.82}{10}} = \sqrt{1.29} \approx \mathbf{1.136\ \mu\text{s}} \\ B_c &\approx \frac{1}{5\sigma_\tau} \approx \mathbf{176\text{ kHz}}\;\text{(approx)},\quad \frac{1}{50\sigma_\tau} \approx \mathbf{17.6\text{ kHz}}\;\text{(conservative)} \\ \text{For } B_s &= 1\text{ MHz} > B_c \implies \textbf{Frequency-Selective Fading (causes ISI)} \end{aligned}`,
        },
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Problem 8: Doppler Shift Across Angles (0°, 60°, 90°, 120°)',
            ar: 'المسألة ٨: إزاحة دوبلر عند زوايا مختلفة (0°, 60°, 90°, 120°)',
          },
          examTag: 'repeated',
          examSource: 'Practice Prob 7',
          isExamQuestion: true,
        },
        {
          type: 'math',
          caption: {
            en: 'Mobile Speed v = 108 km/h = 30 m/s at Carrier f_c = 1.8 GHz',
            ar: 'حساب f_max وإزاحة دوبلر لسيارة تتحرك بسرعة 108 km/h عند 1.8 GHz',
          },
          examTag: 'repeated',
          examSource: 'Practice Prob 7',
          isExamQuestion: true,
          isFormula: true,
          latex: String.raw`\begin{aligned} v &= \frac{108}{3.6} = 30\text{ m/s}, \qquad f_{\max} = \frac{v f_c}{c} = \frac{30 \times 1.8\times 10^9}{3\times 10^8} = \mathbf{180\text{ Hz}} \\ f_D(60^\circ) &= +90\text{ Hz}, \qquad f_D(90^\circ) = \mathbf{0\text{ Hz}}, \qquad f_D(120^\circ) = \mathbf{-90\text{ Hz}} \end{aligned}`,
        },
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Problem 9: SIMO 1×2 MRC & Alamouti 2×1 STBC Detection',
            ar: 'المسألة ٩: تجميع MRC لنظام 1×2 وفك تشفير Alamouti 2×1',
          },
          examTag: 'on-exam',
          examSource: 'Practice Prob 9 & 11',
          isExamQuestion: true,
        },
        {
          type: 'math',
          caption: {
            en: 'MRC Gain & SNR Addition + Noiseless Alamouti 2×1 Decoding',
            ar: 'حل مسألتي MRC و Alamouti 2×1 بالخطوات',
          },
          examTag: 'on-exam',
          examSource: 'Practice Prob 9 & 11',
          isExamQuestion: true,
          isFormula: true,
          latex: String.raw`\begin{aligned} \text{MRC: } & h_1 = 0.6 + 0.8j,\; h_2 = 0.5 - 0.5j \implies |h_1|^2 = 1,\; |h_2|^2 = 0.5 \implies G = 1.5 \\ & (P = 1,\; N_0 = 0.1):\; \gamma_1 = 10,\; \gamma_2 = 5 \implies \text{SNR}_{\text{MRC}} = 10 + 5 = \mathbf{15}\;(\mathbf{11.76\text{ dB}}) \\ \text{Alamouti: } & s_1 = -1,\; s_2 = +1,\; h_1 = 0.8,\; h_2 = 0.6 \implies t_1:(-1,+1)\Rightarrow r_1 = -0.2,\;\; t_2:(-1,-1)\Rightarrow r_2 = -1.4 \\ & \hat{s}_1 = 0.8(-0.2) + 0.6(-1.4) = -1.0, \quad \hat{s}_2 = 0.6(-0.2) - 0.8(-1.4) = +1.0, \quad G = 0.64 + 0.36 = 1.0 \\ & \implies \mathbf{s_1 = -1,\; s_2 = +1} \end{aligned}`,
        },
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Problem 10: Cellular Cluster Capacity & Coverage Area',
            ar: 'المسألة ١٠: سعة النظام الخلوي ومساحة التغطية',
          },
          examTag: 'repeated',
          examSource: 'Finals 2024/25 & 2025/26',
          isExamQuestion: true,
        },
        {
          type: 'math',
          caption: {
            en: '49 Cells, Radius R = 1.6 km, Cluster N = 7, 420 Total Channels',
            ar: 'حساب مساحة الخلية والمساحة الكلية وقنوات كل خلية والسعة الكلية لـ 49 خلية',
          },
          examTag: 'repeated',
          examSource: 'Finals 2024/25 & 2025/26',
          isExamQuestion: true,
          isFormula: true,
          latex: String.raw`\begin{aligned} A_{\text{cell}} &= 2.598\,(1.6)^2 = \mathbf{6.65\text{ km}^2} \implies \text{Total Area} = 49 \times 6.65 = \mathbf{325.9\text{ km}^2} \\ C_{\text{cell}} &= \frac{420}{7} = \mathbf{60\text{ channels/cell}} \implies \text{System Capacity} = 49 \times 60 = \mathbf{2{,}940\text{ concurrent calls}} \end{aligned}`,
        },
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Mobile Communication Formula Master Cheat Sheet',
            ar: 'ورقة القوانين الشاملة للمادة (Formula Master Sheet)',
          },
          examTag: 'repeated',
          examSource: 'All Lectures & Exams',
          isFormula: true,
        },
        {
          type: 'table',
          caption: {
            en: 'Complete Quick-Reference Formula Sheet (Lectures 1–8 + Finals)',
            ar: 'ملخص جميع القوانين الأساسية للمراجعة السريعة قبل اللجنة',
          },
          examTag: 'repeated',
          examSource: 'All Midterms & Finals',
          isFormula: true,
          headers: [
            { en: 'Topic', ar: 'الموضوع' },
            { en: 'Formula', ar: 'القانون' },
          ],
          rows: [
            [
              { en: 'Sinusoid & Phase Shift', ar: 'الموجة الجيبية وإزاحة الطور' },
              {
                en: '$x(t)=A\\sin(2\\pi ft+\\phi)$, $f=1/T$, $\\Delta t = (\\theta/360^\\circ)T$',
                ar: '$x(t)=A\\sin(2\\pi ft+\\phi)$, $f=1/T$, $\\Delta t = (\\theta/360^\\circ)T$',
              },
            ],
            [
              { en: 'Bit Rate & Capacity', ar: 'معدل البت وسعة القناة' },
              {
                en: '$R_b = R_s\\log_2(M)$, $R_{\\max}=2B\\log_2(M)$, $C = B\\log_2(1 + S/N)$',
                ar: '$R_b = R_s\\log_2(M)$, $R_{\\max}=2B\\log_2(M)$, $C = B\\log_2(1 + S/N)$',
              },
            ],
            [
              { en: 'Decibels & dBm', ar: 'الديسبل و dBm' },
              {
                en: '$\\text{dB}=10\\log_{10}(P_2/P_1)$, $P_{\\text{dBm}}=10\\log_{10}(P_{\\text{mW}})$',
                ar: '$\\text{dB}=10\\log_{10}(P_2/P_1)$, $P_{\\text{dBm}}=10\\log_{10}(P_{\\text{mW}})$',
              },
            ],
            [
              { en: 'Wavelength & Antenna Efficiency', ar: 'الطول الموجي وكفاءة الهوائي' },
              {
                en: '$\\lambda = c/f$, $P_{rad}=I^2R_r$, $\\eta = R_r/(R_r+R_l)$',
                ar: '$\\lambda = c/f$, $P_{rad}=I^2R_r$, $\\eta = R_r/(R_r+R_l)$',
              },
            ],
            [
              { en: 'Friis & 2-Ray Path Loss', ar: 'فقد Friis و 2-Ray' },
              {
                en: '$P_R = P_T G_T G_R (\\frac{\\lambda}{4\\pi d})^2$, $\\text{PL}_{\\text{2-Ray}} = 40\\log_{10} d - 10\\log_{10}(G_tG_r) - 20\\log_{10}(h_th_r)$',
                ar: '$P_R = P_T G_T G_R (\\frac{\\lambda}{4\\pi d})^2$, $\\text{PL}_{\\text{2-Ray}} = 40\\log_{10} d - 10\\log_{10}(G_tG_r) - 20\\log_{10}(h_th_r)$',
              },
            ],
            [
              { en: 'Wave Interference & PDP', ar: 'تداخل الموجات وتشتت التأخير' },
              {
                en: '$\\Delta\\phi = 2\\pi\\Delta L/\\lambda$, $\\bar{\\tau}=\\frac{\\sum P_i\\tau_i}{\\sum P_i}$, $\\sigma_\\tau=\\sqrt{\\frac{\\sum P_i(\\tau_i-\\bar{\\tau})^2}{\\sum P_i}}$, $B_c \\approx \\frac{1}{5\\sigma_\\tau}$',
                ar: '$\\Delta\\phi = 2\\pi\\Delta L/\\lambda$, $\\bar{\\tau}=\\frac{\\sum P_i\\tau_i}{\\sum P_i}$, $\\sigma_\\tau=\\sqrt{\\frac{\\sum P_i(\\tau_i-\\bar{\\tau})^2}{\\sum P_i}}$, $B_c \\approx \\frac{1}{5\\sigma_\\tau}$',
              },
            ],
            [
              { en: 'Doppler & Coherence Time', ar: 'دوبلر وزمن التماسك' },
              {
                en: '$f_D = \\frac{v f_c}{c}\\cos\\theta$, $T_c \\approx 1/f_{\\max}$',
                ar: '$f_D = \\frac{v f_c}{c}\\cos\\theta$, $T_c \\approx 1/f_{\\max}$',
              },
            ],
            [
              { en: 'Diversity, MRC, Alamouti & OFDM', ar: 'التنوع و MRC و Alamouti و OFDM' },
              {
                en: '$P_{\\text{fail}}=p^L$, $\\text{SNR}_{\\text{MRC}}=\\sum\\gamma_i$, $\\hat{x}_1=h_1^*y_1+h_2y_2^*$, $\\Delta f = 1/T$',
                ar: '$P_{\\text{fail}}=p^L$, $\\text{SNR}_{\\text{MRC}}=\\sum\\gamma_i$, $\\hat{x}_1=h_1^*y_1+h_2y_2^*$, $\\Delta f = 1/T$',
              },
            ],
            [
              { en: 'Cellular & Queueing', ar: 'الخلايا والطوابير' },
              {
                en: '$A_{\\text{cell}} \\approx 2.598 R^2$, $N=i^2+ij+j^2$, $C_{\\text{cell}}=\\text{Total}/N$, $A=\\lambda H$, $\\rho=\\lambda/\\mu$',
                ar: '$A_{\\text{cell}} \\approx 2.598 R^2$, $N=i^2+ij+j^2$, $C_{\\text{cell}}=\\text{Total}/N$, $A=\\lambda H$, $\\rho=\\lambda/\\mu$',
              },
            ],
          ],
        },
      ],
    },
  ],
};
