import { Course } from '../types/course';

export const distributedSystemsCourse: Course = {
  slug: 'distributed-systems',
  code: 'CSD444',
  title: {
    en: 'Distributed Systems',
    ar: 'الأنظمة الموزعة (Distributed Systems)',
  },
  shortDescription: {
    en: 'Foundations, TCP/UDP sockets, RPC/RMI, indirect MOM, architectures, Chord DHT & DNS naming, Lamport/Berkeley clocks, caching/Gifford quorum, and 2PC fault tolerance.',
    ar: 'الأساسيات، UDP/TCP، الـ RPC/RMI، التواصل غير المباشر، المعماريات، التسمية بـ Chord DHT و DNS، ساعات لامبورت وبيركلي، التخزين المؤقت و Gifford، وتحمل الأعطال و 2PC.',
  },
  lecturer: {
    en: 'Dr. Gehad Mohamed Taher',
    ar: 'د. جهاد محمد طاهر',
  },
  lectureCount: 8,
  examCoverage: {
    en: 'Lectures 1–8 + Lec 4.2 + Sheets 1–8 + Finals 24/25 & 2026',
    ar: 'المحاضرات ١–٨ + ٤.٢ + شيتات ١–٨ + فاينال ٢٤/٢٥ و ٢٠٢٦',
  },
  pageEstimate: {
    en: '~22 pages',
    ar: '~٢٢ صفحة',
  },
  accentEmoji: '🌐',
  badges: [
    { en: '8 Lectures + Lec 4.2', ar: '٨ محاضرات + ٤.٢' },
    { en: 'Finals 24/25 & 2026', ar: 'فاينال ٢٤/٢٥ و ٢٠٢٦' },
    { en: '12 Visual Diagrams', ar: '١٢ مخطط توضيحي' },
  ],
  sections: [
    // =========================================================================
    // SECTION 1: LECTURE 1 — FOUNDATIONS, SCALING & REQUIREMENTS
    // =========================================================================
    {
      id: 'ds-lec-1',
      numberLabel: { en: 'Lecture 1', ar: 'المحاضرة ١' },
      title: {
        en: 'Foundations, Scaling & Hardware Bottlenecks',
        ar: 'أساسيات الأنظمة الموزعة، التوسع، وحدود الهاردوير',
      },
      subtitle: {
        en: 'Tanenbaum & Coulouris definitions, Vertical vs. Horizontal vs. Elastic scaling, and the 7 DS requirements.',
        ar: 'تعريفات Tanenbaum و Coulouris، التوسع الرأسي والأفقي والمرن، ومتطلبات النظام الموزع السبعة.',
      },
      sectionType: 'lecture',
      estimatedReadMinutes: 9,
      blocks: [
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Definitions & Core Architecture',
            ar: 'التعريفات والركائز الأساسية',
          },
          examTag: 'repeated',
          examSource: 'Finals 24/25 & 2026',
        },
        {
          type: 'bullets',
          items: [
            {
              text: {
                en: '**Tanenbaum Definition**: A distributed system is a collection of independent computers that appears to its users as a **single coherent system**.',
                ar: '**تعريف Tanenbaum**: النظام الموزع هو مجموعة من الحاسبات المستقلة التي تظهر للمستخدم وكأنها **نظام واحد متماسك**.',
              },
              examTag: 'repeated',
              examSource: 'Lec 1 Sheet',
            },
            {
              text: {
                en: '**Coulouris Definition**: Components located at networked computers communicate and coordinate their actions **only by passing messages**.',
                ar: '**تعريف Coulouris**: مكونات موجودة على حاسبات متصلة بشبكة تتواصل وتنسق أعمالها **فقط عبر تمرير الرسائل** (Message Passing).',
              },
              examTag: 'on-exam',
              examSource: 'Final 24/25 Q1',
            },
            {
              text: {
                en: '**Why Message Passing is Mandatory**: Distributed nodes have **NO shared physical memory** and **NO common global physical clock**.',
                ar: '**لماذا Message Passing إجباري؟**: لأن العقد الموزعة لا تملك **ذاكرة فيزيائية مشتركة** ولا **ساعة فيزيائية عالمية موحدة**.',
              },
              examTag: 'repeated',
              examSource: 'Final 2026 Q7',
              isExamQuestion: true,
            },
            {
              text: {
                en: '**4 Core Features**: (1) **Geographical Separation**, (2) No Common Physical Clock, (3) No Common Physical Memory, (4) Autonomy and Heterogeneity.',
                ar: '**الخصائص الأربع الأساسية**: (١) **الفصل الجغرافي** (Geographical Separation)، (٢) عدم وجود ساعة موحدة، (٣) عدم وجود ذاكرة مشتركة، (٤) الاستقلالية والتنوع (Heterogeneity).',
              },
              examTag: 'on-exam',
              examSource: 'Final 2026 Q36',
            },
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Vertical vs. Horizontal vs. Elastic Scaling',
            ar: 'التوسع الرأسي مقابل الأفقي مقابل المرن',
          },
          examTag: 'repeated',
          examSource: 'Final 2026 Q1',
        },
        {
          type: 'table',
          caption: {
            en: 'Scaling Paradigms & Hardware Limits',
            ar: 'أنماط التوسع وحدود الأجهزة المنفردة',
          },
          examTag: 'repeated',
          examSource: 'Lec 1 & Final 2026',
          headers: [
            { en: 'Scaling Type', ar: 'نوع التوسع' },
            { en: 'Mechanism & Example', ar: 'الآلية والمثال' },
            { en: 'Bottlenecks / Advantage', ar: 'العوائق / الميزة' },
          ],
          rows: [
            [
              { en: '**Vertical (Scale Up)**', ar: '**توسع رأسي (Vertical)**' },
              {
                en: 'Upgrading hardware on a **single machine** (e.g., $32\\text{ GB} \\rightarrow 128\\text{ GB}$ RAM).',
                ar: 'ترقية موارد **جهاز واحد** (مثل رفع الرام من $32\\text{ GB}$ إلى $128\\text{ GB}$).',
              },
              {
                en: 'Hits memory wall, disk I/O ceiling, and **CMP data starvation**; diminishing returns.',
                ar: 'يصطدم بحائط الذاكرة، بطء الأقراص، واختناق تغذية الأنوية (**CMP data starvation**).',
              },
            ],
            [
              { en: '**Horizontal (Scale Out)**', ar: '**توسع أفقي (Horizontal)**' },
              {
                en: 'Adding more independent commodity machines (e.g., 100 machines loading 4 TB in 3 min instead of 3 hrs).',
                ar: 'إضافة أجهزة مستقلة أكثر للشبكة (مثلاً ١٠٠ جهاز تحمّل 4 TB في ٣ دقائق بدل ٣ ساعات).',
              },
              {
                en: 'Near-linear scalability, fault tolerance, and lower cost per unit.',
                ar: 'قابلية توسع خطية تقريباً، تحمل أعطال، وتكلفة اقتصادية.',
              },
            ],
            [
              { en: '**Elastic (Auto-Scaling)**', ar: '**توسع مرن (Elastic)**' },
              {
                en: 'Automatically adding or removing servers dynamically based on real-time demand.',
                ar: 'إضافة أو إزالة الخوادم تلقائياً وبشكل لحظي حسب ضغط الزوار الفعلي.',
              },
              {
                en: 'Core cloud advantage avoiding over-provisioning.',
                ar: 'ميزة أساسية في السحابة لتجنب إهدار الموارد.',
              },
            ],
          ],
        },
        {
          type: 'bullets',
          title: {
            en: 'Hardware Speed Gap & Memory Hierarchy',
            ar: 'فجوة سرعة المعالج والذاكرة وتسلسل الذاكرة',
          },
          items: [
            {
              text: {
                en: '**Processor-Memory Speed Gap**: CPU speed grew at **55% annually** while memory speed grew at only **7% annually** — **necessitates better caching and parallelism strategies**.',
                ar: '**فجوة سرعة المعالج والذاكرة**: سرعة الـ CPU نمت بمعدل **55% سنوياً** بينما نمت الذاكرة بمعدل **7% فقط سنوياً** — مما **يفرض استراتيجيات Caching و Parallelism أفضل**.',
              },
              examTag: 'on-exam',
              examSource: 'Final 2026 Q37',
              isExamQuestion: true,
            },
            {
              text: {
                en: '**Memory Hierarchy**: L1 Cache ($16\\text{–}32\\text{ KB/Core}$, $4\\text{–}5$ cycles) $\\rightarrow$ L2 ($128\\text{–}256\\text{ KB}$, $12\\text{–}15$ cycles) $\\rightarrow$ L3 ($512\\text{ KB–}2\\text{ MB}$, $30\\text{–}50$ cycles) $\\rightarrow$ Main Memory ($8\\text{–}128\\text{ GB}$, $300+$ cycles).',
                ar: '**التدرج الهرمي للذاكرة**: L1 ($4\\text{–}5$ دورات) $\\rightarrow$ L2 ($12\\text{–}15$ دورة) $\\rightarrow$ L3 ($30\\text{–}50$ دورة) $\\rightarrow$ RAM ($300+$ دورة).',
              },
            },
            {
              text: {
                en: '**CMP Data Starvation**: Even with 100s or 1000s of cores on a single die, feeding input data fast enough to keep cores busy is a severe hardware bottleneck.',
                ar: '**مشكلة CMP Data Starvation**: حتى مع وجود مئات الأنوية على شريحة واحدة، يصعب ضخ البيانات بسرعة تكفي لإبقاء جميع الأنوية مشغولة.',
              },
            },
          ],
        },
        {
          type: 'image',
          src: '/assets/ds_proc_mem_gap.png',
          alt: {
            en: 'Processor-Memory Speed Gap 55% vs 7% annually',
            ar: 'فجوة سرعة المعالج والذاكرة 55% مقابل 7% سنوياً',
          },
          caption: {
            en: 'Processor speed (55%/yr) outpaced memory speed (7%/yr), forcing caching, parallelism, and distribution.',
            ar: 'تفوق نمو سرعة المعالج (55% سنوياً) على الذاكرة (7% سنوياً) يفرض تحسين الـ Caching والتوازي.',
          },
          examTag: 'on-exam',
          examSource: 'Lec 1 p.10 & Final 2026 Q37',
        },
        {
          type: 'image',
          src: '/assets/ds_vertical_scaling.png',
          alt: {
            en: 'Vertical Scaling Single Machine I/O Bottleneck',
            ar: 'عنق الزجاجة في التوسع الرأسي على جهاز واحد',
          },
          caption: {
            en: 'Vertical scaling bottleneck: loading 4 TB over four 100 MB/s channels takes ~10,000 s (~3 hours).',
            ar: 'اختناق التوسع الرأسي: تحميل 4 TB عبر ٤ قنوات I/O يستغرق ~١٠,٠٠٠ ثانية (٣ ساعات).',
          },
        },
        {
          type: 'image',
          src: '/assets/ds_horizontal_scaling.png',
          alt: {
            en: 'Horizontal Scaling across 100 Machines',
            ar: 'التوسع الأفقي عبر ١٠٠ جهاز',
          },
          caption: {
            en: 'Horizontal scaling splits the 4 TB workload across 100 machines, dropping load time to just 3 minutes.',
            ar: 'التوسع الأفقي يقسّم الـ 4 TB على ١٠٠ جهاز لينخفض وقت التحميل إلى ٣ دقائق فقط.',
          },
        },
        {
          type: 'table',
          caption: {
            en: 'Parallel Systems vs. Distributed Systems',
            ar: 'الفرق بين الأنظمة المتوازية (Parallel) والأنظمة الموزعة (Distributed)',
          },
          examTag: 'on-exam',
          examSource: 'Final 2026 Q36',
          headers: [
            { en: 'Dimension', ar: 'المعيار' },
            { en: 'Parallel Systems', ar: 'الأنظمة المتوازية (Parallel)' },
            { en: 'Distributed Systems', ar: 'الأنظمة الموزعة (Distributed)' },
          ],
          rows: [
            [
              { en: 'Coupling & Location', ar: 'الترابط والموقع' },
              { en: 'Strong coupling inside one chassis/cluster', ar: 'ترابط قوي (Strong Coupling) في مكان واحد' },
              { en: '**Geographical separation** over a network', ar: '**فصل جغرافي (Geographical Separation)** عبر شبكة' },
            ],
            [
              { en: 'Memory & Clock', ar: 'الذاكرة والساعة' },
              { en: 'Shared physical memory & common physical clock', ar: 'ذاكرة فيزيائية مشتركة وساعة فيزيائية موحدة' },
              { en: '**NO shared memory** & **NO common clock**', ar: '**لا ذاكرة مشتركة** ولا **ساعة موحدة**' },
            ],
            [
              { en: 'Homogeneity', ar: 'التجانس' },
              { en: 'Homogeneous processors & OS', ar: 'أجهزة متجانسة (Homogeneity)' },
              { en: 'Autonomy & **Heterogeneity**', ar: 'استقلالية وتنوع في الأجهزة والأنظمة (**Heterogeneity**)' },
            ],
          ],
        },
        {
          type: 'callout',
          variant: 'exam-trap',
          title: {
            en: '7 Requirements vs. The Centralization Trap',
            ar: 'المتطلبات السبعة وفخ المركزية (Centralization)',
          },
          body: {
            en: 'The 7 core requirements are: **Concurrency/Programming Models, Architectures, Communication Paradigms, Naming Protocols, Synchronization, Caching/Replication/Consistency, and Virtualization/Fault Tolerance**. **Centralization** and **Shared physical memory** are **NOT** requirements of distributed systems!',
            ar: 'المتطلبات السبعة هي: **البرمجة والتزامن، المعماريات، نماذج التواصل، بروتوكولات التسمية، المزامنة، التخزين المؤقت والنسخ والاتساق، والمحاكاة الافتراضية وتحمل الأعطال**. انتبه: **Centralization** و **Shared physical memory** ليستا من متطلبات الأنظمة الموزعة!',
          },
          examSource: 'Final 24/25 Q50 & Final 2026 Q2, Q5',
          isExamQuestion: true,
        },
      ],
    },

    // =========================================================================
    // SECTION 2: LECTURE 2 — TRENDS, FALLACIES, CHALLENGES & SOCKETS
    // =========================================================================
    {
      id: 'ds-lec-2',
      numberLabel: { en: 'Lecture 2', ar: 'المحاضرة ٢' },
      title: {
        en: 'Trends, 8 Fallacies, Challenges, Security & UDP/TCP',
        ar: 'الاتجاهات، المغالطات الثماني، التحديات، الأمان، وبروتوكولات UDP/TCP',
      },
      subtitle: {
        en: 'Pervasive/Ubiquitous/Cloud trends, Peter Deutsch’s 8 fallacies, 6 transparencies, CIA+DoS, and transport sockets.',
        ar: 'الحوسبة المنتشرة والسحابية، المغالطات الـ ٨، أنواع الشفافية الـ ٦، أمان CIA+DoS، ومقارنة UDP و TCP.',
      },
      sectionType: 'lecture',
      estimatedReadMinutes: 10,
      blocks: [
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Trends: Pervasive, Ubiquitous/Mobile & Cloud vs. Grid',
            ar: 'الاتجاهات الحديثة: الشبكات المنتشرة، الحوسبة المتنقلة، والسحابة',
          },
          examTag: 'on-exam',
          examSource: 'Lec 2 Sheet & Final 24/25',
        },
        {
          type: 'bullets',
          items: [
            {
              text: {
                en: '**Pervasive Networking**: Continuous global Internet access across Wi-Fi, cellular, and overlay networks (like BitTorrent).',
                ar: '**الشبكات المنتشرة (Pervasive)**: اتصال مستمر بالإنترنت عبر تقنيات متنوعة وشبكات Overlay.',
              },
            },
            {
              text: {
                en: '**Mobile vs. Ubiquitous Computing**: Mobile computing = tasks while on the move; Ubiquitous computing = integrating computing into everyday objects (smartwatches, healthcare **Body-Area Networks — BANs**).',
                ar: '**المتنقلة مقابل المنتشرة (Ubiquitous)**: المتنقلة تعني العمل أثناء الحركة؛ أما المنتشرة فتعني دمج الحوسبة في الأشياء اليومية مثل الساعات الذكية وشبكات **BANs** الطبية.',
              },
              examTag: 'on-exam',
              examSource: 'Final 24/25 Q51-52',
            },
            {
              text: {
                en: '**Mobile Challenges**: Device mobility, **variable/intermittent connectivity**, battery limits, disconnection handling. *(Trap: Fixed connectivity is NOT a challenge!)*',
                ar: '**تحديات الموبايل**: الحركة المستمرة، **الاتصال المتغير/المتقطع**، والبطارية. *(فخ: الاتصال الثابت ليس تحدياً!)*',
              },
              examTag: 'trap',
              examSource: 'Lec 2 Sheet Q7',
            },
            {
              text: {
                en: '**Cloud Computing vs. Grid**: Cloud elasticity is enabled by **Virtualization** (utility computing). Grid is an earlier scientific-batch precursor lacking virtualization-based elastic scaling.',
                ar: '**السحابة (Cloud) مقابل الشبكة (Grid)**: المرونة في السحابة تعتمد على **Virtualization**، بينما Grid يركز على المهام العلمية المتفرقة بدون Virtualization.',
              },
              examTag: 'on-exam',
              examSource: 'Final 24/25 Q57',
            },
            {
              text: {
                en: '**Multimedia Challenge (Netflix)**: Ensuring **low-latency streaming and global traffic handling** via QoS adaptation and edge caching.',
                ar: '**تحدي الوسائط المتعددة (Netflix)**: ضمان **بث بزمن تأخير منخفض (low-latency) وإدارة الترافيك العالمي**.',
              },
              examTag: 'on-exam',
              examSource: 'Final 2026 Q6',
              isExamQuestion: true,
            },
          ],
        },
        {
          type: 'callout',
          variant: 'exam-trap',
          title: {
            en: 'The 8 Fallacies of Distributed Computing (Peter Deutsch)',
            ar: 'المغالطات الثماني في الأنظمة الموزعة (فخ امتحان مضمون)',
          },
          body: {
            en: 'Developers must **NEVER** assume: (1) Network is reliable, (2) Latency is zero, (3) Bandwidth is infinite, (4) Network is secure, (5) Topology does not change, (6) One administrator, (7) Transport cost is zero, **(8) The network is homogeneous** (real networks are **heterogeneous**!).',
            ar: 'افتراضات خاطئة يجب تجنبها: (١) الشبكة موثوقة، (٢) التأخير صفر، (٣) الباندويدث لا نهائي، (٤) الشبكة آمنة، (٥) الطوبولوجيا ثابتة، (٦) مدير واحد، (٧) تكلفة النقل صفر، **(٨) الشبكة متجانسة (Homogeneous)** — الحقيقة أنها **Heterogeneous**!',
          },
          examSource: 'Final 2026 Q3',
          isExamQuestion: true,
        },
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Challenges, 6 Transparencies & Security (CIA + DoS)',
            ar: 'التحديات، أنواع الشفافية الستة، والأمان (CIA + DoS)',
          },
          examTag: 'repeated',
          examSource: 'Lec 2 & Final 24/25 & 2026',
        },
        {
          type: 'table',
          caption: {
            en: 'Core System Challenges & Solutions',
            ar: 'التحديات الأساسية وحلولها الهندسية',
          },
          examTag: 'repeated',
          examSource: 'Final 2026 Q4 & Final 24/25',
          headers: [
            { en: 'Challenge', ar: 'التحدي' },
            { en: 'Core Issue & Solution', ar: 'المشكلة الأساسية والحل' },
          ],
          rows: [
            [
              { en: '**Heterogeneity**', ar: '**التنوع (Heterogeneity)**' },
              {
                en: 'Supporting diverse hardware, OSs, and networks $\\rightarrow$ solved by **Middleware**.',
                ar: 'دعم أجهزة وأنظمة وشبكات مختلفة $\\rightarrow$ الحل هو طبقة **Middleware**.',
              },
            ],
            [
              { en: '**Openness**', ar: '**الانفتاح (Openness)**' },
              {
                en: 'Extensibility through **published, standardized interfaces** (not proprietary APIs).',
                ar: 'قابلية التوسيع عبر **واجهات منشورة ومعيارية (Published interfaces)**.',
              },
            ],
            [
              { en: '**Scalability**', ar: '**قابلية التوسع (Scalability)**' },
              {
                en: 'Handling growth without performance loss via **decentralized algorithms, Caching, Replication, DNS**.',
                ar: 'استيعاب النمو مع الحفاظ على الأداء عبر الخوارزميات اللامركزية و **Caching** و **Replication** و **DNS**.',
              },
            ],
            [
              { en: '**Concurrency**', ar: '**التزامن (Concurrency)**' },
              {
                en: 'Preventing **data corruption from unsynchronized access** to shared resources.',
                ar: 'منع **تلف البيانات الناتج عن الوصول غير المتزامن** للموارد المشتركة.',
              },
            ],
            [
              { en: '**QoS & Availability**', ar: '**جودة الخدمة (QoS)**' },
              {
                en: 'Non-functional properties; **Availability** ensures timely access to resources.',
                ar: 'الخصائص غير الوظيفية؛ و **Availability** تضمن الوصول للموارد في الوقت المناسب.',
              },
            ],
            [
              { en: '**Security (CIA + DoS)**', ar: '**الأمان (CIA + DoS)**' },
              {
                en: '**Confidentiality** (prevent disclosure), **Integrity** (prevent alteration), **Availability** (defend against **DoS attacks**), authorized access.',
                ar: '**Confidentiality** (منع التسريب)، **Integrity** (منع التعديل)، **Availability** (الحماية من هجمات **DoS**).',
              },
            ],
          ],
        },
        {
          type: 'table',
          caption: {
            en: 'The 6 Distribution Transparencies',
            ar: 'أنواع الشفافية الستة في الأنظمة الموزعة',
          },
          examTag: 'on-exam',
          examSource: 'Lec 2 Sheet & Final 24/25 Q58',
          headers: [
            { en: 'Transparency Type', ar: 'نوع الشفافية' },
            { en: 'What It Hides', ar: 'ما الذي تخفيه عن المستخدم؟' },
          ],
          rows: [
            [
              { en: 'Access', ar: 'Access (الوصول)' },
              { en: 'Differences in data representation & how a resource is accessed.', ar: 'اختلافات تمثيل البيانات وطريقة الوصول للمورد.' },
            ],
            [
              { en: 'Location', ar: 'Location (الموقع)' },
              { en: 'Where a resource physically resides.', ar: 'المكان الفعلي الموجود به المورد.' },
            ],
            [
              { en: 'Migration / Relocation', ar: 'Migration / Relocation (الانتقال)' },
              { en: 'That a resource moves to another location while in use.', ar: 'انتقال المورد لمكان آخر أثناء الاستخدام.' },
            ],
            [
              { en: 'Replication', ar: 'Replication (النسخ)' },
              { en: 'That multiple copies of a resource exist.', ar: 'وجود نسخ متعددة لنفس المورد.' },
            ],
            [
              { en: 'Concurrency', ar: 'Concurrency (التشارك المتزامن)' },
              { en: 'That multiple users/processes share a resource simultaneously.', ar: 'مشاركة عدة مستخدمين لنفس المورد في وقت واحد.' },
            ],
            [
              { en: 'Failure', ar: 'Failure (الأعطال)' },
              { en: 'Failure and recovery of a resource.', ar: 'تعطل المورد وإعادة تعافيه تلقائياً.' },
            ],
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Networking Principles: Ports, Sockets, UDP vs. TCP',
            ar: 'مبادئ الشبكات: المنافذ، الـ Sockets، و UDP مقابل TCP',
          },
          examTag: 'repeated',
          examSource: 'Final 24/25 Q11, Q20',
        },
        {
          type: 'math',
          caption: {
            en: 'Socket Endpoint Definition & Safe UDP Payload Size',
            ar: 'تعريف الـ Socket والحد الأقصى الآمن لحجم رسالة UDP',
          },
          examTag: 'on-exam',
          examSource: 'Lec 2 p.11 & p.26',
          isFormula: true,
          latex: String.raw`\text{Socket} = \text{Protocol} + \text{IP Address} + \text{Port (16-bit)}, \qquad \text{Max Safe UDP Payload} = 548\text{ bytes}`,
        },
        {
          type: 'image',
          src: '/assets/ds_port_vs_socket.png',
          alt: {
            en: 'Port vs Socket = Protocol + IP + Port',
            ar: 'الفرق بين المنفذ Port والـ Socket',
          },
          caption: {
            en: 'A Port identifies an application service (e.g., 443, 25, 5000); a Socket uniquely identifies a communication endpoint.',
            ar: 'المنفذ (Port) يحدد الخدمة على الجهاز، بينما الـ Socket يحدد نقطة الاتصال الكاملة (Protocol + IP + Port).',
          },
        },
        {
          type: 'table',
          caption: {
            en: 'UDP vs. TCP Deep Comparison & When to Choose Which',
            ar: 'مقارنة شاملة بين UDP و TCP ومتى نختار كل منهما',
          },
          examTag: 'repeated',
          examSource: 'Lec 2 p.27–29 & Final 24/25 Q11, Q20',
          headers: [
            { en: 'Feature', ar: 'الخاصية' },
            { en: 'UDP (User Datagram Protocol)', ar: 'بروتوكول UDP' },
            { en: 'TCP (Transmission Control Protocol)', ar: 'بروتوكول TCP' },
          ],
          rows: [
            [
              { en: 'Connection & Setup', ar: 'الاتصال والإعداد' },
              {
                en: 'Connectionless; no handshake, no ACKs.',
                ar: 'بدون اتصال (Connectionless)؛ لا handshake ولا ACKs.',
              },
              {
                en: 'Connection-oriented; server calls `accept()` which allocates a **new socket `nSS` on a random port `nsp`**.',
                ar: 'موجه بالاتصال؛ الخادم يستدعي `accept()` لتخصيص **Socket جديد `nSS` على منفذ عشوائي `nsp`**.',
              },
            ],
            [
              { en: 'Message Boundaries', ar: 'حدود الرسائل' },
              {
                en: '**Preserves message boundaries** (2 sends = 2 datagrams; max safe payload **$548$ bytes**).',
                ar: '**يحافظ على حدود الرسائل** (كل إرسال يظل Datagram مستقل؛ الحد الآمن **$548$ بايت**).',
              },
              {
                en: '**Byte stream** — does **NOT** preserve boundaries (reads may split or combine bytes like `ABCDEF`).',
                ar: '**تدفق بايتات (Byte stream)** — لا يحافظ على حدود الرسائل وقد يدمجها معاً.',
              },
            ],
            [
              { en: 'Reliability, Flow & Congestion', ar: 'الموثوقية والتحكم بالازدحام' },
              {
                en: 'Unreliable; programmer must handle **packet reordering**, loss, and buffer sizing.',
                ar: 'غير موثوق؛ المبرمج يتولى **إعادة ترتيب الحزم (reordering)** ومعالجة الفقد.',
              },
              {
                en: 'ACKs + retransmissions, **Sliding Window** flow control, **feedback-based rate adjustment (AIMD / ECN)** congestion control.',
                ar: 'موثوق بـ ACKs، تحكم بالتدفق عبر Sliding Window، وتحكم بالازدحام عبر **Feedback-based rate adjustment (AIMD)**.',
              },
            ],
            [
              { en: 'When to Choose', ar: 'متى نختاره؟' },
              {
                en: 'Low delay critical, minor loss acceptable: **live voice/video, games, sensor updates**.',
                ar: 'الأولوية للسرعة وتقليل التأخير: **المكالمات المباشرة، الألعاب، قراءات الحساسات**.',
              },
              {
                en: 'All bytes & order mandatory: **file downloads, web, email, bank/DB transactions**.',
                ar: 'وصول كل البيانات بالترتيب إجباري: **تحميل الملفات، الويب، البريد، المعاملات البنكية**.',
              },
            ],
          ],
        },
        {
          type: 'image',
          src: '/assets/ds_udp_vs_tcp.png',
          alt: {
            en: 'UDP Datagrams vs TCP Byte Stream',
            ar: 'مقارنة UDP Datagrams مع TCP Byte Stream',
          },
          caption: {
            en: 'UDP preserves individual message boundaries; TCP merges writes into a continuous byte stream.',
            ar: 'يحفظ UDP حدود كل رسالة بينما يدمجها TCP في تدفق بايتات متصل.',
          },
        },
      ],
    },

    // =========================================================================
    // SECTION 3: LECTURE 3 — COMMUNICATION PARADIGMS (RPC, RMI, MOM, ALM)
    // =========================================================================
    {
      id: 'ds-lec-3',
      numberLabel: { en: 'Lecture 3', ar: 'المحاضرة ٣' },
      title: {
        en: 'Communication: RPC, RMI, Message Queues & Multicast',
        ar: 'نماذج التواصل: RPC و RMI وصفوف الرسائل (MOM) والـ Multicast',
      },
      subtitle: {
        en: 'Communicating entities, stubs & marshaling, why pointers fail, idempotency, space/time decoupling, and ALM.',
        ar: 'الكيانات المتواصلة، الـ Stubs والـ Marshaling، فشل المؤشرات، الـ Idempotency، وفك الارتباط المكاني والزماني.',
      },
      sectionType: 'lecture',
      estimatedReadMinutes: 10,
      blocks: [
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Communicating Entities & Direct IPC vs. RPC',
            ar: 'الكيانات المتواصلة والتواصل المباشر (IPC مقابل RPC)',
          },
          examTag: 'on-exam',
          examSource: 'Final 24/25 Q2, Q4',
        },
        {
          type: 'bullets',
          items: [
            {
              text: {
                en: '**System-Oriented Entities**: Processes, Threads, Sockets, Nodes. **Problem-Oriented Entities**: Objects (RMI), Components, Web Services, Agents.',
                ar: '**كيانات موجهة للنظام (System-oriented)**: Processes و Threads و Sockets. **كيانات موجهة للمشكلة (Problem-oriented)**: Objects و Web Services.',
              },
              examTag: 'on-exam',
              examSource: 'Final 24/25 Q4',
            },
            {
              text: {
                en: '**Low-Level IPC Disadvantage**: Direct socket calls force the programmer to know `IP + Port`, handle framing/reordering, and suffer **increased programming complexity**.',
                ar: '**عيب IPC منخفض المستوى**: يضطر المبرمج لإدارة العناوين وتفاصيل الشبكة مما يسبب **زيادة تعقيد البرمجة**.',
              },
              examTag: 'on-exam',
              examSource: 'Final 24/25 Q2',
            },
            {
              text: {
                en: '**RPC Primary Purpose**: Abstract remote network communication so it appears as a **local procedure call**, hiding socket-level code.',
                ar: '**الهدف الأساسي من RPC**: تجريد التواصل عبر الشبكة ليبدو وكأنه **استدعاء دالة محلية** دون كتابة كود Sockets.',
              },
              examTag: 'repeated',
              examSource: 'Final 2026 Q8',
            },
          ],
        },
        {
          type: 'image',
          src: '/assets/ds_rpc_stubs.png',
          alt: {
            en: 'RPC Client Stub and Server Stub Marshaling Architecture',
            ar: 'معمارية RPC Client Stub و Server Stub وعملية Marshaling',
          },
          caption: {
            en: 'Client Stub marshals parameters and sends request; Server Stub unmarshals parameters and invokes the local procedure.',
            ar: 'يقوم Client Stub بتغليف المعاملات (Marshaling) وإرسالها، ويفك Server Stub التغليف (Unmarshaling) ويستدعي الدالة.',
          },
          examTag: 'repeated',
          examSource: 'Final 2026 Q9, Q11',
        },
        {
          type: 'callout',
          variant: 'repeated-exam',
          title: {
            en: 'Top 4 RPC Exam Rules (Final 2026 Q9–Q15, Q28)',
            ar: 'أهم ٤ قواعد امتحان في الـ RPC (فاينال ٢٠٢٦)',
          },
          body: {
            en: 'These exact mechanisms appear as multiple MCQs in every final exam:',
            ar: 'هذه الآليات الأربع تتكرر كـ MCQs مباشرة في كل امتحانات الفاينال:',
          },
          examSource: 'Final 2026 Q9–15, Q28 & Final 24/25 Q18',
          items: [
            {
              en: '**Client Stub vs. Server Stub**: Client stub **marshals parameters and sends request**; Server stub **unmarshals parameters and invokes local procedure**. **Marshaling** ensures **bitwise parameter transfer** across heterogeneous endianness/data formats (e.g., XDR, Protobuf).',
              ar: '**وظيفة الـ Stubs**: يقوم Client Stub بـ **Marshaling** وإرسال الطلب، بينما يقوم Server Stub بـ **Unmarshaling** واستدعاء الدالة؛ وتضمن Marshaling **نقل المعاملات على مستوى البتات** رغم اختلاف الأنظمة.',
            },
            {
              en: '**Why Pointers Fail in RPC**: Pointers reference memory addresses in the client’s local virtual space that are **invalid across address spaces**. **Solution**: Use **pass-by-value or copy/restore semantics**.',
              ar: '**لماذا تفشل المؤشرات (Pointers) في RPC؟**: لأنها تشير لعناوين ذاكرة محلية **غير صالحة عبر مساحات العناوين المنفصلة**. **الحل**: استخدام **pass-by-value أو copy/restore**.',
            },
            {
              en: '**Idempotency for Retries**: If retrying a failed RPC creates duplicate database rows, **make the RPC operation idempotent** (safe to execute multiple times with the same final result).',
              ar: '**منع التكرار عند إعادة المحاولة (Retries)**: إذا تسبب إعادة إرسال RPC في تكرار صفوف بقاعدة البيانات، اجعل العملية **Idempotent**.',
            },
            {
              en: '**RMI Advantage over Traditional RPC**: RMI operates on distributed objects and supports passing **object references** (via Remote Interfaces & the **Remote Reference Module**).',
              ar: '**ميزة RMI عن RPC التقليدي**: يدعم تمرير **مراجع الكائنات (Object references)** عبر الـ Remote Reference Module.',
            },
          ],
          isExamQuestion: true,
        },
        {
          type: 'table',
          caption: {
            en: 'Synchronous vs. Asynchronous vs. Deferred Synchronous RPC',
            ar: 'مقارنة أنواع تنفيذ RPC (المتزامن، غير المتزامن، والمؤجل)',
          },
          examTag: 'repeated',
          examSource: 'Final 2026 Q10, Q13 & Final 24/25 Q13',
          headers: [
            { en: 'RPC Variant', ar: 'نوع الـ RPC' },
            { en: 'Client Behavior', ar: 'سلوك العميل (Client)' },
            { en: 'Best Use Case', ar: 'أفضل استخدام' },
          ],
          rows: [
            [
              { en: '**Synchronous RPC**', ar: '**Synchronous RPC**' },
              {
                en: '**Blocks the client** until the server executes and returns the full response.',
                ar: '**يعطّل العميل (Blocks)** حتى ينفذ الخادم الدالة ويعيد النتيجة.',
              },
              { en: 'Client immediately depends on return value.', ar: 'عندما يحتاج العميل النتيجة فوراً للاستمرار.' },
            ],
            [
              { en: '**Asynchronous RPC**', ar: '**Asynchronous RPC**' },
              {
                en: 'Server sends immediate accept ACK; client **continues execution without waiting** for result.',
                ar: 'يرسل الخادم ACK قبول فوري، و**يكمل العميل عمله دون انتظار** النتيجة.',
              },
              {
                en: 'Microservices: **improves scalability and responsiveness**.',
                ar: 'في الـ Microservices: **يحسّن قابلية التوسع والاستجابة**.',
              },
            ],
            [
              { en: '**Deferred Synchronous RPC**', ar: '**Deferred Synchronous RPC**' },
              {
                en: 'Split into two async RPCs: client gets ACK, continues work, then receives results via **server callback**.',
                ar: 'مقسم لاستدعاءين: العميل يكمل عمله ثم يستلم النتيجة لاحقاً عبر **Callback** من الخادم.',
              },
              { en: 'Long-running server jobs where result is needed later.', ar: 'العمليات الطويلة التي يحتاج العميل نتيجتها لاحقاً.' },
            ],
          ],
        },
        {
          type: 'image',
          src: '/assets/ds_sync_async_rpc.png',
          alt: {
            en: 'Synchronous vs Asynchronous RPC Timeline',
            ar: 'مخطط زمني بين Synchronous و Asynchronous RPC',
          },
          caption: {
            en: 'Synchronous RPC blocks until reply; Asynchronous RPC returns control immediately upon server acceptance ACK.',
            ar: 'الـ Synchronous RPC ينتظر الرد الكامل؛ بينما Asynchronous RPC يحرر العميل فور استلام قبول الطلب.',
          },
        },
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Indirect Communication: Coupling, Message Queues & ALM',
            ar: 'التواصل غير المباشر: فك الارتباط، Message Queues، و ALM',
          },
          examTag: 'repeated',
          examSource: 'Final 24/25 Q3, Q8, Q14–17 & Essay Q1',
        },
        {
          type: 'bullets',
          items: [
            {
              text: {
                en: '**Space vs. Time Coupling**: **Space coupling** = sender must know receiver’s identity/address; **Time coupling** = both must be online simultaneously. **Indirect communication (MOM / Pub-Sub) eliminates BOTH** via persistent middleware mediation.',
                ar: '**الارتباط المكاني والزماني (Space vs. Time Coupling)**: المكاني يتطلب معرفة عنوان المستقبل، والزماني يتطلب وجود الطرفين متصلين معاً في نفس اللحظة. **التواصل غير المباشر يلغي الاثنين**!',
              },
              examTag: 'repeated',
              examSource: 'Final 24/25 Essay Q1',
              isExamQuestion: true,
            },
            {
              text: {
                en: '**Message Queuing (MOM) Advantage over Pub-Sub**: Provides **managed delivery guarantees** (persistent queues remain active even when consumer is offline).',
                ar: '**ميزة Message Queues عن Publish-Subscribe**: توفر **ضمانات تسليم مُدارة (Managed delivery guarantees)** لأن وسيط الصفوف يظل نشطاً دائماً.',
              },
              examTag: 'on-exam',
              examSource: 'Lec 3 Sheet Q14',
            },
            {
              text: {
                en: '**MQ Primitives**: `PUT` (append), `GET` (**blocking** remove), `POLL` (**non-blocking** remove/check), `NOTIFY` (installs asynchronous **callback** when a message arrives).',
                ar: '**أوامر MQ الأساسية**: `PUT` (إضافة)، `GET` (قراءة **معطِّلة Blocking**)، `POLL` (قراءة **غير معطِّلة Non-blocking**)، و `NOTIFY` (تسجيل **Callback** عند وصول رسالة).',
              },
              examTag: 'repeated',
              examSource: 'Final 24/25 Q15',
            },
            {
              text: {
                en: '**MQ Placement & Routing**: Receiver-oriented queue = **Email**; Source-oriented queue = **RSS feeds**. Dynamic mapping at scale is solved via **overlay networks of queue managers** and **relay queue managers** using symbolic queue names.',
                ar: '**توزيع الـ Queues**: عند المستقبل = **Email**؛ عند المصدر = **RSS**. التوجيه الديناميكي على نطاق واسع يتم عبر **شبكات Overlay من مديري الصفوف** و **Relay queue managers**.',
              },
              examTag: 'on-exam',
              examSource: 'Final 24/25 Q16',
            },
            {
              text: {
                en: '**Publish-Subscribe**: **Event-driven** communication mediated by an **Event Service** — ideal for real-time instant alerts (e.g., stock trading apps).',
                ar: '**نموذج Publish-Subscribe**: تواصل **مبني على الأحداث (Event-driven)** عبر **Event Service** — مثالي لتنبيهات الأسهم الفورية.',
              },
              examTag: 'on-exam',
              examSource: 'Final 24/25 Q8 & Scenario 2',
            },
            {
              text: {
                en: '**Network-Level vs. Application-Level Multicast (ALM)**: Network multicast fails to scale globally because it **requires multicast-aware routers** holding per-group state. **ALM** builds an **overlay distribution tree without router involvement** (join requests turn intermediate node $Q$ into a forwarder), trading **non-optimal routing paths** for universal deployment.',
                ar: '**Network-Level مقابل ALM**: الـ Network Multicast غير قابل للتوسع عالمياً لأنه يتطلب **راوترات تدعم Multicast**. أما **ALM** فيبني شجرة Overlay بدون تدخل الراوتر (بتكلفة **مسارات توجيه غير مثالية**).',
              },
              examTag: 'repeated',
              examSource: 'Final 24/25 Q17, Q19',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SECTION 4: LECTURE 4 — ARCHITECTURES, TIERING, LAYERING & PLACEMENT
    // =========================================================================
    {
      id: 'ds-lec-4',
      numberLabel: { en: 'Lecture 4', ar: 'المحاضرة ٤' },
      title: {
        en: 'Architectures, Tiering, Layering & Placement',
        ar: 'المعماريات: Master-Slave و P2P والطبقات والتوزيع (Placement)',
      },
      subtitle: {
        en: 'Master-Slave SPOF vs. P2P churn, Three-Tier airline search + DB caching, 3-layer stack latency, and Placement.',
        ar: 'نقطة الفشل الواحدة في Master-Slave مقابل P2P، الثلاث مستويات، عيب تأخير الطبقات، والتوزيع الفيزيائي.',
      },
      sectionType: 'lecture',
      estimatedReadMinutes: 9,
      blocks: [
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Master-Slave (Client-Server) vs. Peer-to-Peer (P2P)',
            ar: 'معمارية Master-Slave مقابل Peer-to-Peer (P2P)',
          },
          examTag: 'repeated',
          examSource: 'Final 2026 Q16–17, Q20, Q27',
        },
        {
          type: 'image',
          src: '/assets/ds_master_slave_p2p.png',
          alt: {
            en: 'Master-Slave vs Peer-to-Peer Architecture Diagram',
            ar: 'مقارنة معمارية Master-Slave مع Peer-to-Peer',
          },
          caption: {
            en: 'Master-Slave has asymmetric coordinator/worker roles (SPOF bottleneck); P2P has symmetric servents.',
            ar: 'معمارية Master-Slave غير متماثلة وتحتوي على نقطة فشل واحدة؛ بينما P2P متماثلة بدون نقطة فشل مركزية.',
          },
          examTag: 'repeated',
          examSource: 'Lec 4 p.8',
        },
        {
          type: 'table',
          caption: {
            en: 'Master-Slave vs. Unstructured / Structured / Hybrid P2P',
            ar: 'مقارنة Master-Slave وأنواع P2P الثلاثة',
          },
          examTag: 'repeated',
          examSource: 'Final 2026 Q16, Q17, Q20, Q27',
          headers: [
            { en: 'Architecture', ar: 'المعمارية' },
            { en: 'Strengths', ar: 'نقاط القوة' },
            { en: 'Weaknesses & Exam Notes', ar: 'نقاط الضعف وملاحظات الامتحان' },
          ],
          rows: [
            [
              { en: '**Master-Slave / Client-Server**', ar: '**Master-Slave / Client-Server**' },
              { en: 'Asymmetric roles; simple centralized control & coordination.', ar: 'تحكم مركزي وبساطة في التنسيق.' },
              {
                en: 'Master is a **Single Point of Failure (SPOF)** and becomes a **performance bottleneck** as workers/clients scale.',
                ar: 'الخادم الرئيسي يمثل **SPOF** ويتحول إلى **عنق زجاجة للأداء (Bottleneck)**.',
              },
            ],
            [
              { en: '**Unstructured P2P**', ar: '**Unstructured P2P**' },
              {
                en: 'Symmetric servents (BitTorrent/Skype); easy to build; **robust against high churn** (frequent joins/leaves).',
                ar: 'سهل البناء و**قوي جداً ضد الـ Churn العالي** (دخول وخروج العقد المستمر).',
              },
              {
                en: 'Hard to **locate data efficiently** (flooding); lacks persistent storage for old chat history $\\rightarrow$ fix with Structured P2P or hybrid.',
                ar: 'صعوبة **إيجاد البيانات بكفاءة** وغياب التخزين الدائم للرسائل القديمة.',
              },
            ],
            [
              { en: '**Structured P2P (DHT)**', ar: '**Structured P2P (DHT)**' },
              { en: 'Tightly coupled hashing topology $\\rightarrow$ $O(\\log N)$ lookup.', ar: 'طوبولوجيا منظمة عبر DHT تعطي بحثاً في $O(\\log N)$.' },
              { en: 'Harder to build, extra routing metadata, **less robust against high churn**.', ar: 'أصعب في البناء وأقل تحملاً لمعدلات الـ Churn العالية.' },
            ],
            [
              { en: '**Hybrid P2P**', ar: '**Hybrid P2P**' },
              { en: 'Central lookup/super-peer + direct P2P data transfer.', ar: 'فهرس مركزي للبحث مع تبادل مباشر للبيانات بين الأقران.' },
              { en: 'Balances centralization efficiency with P2P scalability.', ar: 'يجمع مزايا النموذجين ويقلل عيوبهما.' },
            ],
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Tiering (Horizontal) vs. Layering (Vertical) & Placement',
            ar: 'التقسيم الأفقي (Tiering) والرأسي (Layering) والتوزيع (Placement)',
          },
          examTag: 'repeated',
          examSource: 'Final 2026 Q18–19, Q29 & Final 24/25 Q6–7',
        },
        {
          type: 'bullets',
          items: [
            {
              text: {
                en: '**Three-Tier Architecture (Expedia Airline Search)**: **Tier 1 (Presentation)** UI & display; **Tier 2 (Application Logic)** executes business logic & **ranks flight offers**; **Tier 3 (Data)** database manager.',
                ar: '**معمارية الثلاث مستويات (Three-Tier)**: **المستوى ١ (Presentation)** للواجهة؛ **المستوى ٢ (Application)** لمنطق الأعمال و**ترتيب عروض الطيران**؛ **المستوى ٣ (Data)** لقاعدة البيانات.',
              },
              examTag: 'on-exam',
              examSource: 'Lec 3 Sheet Q33 & Final 24/25 Scen. 1',
            },
            {
              text: {
                en: '**Reducing Database Tier Load in 3-Tier Travel Apps**: Combine **application-level caching (e.g., Redis / Memcached)** with **read replicas** for scaling reads!',
                ar: '**تخفيف الضغط عن قاعدة البيانات في تطبيقات الحجز**: استخدم **تخزين مؤقت على مستوى التطبيق (Redis / Memcached)** مع **نسخ للقراءة (Read Replicas)**.',
              },
              examTag: 'on-exam',
              examSource: 'Final 2026 Q29',
              isExamQuestion: true,
            },
            {
              text: {
                en: '**3-Layer Stack**: (1) **Platform Layer** (OS & hardware — **interacts directly with hardware**), (2) **Middleware Layer** (**masks heterogeneity** & abstracts communication), (3) **Application Layer**.',
                ar: '**المعمارية الطبقية (٣ طبقات)**: (١) طبقة **Platform** (تتفاعل مباشرة مع الهاردوير)، (٢) طبقة **Middleware** (تخفي الاختلافات وتسهل التواصل)، (٣) طبقة **Application**.',
              },
              examTag: 'repeated',
              examSource: 'Final 2026 Q19',
            },
            {
              text: {
                en: '**Disadvantage of Layering**: **Added latency due to vertical communication** across multiple layers.',
                ar: '**عيب المعمارية الطبقية (Layering)**: **زيادة زمن التأخير (Latency)** بسبب التواصل الرأسي عبر الطبقات.',
              },
              examTag: 'on-exam',
              examSource: 'Final 2026 Q18',
              isExamQuestion: true,
            },
            {
              text: {
                en: '**Architectural Placement**: Mapping **logical communicating entities to physical hardware** (e.g., distributing service replicas across servers) to enhance **performance and fault tolerance**.',
                ar: '**استراتيجية التوزيع (Placement)**: ربط **الكيانات المنطقية بالأجهزة الفيزيائية** لتحسين الأداء وتحمل الأعطال.',
              },
              examTag: 'on-exam',
              examSource: 'Final 24/25 Q7',
            },
          ],
        },
        {
          type: 'image',
          src: '/assets/ds_three_tier.png',
          alt: {
            en: 'Three-Tiered Architecture Presentation, Application, Data',
            ar: 'معمارية الثلاث مستويات: العرض، التطبيق، البيانات',
          },
          caption: {
            en: 'Three-Tier architecture splits Presentation (Tier 1), Application Logic (Tier 2), and Data Management (Tier 3) horizontally.',
            ar: 'تقسيم أفقي للمهام: واجهة العرض (Tier 1)، معالجة التطبيق (Tier 2)، وإدارة البيانات (Tier 3).',
          },
        },
        {
          type: 'image',
          src: '/assets/ds_layered_arch.png',
          alt: {
            en: 'Layered Architecture Platform, Middleware, Application Stack',
            ar: 'الطبقات الرأسية: Platform و Middleware و Application',
          },
          caption: {
            en: 'Vertical 3-layer stack: Platform (OS + hardware) at the base, Middleware masking heterogeneity, and Applications on top.',
            ar: 'التنظيم الرأسي: طبقة Platform بالأسفل تتفاعل مع الهاردوير، فوقها Middleware، ثم التطبيقات.',
          },
        },
      ],
    },

    // =========================================================================
    // SECTION 5: LECTURE 4.2 — FLAT NAMING, MOBILE IP & CHORD DHT
    // =========================================================================
    {
      id: 'ds-lec-5-flat',
      numberLabel: { en: 'Lecture 5A (Lec 4.2)', ar: 'المحاضرة ٥أ (٤.٢)' },
      title: {
        en: 'Flat Naming: Identifiers, Forwarding, Home-Based & Chord DHT',
        ar: 'التسمية المسطحة: المعرّفات، مؤشرات التوجيه، Mobile IP، و Chord DHT',
      },
      subtitle: {
        en: 'Formal identifier rules, ARP broadcasting, SSP chains, 4-step Home-Based Mobile IP, and exact Chord Finger Table math.',
        ar: 'خصائص الـ Identifier، البث بـ ARP، سلاسل SSP، خطوات Mobile IP الأربع، وقواعد جداول Chord DHT.',
      },
      sectionType: 'lecture',
      estimatedReadMinutes: 10,
      blocks: [
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Names, Addresses & Formal Identifier Properties',
            ar: 'الاسم والعنوان وخصائص المعرّف الحقيقي (Identifier)',
          },
          examTag: 'repeated',
          examSource: 'Lec 4.2 p.6 & Lec 5 Sheet Q3–4',
        },
        {
          type: 'bullets',
          items: [
            {
              text: {
                en: '**Name**: Human-friendly or character string referencing an entity (e.g., `/home/user/documents/file.txt`). **Address**: Location-dependent access point (`IP + Port`).',
                ar: '**الاسم (Name)**: نص يصف الكيان (مثل مسار ملف). **العنوان (Address)**: نقطة الوصول المعتمدة على الموقع (`IP + Port`).',
              },
              examTag: 'on-exam',
              examSource: 'Final 2026 Q25',
            },
            {
              text: {
                en: '**3 Formal Properties of a True Identifier**: (1) Refers to **at-most one** entity; (2) Each entity is referred to by **at-most one** identifier; (3) Always refers to the same entity — **never reused**.',
                ar: '**الخصائص الثلاث للمعرّف الحقيقي (Identifier)**: (١) يشير لكيان واحد على الأكثر، (٢) لكل كيان معرّف واحد على الأكثر، (٣) يشير دائماً لنفس الكيان **ولا يُعاد استخدامه أبداً**.',
              },
              examTag: 'repeated',
              examSource: 'Lec 5 Sheet Q4',
            },
            {
              text: {
                en: '**Why Flat Naming Fails Alone at Scale**: Flat names are unstructured bit strings with **no location structure for delegation**, lacking scalability in large systems.',
                ar: '**عيب Flat Naming في الأنظمة الكبيرة**: تفتقر لـ **البنية والهيكل الهرمي للتفويض (Delegation)** ولا تتوسع بسهولة.',
              },
              examTag: 'on-exam',
              examSource: 'Final 2026 Q21',
            },
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Broadcasting, Forwarding Pointers (SSP) & Home-Based Naming',
            ar: 'البث (ARP)، مؤشرات التوجيه (SSP)، والنظام المعتمد على المنزل (Home-Based)',
          },
          examTag: 'repeated',
          examSource: 'Final 24/25 Q23 & Essay Q3',
        },
        {
          type: 'bullets',
          items: [
            {
              text: {
                en: '**1. Broadcasting (ARP)**: Queries the whole LAN; owner replies. In **ARP**, the **IP is the address** and the **MAC is the identifier**. *Drawbacks*: Unscalable broadcast flooding and forces all hosts to **listen/snoop** every request.',
                ar: '**١. البث (ARP)**: يحل الـ IP (العنوان) إلى MAC (المعرّف). *العيوب*: يغرق الشبكة بالرسائل ويجبر كل الأجهزة على **التنصت (Snoop)** على كل الطلبات.',
              },
              examTag: 'repeated',
              examSource: 'Final 24/25 Essay Q3',
            },
            {
              text: {
                en: '**2. Forwarding Pointers — SSP (Stub-Scion Pair) Chains**: When a mobile object moves from $P_2$ to $P_3$, it leaves a **client stub** at $P_2$ and installs a **server stub (Scion)** at $P_3$; reference is shortcut once found. *Drawbacks*: **Long chains cause high lookup delays and broken links** if a node crashes.',
                ar: '**٢. مؤشرات التوجيه (SSP Chains)**: عند انتقال الكائن يترك Client Stub عند الموقع القديم ويثبت Server Stub (Scion) عند الجديد. *العيوب*: **طول السلاسل يسبب تأخيراً وتكسر الروابط عند تعطل أي عقدة**.',
              },
              examTag: 'on-exam',
              examSource: 'Final 24/25 Q23',
            },
            {
              text: {
                en: '**3. Home-Based Approach (Mobile IP) 4-Step Flow**: **Step 1**: Mobile entity updates fixed Home Node with its foreign address. **Step 2**: Client sends packet to Home Node. **Step 3a**: Home Node **forwards packet** to foreign address. **Step 3b**: Home Node **replies to client** with current foreign IP. **Step 4**: Client sends subsequent packets **directly to foreign address**.',
                ar: '**٣. نظام Home-Based (Mobile IP) في ٤ خطوات**: (١) الكيان يحدّث Home Node بعنوانه الأجنبي، (٢) العميل يرسل لـ Home Node، (٣أ) Home يمرر الرسالة للموقع الأجنبي، (٣ب) Home يرد على العميل بالـ IP الحالي، (٤) العميل يرسل مباشرة للموقع الأجنبي.',
              },
              examTag: 'on-exam',
              examSource: 'Lec 4.2 p.14 & Lec 5 Sheet Q12',
            },
            {
              text: {
                en: '**Home-Based Challenges & Mitigations**: Triangle routing overhead if permanently far from home $\\rightarrow$ **Client caching** (risks **invalid addresses** if entity moves often), **Secondary server replication** (risks **inconsistent addresses**), or **Dynamic home**.',
                ar: '**تحديات Home-Based وحلولها**: زيادة مسافة التواصل الدائم تُعالج بـ **Client caching** (قد يسبب عناوين غير صالحة)، أو **النسخ على خادم ثانوي** (قد يسبب عدم اتساق)، أو **Dynamic home**.',
              },
            },
          ],
        },
        {
          type: 'image',
          src: '/assets/ds_home_based_naming.png',
          alt: {
            en: 'Home-Based Mobile IP 4-Step Naming Resolution',
            ar: 'خطوات حل العنوان الأربع في نظام Home-Based Mobile IP',
          },
          caption: {
            en: '4-step Home-Based Mobile IP flow: (1) Update home, (2) Client sends to home, (3a) Home forwards, (3b) Home replies IP, (4) Direct packets.',
            ar: 'التسلسل القياسي لـ Mobile IP: تحديث العنوان، الإرسال للـ Home، التمرير والرد بالـ IP، ثم التواصل المباشر.',
          },
        },
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Chord DHT: Finger Tables, Join/Leave & Proximity Routing',
            ar: 'خوارزمية Chord DHT: جداول الأصابع، الانضمام/المغادرة، والتقارب الشبكي',
          },
          examTag: 'repeated',
          examSource: 'Final 24/25 Q24–25, Q29',
        },
        {
          type: 'math',
          caption: {
            en: 'Chord Key Assignment, Finger Table Entry, Forwarding Rule & Update Protocol',
            ar: 'قواعد توزيع المفاتيح، جدول الأصابع، التوجيه، والتحديث في Chord DHT',
          },
          examTag: 'repeated',
          examSource: 'Lec 4.2 p.17–21 & Final 24/25 Q24–25',
          isFormula: true,
          latex: String.raw`\text{Key } k \mapsto \text{succ}(k) = \min\{\text{node ID} \ge k\}, \qquad FT_p[i] = \text{succ}\!\left((p + 2^{i-1}) \bmod 2^m\right) \implies O(\log N)` +
            '\n' +
            String.raw`\text{Forward } k \text{ to } q = FT_p[j] \text{ where } FT_p[j] \le k < FT_p[j+1]; \quad \text{Periodic Update: } FT_q[1] = p,\; \text{pred}(p) = q`,
        },
        {
          type: 'bullets',
          items: [
            {
              text: {
                en: '**Naïve vs. Chord Complexity**: Knowing only `succ(p)` and `pred(p)` yields **$O(N)$** linear lookup; Finger Tables cut lookup to **$O(\\log N)$** hops.',
                ar: '**تعقيد البحث**: الحل الساذج بـ `succ` و `pred` فقط يأخذ **$O(N)$**؛ أما جداول Finger Tables فتخفضه إلى **$O(\\log N)$**.',
              },
              examTag: 'on-exam',
              examSource: 'Lec 5 Sheet Q16, Q48',
            },
            {
              text: {
                en: '**Join/Leave & Periodic Update Protocol**: Joining node $p$ finds `succ(p+1)`; leaving node updates `pred(p)` and `succ(p+1)`. Periodically, $q$ checks `pred(succ(q+1))`; if new node $p$ sits in between, the protocol sets **`FT_q[1] = p` and `pred(p) = q`**.',
                ar: '**بروتوكول التحديث الدوري في Chord**: عند انضمام عقدة جديدة $p$ بين $q$ وتاليها، يتم تحديث **`FT_q[1] = p` و `pred(p) = q`**.',
              },
              examTag: 'repeated',
              examSource: 'Final 24/25 Q25',
              isExamQuestion: true,
            },
            {
              text: {
                en: '**Network Proximity Optimizations**: (1) **Topology-Aware Node Assignment** (physically close nodes get close IDs); (2) **Proximity Routing** (store $r$ successors in $[p + 2^{i-1}, p + 2^i - 1]$ and pick the closest one).',
                ar: '**تحسين القرب الشبكي في Chord**: (١) **Topology-Aware Assignment** (إعطاء العقد المتقاربة جغرافياً معرّفات متقاربة)، (٢) **Proximity Routing** (اختيار أقرب خليفة من بين $r$ مرشحين).',
              },
            },
          ],
        },
        {
          type: 'image',
          src: '/assets/ds_chord_dht_ring.png',
          alt: {
            en: 'Chord DHT Ring and Finger Table O(log N) Routing',
            ar: 'حلقة Chord DHT وجدول الأصابع للتوجيه في O(log N)',
          },
          caption: {
            en: 'Chord logical ring of size 2^m with exponential Finger Table entries reducing lookup from O(N) to O(log N).',
            ar: 'حلقة Chord مع قفزات Finger Table الأسية لتقليص البحث من O(N) إلى O(log N).',
          },
          examTag: 'repeated',
          examSource: 'Lec 4.2 p.19',
        },
      ],
    },

    // =========================================================================
    // SECTION 6: LECTURE 5B — STRUCTURED & ATTRIBUTE NAMING (DNS, NFS, LDAP)
    // =========================================================================
    {
      id: 'ds-lec-5-struct',
      numberLabel: { en: 'Lecture 5B', ar: 'المحاضرة ٥ب' },
      title: {
        en: 'Structured Naming (DNS, Closures, Links) & LDAP',
        ar: 'التسمية المهيكلة (DNS والروابط والـ Mounting) و LDAP',
      },
      subtitle: {
        en: 'Naming graphs, Closure mechanism, Hard vs. Symbolic links, NFS mounting, 3 layers, Iterative vs. Recursive DNS, and LDAP.',
        ar: 'رسوم التسمية، آلية الإغلاق، الروابط الصلبة والرمزية، دمج NFS، الطبقات الثلاث، DNS التكراري والعودي، و LDAP.',
      },
      sectionType: 'lecture',
      estimatedReadMinutes: 8,
      blocks: [
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Structured Naming: Graphs, Closures, Links & Mounting',
            ar: 'التسمية المهيكلة: الرسوم البيانية، Closure، الروابط، و Mounting',
          },
          examTag: 'repeated',
          examSource: 'Final 2026 Q23, Q26 & Final 24/25 Q26–28',
        },
        {
          type: 'bullets',
          items: [
            {
              text: {
                en: '**Structured Naming Benefit**: Human-readable hierarchical paths (e.g., `/cairo/hr/reports`) provide **scalability across offices and efficient delegation**; represented by a **naming graph** of **directory nodes** and **leaf nodes**.',
                ar: '**فائدة التسمية المهيكلة**: مسارات مقروءة مثل `/cairo/hr/reports` توفر **توسعاً بين الفروع وتفويضاً فعالاً** عبر **Naming Graph** مكون من **directory nodes** و **leaf nodes**.',
              },
              examTag: 'on-exam',
              examSource: 'Final 2026 Q23, Q26',
            },
            {
              text: {
                en: '**Closure Mechanism**: Defines **where name resolution begins** (the initial context / root directory).',
                ar: '**آلية الإغلاق (Closure Mechanism)**: تحدد **نقطة البداية لعملية حل الاسم** (سياق البداية).',
              },
              examTag: 'repeated',
              examSource: 'Final 24/25 Q26',
              isExamQuestion: true,
            },
            {
              text: {
                en: '**Hard Link vs. Symbolic Link**: A **Hard link** is a direct edge in the name graph to the target node; a **Symbolic link** stores the **name/path** of the target node and must obey the constraint of **no cyclic references**!',
                ar: '**Hard Link مقابل Symbolic Link**: الـ **Hard Link** حافة مباشرة في الرسم تشير للعقدة؛ بينما **Symbolic Link** يخزن **اسم/مسار** العقدة الهدف بشرط **منع الحلقات الدائرية (No cycles)**!',
              },
              examTag: 'on-exam',
              examSource: 'Lec 5 Sheet Q26–28, Q49–50',
            },
            {
              text: {
                en: '**Name Mounting**: Transparently merges two namespaces so remote files appear inside a local directory tree (classic example: **NFS**).',
                ar: '**دمج المساحات (Name Mounting)**: دمج مساحتي تسمية بشفافية لتظهر الملفات البعيدة محلياً (المثال الأشهر: **NFS**).',
              },
              examTag: 'repeated',
              examSource: 'Final 24/25 Q27',
            },
            {
              text: {
                en: '**3 Distributed Namespace Layers**: (1) **Global Layer** (high-level nodes, **lazy update propagation**); (2) **Administrational Layer** (organization-level); (3) **Managerial Layer** (directory nodes within a **single administration**, frequent updates).',
                ar: '**طبقات مساحة الأسماء الثلاث**: (١) **Global** (تحديثات بطيئة **Lazy updates**)، (٢) **Administrational**، (٣) **Managerial** (عقد داخل **إدارة واحدة**).',
              },
              examTag: 'on-exam',
              examSource: 'Lec 5 Sheet Q31–33',
            },
          ],
        },
        {
          type: 'table',
          caption: {
            en: 'Iterative vs. Recursive DNS & Attribute-Based Naming (LDAP)',
            ar: 'مقارنة DNS التكراري والعودي ونظام LDAP المعتمد على السمات',
          },
          examTag: 'repeated',
          examSource: 'Final 2026 Q24, Q30 & Final 24/25 Q28',
          headers: [
            { en: 'Mechanism', ar: 'الآلية' },
            { en: 'How It Works & Key Trade-Off', ar: 'طريقة العمل والميزة/العيب' },
          ],
          rows: [
            [
              { en: '**Iterative DNS Resolution**', ar: '**الحل التكراري (Iterative)**' },
              {
                en: 'Name server returns next referral address **back to the client**; keeps state on client with low server load.',
                ar: 'يرجع الخادم عنوان المرجع التالي **للعميل** ليواصل البحث بنفسه (عبء أقل على الخادم).',
              },
            ],
            [
              { en: '**Recursive DNS Resolution**', ar: '**الحل العودي (Recursive)**' },
              {
                en: 'Server forwards query down the tree on client’s behalf; enables intermediate caching but causes **high load/overhead on name servers**.',
                ar: 'يتولى الخادم تمرير الاستعلام نزولاً بالنيابة عن العميل؛ يدعم الكاش الوسيط لكنه يسبب **حِمل عالٍ على خوادم الأسماء**.',
              },
            ],
            [
              { en: '**Attribute-Based (LDAP)**', ar: '**التسمية بالسمات (LDAP)**' },
              {
                en: 'Uses Directory Services (**DIB** = collection of entries; **DN** = Distinguished Name) in a **hierarchical tree** for `(attr, val)` queries. *Drawback*: **High lookup cost**.',
                ar: 'خدمات الدليل بقاعدة **DIB** ومعرف **DN** على شكل **شجرة هرمية** للبحث بالسمات. *العيب*: **تكلفة بحث عالية**.',
              },
            ],
            [
              { en: '**Symbolic Naming + Dynamic Binding**', ar: '**التسمية الرمزية + الربط الديناميكي**' },
              {
                en: 'Mapping symbolic names to current addresses via **heartbeat/registration** **preserves identity across network changes** (requires resolution infrastructure).',
                ar: 'ربط الاسم الرمزي بالعنوان الحالي عبر **Heartbeat/Registration** **يحفظ الهوية رغم تغير الشبكة**.',
              },
            ],
          ],
        },
      ],
    },

    // =========================================================================
    // SECTION 7: LECTURE 6 — SYNCHRONIZATION, CLOCKS & MUTUAL EXCLUSION
    // =========================================================================
    {
      id: 'ds-lec-6',
      numberLabel: { en: 'Lecture 6', ar: 'المحاضرة ٦' },
      title: {
        en: 'Synchronization: Physical Clocks, Lamport & Mutual Exclusion',
        ar: 'المزامنة: الساعات الفيزيائية، ساعات Lamport، والإقصاء المتبادل',
      },
      subtitle: {
        en: 'Clock drift, Cristian’s, Berkeley (Final 2026 Q2A), NTP, Lamport & Vector Clocks, and Token-based Mutual Exclusion.',
        ar: 'انحراف الساعات، خوارزمية Cristian و Berkeley (فاينال ٢٠٢٦)، NTP، ساعات Lamport و Vector، و Token-based.',
      },
      sectionType: 'lecture',
      estimatedReadMinutes: 7,
      blocks: [
        {
          type: 'bullets',
          title: {
            en: 'Clock Drift & Physical Synchronization',
            ar: 'انحراف الساعات والمزامنة الفيزيائية',
          },
          items: [
            {
              text: {
                en: '**Key Synchronization Challenge**: Hardware quartz crystals run at slightly different speeds, causing **clock drift between nodes**.',
                ar: '**التحدي الرئيسي للمزامنة**: اختلاف تردد بلورات الكوارتز يسبب **انحراف الساعات (Clock drift) بين العقد**.',
              },
              examTag: 'on-exam',
              examSource: 'Final 2026 Q31',
              isExamQuestion: true,
            },
            {
              text: {
                en: '**Cristian’s Algorithm & NTP**: External UTC synchronization compensating for half the Round-Trip Time: $T = T_{\\text{server}} + \\frac{T_1 - T_0}{2}$. NTP scales hierarchically in strata across the Internet.',
                ar: '**خوارزمية Cristian و NTP**: مزامنة خارجية مع توقيت UTC بتعويض نصف زمن الرحلة ذهاباً وإياباً (RTT).',
              },
            },
            {
              text: {
                en: '**Berkeley Algorithm (Internal LAN Sync)**: Elected master polls all worker clocks, computes the **arithmetic average** (excluding extreme outliers), and sends **relative offsets ($\\pm \\Delta t$)** so clocks adjust smoothly without jumping backward.',
                ar: '**خوارزمية Berkeley (مزامنة داخلية)**: الخادم الرئيسي يجمع أوقات العقد، يحسب **المتوسط الحسابي**، ويرسل **مقدار التعديل ($\\pm \\Delta t$)** لكل عقدة.',
              },
              examTag: 'repeated',
              examSource: 'Final 2026 Q2A',
              isExamQuestion: true,
            },
          ],
        },
        {
          type: 'math',
          caption: {
            en: 'Lamport Logical Clocks ($a \\rightarrow b$) & Receive Update Rule',
            ar: 'شروط ساعة لامبورت المنطقية وتحديث الساعة عند الاستلام',
          },
          examTag: 'repeated',
          examSource: 'Final 2026 Q32',
          isFormula: true,
          latex: String.raw`a \rightarrow b \implies C(a) < C(b), \qquad C_{\text{local}} = \max(C_{\text{local}}, t_{\text{msg}}) + 1`,
        },
        {
          type: 'bullets',
          title: {
            en: 'Logical Clocks & Mutual Exclusion',
            ar: 'الساعات المنطقية والإقصاء المتبادل (Mutual Exclusion)',
          },
          items: [
            {
              text: {
                en: '**Lamport Logical Clocks Purpose**: **To establish a total ordering of events without relying on physical time**.',
                ar: '**الهدف من ساعات Lamport المنطقية**: **إنشاء ترتيب كلي للأحداث (Total ordering of events) دون الاعتماد على الوقت الفيزيائي**.',
              },
              examTag: 'repeated',
              examSource: 'Final 2026 Q32',
              isExamQuestion: true,
            },
            {
              text: {
                en: '**Vector Clocks**: Each node keeps an $N$-element vector $V_i$ to capture **exact causality** ($V(a) < V(b) \\iff a \\rightarrow b$) and detect concurrent events.',
                ar: '**ساعات المتجهات (Vector Clocks)**: تحتفظ كل عقدة بمتجه من $N$ خانات لكشف السببية الدقيقة والأحداث المتزامنة.',
              },
            },
            {
              text: {
                en: '**Distributed Mutual Exclusion**: Commonly achieved using **Token-based algorithms** (e.g., Token Ring — only the token holder enters the critical section, guaranteeing zero starvation), alongside centralized coordinator or Ricart-Agrawala distributed timestamps.',
                ar: '**الإقصاء المتبادل الموزع (Mutual Exclusion)**: يُحقق شائعاً باستخدام **خوارزميات التمرير الرمزي (Token-based algorithms)**، أو المنسق المركزي، أو خوارزمية Ricart-Agrawala.',
              },
              examTag: 'on-exam',
              examSource: 'Final 2026 Q33',
              isExamQuestion: true,
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SECTION 8: LECTURE 7 — CACHING, REPLICATION & GIFFORD QUORUM
    // =========================================================================
    {
      id: 'ds-lec-7',
      numberLabel: { en: 'Lecture 7', ar: 'المحاضرة ٧' },
      title: {
        en: 'Caching, CDNs, Consistency & Gifford Quorum Voting',
        ar: 'التخزين المؤقت، شبكات CDN، نماذج الاتساق، وتصويت Gifford',
      },
      subtitle: {
        en: 'Caching dilemma & Akamai CDNs, Push vs. Pull, 6 consistency protocols, and Gifford’s quorum rules.',
        ar: 'معضلة الكاش وحل CDN، الدفع مقابل السحب، نماذج الاتساق الستة، ومعادلات Gifford.',
      },
      sectionType: 'lecture',
      estimatedReadMinutes: 9,
      blocks: [
        {
          type: 'bullets',
          title: {
            en: 'Caching, Placement, Dilemma & CDNs',
            ar: 'أساسيات Caching ومعضلة الكاش وشبكات CDN',
          },
          items: [
            {
              text: {
                en: '**Primary Reason & Definition**: Caching is a special type of **client-side replication** used primarily to **reduce latency** (and save bandwidth).',
                ar: '**التعريف والهدف الأساسي**: الـ Caching هو نوع خاص من **النسخ من جهة العميل (Client-side replication)** هدفه الأول **تقليل زمن التأخير (Latency)**.',
              },
              examTag: 'repeated',
              examSource: 'Final 24/25 Q30–31',
            },
            {
              text: {
                en: '**Placement Choice**: **Client-side caching** fits clients accessing *different* objects (DNS cache); **Server-side replication** fits clients accessing the *same* shared data; **Hybrid** boosts performance across mixed access patterns.',
                ar: '**اختيار المكان**: Client-side يناسب البيانات المختلفة؛ Server-side يناسب البيانات المشتركة؛ والجمع بينهما يحسّن الأداء عبر كل الأنماط.',
              },
              examTag: 'on-exam',
              examSource: 'Final 24/25 Q32',
            },
            {
              text: {
                en: '**The Caching Dilemma & CDNs**: Client caching causes **loss of client behavior insight** (origin misses analytics/ads). **CDNs (e.g., Akamai)** solve this by acting as **trusted third-party caching providers**.',
                ar: '**معضلة الكاش (Caching Dilemma)**: الكاش عند العميل يحرم الشركات من تتبع سلوك المستخدمين. **الحل**: شبكات **CDN (مثل Akamai)** كوسيط تخزين موثوق.',
              },
              examTag: 'repeated',
              examSource: 'Lec 7 Sheet Q5–7',
            },
            {
              text: {
                en: '**Push-Based vs. Pull-Based Caching**: **Push-based** sends updates proactively in advance (e.g., **Dropbox** auto-sync) — trades **traffic & latency** and suffers scalability limits for big teams. **Pull-based (on-demand)** fetches only when needed.',
                ar: '**Push مقابل Pull**: الـ **Push** يرسل التحديثات مسبقاً (مثل **Dropbox**) ولا يتوسع جيداً مع الفرق الكبيرة؛ بينما **Pull** يسحب البيانات عند الطلب فقط.',
              },
              examTag: 'repeated',
              examSource: 'Final 24/25 Q33, Q38–39',
            },
          ],
        },
        {
          type: 'table',
          caption: {
            en: 'The 6 Cache Consistency Approaches (High-Yield Comparison)',
            ar: 'مقارنة طرق اتساق الكاش الستة (موضع أسئلة متكررة)',
          },
          examTag: 'repeated',
          examSource: 'Final 24/25 Q34–37',
          headers: [
            { en: 'Approach', ar: 'النهج' },
            { en: 'Mechanism & Benefit', ar: 'الآلية والميزة' },
            { en: 'Key Drawback / Exam Trap', ar: 'العيب الرئيسي / فخ الامتحان' },
          ],
          rows: [
            [
              { en: '**1. Faith-Based**', ar: '**Faith-Based**' },
              { en: 'Blindly trusts local cache until TTL expires; zero read delay.', ar: 'يثق في الكاش محلياً حتى انتهاء TTL بدون أي تواصل.' },
              { en: 'High risk of serving stale data.', ar: 'احتمال كبير لقراءة بيانات قديمة.' },
            ],
            [
              { en: '**2. Broadcast Invalidation**', ar: '**Broadcast Invalidation**' },
              { en: 'Server does **not** track caching sites; broadcasts invalidation to all on write (strictly emulates **one-copy semantics**).', ar: 'الخادم لا يتتبع مواقع الكاش ويذيع الإبطال للجميع لمحاكاة **One-Copy Semantics**.' },
              { en: '**Massive traffic waste / network flooding** when read/write ratio is low.', ar: '**إهدار ضخم للترافيك** خاصة مع كثرة التعديلات.' },
            ],
            [
              { en: '**3. Check-on-Use (Pull)**', ar: '**Check-on-Use**' },
              { en: 'Client verifies version/timestamp with server before read; **server doesn’t need to track clients**.', ar: 'العميل يفحص النسخة مع الخادم قبل القراءة؛ **لا يحتاج الخادم لتتبع العملاء**.' },
              { en: '**Version-check delays** (pessimistic for read-mostly) & **late arrival of write-backs** causing concurrent-write inconsistency.', ar: '**تأخير الفحص في كل قراءة**، ومشكلة **تأخر وصول الكتابات (Late write-backs)**.' },
            ],
            [
              { en: '**4. Callback Invalidation (AFS)**', ar: '**Callback Invalidation**' },
              { en: 'Server tracks clients holding copies and invalidates only them; **zero network traffic on reads** (best for read-mostly).', ar: 'الخادم يتتبع أصحاب النسخ ويبلغهم فقط؛ **صفر ترافيك أثناء القراءة**.' },
              { en: '**Server silence ambiguity**: cannot tell unchanged file from crashed server.', ar: '**غموض صمت الخادم**: هل لم يتغير الملف أم تعطل الخادم؟' },
            ],
            [
              { en: '**5. Leases**', ar: '**Leases**' },
              { en: 'Time-bounded callback promise combining fast reads with timeout cleanup.', ar: 'عقد إبطال محدد بمدة زمنية يجمع سرعة القراءة وأمان الـ Timeout.' },
              { en: 'Requires clock synchronization / lease renewal.', ar: 'يتطلب تجديد العقد وتقارب الساعات.' },
            ],
            [
              { en: '**6. Session Semantics**', ar: '**Session Semantics**' },
              { en: 'Writer sees own edits locally; changes visible to others **only after `close()`**.', ar: 'التعديلات تظهر محلياً فقط ولا يراها الآخرون إلا **بعد إغلاق الملف `close()`**.' },
              { en: 'Unsuitable for real-time collaborative editing.', ar: 'غير مناسب للتحرير التعاوني اللحظي.' },
            ],
          ],
        },
        {
          type: 'math',
          caption: {
            en: "Gifford's Weighted Voting Quorum Rules (Condition C1 & Condition C2)",
            ar: 'شروط تصويت الأغلبية الموزون لـ Gifford (منع تعارض القراءة/الكتابة والكتابة/الكتابة)',
          },
          examTag: 'repeated',
          examSource: 'Final 2026 Q2B',
          isFormula: true,
          latex: String.raw`C_1:\; N_R + N_W > N \;\text{(Avoid Read-Write Conflicts)}, \qquad C_2:\; N_W > \frac{N}{2} \;\text{(Avoid Write-Write Conflicts)}`,
        },
      ],
    },

    // =========================================================================
    // SECTION 9: LECTURE 8 — FAULT TOLERANCE, MULTICAST & 2PC
    // =========================================================================
    {
      id: 'ds-lec-8',
      numberLabel: { en: 'Lecture 8', ar: 'المحاضرة ٨' },
      title: {
        en: 'Fault Tolerance, Hadoop Stragglers, Multicast & 2PC',
        ar: 'تحمل الأعطال، متأخرو Hadoop، الـ Multicast، وبروتوكول 2PC',
      },
      subtitle: {
        en: 'Failure types, Heisenbugs vs. Bohrbugs, Availability vs. Reliability, Hadoop progress < avg - 0.2, Atomic Multicast, and 2PC blocking.',
        ar: 'أنواع الأعطال، Heisenbugs، الإتاحة مقابل الاعتمادية، معادلة Hadoop، الـ Atomic Multicast، وتعليق 2PC.',
      },
      sectionType: 'lecture',
      estimatedReadMinutes: 9,
      blocks: [
        {
          type: 'bullets',
          title: {
            en: 'Failure Taxonomy & Dependability Metrics',
            ar: 'تصنيف الأعطال ومقاييس الاعتمادية والإتاحة',
          },
          items: [
            {
              text: {
                en: '**Fault Tolerance**: Continuing to operate despite failures (e.g., **TCP** over imperfect links); a **failure** is technically a **deviation from specified behavior**.',
                ar: '**تحمل الأعطال**: استمرار العمل رغم الأعطال (مثل **TCP**)؛ والـ **Failure** تقنياً هو **انحراف عن السلوك المحدد**.',
              },
              examTag: 'on-exam',
              examSource: 'Final 24/25 Q40',
            },
            {
              text: {
                en: '**Failure Classes**: **Crash (Fail-stop)** (halts after working correctly); **Omission** (send/receive message loss); **Timing** (outside expected time interval); **Response** (wrong value or **state transition failure**); **Byzantine** (arbitrary/malicious responses at arbitrary times); **Catastrophic** (e.g., car brake fails).',
                ar: '**أنواع الأعطال**: **Crash** (توقف مفاجئ)، **Omission** (فقد إرسال/استقبال)، **Timing** (خارج المهلة الزمنية)، **Response** (قيمة خطأ أو State transition)، **Byzantine** (استجابات عشوائية/خبيثة)، و **Catastrophic** (كارثي).',
              },
              examTag: 'on-exam',
              examSource: 'Lec 8 Sheet Q4, Q11–16',
            },
            {
              text: {
                en: '**Transient vs. Persistent Failures**: **Transient failures = Heisenbugs** (non-deterministic, disappear after reboot, e.g., temporary window freeze). **Persistent failures = Bohrbugs** (require explicit repair, e.g., burnt chip, severed cable).',
                ar: '**الأعطال العابرة مقابل الدائمة**: **العابرة = Heisenbugs** (تختفي بإعادة التشغيل مثل تجمد نافذة مؤقت)؛ **الدائمة = Bohrbugs** (تتطلب إصلاحاً صريحاً مثل شريحة محترقة).',
              },
              examTag: 'repeated',
              examSource: 'Final 2026 Q39 & Final 24/25 Q41',
              isExamQuestion: true,
            },
            {
              text: {
                en: '**High Availability + Low Reliability**: Means **"Always up but fails often"** (crashes frequently, but recovers almost instantaneously so uptime % remains high).',
                ar: '**إتاحة عالية واعتمادية منخفضة**: تعني أن النظام **دائماً متاح لكنه يتعطل كثيراً (Always up but fails often)** ويتعافى بسرعة فائقة.',
              },
              examTag: 'repeated',
              examSource: 'Final 2026 Q40 & Final 24/25 Q42',
              isExamQuestion: true,
            },
            {
              text: {
                en: '**Detection, Masking & Failover**: Detect fail-stop failures via **regular heartbeat messages** before masking them using **Redundancy** (Hardware, Software = extra processes, Information = ECC, Time = retries). **Failover** = **switching to a backup component when the primary fails**.',
                ar: '**الاكتشاف والحجب والتبديل**: نكتشف الأعطال برسائل **Heartbeat**، ونحجبها بـ **Redundancy**، أما **Failover** فيعني **التحويل لمكون احتياطي عند فشل الأساسي**.',
              },
              examTag: 'repeated',
              examSource: 'Final 2026 Q34 & Final 24/25 Q43–44',
            },
          ],
        },
        {
          type: 'math',
          caption: {
            en: 'Availability, MTBF & Hadoop Straggler Detection Formula',
            ar: 'معادلات الإتاحة (Availability) و MTBF واكتشاف متأخري Hadoop',
          },
          examTag: 'repeated',
          examSource: 'Lec 8 Sheet Q8–9, Q23',
          isFormula: true,
          latex: String.raw`\text{MTBF} = \text{MTTF} + \text{MTTR}, \qquad \text{Availability} = \frac{\text{MTTF}}{\text{MTTF} + \text{MTTR}}, \qquad \text{Straggler if: } \text{progress} < \text{average} - 0.2`,
        },
        {
          type: 'bullets',
          title: {
            en: 'Hadoop Speculative Execution, Multicast & Two-Phase Commit (2PC)',
            ar: 'التنفيذ التخميني في Hadoop، أنواع Multicast، وبروتوكول 2PC',
          },
          items: [
            {
              text: {
                en: '**Hadoop Stragglers**: A straggler is a task with abnormally long progress time (`progress score < average - 0.2`). Mitigated by **speculative execution** (launching a redundant duplicate copy on another node and taking whichever finishes first).',
                ar: '**متأخرو Hadoop (Stragglers)**: مهمة بطيئة جداً (`progress < avg - 0.2`)؛ يعالجها Hadoop عبر **التنفيذ التخميني (Speculative Execution)** بتشغيل نسخة إضافية على عقدة أخرى.',
              },
              examTag: 'repeated',
              examSource: 'Final 24/25 Q45 & Scen. 4',
            },
            {
              text: {
                en: '**Multicast Guarantees**: **Reliable** = all-or-none delivery with **no order guarantee**; **FIFO** = **sender send order**; **Causal** = causal dependency; **Atomic Multicast** = **all-or-none + same total order across all processes**; **Causal Atomic** = both causal + total order.',
                ar: '**ترتيب الـ Multicast**: **Reliable** (الكل أو لا شيء بدون ترتيب)، **FIFO** (ترتيب المرسل)، **Causal** (السببية)، **Atomic Multicast** (**الكل أو لا شيء + نفس الترتيب الكلي عند جميع العمليات**)، **Causal Atomic** (كلاهما معاً).',
              },
              examTag: 'repeated',
              examSource: 'Final 2026 Q38 & Final 24/25 Q46–49',
              isExamQuestion: true,
            },
            {
              text: {
                en: '**2PC Lifecycle**: Phase 1 (`WAIT`): Coordinator sends `VOTE_REQUEST`; participants log their vote and enter **`READY`** (`VOTE_COMMIT`) or abort (`VOTE_ABORT`). Phase 2: All commit $\\rightarrow$ `GLOBAL_COMMIT`, any abort $\\rightarrow$ `GLOBAL_ABORT`; participants reply **`ACK`**.',
                ar: '**مراحل 2PC**: المرحلة ١: المنسق يرسل `VOTE_REQUEST` والمشاركون يسجلون تصويتهم ويدخلون حالة **`READY`**. المرحلة ٢: الكل موافق $\\rightarrow$ `GLOBAL_COMMIT` وإلا `GLOBAL_ABORT`، ثم يرد المشاركون بـ **`ACK`**.',
              },
              examTag: 'repeated',
              examSource: 'Final 24/25 Q48, Q59',
            },
            {
              text: {
                en: '**2PC Blocking Drawback & Recovery**: Participant crashing in **`INIT`** aborts locally; coordinator crashing in **`WAIT`** re-transmits `VOTE_REQUEST`; **`READY` is a BLOCKING state** — if the coordinator crashes, participants lock resources and block indefinitely (or contact peers).',
                ar: '**عيب 2PC القاتل (Blocking)**: التعطل في `INIT` يلغي محلياً؛ لكن **`READY` حالة معطِّلة (Blocking)** — إذا تعطل المنسق يظل المشاركون محجوزين بلا نهاية!',
              },
              examTag: 'repeated',
              examSource: 'Final 2026 Q35',
              isExamQuestion: true,
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SECTION 10: WORKED OFFICIAL EXAMS & REPEATED TOPICS BLUEPRINT
    // =========================================================================
    {
      id: 'ds-worked-exams',
      numberLabel: { en: 'Finals 24/25 & 2026', ar: 'امتحانات ٢٤/٢٥ و ٢٠٢٦' },
      title: {
        en: 'Worked Official Exam Problems & Repeated Blueprint',
        ar: 'المسائل الرسمية المحلولة وخريطة الأسئلة المتكررة',
      },
      subtitle: {
        en: 'Exact Final 2026 Q2A (Berkeley) & Q2B (Gifford N=12), Final 2024/25 Essays & 5 Scenarios, and Trap Radar.',
        ar: 'الحل الكامل لمسألتي فاينال ٢٠٢٦ (Berkeley و Gifford N=12) ومقاليات وسيناريوهات فاينال ٢٤/٢٥.',
      },
      sectionType: 'worked-problems',
      estimatedReadMinutes: 10,
      blocks: [
        {
          type: 'callout',
          variant: 'on-exam',
          title: {
            en: 'Final 2026 — Question 2A: Berkeley Clock Synchronization (Exact Numbers)',
            ar: 'فاينال ٢٠٢٦ — السؤال الثاني (أ): مزامنة Berkeley بالأرقام الرسمية',
          },
          body: {
            en: 'A master polls 4 nodes: **Node A = $100\\text{ ms}$**, **Node B = $120\\text{ ms}$**, **Node C = $80\\text{ ms}$**, **Node D = $110\\text{ ms}$**, while **Master time = $90\\text{ ms}$**. Compute average time and adjustment for every node.',
            ar: 'خادم رئيسي يستطلع ٤ عقد: **A = 100 ms**، **B = 120 ms**، **C = 80 ms**، **D = 110 ms**، ووقت **Master = 90 ms**. احسب المتوسط ومقدار التعديل لكل عقدة.',
          },
          examSource: 'Final 2026 Q2A (5 Marks)',
          isExamQuestion: true,
        },
        {
          type: 'math',
          caption: {
            en: 'Step-by-Step Berkeley Calculation (Target = 100 ms)',
            ar: 'حساب المتوسط والتعديلات خطوة بخطوة (المتوسط = 100 ms)',
          },
          examTag: 'on-exam',
          examSource: 'Final 2026 Q2A',
          isFormula: true,
          isExamQuestion: true,
          latex: String.raw`\text{Average} = \frac{90 + 100 + 120 + 80 + 110}{5} = \frac{500}{5} = 100\text{ ms}` +
            '\n' +
            String.raw`\Delta_{\text{Master}} = +10\text{ ms}, \quad \Delta_A = 0\text{ ms}, \quad \Delta_B = -20\text{ ms}, \quad \Delta_C = +20\text{ ms}, \quad \Delta_D = -10\text{ ms}`,
        },
        {
          type: 'callout',
          variant: 'on-exam',
          title: {
            en: "Final 2026 — Question 2B: Gifford's Weighted Voting (N = 12 Servers A–L)",
            ar: 'فاينال ٢٠٢٦ — السؤال الثاني (ب): تصويت Gifford الموزون (N = 12 خادم A–L)',
          },
          body: {
            en: 'Given **$N = 12$** servers (A–L), **$N_R = 3$**, **$N_W = 10$**, and the latest write quorum $\{C, D, E, F, G, H, I, J, K, L\}$: **(a)** Verify $C_1$ and $C_2$. **(b)** Explain why any subsequent read quorum must include at least one of these servers.',
            ar: 'بإعطاء **$N = 12$** خادم (A–L) و **$N_R = 3$** و **$N_W = 10$** ومجموعة الكتابة الأخيرة $\{C..L\}$: **(أ)** تحقق من الشرطين $C_1$ و $C_2$. **(ب)** اشرح لماذا يجب أن يتقاطع أي استعلام قراءة لاحق مع خادم واحد على الأقل من مجموعة الكتابة.',
          },
          examSource: 'Final 2026 Q2B (5 Marks)',
          isExamQuestion: true,
          items: [
            {
              en: '**Part (a) Verification**: $C_1: N_R + N_W = 3 + 10 = 13 > 12$ (Satisfied — avoids Read-Write conflicts). $C_2: N_W = 10 > N/2 = 6$ (Satisfied — avoids Write-Write conflicts).',
              ar: '**إجابة (أ)**: يتحقق $C_1$ لأن $3 + 10 = 13 > 12$، ويتحقق $C_2$ لأن $10 > 12/2 = 6$.',
            },
            {
              en: '**Part (b) Intersection Proof**: Only $N - N_W = 12 - 10 = 2$ servers ($A$ and $B$) missed the latest write. By the Pigeonhole Principle, selecting any $N_R = 3$ servers out of 12 guarantees at least $3 + 10 - 12 = 1$ overlapping server from $\{C..L\}$, ensuring the highest version number is read.',
              ar: '**إجابة (ب)**: لم تستلم الكتابة سوى خادمين فقط ($A$ و $B$). وبما أن القراءة تختار $3$ خوادم، فلا بد حتماً من تقاطعها مع خادم واحد على الأقل من $\{C..L\}$ ($13 - 12 = 1$) مما يضمن قراءة أحدث نسخة.',
            },
          ],
        },
        {
          type: 'table',
          caption: {
            en: 'Final 2024/2025 Essay & Scenario Solutions (Q2 & Q3 — 20 Marks)',
            ar: 'حلول الأسئلة المقالية والسيناريوهات الرسمية (فاينال ٢٠٢٤/٢٠٢٥)',
          },
          examTag: 'on-exam',
          examSource: 'Final 24/25 Q2 & Q3',
          isExamQuestion: true,
          headers: [
            { en: 'Official Question / Scenario', ar: 'السؤال / السيناريو الرسمي' },
            { en: 'Model Exam Answer', ar: 'الإجابة النموذجية المختصرة' },
          ],
          rows: [
            [
              { en: 'Space vs. Time coupling', ar: 'الارتباط المكاني والزماني (Space vs. Time Coupling)' },
              {
                en: 'Space = knowing receiver address; Time = both active simultaneously. Eliminated by indirect MOM / Pub-Sub.',
                ar: 'المكاني = معرفة عنوان المستقبل؛ الزماني = التواجد معاً بنفس الوقت. يلغيهما التواصل غير المباشر.',
              },
            ],
            [
              { en: 'Purpose of marshaling in RPC', ar: 'الهدف من Marshaling في RPC' },
              {
                en: 'Packs parameters into a canonical bitwise network format so heterogeneous platforms interoperate.',
                ar: 'تغليف المعاملات في صيغة بتات موحدة لتعمل الأنظمة المختلفة معاً.',
              },
            ],
            [
              { en: 'Drawbacks of broadcasting for flat naming', ar: 'عيوب Broadcasting في Flat Naming' },
              {
                en: 'Unscalable broadcast flooding; forces all nodes to snoop/listen to every query.',
                ar: 'غير قابل للتوسع (إغراق الشبكة) ويجبر كل الأجهزة على التنصت على كل الطلبات.',
              },
            ],
            [
              { en: 'Scenario: Airline search engine', ar: 'سيناريو: محرك بحث رحلات طيران' },
              {
                en: '**Three-Tier Architecture** separates UI, ranking logic, and DB; add **Redis caching + read replicas** to reduce DB load.',
                ar: '**Three-Tier** لفصل الواجهة ومنطق الترتيب عن البيانات، مع **Redis + Read Replicas** لتخفيف حمل القاعدة.',
              },
            ],
            [
              { en: 'Scenario: Stock trading instant alerts', ar: 'سيناريو: تنبيهات فورية لتطبيق أسهم' },
              {
                en: '**Publish-Subscribe (Event-Based)** or **`NOTIFY`-based Message Queue** for real-time decoupled push alerts.',
                ar: 'نموذج **Publish-Subscribe** أو **Message Queue بـ `NOTIFY`** للتنبيه اللحظي.',
              },
            ],
            [
              { en: 'Scenario: Collaborative document frequent edits', ar: 'سيناريو: محرر مستندات تعاوني كثير التعديلات' },
              {
                en: '**Callback Invalidation** (or **Leases**) — fast zero-traffic local reads + instant invalidation to active editors.',
                ar: '**Callback Invalidation** (أو **Leases**) لقراءة محلية سريعة مع إبطال فوري للمتصلين.',
              },
            ],
            [
              { en: 'Scenario: Slow video-rendering node in Hadoop', ar: 'سيناريو: عقدة بطيئة في معالجة فيديو بـ Hadoop' },
              {
                en: 'Detected as a **straggler** (`progress < avg - 0.2`) and solved via **speculative execution** (duplicate copy).',
                ar: 'تُكتشف كـ **Straggler** ويتم إطلاق نسخة احتياطية بـ **Speculative Execution**.',
              },
            ],
            [
              { en: 'Scenario: Global video conferencing platform', ar: 'سيناريو: منصة مؤتمرات فيديو عالمية' },
              {
                en: 'Key challenges: **Heterogeneity** (Middleware), **QoS** (latency/availability), **Scalability**, and **Concurrency**.',
                ar: 'أهم التحديات: **Heterogeneity** و **QoS** و **Scalability** و **Concurrency**.',
              },
            ],
          ],
        },
        {
          type: 'callout',
          variant: 'repeated-exam',
          title: {
            en: 'Repeated Topics Matrix (Appeared Verbatim in Both 24/25 & 2026 Finals)',
            ar: 'مصفوفة الموضوعات المتكررة بالنص في امتحاني ٢٤/٢٥ و ٢٠٢٦',
          },
          body: {
            en: 'If you are doing a final 15-minute cram before the exam, lock down these exact 8 guaranteed facts:',
            ar: 'لو بتراجع آخر ربع ساعة قبل اللجنة، اتأكد إن النقاط الـ ٨ دي متثبتة ١٠٠٪:',
          },
          examSource: 'Cross-Exam Blueprint (2024/25 & 2026)',
          items: [
            {
              en: '**NOT a DS requirement**: **Centralization** (and **Shared physical memory**).',
              ar: 'ليست من متطلبات الأنظمة الموزعة: **Centralization** و **Shared physical memory**.',
            },
            {
              en: '**Fallacy Trap**: Assuming the network is **homogeneous** is FALSE.',
              ar: 'فخ المغالطة: افتراض أن الشبكة **Homogeneous** افتراض خاطئ.',
            },
            {
              en: '**Why Pointers Fail in RPC**: Invalid across address spaces $\\rightarrow$ use **pass-by-value / copy semantics**.',
              ar: 'فشل المؤشرات في RPC: العناوين المحلية غير صالحة $\\rightarrow$ الحل **pass-by-value / copy**.',
            },
            {
              en: '**Master-Slave vs. P2P**: Master-Slave = **SPOF + bottleneck**; P2P = **no SPOF + scales better**.',
              ar: 'Master-Slave به **SPOF وعنق زجاجة**؛ بينما **P2P** بلا SPOF ويتوسع أفضل.',
            },
            {
              en: '**Layering**: Platform interacts with hardware; Middleware masks heterogeneity; disadvantage = **vertical latency**.',
              ar: 'الطبقات: Platform مع الهاردوير؛ Middleware يخفي التنوع؛ العيب = **تأخير عمودي (Vertical latency)**.',
            },
            {
              en: '**Chord Update**: Periodic protocol updates **`FT_q[1] = p` and `pred(p) = q`**; `succ(k)` = smallest ID $\\ge k$.',
              ar: 'تحديث Chord يضبط **`FT_q[1] = p` و `pred(p) = q`**.',
            },
            {
              en: '**Transient Failures & Dependability**: Transient = **Heisenbugs**; High availability / low reliability = **Always up but fails often**.',
              ar: 'الأعطال العابرة = **Heisenbugs**؛ إتاحة عالية واعتمادية منخفضة = **Always up but fails often**.',
            },
            {
              en: '**Atomic Multicast & 2PC**: Atomic Multicast = **All-or-nothing + Same total order**; 2PC drawback = **Blocking in `READY` if coordinator crashes**.',
              ar: 'Atomic Multicast = **الكل أو لا شيء + ترتيب كلي موحد**؛ عيب 2PC = **التعليق في `READY` عند تعطل المنسق**.',
            },
          ],
        },
      ],
    },
  ],
};
