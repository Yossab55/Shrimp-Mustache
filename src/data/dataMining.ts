import { Course } from '../types/course';

export const dataMiningCourse: Course = {
  slug: 'data-mining',
  code: 'IS253',
  title: {
    en: 'Data Mining',
    ar: 'تنقيب البيانات (Data Mining)',
  },
  shortDescription: {
    en: 'Complete KDD pipeline, attribute scales, ordinal/cosine proximity, preprocessing, Apriori/FP-Growth, K-Means, Hierarchical clustering, Decision Trees, Naïve Bayes, 15 exam problems & Finals 24–26.',
    ar: 'مراحل KDD، مقاييس السمات، المسافات والـ Ordinal/Cosine، المعالجة المسبقة، Apriori و FP-Growth، التجميع، أشجار القرار، Naïve Bayes، ١٥ مسألة امتحان وحلول الفاينال ٢٤–٢٦.',
  },
  lecturer: {
    en: 'Dr. Osama Farouk',
    ar: 'د. أسامة فاروق',
  },
  lectureCount: 8,
  examCoverage: {
    en: 'Lectures 1–8 (incl. Bayes) + 15 Exam Problems + Mid & Final 21–26',
    ar: 'المحاضرات ١–٨ (شاملة Bayes) + ١٥ مسألة امتحان + ميدترم وفاينال ٢١–٢٦',
  },
  pageEstimate: {
    en: '~24 pages',
    ar: '~٢٤ صفحة',
  },
  accentEmoji: '⛏️',
  badges: [
    { en: '28/40 Repeated MCQs', ar: '٢٨/٤٠ اختياري متكرر' },
    { en: '15 Problems + Finals 24–26', ar: '١٥ مسألة + فاينال ٢٤–٢٦' },
    { en: 'Full Bayes + Formulas', ar: 'Bayes كامل + القوانين' },
  ],
  sections: [
    // =========================================================================
    // SECTION 1: LECTURE 1 — INTRODUCTION & KDD
    // =========================================================================
    {
      id: 'dm-lec-1',
      numberLabel: { en: 'Lecture 1', ar: 'المحاضرة ١' },
      title: {
        en: 'Introduction to Data Mining & the KDD Process',
        ar: 'مقدمة في تنقيب البيانات ومراحل KDD',
      },
      subtitle: {
        en: 'Core definitions, Bill Inmon Data Warehouse, 7 strict KDD steps, tasks & frequent exam traps.',
        ar: 'التعريفات الأساسية، مستودع البيانات، خطوات KDD السبع بالترتيب، مهام التنقيب وأشهر أفخاخ الامتحان.',
      },
      sectionType: 'lecture',
      estimatedReadMinutes: 10,
      blocks: [
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Fundamentals, Synonyms & Data Warehousing',
            ar: 'الأساسيات والمرادفات ومستودع البيانات (Data Warehouse)',
          },
        },
        {
          type: 'bullets',
          items: [
            {
              text: {
                en: '**Data Mining Definition**: Discovering interesting patterns and knowledge from massive data in databases, data warehouses, the Web, or data streams (also called **Knowledge Discovery in Databases (KDD)**, Knowledge Extraction, Data Archaeology, Data Dredging).',
                ar: '**تعريف Data Mining**: عملية اكتشاف الأنماط والمعرفة المفيدة من كميات ضخمة من البيانات. من أسمائها المرادفة **Knowledge Discovery in Databases (KDD)** واستخراج المعرفة.',
              },
              examTag: 'repeated',
              examSource: 'Final 24/25 Q24',
            },
            {
              text: {
                en: '**Output of KDD**: **Useful Information** (not raw Data, not Query, and not generic Information — always pick **Useful Information**!).',
                ar: '**مُخرج عملية KDD**: هو **Useful Information** (معلومات مفيدة) — ركّز جداً لأن الامتحان يفرق بينها وبين `Information` أو `Data`.',
              },
              examTag: 'repeated',
              examSource: 'Final 24/25 Q18, 25/26 Q11',
            },
            {
              text: {
                en: '**Pre-Computed Summaries Purpose**: Analysis tools pre-compute summaries of huge amounts of data **to obtain the queries response** rapidly.',
                ar: '**هدف الملخصات المحسوبة مسبقاً (Pre-computed summaries)**: الحصول على استجابة الاستعلامات بسرعة (**to obtain the queries response**).',
              },
              examTag: 'repeated',
              examSource: 'Final 24/25 Q16, 25/26 Q10',
            },
            {
              text: {
                en: '**Data Warehouse (Bill Inmon)**: A **subject-oriented, integrated, time-variant, and non-volatile** collection of data supporting management decisions.',
                ar: '**تعريف مستودع البيانات (Data Warehouse)**: مجموعة بيانات موجهة للموضوع (`subject-oriented`)، متكاملة (`integrated`)، متغيرة زمنياً (`time-variant`)، وغير قابلة للتعديل (`non-volatile`).',
              },
              examTag: 'repeated',
              examSource: 'Mid 24/25, Final 24/25 Q21',
            },
            {
              text: {
                en: '**OLAP vs. Data Mining**: OLAP performs multidimensional summary aggregations (roll-up, drill-down, slice-and-dice), whereas Data Mining performs automated pattern discovery and predictive modeling.',
                ar: '**الفرق بين OLAP و Data Mining**: نظام OLAP يقوم بتلخيصات متعددة الأبعاد (`roll-up`, `drill-down`)، بينما الـ Data Mining يكتشف الأنماط الخفية ويبني نماذج تنبؤية آلياً.',
              },
            },
            {
              text: {
                en: '**Benefits & Real-World Applications**: Data Mining improves **Efficiency**, **Quality of data**, and **Marketing** (`All of the above`); applied in **Fraud detection**, **Corporate Analysis & Risk management**, and **Management and market analysis** (`All of the above`).',
                ar: '**فوائد وتطبيقات Data Mining**: تُحسّن الكفاءة وجودة البيانات والتسويق (`All of the above`)، وتُستخدم في كشف الاحتيال وإدارة المخاطر وتحليل السوق (`All of the above`).',
              },
              examTag: 'repeated',
              examSource: 'Final 24/25 Q22, Q53',
            },
          ],
        },
        {
          type: 'callout',
          variant: 'exam-trap',
          title: {
            en: 'Two Classic Lecture 1 Exam Traps: NOT Data Mining & NOT a Functionality',
            ar: 'فخّان متكرران في المحاضرة الأولى: ليست Data Mining وليست Functionality',
          },
          body: {
            en: 'Watch the exact wording on MCQs: **Linear Programming** belongs to Operations Research (NOT a Data Mining task), and **Selection and interpretation** is **NOT** a Data Mining functionality (whereas Characterization & Discrimination, Clustering & Analysis, Classification & Regression ARE functionalities).',
            ar: 'احذر الصياغة الحرفية في الاختياري: **Linear Programming** تتبع بحوث العمليات وليست من مهام الـ Data Mining، واختيار **Selection and interpretation** ليس من وظائف التنقيب (**NOT a data mining functionality**).',
          },
          examSource: 'Final 24/25 Q27, 25/26 Q17',
          isExamQuestion: true,
        },
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'The 7 Steps of the KDD Process (Strict Sequence)',
            ar: 'خطوات عملية KDD السبع (بالترتيب الصارم)',
          },
          examTag: 'repeated',
          examSource: 'Final 24/25 & 25/26',
        },
        {
          type: 'image',
          src: '/assets/dm_kdd_process.png',
          alt: {
            en: 'KDD 7-Step Process Pipeline Diagram',
            ar: 'مخطط خطوات عملية KDD السبع',
          },
          caption: {
            en: 'The 7-step KDD pipeline from raw databases through Cleaning, Integration, Selection, Transformation, Data Mining, Evaluation, and Presentation.',
            ar: 'مراحل KDD السبع: التنظيف، الدمج، الاختيار، التحويل، التنقيب، التقييم، وعرض المعرفة.',
          },
          examTag: 'repeated',
          examSource: 'Lec 1 p.10',
        },
        {
          type: 'bullets',
          items: [
            {
              text: {
                en: '**1. Data Cleaning**: **First step** in KDD; removes noise, incorrect entries, and handles missing values.',
                ar: '**١. تنظيف البيانات (Data Cleaning)**: **أول خطوة** في الـ KDD؛ تزيل الضوضاء والقيم المفقودة والتناقضات.',
              },
              examTag: 'repeated',
              examSource: 'Final 24/25 Q23, 25/26 Q15',
            },
            {
              text: {
                en: '**2. Data Integration**: Combines multiple heterogeneous data sources into a single coherent store.',
                ar: '**٢. دمج البيانات (Data Integration)**: الخطوة التي يتم فيها دمج مصادر البيانات المتعددة (`combined`) في مخزن موحد.',
              },
              examTag: 'repeated',
              examSource: 'Final 24/25 Q26, 25/26 Q16',
            },
            {
              text: {
                en: '**3. Data Selection**: Stage of selecting the right data relevant to the KDD task. Main technique employed: **Sampling**.',
                ar: '**٣. اختيار البيانات (Data Selection)**: اختيار البيانات المناسبة للمهمة، والتقنية الأساسية فيها هي **Sampling**.',
              },
              examTag: 'repeated',
              examSource: 'Final 24/25 Q21, Q32',
            },
            {
              text: {
                en: '**4. Data Transformation**: Consolidates data via summary, aggregation, normalization, and feature construction.',
                ar: '**٤. تحويل البيانات (Data Transformation)**: تجهيز وتوحيد صيغة البيانات بالتلخيص والتطبيع (`normalization`).',
              },
            },
            {
              text: {
                en: '**5. Data Mining**: The **essential / actual discovery phase** where intelligent methods are applied to extract data patterns.',
                ar: '**٥. تنقيب البيانات (Data Mining)**: المرحلة الجوهرية (`essential process` / `actual discovery phase`) لتطبيق الخوارزميات الذكية واستخراج الأنماط.',
              },
              examTag: 'repeated',
              examSource: 'Final 24/25 Q14, Q25; 25/26 Q8',
            },
            {
              text: {
                en: '**6. Pattern Evaluation**: Identifies truly interesting patterns based on interestingness measures.',
                ar: '**٦. تقييم الأنماط (Pattern Evaluation)**: تحديد الأنماط المثيرة للاهتمام فعلياً باستخدام مقاييس التقييم.',
              },
            },
            {
              text: {
                en: '**7. Knowledge Presentation**: Uses visualization and representation techniques to present mined knowledge to users.',
                ar: '**٧. عرض المعرفة (Knowledge Presentation)**: عرض النتائج بالرسوم والتصورات للمستخدم النهائي.',
              },
            },
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Descriptive vs. Predictive Tasks & Dataset Types',
            ar: 'المهام الوصفية والتنبؤية وأنواع مجموعات البيانات',
          },
        },
        {
          type: 'table',
          caption: {
            en: 'Data Mining Tasks & Exam Dataset Groupings',
            ar: 'مهام التنقيب وتصنيف مجموعات البيانات في الامتحانات',
          },
          examTag: 'repeated',
          examSource: 'Final 24/25 & 25/26',
          headers: [
            { en: 'Category / Concept', ar: 'التصنيف / المفهوم' },
            { en: 'Exam Definition & Key Examples', ar: 'التعريف والأمثلة الامتحانية' },
          ],
          rows: [
            [
              { en: 'Descriptive Tasks', ar: 'المهام الوصفية (Descriptive)' },
              {
                en: 'Characterizes general properties: **Characterization**, **Discrimination** (maps/contrasts target class with predefined class), **Associations / Frequent Sub-sequences**, **Mining of Correlation** (statistical correlation between attribute-value pairs), **Clustering**.',
                ar: 'تصف خصائص البيانات: التوصيف، التمييز (`Data Discrimination`)، الأنماط المتكررة (`Frequent sub-sequence`)، تنقيب الارتباط (`Mining of correlation`)، والتجميع (`Clustering`).',
              },
            ],
            [
              { en: 'Predictive Tasks (Regression)', ar: 'المهام التنبؤية (Regression)' },
              {
                en: '**Classification** predicts discrete class labels; **Regression** predicts continuous numeric values — exam classics: **professor savings before retirement** & **number of newborns from storks population**.',
                ar: 'الـ `Classification` يتنبأ بفئات متقطعة، بينما **Regression** يتنبأ بقيمة رقمية مستمرة مثل: **مدخرات التقاعد للأستاذ الجامعي** أو **عدد المواليد**.',
              },
            ],
            [
              { en: 'Outlier Analysis', ar: 'تحليل القيم الشاذة' },
              {
                en: 'Detects data objects that do **not** comply with the general behavior or model of available data.',
                ar: 'اكتشاف الكائنات التي لا تلتزم بالسلوك العام للبيانات المتاحة.',
              },
            ],
            [
              { en: 'Record Data', ar: 'بيانات السجلات (Record)' },
              {
                en: '**Data Matrix**, **Document Data**, and **Transaction Data** are all grouped under **Record** datasets.',
                ar: 'مصفوفة البيانات (`Data Matrix`) وبيانات المستندات (`Document`) والمعاملات (`Transaction`) تندرج تحت **Record**.',
              },
            ],
            [
              { en: 'Ordered Data', ar: 'البيانات المرتبة (Ordered)' },
              {
                en: 'In Dr. Osama exams, **Spatial, Temporal, Sequential, and Genetic Sequence** data are grouped under **Ordered** data.',
                ar: 'في امتحانات د. أسامة: البيانات المكانية والزمنية والتسلسلية والجينية (`Spatial, Temporal, Sequential, Genetic`) تندرج تحت **Ordered**.',
              },
            ],
            [
              { en: 'Interactive Data Mining', ar: 'التنقيب التفاعلي (Interactive)' },
              {
                en: 'When it is **not clear** what kind of pattern needs to be found, DM should **allow interaction with the user** to guide mining.',
                ar: 'عندما لا يكون واضحاً نوع النمط المطلوب، يجب أن يسمح النظام **بتفاعل المستخدم (`interaction with the user`)** لتوجيه عملية التنقيب.',
              },
            ],
          ],
        },
      ],
    },

    // =========================================================================
    // SECTION 2: LECTURE 2 — GETTING TO KNOW YOUR DATA
    // =========================================================================
    {
      id: 'dm-lec-2',
      numberLabel: { en: 'Lecture 2', ar: 'المحاضرة ٢' },
      title: {
        en: 'Getting to Know Your Data: Scales, Statistics, Proximity & Visualization',
        ar: 'فهم البيانات: أنواع السمات، الإحصاء الوصفي، مقاييس القرب والتصور البصري',
      },
      subtitle: {
        en: 'Measurement scales, symmetric/skewed distributions, boxplots, Empirical Rule 68-95-99.7, Minkowski & Ordinal similarity.',
        ar: 'مقاييس السمات، التوزيع المتماثل والملتوي، الـ Boxplot، قاعدة 68-95-99.7، مسافات Minkowski وتشابه Ordinal.',
      },
      sectionType: 'lecture',
      estimatedReadMinutes: 12,
      blocks: [
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Attribute Types & Measurement Scales',
            ar: 'أنواع السمات ومقاييس القياس',
          },
          examTag: 'repeated',
          examSource: 'Lec 2',
        },
        {
          type: 'table',
          caption: {
            en: 'The 4 Attribute Measurement Scales + Binary Variants',
            ar: 'مقاييس السمات الأربعة والسمات الثنائية',
          },
          examTag: 'repeated',
          examSource: 'Mid & Final',
          headers: [
            { en: 'Attribute Type', ar: 'نوع السمة' },
            { en: 'Key Mathematical Property', ar: 'الخاصية الرياضية الأساسية' },
            { en: 'Examples', ar: 'أمثلة' },
          ],
          rows: [
            [
              { en: 'Nominal', ar: 'اسمي (Nominal)' },
              { en: 'Categories/names with **no order** ($=, \\neq$ only)', ar: 'فئات وأسماء بدون ترتيب' },
              { en: 'Hair color, Marital status, Zip code', ar: 'لون الشعر، الحالة الاجتماعية' },
            ],
            [
              { en: 'Binary (Symmetric / Asymmetric)', ar: 'ثنائي (متماثل / غير متماثل)' },
              {
                en: 'Two states ($0,1$). **Symmetric**: both equally important. **Asymmetric**: rare positive ($1$) is more important (Jaccard).',
                ar: 'حالتان ($0,1$). المتماثل كلاهما متساوٍ، وغير المتماثل وجود الحالة ($1$) أهم من غيابها (Jaccard).',
              },
              { en: 'Gender (Sym) / Medical Positive, Fraud (Asym)', ar: 'النوع (متماثل) / نتيجة التحليل أو الاحتيال (غير متماثل)' },
            ],
            [
              { en: 'Ordinal', ar: 'ترتيبي (Ordinal)' },
              { en: 'Meaningful order/ranking, **unknown interval sizes**', ar: 'ترتيب ذو معنى لكن الفروق غير متساوية' },
              { en: 'Grades (A,B,C), `{fail, pass, good, very good, better}`', ar: 'التقديرات، مستويات الرضا، المقاسات' },
            ],
            [
              { en: 'Interval-Scaled', ar: 'فترة (Interval)' },
              { en: 'Equal units, **NO true zero point** ($+, -$ valid; ratios invalid)', ar: 'وحدات متساوية **بدون صفر حقيقي**' },
              { en: 'Celsius, Fahrenheit, Calendar Dates', ar: 'المئوية، الفهرنهايت، التواريخ' },
            ],
            [
              { en: 'Ratio-Scaled', ar: 'نسبي (Ratio)' },
              { en: 'Has an **absolute true zero point** (ratios valid: $40\\text{kg} = 2\\times 20\\text{kg}$)', ar: 'له **صفر مطلق حقيقي** (النسب صحيحة)' },
              { en: 'Kelvin, Age, Salary, Weight, Height', ar: 'كلفن، العمر، الراتب، الوزن' },
            ],
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Central Tendency, Skewness, Boxplot & Empirical Rule',
            ar: 'مقاييس النزعة المركزية والالتواء والـ Boxplot والقاعدة التجريبية',
          },
        },
        {
          type: 'bullets',
          items: [
            {
              text: {
                en: '**Mean vs. Trimmed Mean vs. Median vs. Mode vs. Mid-Range**: Arithmetic mean $\\bar{x}$ is sensitive to outliers; **Trimmed Mean** drops extreme % at both ends; **Median** is robust to outliers; **Mode** is most frequent value; **Mid-range** $= (\\text{Max} + \\text{Min})/2$.',
                ar: '**مقاييس النزعة المركزية**: المتوسط $\\bar{x}$ يتأثر بالقيم الشاذة؛ **Trimmed Mean** يقص نسبة من الأطراف؛ **Median** مقاوم للقيم الشاذة؛ **Mode** الأكثر تكراراً؛ و **Mid-range** $= (\\text{Max}+\\text{Min})/2$.',
              },
            },
            {
              text: {
                en: '**Symmetric vs. Skewed**: Symmetric: $\\text{Mean} = \\text{Median} = \\text{Mode}$. Positively (Right) Skewed: $\\text{Mode} < \\text{Median} < \\text{Mean}$. Negatively (Left) Skewed: $\\text{Mean} < \\text{Median} < \\text{Mode}$.',
                ar: '**التوزيع المتماثل والملتوي**: المتماثل $\\text{Mean}=\\text{Median}=\\text{Mode}$؛ الالتواء اليميني الموجب $\\text{Mode}<\\text{Median}<\\text{Mean}$؛ والالتواء اليساري السالب $\\text{Mean}<\\text{Median}<\\text{Mode}$.',
              },
              examTag: 'on-exam',
              examSource: 'Lec 2 p.11',
            },
            {
              text: {
                en: '**Five-Number Summary & Boxplot**: $[\\text{Min}, Q_1, \\text{Median}, Q_3, \\text{Max}]$, where $\\text{IQR} = Q_3 - Q_1$ (middle $50\\%$). **Outliers** lie outside $[Q_1 - 1.5 \\times \\text{IQR},\\; Q_3 + 1.5 \\times \\text{IQR}]$.',
                ar: '**ملخص الأرقام الخمسة والـ Boxplot**: $[\\text{Min}, Q_1, \\text{Median}, Q_3, \\text{Max}]$، المدى الربيعي $\\text{IQR}=Q_3-Q_1$، والقيم الشاذة خارج $[Q_1 - 1.5 \\times \\text{IQR},\\; Q_3 + 1.5 \\times \\text{IQR}]$.',
              },
              examTag: 'repeated',
              examSource: 'Mid & Final 24/25 Q6',
            },
            {
              text: {
                en: '**Empirical Rule (68–95–99.7)**: For a normal distribution, $\\mu \\pm 1\\sigma \\approx 68\\%$, $\\mu \\pm 2\\sigma \\approx \\mathbf{95\\%}$ (**within two standard deviations**), and $\\mu \\pm 3\\sigma \\approx 99.7\\%$.',
                ar: '**القاعدة التجريبية (68–95–99.7)**: في التوزيع الطبيعي، تقع حوالي **95%** من البيانات ضمن انحرافين معياريين ($2\\sigma$) من المتوسط.',
              },
              examTag: 'repeated',
              examSource: 'Final 25/26 Q1',
            },
          ],
        },
        {
          type: 'image',
          src: '/assets/image_1794333468633_0.png',
          alt: {
            en: 'Symmetric vs Positively and Negatively Skewed Mean Median Mode Curves',
            ar: 'منحنيات التوزيع المتماثل والملتوي يميناً ويساراً',
          },
          caption: {
            en: 'Relationship between Mean, Median, and Mode in symmetric, positively skewed, and negatively skewed distributions.',
            ar: 'العلاقة بين المتوسط والوسيط والمنوال في التوزيعات المتماثلة والملتوية.',
          },
        },
        {
          type: 'image',
          src: '/assets/dm_boxplot_summary.png',
          alt: {
            en: 'Boxplot and Five-Number Summary Diagram',
            ar: 'رسم الـ Boxplot وملخص الأرقام الخمسة',
          },
          caption: {
            en: 'Boxplot geometry showing Q1, Median, Q3, IQR, whiskers, and outlier fences.',
            ar: 'تركيب الـ Boxplot وحدود القيم الشاذة $1.5 \\times \\text{IQR}$.',
          },
          examTag: 'repeated',
          examSource: 'Lec 2 p.13',
        },
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Proximity Measures: Minkowski, Cosine, Binary & Ordinal Similarity',
            ar: 'مقاييس القرب والمسافات: مينكوفسكي، جيب التمام، الثنائي والترتيبي (Ordinal)',
          },
        },
        {
          type: 'math',
          caption: {
            en: 'Minkowski ($q=1$ Manhattan, $q=2$ Euclidean, $q\\to\\infty$ Supremum), Cosine & Ordinal Normalized Rank',
            ar: 'قانون Minkowski و Cosine Similarity وتطبيع الرتب الترتيبية Ordinal',
          },
          examTag: 'repeated',
          examSource: 'Final 24/25 Q3–5, 25/26 Q3–6',
          isFormula: true,
          latex: String.raw`d(i, j) = \left(\sum_{k=1}^{p} |x_{ik} - x_{jk}|^q\right)^{1/q}, \qquad \cos(\mathbf{d}_1, \mathbf{d}_2) = \frac{\mathbf{d}_1 \cdot \mathbf{d}_2}{\|\mathbf{d}_1\|\,\|\mathbf{d}_2\|}, \qquad z_{if} = \frac{r_{if} - 1}{M_f - 1}`,
        },
        {
          type: 'callout',
          variant: 'repeated-exam',
          title: {
            en: 'Worked Exam Example: Ordinal Similarity (Final 2024/2025 Q5)',
            ar: 'مثال امتحانات محلول: تشابه السمات الترتيبية Ordinal (فاينال ٢٠٢٤/٢٠٢٥ س٥)',
          },
          body: {
            en: 'Range $= \\{\\text{fail}, \\text{pass}, \\text{good}, \\text{very good}, \\text{better}\\}$ ($M_f = 5$, ranks $1..5$). Given $S_1 = (\\text{Fail}, \\text{Good}, \\text{Better}) \\implies r_1 = (1,3,5) \\implies z_1 = (0, 0.5, 1)$ and $S_2 = (\\text{Good}, \\text{Better}, \\text{Good}) \\implies r_2 = (3,5,3) \\implies z_2 = (0.5, 1, 0.5)$. Then $d(S_1, S_2) = \\frac{|0-0.5| + |0.5-1| + |1-0.5|}{3} = \\frac{1.5}{3} = 0.5$, so $\\text{sim}(S_1, S_2) = 1 - 0.5 = \\mathbf{0.5}$.',
            ar: 'المجال يحوي $M_f=5$ درجات مرتبة من $1$ إلى $5$. للمتجه $S_1=(\\text{Fail}, \\text{Good}, \\text{Better})$ تكون القيم المطبعة $z_1=(0, 0.5, 1)$، وللمتجه $S_2=(\\text{Good}, \\text{Better}, \\text{Good})$ تكون $z_2=(0.5, 1, 0.5)$. متوسط المسافة $= \\frac{0.5+0.5+0.5}{3} = 0.5$، إذن التشابه $\\text{sim} = 1 - 0.5 = \\mathbf{0.5}$.',
          },
          examSource: 'Final 24/25 Q5',
          isExamQuestion: true,
        },
        {
          type: 'bullets',
          title: {
            en: 'High-Yield Proximity & Visualization Exam Keys',
            ar: 'نقاط مهمة في مقاييس القرب والتصور البصري',
          },
          items: [
            {
              text: {
                en: '**Supremum Distance**: Minkowski distance becomes Supremum when $h \\to \\infty$ ($q \\to \\infty$), and Euclidean when $h = 2$.',
                ar: '**مسافة Supremum**: تصبح Minkowski مسافة Supremum عند $h \\to \\infty$، ومسافة Euclidean عند $h = 2$.',
              },
              examTag: 'repeated',
              examSource: 'Final 24/25 Q3, 25/26 Q4',
            },
            {
              text: {
                en: '**Text Document Similarity**: **Cosine Similarity** is the most appropriate measure for comparing two text documents as term-frequency vectors.',
                ar: '**تشابه المستندات النصية**: مقياس **Cosine Similarity** هو الأنسب لمقارنة متجهات تكرار الكلمات في النصوص.',
              },
              examTag: 'repeated',
              examSource: 'Final 25/26 Q3',
            },
            {
              text: {
                en: '**Binary & Jaccard**: Symmetric distance $\\frac{r+s}{q+r+s+t}$, Asymmetric distance $\\frac{r+s}{q+r+s}$, **Jaccard Similarity** $= \\frac{q}{q+r+s} = 1 - d_{\\text{asym}}$.',
                ar: '**السمات الثنائية و Jaccard**: المسافة المتماثلة $\\frac{r+s}{q+r+s+t}$، غير المتماثلة $\\frac{r+s}{q+r+s}$، ومعامل **Jaccard** $= \\frac{q}{q+r+s}$.',
              },
              isFormula: true,
            },
            {
              text: {
                en: '**Pixel-Oriented Visualization**: Maps each of the $m$ dimensions of a record to a colored pixel in $m$ **separate windows** on the screen.',
                ar: '**التصور الموجه بالبكسل (Pixel-Oriented)**: يمثل كل بُعد من الأبعاد الـ $m$ كلون بكسل في $m$ **نوافذ منفصلة** على الشاشة.',
              },
              examTag: 'repeated',
              examSource: 'Final 25/26 Q2',
            },
            {
              text: {
                en: '**Other Visualization Families**: Geometric Projection (**Parallel Coordinates**, Scatter Matrix, Landscapes), Icon-Based (**Chernoff Faces** up to 18 dims, Stick Figures), Hierarchical (**Tree-Maps**, **Cone Trees**, Dimensional Stacking, InfoCube).',
                ar: '**بقية طرق التصور**: الإسقاط الهندسي (`Parallel Coordinates`)، الأيقونات (`Chernoff Faces` حتى ١٨ بُعداً)، والتسلسلي الهرمي (`Tree-Maps`, `Cone Trees`).',
              },
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SECTION 3: LECTURE 3 — DATA PREPROCESSING
    // =========================================================================
    {
      id: 'dm-lec-3',
      numberLabel: { en: 'Lecture 3', ar: 'المحاضرة ٣' },
      title: {
        en: 'Data Preprocessing: Cleaning, Integration, Reduction & Transformation',
        ar: 'المعالجة المسبقة للبيانات: التنظيف، الدمج، التقليل والتحويل',
      },
      subtitle: {
        en: '6 quality measures, noise vs outliers, aggregation & preprocessing traps, Chi-square, Pearson r, DWT, PCA & normalization.',
        ar: 'مقاييس الجودة الستة، الفرق بين Noise و Outliers، أفخاخ التجميع، Chi-Square، معامل بيرسون، DWT، PCA والتطبيع.',
      },
      sectionType: 'lecture',
      estimatedReadMinutes: 12,
      blocks: [
        {
          type: 'bullets',
          title: {
            en: 'Data Quality, Noise vs. Outliers & Preprocessing Traps',
            ar: 'جودة البيانات، الضوضاء مقابل القيم الشاذة، وأفخاخ الامتحان',
          },
          items: [
            {
              text: {
                en: '**6 Data Quality Measures**: **Accuracy, Completeness, Consistency, Timeliness, Believability, Interpretability**.',
                ar: '**مقاييس جودة البيانات الستة**: الدقة، الاكتمال، الاتساق، الحداثة، الموثوقية، وقابلية التفسير.',
              },
            },
            {
              text: {
                en: '**Noise Definition**: **An invalid signal overlapping valid data** (random error/variance). Contrast with **Outliers**: data objects considerably different from most other objects.',
                ar: '**تعريف الضوضاء (Noise)**: إشارة غير صالحة تتداخل مع البيانات الصحيحة (**invalid signal overlapping valid data**)، بينما **Outliers** كائنات تختلف بوضوح عن معظم البيانات.',
              },
              examTag: 'repeated',
              examSource: 'Final 24/25 Q19, Q29; 25/26 Q13',
            },
            {
              text: {
                en: '**Data Cleaning Techniques**: Missing values (ignore tuple, manual, global constant, attribute mean/median, same-class mean, Bayesian/tree most probable value); Noisy data (**Binning**: bin means, bin medians, bin boundaries; Regression; Clustering).',
                ar: '**تنظيف البيانات**: القيم المفقودة (الحذف، ثابت عام، المتوسط العام أو متوسط نفس الفئة، القيمة الأكثر احتمالاً)؛ تنعيم الضوضاء بالتقسيم (`Binning` بالمتوسط/الوسيط/الحدود) والانحدار والتجميع.',
              },
            },
          ],
        },
        {
          type: 'callout',
          variant: 'exam-trap',
          title: {
            en: 'Repeated Exam Traps: Aggregation & NOT a Preprocessing Step',
            ar: 'أفخاخ متكررة في المعالجة المسبقة (Aggregation & Discriminization)',
          },
          body: {
            en: '1) **Discriminization / Discrimination** is **NOT** a process in Data Preprocessing! (Feature creation, Sampling, Aggregation ARE preprocessing steps). 2) **Aggregation** combines two or more attributes/objects into one; its purposes are More "stable" data, Change of scale, and Data Reduction — **EXCEPT: Remove noise** (smoothing removes noise, NOT aggregation!).',
            ar: '١) **Discriminization / Discrimination** ليست خطوة في المعالجة المسبقة! ٢) **Aggregation** تدمج سمتين أو أكثر وتُستخدم لاستقرار البيانات وتغيير المقياس وتقليل الحجم، **ما عدا إزالة الضوضاء (`Remove noise`)**!',
          },
          examSource: 'Final 24/25 Q30–31, 25/26 Q20–22',
          isExamQuestion: true,
        },
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Data Integration & Correlation Analysis',
            ar: 'دمج البيانات وتحليل الارتباط والتكرار',
          },
        },
        {
          type: 'math',
          caption: {
            en: 'Chi-Square (Nominal), Pearson Correlation r & Covariance (Numeric)',
            ar: 'اختبار مربع كاي (للاسمية)، ومعامل ارتباط بيرسون والتباين (للرقمية)',
          },
          isFormula: true,
          latex: String.raw`\chi^2 = \sum \frac{(O_{ij} - E_{ij})^2}{E_{ij}}, \qquad r_{A,B} = \frac{\sum (a_i - \bar{A})(b_i - \bar{B})}{(n-1)s_A s_B}, \qquad \text{Cov}(A,B) = \frac{1}{n}\sum (a_i - \bar{A})(b_i - \bar{B})`,
        },
        {
          type: 'image',
          src: '/assets/dm_correlation_plots.png',
          alt: {
            en: 'Visually Evaluating Correlation Plots from r = -1 to +1',
            ar: 'تقييم الارتباط بصرياً من r=-1 إلى r=+1',
          },
          caption: {
            en: 'Scatter plots showing negative ($r < 0$), zero ($r = 0$), and positive ($r > 0$) correlations. Remember: correlation does NOT imply causation!',
            ar: 'أشكال الارتباط السالب والصفر والموجب. تذكّر: الارتباط لا يعني السببية!',
          },
        },
        {
          type: 'callout',
          variant: 'exam-trap',
          title: {
            en: 'Exam Quirk: Stock Correlation (2,15), (3,18), (5,10), (4,11), (6,14)',
            ar: 'ملاحظة امتحانية خاصة بسؤال الأسهم A و B',
          },
          body: {
            en: 'Empirical covariance calculation gives $\\sum(A_i - \\bar{A})(B_i - \\bar{B}) = -10.0 < 0$ (negative covariance). Although the original textbook phrasing says stocks affected by the same positive trends "rise together", **Dr. Osama exam answer keys (Final 24/25 Q40 & Final 25/26 Q28) circle B. fall together** due to the negative covariance! Know both the $-10$ proof and the circled key.',
            ar: 'الحساب الرياضي يعطي $\\sum(A_i-\\bar{A})(B_i-\\bar{B}) = -10.0$ (ارتباط سالب). ورغم صيغة الكتاب الأصلية (`rise together`)، فإن نموذج إجابة الامتحانات (`Final 24/25 Q40` و `25/26 Q28`) يختار **B. fall together** بناءً على الإشارة السالبة!',
          },
          examSource: 'Final 24/25 Q40, 25/26 Q28',
          isExamQuestion: true,
        },
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Data Reduction: DWT, PCA & Sampling',
            ar: 'تقليل البيانات: الموجات (DWT)، الـ PCA والعينات',
          },
        },
        {
          type: 'bullets',
          items: [
            {
              text: {
                en: '**Discrete Wavelet Transform (DWT)**: Linear signal processing decomposing signals into averages & detail coefficients with $O(N)$ complexity; preserves relative distances. Exam $S=[2,1,4,4] \\implies \\\mathbf{[2.75, -1.25, 0.5, 0.0]}$.',
                ar: '**تحويل المويجات المتقطع (DWT)**: خوارزمية خطية بتعقيد $O(N)$ تحفظ المسافات النسبية. مسألة الامتحان $S=[2,1,4,4] \\implies \\\mathbf{[2.75, -1.25, 0.5, 0.0]}$.',
              },
              examTag: 'repeated',
              examSource: 'Final 24/25 Q39, 25/26 Q29',
            },
            {
              text: {
                en: '**Principal Component Analysis (PCA)**: Searches for $k$ orthogonal eigenvectors capturing maximum variance; works strictly on **numeric data only**.',
                ar: '**تحليل المكونات الرئيسية (PCA)**: تقنية تقليل أبعاد تبحث عن متجهات متعامدة وتعمل على **البيانات الرقمية فقط (`numeric data only`)**.',
              },
              examTag: 'repeated',
              examSource: 'Final 24/25 Q2',
            },
            {
              text: {
                en: '**Sampling Types**: Main technique for Data Selection. **SRSWR** (with replacement): equal probability of selecting any particular item. **Stratified Sampling**: split data into partitions (strata) and sample proportionally — essential for **skewed data**.',
                ar: '**أنواع العينات (Sampling)**: التقنية الأساسية لاختيار البيانات. العشوائية البسيطة تعطي احتمالاً متساوياً، بينما **Stratified Sampling** تقسّم البيانات لطبقات وتُسحب منها عشوائياً وهي الأفضل للبيانات الملتوية (**skewed data**).',
              },
              examTag: 'repeated',
              examSource: 'Final 24/25 Q32–34, 25/26 Q23–25',
            },
          ],
        },
        {
          type: 'image',
          src: '/assets/dm_haar_wavelet.png',
          alt: {
            en: 'Haar Wavelet Decomposition Error Tree',
            ar: 'شجرة تحليل مويجات هار (Haar Wavelet)',
          },
          caption: {
            en: 'Haar Wavelet Decomposition tree illustrating pairwise averages and detail coefficients across resolution levels.',
            ar: 'مخطط شجرة Haar Wavelet لحساب المتوسطات ومعاملات التفاصيل عبر المستويات.',
          },
        },
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Data Transformation, Normalization & Discretization',
            ar: 'تحويل البيانات والتطبيع والتقسيم إلى فئات (Discretization)',
          },
        },
        {
          type: 'math',
          caption: {
            en: 'Min-Max Normalization, Z-Score (Negative = Below Mean) & Decimal Scaling',
            ar: 'قوانين التطبيع: Min-Max و Z-Score (السالب = أقل من المتوسط) و Decimal Scaling',
          },
          examTag: 'repeated',
          examSource: 'Final 25/26 Q5, Q7',
          isFormula: true,
          latex: String.raw`v' = \frac{v - \min_A}{\max_A - \min_A}(\text{new\_max}_A - \text{new\_min}_A) + \text{new\_min}_A, \qquad z = \frac{v - \bar{A}}{\sigma_A}, \qquad v' = \frac{v}{10^j}`,
        },
        {
          type: 'image',
          src: '/assets/dm_binning_discretization.png',
          alt: {
            en: 'Binning vs K-Means Discretization Comparison',
            ar: 'مقارنة التقسيم بالـ Binning مقابل K-Means Discretization',
          },
          caption: {
            en: 'Comparison of equal-width, equal-frequency (equi-depth) binning, and K-Means clustering discretization.',
            ar: 'مقارنة بين طرق التقسيم المتساوي العرض والمتساوي التكرار والـ K-Means.',
          },
        },
      ],
    },

    // =========================================================================
    // SECTION 4: LECTURE 6 — FREQUENT PATTERNS, APRIORI & FP-GROWTH
    // =========================================================================
    {
      id: 'dm-lec-6',
      numberLabel: { en: 'Lecture 6', ar: 'المحاضرة ٦' },
      title: {
        en: 'Frequent Patterns, Association Rules, Apriori & FP-Growth',
        ar: 'الأنماط المتكررة، قواعد الارتباط، خوارزمية Apriori و FP-Growth',
      },
      subtitle: {
        en: 'Support & Confidence, Closed vs Maximal (ABCE), Downward Closure, candidate pruning, and FP-Tree mining.',
        ar: 'الدعم والثقة، المجموعات المغلقة والقصوى، مبدأ Apriori للتقليم، وشجرة FP-Tree بدون توليد مرشحين.',
      },
      sectionType: 'lecture',
      estimatedReadMinutes: 11,
      blocks: [
        {
          type: 'bullets',
          title: {
            en: 'Core Definitions & Exam Printing Quirk',
            ar: 'التعريفات الأساسية وملاحظة طباعة قانون الثقة في الامتحان',
          },
          items: [
            {
              text: {
                en: '**Itemset**: A collection of one or more items. **Support Count**: Frequency of occurrence of an itemset. **Frequent Itemset**: Support $\\ge$ minimum support threshold (`min_sup`).',
                ar: '**Itemset**: مجموعة عنصر أو أكثر. **Support Count**: تكرار ظهور المجموعة. **Frequent Itemset**: مجموعة دعمها أكبر من أو يساوي الحد الأدنى (`min_sup`).',
              },
              examTag: 'repeated',
              examSource: 'Final 24/25 Q7–9, 25/26 Q38–40',
            },
            {
              text: {
                en: '**Support & Confidence**: $\\text{Support}(X) = \\frac{\\text{count}(X)}{|D|}$. $\\text{Confidence}(X \\Rightarrow Y) = \\frac{\\text{Support}(X \\cup Y)}{\\text{Support}(X)}$. Note: Final 24/25 Q11 printed option A as `Support(X ∩ Y) / Support(X)` — select that option!',
                ar: '**الدعم والثقة**: $\\text{Support}(X) = \\frac{\\text{count}(X)}{|D|}$. في `Final 24/25 Q11` طُبع الاختيار الصحيح بصيغة `Support(X ∩ Y) / Support(X)` فاختره!',
              },
              examTag: 'repeated',
              examSource: 'Final 24/25 Q11, Q55',
              isFormula: true,
            },
            {
              text: {
                en: '**Interesting / Strong Rule & Market Basket**: A rule is interesting only if it satisfies **both** `min_support` and `min_confidence`. Direct application: **Market Basket Analysis** (e.g., `Beer => Diaper`, support $60\\%$, confidence $100\\%$).',
                ar: '**القاعدة القوية وتحليل السلة**: القاعدة المثيرة للاهتمام تحقق **كلاً من** `min_support` و `min_confidence`. التطبيق المباشر هو **Market Basket Analysis** (مثال `Beer => Diaper`).',
              },
              examTag: 'repeated',
              examSource: 'Final 24/25 Q56–57',
            },
            {
              text: {
                en: '**Reducing `min_support`**: Lowering `min_support` means **some itemsets will add to the current set of frequent itemsets**.',
                ar: '**تأثير تقليل `min_support`**: يؤدي إلى إضافة مجموعات جديدة لقائمة الأنماط المتكررة (`add to the current set`).',
              },
              examTag: 'on-exam',
              examSource: 'Final 24/25 Q13',
            },
          ],
        },
        {
          type: 'callout',
          variant: 'on-exam',
          title: {
            en: 'Closed (Lossless) vs. Maximal (Lossy) — Slide ABCE Example (min_sup = 50% = 3)',
            ar: 'المجموعات المغلقة (Lossless) مقابل القصوى (Lossy) — مثال المحاضرة ABCE',
          },
          body: {
            en: 'Given 6 transactions (`1:ABCE, 2:ACDE, 3:BCE, 4:ACDE, 5:CDE, 6:ADE`): **Closed** has NO immediate proper superset with the **same support** (e.g., $\\{E\\}:6, \\{A,E\\}:4, \\{C,E\\}:5, \\{D,E\\}:4$). **Maximal** is frequent and has NO frequent superset: $\\{A,C,E\\}:3,\\; \\{A,D,E\\}:3,\\; \\{C,D,E\\}:3$. Every maximal is closed, NOT vice versa!',
            ar: 'في مثال الـ ٦ معاملات (`min_sup=3`): **Closed** لا يوجد لها مجموعة شاملة بنفس التكرار (مثل $\\{E\\}:6, \\{A,E\\}:4$) وهي ضغط بدون فقدان (**lossless**). أما **Maximal** فلا يوجد فوقها أي مجموعة متكررة وهي $\\{A,C,E\\}, \\{A,D,E\\}, \\{C,D,E\\}$ وتُعتبر ضغطاً بفقدان (**lossy**).',
          },
          examSource: 'Lec 6 p.9',
        },
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Apriori vs. FP-Growth Algorithms',
            ar: 'خوارزمية Apriori مقابل خوارزمية FP-Growth',
          },
        },
        {
          type: 'image',
          src: '/assets/dm_apriori_flow.png',
          alt: {
            en: 'Apriori Candidate Generation and Pruning Flow',
            ar: 'مخطط خطوات Apriori لتوليد المرشحين والتقليم',
          },
          caption: {
            en: 'Apriori level-wise BFS flow: scan DB to find $L_k$, self-join $L_k \\bowtie L_k$ to build $C_{k+1}$, prune infrequent subsets.',
            ar: 'مسار Apriori بالبحث العرضي (BFS): مسح القاعدة، الدمج الذاتي، ثم تقليم المجموعات غير المتكررة.',
          },
        },
        {
          type: 'bullets',
          items: [
            {
              text: {
                en: '**Apriori Downward Closure & Candidate Rule**: If an itemset is infrequent, all its supersets are infrequent and pruned. Also: **A frequent itemset must be a candidate itemset**.',
                ar: '**قاعدة Apriori للتقليم**: أي مجموعة فرعية من مجموعة متكررة يجب أن تكون متكررة (والعكس للتقليم). وقاعدة الامتحان: **A frequent itemset must be a candidate itemset**.',
              },
              examTag: 'repeated',
              examSource: 'Final 24/25 Q58',
            },
            {
              text: {
                en: '**Self-Joining & Pruning (`abcd` Example)**: $L_3 = \\{abc, abd, acd, ace, bcd\\} \\xrightarrow{\\text{join}} \\{abcd, acde\\} \\xrightarrow{\\text{prune } acde \\text{ since } ade \\notin L_3} C_4 = \\{abcd\\}$.',
                ar: '**الدمج الذاتي والتقليم**: من $L_3$ ينتج `abcd` و `acde`؛ ثم يُحذف `acde` لأن مجموعته الفرعية `ade` ليست في $L_3$، فيتبقى $C_4 = \\{abcd\\}$.',
              },
            },
            {
              text: {
                en: '**FP-Growth Algorithm**: Mines all frequent patterns **by constructing a FP tree** (F-list sorted descending, Header Table, Conditional Pattern Bases, Conditional FP-Trees) using DFS and only **2 DB scans** — zero candidate generation!',
                ar: '**خوارزمية FP-Growth**: تستخرج الأنماط المتكررة ببناء شجرة **FP-Tree** (`by constructing a FP tree`) في مسحتين فقط للقاعدة بدون توليد مرشحين (`Conditional Pattern Bases` ثم `Conditional FP-Trees`).',
              },
              examTag: 'repeated',
              examSource: 'Final 24/25 Q10 & Q2',
            },
          ],
        },
        {
          type: 'image',
          src: '/assets/dm_fp_tree.png',
          alt: {
            en: 'FP-Tree and Header Table Construction',
            ar: 'بناء شجرة FP-Tree وجدول Header Table',
          },
          caption: {
            en: 'FP-Tree construction using descending F-list (`f-c-a-b-m-p`) and Header Table node links.',
            ar: 'شجرة FP-Tree المبنية بترتيب F-list التنازلي مع روابط جدول الرأس (Header Table).',
          },
        },
      ],
    },

    // =========================================================================
    // SECTION 5: LECTURE 7 — CLUSTER ANALYSIS
    // =========================================================================
    {
      id: 'dm-lec-7',
      numberLabel: { en: 'Lecture 7', ar: 'المحاضرة ٧' },
      title: {
        en: 'Cluster Analysis: K-Means & Hierarchical Clustering',
        ar: 'تحليل التجميع (Clustering): خوارزمية K-Means والتجميع الهرمي',
      },
      subtitle: {
        en: 'Taxonomy, top 4 algorithms, K-Means vector quantization & convergence, S.C. Johnson (1967) linkage & dendrogram cuts.',
        ar: 'تصنيف الخوارزميات، K-Means كـ vector quantization وشرط التوقف، التجميع الهرمي لـ Johnson وقطع الـ Dendrogram.',
      },
      sectionType: 'lecture',
      estimatedReadMinutes: 11,
      blocks: [
        {
          type: 'bullets',
          title: {
            en: 'Clustering Fundamentals, Taxonomy & Exam Facts',
            ar: 'أساسيات التجميع وتصنيف الخوارزميات وحقائق الامتحان',
          },
          items: [
            {
              text: {
                en: '**Unsupervised Learning**: Finding abstracted patterns (or structures) in **unlabeled data**. Minimum number of variables/features required for clustering = **1**.',
                ar: '**التعلم غير الخاضع للإشراف (Unsupervised)**: إيجاد أنماط في بيانات **بدون تصنيفات (`unlabeled data`)**. والحد الأدنى لعدد المتغيرات المطلوبة للتجميع هو **1**.',
              },
              examTag: 'repeated',
              examSource: 'Final 24/25 Q41, Q51; 25/26 Q31, Q36',
            },
            {
              text: {
                en: '**Good Clustering Quality**: Produces **high intra-class similarity and low inter-class similarity**.',
                ar: '**جودة التجميع الجيد**: تشابه عالٍ داخل نفس المجموعة (`high intra-class`) وتشابه منخفض بين المجموعات المختلفة (`low inter-class`).',
              },
              examTag: 'repeated',
              examSource: 'Final 24/25 Q60',
            },
            {
              text: {
                en: '**4-Category Taxonomy & Top 4 Algorithms**: Categories: **Exclusive, Overlapping, Hierarchical, Probabilistic**. Top 4 algorithms: **K-means, Fuzzy C-means, Hierarchical clustering, Mixture of Gaussians**.',
                ar: '**التصنيف الرباعي وأشهر ٤ خوارزميات**: التصنيف (`Exclusive, Overlapping, Hierarchical, Probabilistic`)؛ وأشهر الخوارزميات (`K-means, Fuzzy C-means, Hierarchical, Mixture of Gaussians`).',
              },
            },
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'K-Means Clustering Algorithm',
            ar: 'خوارزمية K-Means للتجميع بالتجزئة',
          },
        },
        {
          type: 'image',
          src: '/assets/dm_kmeans_flowchart.png',
          alt: {
            en: 'K-Means Algorithm Flowchart',
            ar: 'مخطط خطوات خوارزمية K-Means',
          },
          caption: {
            en: 'Iterative K-Means loop: initialize $K$ centroids, assign points via distance matrix, recompute means until $G^i = G^{i+1}$.',
            ar: 'حلقة K-Means التكرارية: تهيئة المراكز، التعيين حسب المسافة، تحديث المتوسطات حتى ثبات المجموعات $G^i = G^{i+1}$.',
          },
        },
        {
          type: 'callout',
          variant: 'exam-trap',
          title: {
            en: 'K-Means Exam Key & Nearest-Neighbor Trap (Final 24/25 Q42)',
            ar: 'مفتاح وفخ K-Means في الامتحان (فاينال ٢٠٢٤/٢٠٢٥ س٤٢)',
          },
          body: {
            en: 'True facts: (1) Partitions $n$ observations into $k$ clusters; (2) Can be defined as a **method of vector quantization**; (3) Stops when $G^i = G^{i+1}$ (no objects move groups); (4) Sensitive to initial seeds and outliers; Complexity $O(n\\cdot K\\cdot I\\cdot d)$. **INCORRECT statement trap**: **"The nearest neighbor is the same as the K-means"**!',
            ar: 'الحقائق الصحيحة: تقسم $n$ نقطة إلى $k$ مجموعات، وتُعرف كطريقة **vector quantization**، وتتوقف عند ثبات المجموعات $G^i = G^{i+1}$. أما الجملة **الخاطئة** في الامتحان فهي: **The nearest neighbor is the same as the K-means**!',
          },
          examSource: 'Final 24/25 Q42',
          isExamQuestion: true,
        },
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Hierarchical Clustering (S.C. Johnson 1967) & Linkage Criteria',
            ar: 'التجميع الهرمي (S.C. Johnson 1967) ومعايير الربط',
          },
        },
        {
          type: 'bullets',
          items: [
            {
              text: {
                en: '**Merging Approach & Exploration**: Hierarchical clustering uses the **merging approach** (Agglomerative) and **can primarily be used for the aim of exploration**.',
                ar: '**منهج الدمج والاستكشاف**: يستخدم التجميع الهرمي منهج الدمج (**merging approach**)، ويُستخدم أساساً لغرض الاستكشاف (**aim of exploration**).',
              },
              examTag: 'repeated',
              examSource: 'Final 24/25 Q40, Q43; 25/26 Q30',
            },
            {
              text: {
                en: '**S.C. Johnson (1967) 4-Step Process**: (1) Start with $N$ single-item clusters ($N\\times N$ distance matrix); (2) Merge closest pair; (3) Recompute distances using Single ($\\min$), Complete ($\\max$ / diameter), or Average linkage; (4) Repeat until 1 cluster of size $N$.',
                ar: '**خطوات S.C. Johnson (1967)**: البداية بـ $N$ مجموعات مفردة، دمج أقرب زوجين، تحديث مصفوفة المسافات (بأقل مسافة `Single-link` أو أكبر مسافة `Complete-link` أو المتوسط)، والتكرار حتى تتبقى مجموعة واحدة.',
              },
            },
            {
              text: {
                en: '**Slide** $6\\times 6 \\to 2\\times 2$ **Merge Sequence**: Items $\\{A,B,C,D,E,F\\}$ merge in order: $(D,F)$ at $0.50$ $\\to (A,B)$ at $0.71$ $\\to ((D,F),E)$ at $1.00$ $\\to (((D,F),E),C)$ at $1.41$ $\\to$ root at $2.50$.',
                ar: '**تسلسل دمج مصفوفة المحاضرة (**$6\\times 6$**)**: يُدمج $(D,F)$ عند $0.50$، ثم $(A,B)$ عند $0.71$، ثم $E$ عند $1.00$، ثم $C$ عند $1.41$، ثم الكل عند $2.50$.',
              },
              examTag: 'repeated',
              examSource: 'Problem #12',
            },
          ],
        },
        {
          type: 'image',
          src: '/assets/dm_dendrogram_contours.png',
          alt: {
            en: 'Single-Linkage Dendrogram and XY Cluster Contours',
            ar: 'مخطط الـ Dendrogram وخطوط كنتور المجموعات في المستوى XY',
          },
          caption: {
            en: 'Final single-linkage dendrogram `(((D,F),E),C), (A,B)` and nested XY cluster contours. Cutting horizontally at height $y$ counts intersected vertical branches.',
            ar: 'الـ Dendrogram النهائي وخريطة الكنتور؛ عدد المجموعات عند القطع الأفقي يساوي عدد الفروع الرأسية المقطوعة.',
          },
        },
      ],
    },

    // =========================================================================
    // SECTION 6: LECTURE 8 — CLASSIFICATION: DECISION TREES & BAYES
    // =========================================================================
    {
      id: 'dm-lec-8',
      numberLabel: { en: 'Lecture 8', ar: 'المحاضرة ٨' },
      title: {
        en: 'Classification: Decision Tree Induction & Bayes Classification',
        ar: 'التصنيف (Classification): أشجار القرار ومُصنِّف بايز (Naïve Bayes)',
      },
      subtitle: {
        en: 'Supervised learning, Hunt greedy tree, Binary Entropy H(X), ID3/C4.5/CART, Total Probability, Bayes Theorem & worked Naïve Bayes.',
        ar: 'التعلم الخاضع للإشراف، أشجار القرار ومنحنى الإنتروبي، معايير ID3 و C4.5 و CART، نظرية بايز الكاملة، ومثال Naïve Bayes المحلول.',
      },
      sectionType: 'lecture',
      estimatedReadMinutes: 14,
      blocks: [
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Part A: Decision Tree Induction & Splitting Criteria',
            ar: 'الجزء الأول: بناء أشجار القرار ومعايير التقسيم',
          },
        },
        {
          type: 'bullets',
          items: [
            {
              text: {
                en: '**Two-Step Classification**: (1) **Model Construction** on labeled training set (e.g., `Rank, Years -> Tenured: yes/no`); (2) **Model Usage** evaluating accuracy on an independent test set (or validation set for model selection) before predicting unseen tuples.',
                ar: '**عملية التصنيف من خطوتين**: (١) بناء النموذج على بيانات التدريب المصنفة (مثل مثال `Tenured`)؛ (٢) تقييم الدقة على بيانات اختبار مستقلة ثم تصنيف البيانات الجديدة.',
              },
            },
            {
              text: {
                en: '**Hunt Greedy Algorithm**: Top-down recursive divide-and-conquer; stops when all tuples belong to the same class, no attributes remain (majority vote), or no samples are left.',
                ar: '**خوارزمية Hunt الجشعة**: تقسيم تنازلي متكرر يتوقف عندما تتطابق الفئة، أو تنفد السمات (تصويت الأغلبية)، أو تفرغ العينة.',
              },
            },
            {
              text: {
                en: '**Binary Entropy Curve** $H(X)$: For $m=2$ classes, $H(p) = -p\\log_2(p) - (1-p)\\log_2(1-p)$. Minimum $0$ when pure ($p=0$ or $1$); peaks at $1.0\\text{ bit}$ when $p = 0.5$.',
                ar: '**منحنى الإنتروبي الثنائي** $H(X)$: يساوي صفراً عند النقاء التام، ويصل لقمته $1.0\\text{ bit}$ عند التساوي التام $p=0.5$.',
              },
              examTag: 'repeated',
              examSource: 'Lec 8 p.11, Problem #13',
            },
          ],
        },
        {
          type: 'image',
          src: '/assets/dm_decision_tree.png',
          alt: {
            en: 'Decision Tree buys_computer and 14-Tuple Training Dataset',
            ar: 'شجرة القرار لمثال buys_computer وجدول الـ ١٤ صفاً',
          },
          caption: {
            en: 'Resulting ID3 decision tree for the 14-tuple `buys_computer` dataset (`age` at root, then `student` and `credit_rating`).',
            ar: 'شجرة القرار الناتجة لجدول `buys_computer` (١٤ صفاً) باختيار `age` كجذر الشجرة.',
          },
        },
        {
          type: 'image',
          src: '/assets/dm_binary_entropy.png',
          alt: {
            en: 'Binary Entropy Curve H(X) peaking at 1.0 when p=0.5',
            ar: 'منحنى الإنتروبي الثنائي H(X) وقمته 1.0 عند p=0.5',
          },
          caption: {
            en: 'Binary entropy $H(X)$ reaches its maximum of $1.0$ bit at $p = 0.5$ and drops to $0$ at pure states.',
            ar: 'منحنى الإنتروبي الثنائي يبلغ أقصى قيمة $1.0$ عند $p=0.5$ وينخفض إلى $0$ عند النقاء.',
          },
        },
        {
          type: 'math',
          caption: {
            en: 'Information Gain (ID3), Gain Ratio (C4.5) & Gini Index (CART)',
            ar: 'مقاييس اختيار السمة: Information Gain (ID3) و Gain Ratio (C4.5) و Gini Index (CART)',
          },
          examTag: 'repeated',
          examSource: 'Lec 8 p.12–14',
          isFormula: true,
          latex: String.raw`\text{Info}(D) = -\sum_{i=1}^{m} p_i \log_2(p_i), \qquad \text{Gain}(A) = \text{Info}(D) - \sum_{j=1}^{v}\frac{|D_j|}{|D|}\text{Info}(D_j), \qquad \text{GainRatio}(A) = \frac{\text{Gain}(A)}{\text{SplitInfo}_A(D)}, \qquad \text{Gini}(D) = 1 - \sum_{i=1}^{m} p_i^2`,
        },
        {
          type: 'callout',
          variant: 'tip',
          title: {
            en: '14-Tuple `buys_computer` ID3 Root Selection & Pruning',
            ar: 'حساب جذر الشجرة لـ buys_computer (١٤ صفاً) وتقليم الشجرة',
          },
          body: {
            en: 'With $9$ `yes` and $5$ `no`: $\\text{Info}(D) = I(9,5) = 0.940$. Splitting on `age` gives $\\text{Info}_{\\text{age}}(D) = \\frac{5}{14}(0.971) + \\frac{4}{14}(0) + \\frac{5}{14}(0.971) = 0.694$, so $\\text{Gain}(\\text{age}) = 0.246$ (beats `student` $0.151$, `credit_rating` $0.048$, `income` $0.029$). On branch `age <= 30` ($2$ yes, $3$ no, $\\text{Info}=0.97$), `student` wins with $\\text{Gain}=0.97$. **Pre-pruning** halts early; **Post-pruning** removes subtrees bottom-up.',
            ar: 'لـ $9$ نعم و $5$ لا: $\\text{Info}(D)=0.940$، ويكون $\\text{Gain}(\\text{age})=0.246$ وهو الأعلى فيُختار `age` كجذر. وعلى فرع `age <= 30` تفوز سمة `student` بربح $0.97$. التقليم نوعان: **Pre-pruning** (إيقاف مبكر) و **Post-pruning** (قص فروع من الأسفل للأعلى).',
          },
        },
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Part B: Bayes Classification Methods & Naïve Bayes Classifier',
            ar: 'الجزء الثاني: التصنيف البايزي (Bayes Theorem) ومُصنِّف Naïve Bayes',
          },
          examTag: 'on-exam',
          examSource: 'Lec 8 p.15–26',
        },
        {
          type: 'bullets',
          title: {
            en: 'Why Bayesian Classification?',
            ar: 'لماذا نستخدم التصنيف البايزي؟',
          },
          items: [
            {
              text: {
                en: '**Statistical & Incremental**: Predicts class membership probabilities; each training example incrementally updates hypothesis probabilities.',
                ar: '**إحصائي وتراكمي**: يتنبأ باحتمالات الانتماء للفئات، وكل مثال تدريبي يحدّث الاحتمالات تدريجياً.',
              },
            },
            {
              text: {
                en: '**High Performance & Theoretical Standard**: Naïve Bayes rivals decision trees and neural networks, and provides the optimal decision benchmark.',
                ar: '**أداء قوي ومعيار نظري**: ينافس أشجار القرار والشبكات العصبية ويمثل المعيار الأمثل لاتخاذ القرار.',
              },
            },
          ],
        },
        {
          type: 'math',
          caption: {
            en: 'Total Probability Theorem, Bayes Theorem, Naïve Bayes Product & Continuous Gaussian PDF',
            ar: 'قانون الاحتمال الكلي، نظرية بايز، استقلالية Naïve Bayes، وتوزيع جاوس للمتغيرات المستمرة',
          },
          isFormula: true,
          latex: String.raw`P(B) = \sum_{i=1}^{M} P(B \mid A_i) P(A_i), \qquad P(H \mid X) = \frac{P(X \mid H) P(H)}{P(X)}, \qquad P(X \mid C_i) = \prod_{k=1}^{n} P(x_k \mid C_i), \qquad g(x, \mu, \sigma) = \frac{1}{\sqrt{2\pi}\,\sigma} e^{-\frac{(x-\mu)^2}{2\sigma^2}}`,
        },
        {
          type: 'bullets',
          title: {
            en: 'Bayes Terminology & MAP Rule',
            ar: 'مصطلحات نظرية بايز وقاعدة MAP',
          },
          items: [
            {
              text: {
                en: '$P(H \\mid X)$ **(Posterior)** $= \\frac{\\text{Likelihood } P(X \\mid H) \\times \\text{Prior } P(H)}{\\text{Evidence } P(X)}$.',
                ar: '**الاحتمال البعدي** $P(H \\mid X)$ $= \\frac{\\text{Likelihood } P(X \\mid H) \\times \\text{Prior } P(H)}{\\text{Evidence } P(X)}$.',
              },
            },
            {
              text: {
                en: '**MAP (Maximum A Posteriori) Rule**: Predict class $C_i$ with the highest $P(C_i \\mid X)$. Since $P(X)$ is constant across all classes, simply maximize $P(X \\mid C_i) P(C_i)$.',
                ar: '**قاعدة MAP**: نصنّف العينة للفئة $C_i$ صاحبة أكبر احتمال بعدي، وبما أن المقام $P(X)$ ثابت للجميع نكتفي بتعظيم $P(X \\mid C_i) P(C_i)$.',
              },
            },
            {
              text: {
                en: '**Naïve Assumption**: Assumes attributes are **conditionally independent** given the class label (`no dependence relation between attributes`). Categorical $P(x_k \\mid C_i) = \\frac{\\text{count}(A_k = x_k, C_i)}{|C_i, D|}$; Continuous uses Gaussian $g(x_k, \\mu_{C_i}, \\sigma_{C_i})$.',
                ar: '**افتراض Naïve Bayes**: يفترض استقلال السمات شرطياً داخل الفئة الواحدة؛ للسمات الفئوية نعد التكرار النسبي، وللمستمرة نستخدم التوزيع الطبيعي لجاوس $g(x_k, \\mu_{C_i}, \\sigma_{C_i})$.',
              },
            },
          ],
        },
        {
          type: 'callout',
          variant: 'on-exam',
          title: {
            en: 'Worked Example 23: Binary Communication Channel (Lec 8 p.18–19)',
            ar: 'مثال ٢٣ المحلول: قناة الاتصال الثنائية (محاضرة ٨ ص١٨–١٩)',
          },
          body: {
            en: 'Signals $0,1$ transmitted: $P(A)=0.4$ (1 sent), $P(A^c)=0.6$ (0 sent). Channel accuracy: $P(B \\mid A)=0.95$ ($P(B^c \\mid A)=0.05$) and $P(B^c \\mid A^c)=0.90$ ($P(B \\mid A^c)=0.10$). **(a) Prob. 1 is received**: $P(B) = P(B\\mid A)P(A) + P(B\\mid A^c)P(A^c) = 0.95(0.4) + 0.10(0.6) = 0.38 + 0.06 = \\mathbf{0.44}$ (and $P(B^c)=0.56$). **(b) Given 1 received, prob. 1 was sent**: $P(A \\mid B) = \\frac{P(B\\mid A)P(A)}{P(B)} = \\frac{0.95(0.4)}{0.44} \\approx \\mathbf{0.863}$.',
            ar: 'احتمال إرسال 1 هو $P(A)=0.4$ وإرسال 0 هو $P(A^c)=0.6$، واحتمال استقبال 1 صحيحاً $P(B\\mid A)=0.95$ وخطأً $P(B\\mid A^c)=0.10$. **(أ) احتمال استقبال 1**: $P(B) = 0.95(0.4) + 0.10(0.6) = \\mathbf{0.44}$. **(ب) بشرط استقبال 1، احتمال أنه أُرسل 1**: $P(A\\mid B) = \\frac{0.38}{0.44} \\approx \\mathbf{0.863}$.',
          },
          examSource: 'Lec 8 p.18–19',
        },
        {
          type: 'callout',
          variant: 'repeated-exam',
          title: {
            en: 'Full Worked Naïve Bayes Example: `buys_computer` (Lec 8 p.25–26)',
            ar: 'مثال Naïve Bayes الكامل: تصنيف `buys_computer` (محاضرة ٨ ص٢٥–٢٦)',
          },
          body: {
            en: 'Classify unseen tuple $X = (\\text{age} \\le 30,\\; \\text{income}=\\text{medium},\\; \\text{student}=\\text{yes},\\; \\text{credit\\_rating}=\\text{fair})$:',
            ar: 'المطلوب تصنيف العينة $X = (\\text{age} \\le 30,\\; \\text{income}=\\text{medium},\\; \\text{student}=\\text{yes},\\; \\text{credit\\_rating}=\\text{fair})$:',
          },
          items: [
            {
              en: '**Class Priors**: $P(\\text{yes}) = 9/14 = 0.643$, $P(\\text{no}) = 5/14 = 0.357$.',
              ar: '**الاحتمالات المسبقة**: $P(\\text{yes}) = 9/14 = 0.643$ و $P(\\text{no}) = 5/14 = 0.357$.',
            },
            {
              en: '**Conditional Likelihoods**: $\\text{age}\\le 30$: $2/9=0.222$ (`yes`), $3/5=0.6$ (`no`); $\\text{medium}$: $4/9=0.444$ (`yes`), $2/5=0.4$ (`no`); $\\text{student}=\\text{yes}$: $6/9=0.667$ (`yes`), $1/5=0.2$ (`no`); $\\text{fair}$: $6/9=0.667$ (`yes`), $2/5=0.4$ (`no`).',
              ar: '**الاحتمالات الشرطية**: العمر $\\le 30$ ($0.222$ نعم، $0.6$ لا)، الدخل متوسط ($0.444$ نعم، $0.4$ لا)، طالب نعم ($0.667$ نعم، $0.2$ لا)، الائتمان عادل ($0.667$ نعم، $0.4$ لا).',
            },
            {
              en: '**Products** $P(X \\mid C_i)$: $P(X \\mid \\text{yes}) = 0.222 \\times 0.444 \\times 0.667 \\times 0.667 = \\mathbf{0.044}$; $P(X \\mid \\text{no}) = 0.6 \\times 0.4 \\times 0.2 \\times 0.4 = \\mathbf{0.019}$.',
              ar: '**حاصل الضرب** $P(X\\mid C_i)$: للفئة نعم $= \\mathbf{0.044}$، وللفئة لا $= \\mathbf{0.019}$.',
            },
            {
              en: '**Final Score** $P(X \\mid C_i)P(C_i)$: `yes` $= 0.044 \\times 0.643 = \\mathbf{0.028}$ vs. `no` $= 0.019 \\times 0.357 = \\mathbf{0.007}$. Since $0.028 > 0.007 \\implies$ **`buys_computer = yes`**!',
              ar: '**النتيجة النهائية** $P(X\\mid C_i)P(C_i)$: نعم $= 0.028$ مقابل لا $= 0.007$. بما أن $0.028 > 0.007$ إذن التصنيف هو **`buys_computer = yes`**!',
            },
          ],
          examSource: 'Lec 8 p.25–26',
          isExamQuestion: true,
        },
      ],
    },

    // =========================================================================
    // SECTION 7: ALL 15 STANDARD EXAM PROBLEMS + VARIANTS
    // =========================================================================
    {
      id: 'dm-worked-15',
      numberLabel: { en: '15 Exam Problems', ar: '١٥ مسألة امتحان' },
      title: {
        en: 'Master Exam Math & Practical Problems ("شرح مسائل الامتحانات")',
        ar: 'الدليل الشامل لجميع مسائل الامتحانات الـ ١٥ + متغيرات الأرقام',
      },
      subtitle: {
        en: 'Step-by-step calculations for all 15 recurring problem types plus Final 2024–2026 numerical variants.',
        ar: 'خطوات الحل التفصيلية للـ ١٥ مسألة القياسية مع متغيرات الأرقام التي جاءت في فاينال ٢٠٢٤–٢٠٢٦.',
      },
      sectionType: 'worked-problems',
      estimatedReadMinutes: 15,
      blocks: [
        {
          type: 'callout',
          variant: 'repeated-exam',
          title: {
            en: '#1 The 4 Distance Metrics + Final 24/25 Q4 Variant',
            ar: 'مسألة #١: المسافات الأربع + صيغة فاينال ٢٤/٢٥ س٤',
          },
          body: {
            en: '**Standard**: $P_1=(22,1,42,10), P_2=(20,0,36,8) \\implies \\Delta=(2,1,6,2)$: **Euclidean** $=\\sqrt{45}\\approx\\mathbf{6.7082}$, **Manhattan** $=\\mathbf{11}$, **Minkowski (**$q=3$**)** $=233^{1/3}\\approx\\mathbf{6.1534}$, **Supremum** $=\\mathbf{6}$. **Final 24/25 Q4 Variant**: $P_1=(1,2,3,4)$ and $P_2=(1,0,2,0) \\implies d_{\\text{Euclidean}} = \\sqrt{0^2+2^2+1^2+4^2} = \\sqrt{21} \\approx \\mathbf{4.583}$.',
            ar: '**المسألة القياسية**: للمتجهين $(22,1,42,10)$ و $(20,0,36,8)$ الفروق $(2,1,6,2)$: **إقليدس** $\\sqrt{45}\\approx 6.7082$، **مانهاتن** $11$، **مينكوفسكي (**$q=3$**)** $6.1534$، **Supremum** $6$. **متغير فاينال ٢٤/٢٥**: لـ $(1,2,3,4)$ و $(1,0,2,0)$ مسافة إقليدس $=\\sqrt{21}\\approx \\mathbf{4.583}$.',
          },
          examSource: 'Mid & Final 24/25 Q4',
          isExamQuestion: true,
        },
        {
          type: 'callout',
          variant: 'repeated-exam',
          title: {
            en: '#2 Cosine Similarity (Both 10-D & 4-D Exam Variants)',
            ar: 'مسألة #٢: تشابه جيب التمام Cosine Similarity (الصيغتان)',
          },
          body: {
            en: '**Variant A (Final 24/25 Q36)**: $d_1=(5,0,3,0,2,0,0,2,0,0),\\; d_2=(3,0,2,0,1,1,0,1,0,1) \\implies d_1\\cdot d_2 = 25,\\; \\|d_1\\|=\\sqrt{42},\\; \\|d_2\\|=\\sqrt{17} \\implies \\cos = \\frac{25}{\\sqrt{714}} \\approx \\mathbf{0.94}$. **Variant B (Final 25/26 Q6)**: $d_1=(1,2,0,1),\\; d_2=(2,1,1,0) \\implies \\frac{4}{\\sqrt{6}\\sqrt{6}} = \\frac{4}{6} = \\mathbf{0.6667}$.',
            ar: '**الصيغة الأولى (فاينال ٢٤/٢٥)**: الناتج $\\frac{25}{\\sqrt{42}\\sqrt{17}}\\approx \\mathbf{0.94}$. **الصيغة الثانية (فاينال ٢٥/٢٦)**: لـ $(1,2,0,1)$ و $(2,1,1,0)$ الناتج $\\frac{4}{6}=\\mathbf{0.6667}$.',
          },
          examSource: 'Final 24/25 Q36, 25/26 Q6',
          isExamQuestion: true,
        },
        {
          type: 'callout',
          variant: 'repeated-exam',
          title: {
            en: '#3 Five-Number Summary, IQR & Outlier Detection (27 Ages)',
            ar: 'مسألة #٣: ملخص الأرقام الخمسة والـ IQR والقيم الشاذة (٢٧ عمراً)',
          },
          body: {
            en: 'Sorted 27 ages (`13, 15, 16, 16, 19, 20, 20, 21, 22, 22, 25, 25, 25, 25, 30, 33, 33, 35, 35, 35, 35, 36, 40, 45, 46, 52, 70`): $\\text{Min}=13$, $Q_1$ ($7^{\\text{th}}$)$=20$, $\\text{Median}$ ($14^{\\text{th}}$)$=25$, $Q_3$ ($21^{\\text{st}}$)$=35$, $\\text{Max}=70$. Five-number summary $= \\mathbf{[13, 20, 25, 35, 70]}$; $\\text{IQR} = 15$; Fences $[-2.5, 57.5] \\implies$ Outlier is $70$.',
            ar: 'لـ ٢٧ عمراً مرتبة: $\\text{Min}=13$، الربع الأول $Q_1=20$، الوسيط $25$، الربع الثالث $Q_3=35$، $\\text{Max}=70$. المدى الربيعي $\\text{IQR}=15$، وحدود القيم الشاذة $[-2.5, 57.5]$ فتكون القيمة الشاذة هي $70$.',
          },
          examSource: 'Mid & Final 24/25 Q6',
          isExamQuestion: true,
        },
        {
          type: 'callout',
          variant: 'repeated-exam',
          title: {
            en: '#4 Data Normalization (Min-Max & Z-Score) + Final 25/26 Q7 Variant',
            ar: 'مسألة #٤: التطبيع Min-Max و Z-Score + متغير فاينال ٢٥/٢٦ س٧',
          },
          body: {
            en: '**Variant A (Mid 21/22)**: $(200, 300, 400, 600, 1000) \\implies$ Min-Max $[0,1]$: $(0, 0.125, 0.25, 0.5, 1.0)$; Z-Score ($\\mu=500, \\sigma=282.84$): $(-1.06, -0.70, -0.35, 0.35, 1.78)$. **Variant B (Final 25/26 Q7)**: $(10, 20, 30, 40)$ with $\\min=10, \\max=40 \\implies v\' = \\frac{v-10}{30} = \\mathbf{(0, 0.333, 0.667, 1)}$.',
            ar: '**الصيغة الأولى**: $(200, 300, 400, 600, 1000)$ تصبح بالـ Min-Max $(0, 0.125, 0.25, 0.5, 1)$ وبالـ Z-Score $(-1.06, -0.70, -0.35, 0.35, 1.78)$. **متغير فاينال ٢٥/٢٦**: $(10, 20, 30, 40)$ تصبح بالـ Min-Max $(0, 0.333, 0.667, 1)$.',
          },
          examSource: 'Mid 21/22, Final 25/26 Q7',
          isExamQuestion: true,
        },
        {
          type: 'table',
          caption: {
            en: 'Problems #5 to #15 — Quick Reference Solutions Table',
            ar: 'المسائل من #٥ إلى #١٥ — جدول الحلول السريعة',
          },
          examTag: 'repeated',
          examSource: 'Mid & Final Problem Bank',
          isExamQuestion: true,
          headers: [
            { en: '#', ar: '#' },
            { en: 'Problem Type', ar: 'نوع المسألة' },
            { en: 'Exam Input & Verified Answer', ar: 'معطيات الامتحان والحل المعتمد' },
          ],
          rows: [
            [
              { en: '#5', ar: '#٥' },
              { en: 'Equi-Depth Binning & Smoothing', ar: 'التقسيم المتساوي والتنعيم' },
              {
                en: 'Sorted: $4,8,15,21,21,24,25,28,34$ (3 bins). Bins: $[4,\\mathbf{8},15],[21,21,24],[25,28,34]$. Means: $[9,9,9],[\\mathbf{22},22,22],[29,29,29]$. Boundaries: $[4,4,15],[21,21,24],[25,25,\\mathbf{34}]$.',
                ar: 'السلال: $[4,\\mathbf{8},15]$، $[21,21,24]$، $[25,28,34]$. المتوسطات: $9$ و $\\mathbf{22}$ و $29$. الحدود: $X$ في السلة الثالثة $= \\mathbf{34}$.',
              },
            ],
            [
              { en: '#6', ar: '#٦' },
              { en: 'Haar Wavelet Decomposition (DWT)', ar: 'تحويل مويجات هار (DWT)' },
              {
                en: '$S=[2,1,4,4] \\implies$ Level 1: $A_1=[1.5, 4.0], D_1=[0.5, 0.0]$; Level 2: $A_2=[2.75], D_2=[-1.25] \\implies$ $\\mathbf{[2.75, -1.25, 0.5, 0.0]}$.',
                ar: 'المتجه $S=[2,1,4,4]$ يعطي متجه المعاملات الكامل $\\mathbf{[2.75, -1.25, 0.5, 0.0]}$.',
              },
            ],
            [
              { en: '#7', ar: '#٧' },
              { en: 'Apriori Frequent Itemsets', ar: 'توليد المجموعات المتكررة Apriori' },
              {
                en: '$T_{10}:\\{A,C,D\\}, T_{20}:\\{B,C,E\\}, T_{30}:\\{A,B,C,E\\}, T_{40}:\\{B,E\\}$, $\\text{min\\_sup}=2 \\implies$ $\\{A\\},\\{B\\},\\{C\\},\\{E\\},\\{A,C\\},\\{B,C\\},\\{B,E\\},\\{C,E\\},\\{B,C,E\\}$.',
                ar: 'عند `min_sup=2` المجموعات المتكررة هي $\\{A\\},\\{B\\},\\{C\\},\\{E\\},\\{A,C\\},\\{B,C\\},\\{B,E\\},\\{C,E\\},\\{B,C,E\\}$.',
              },
            ],
            [
              { en: '#8', ar: '#٨' },
              { en: 'Maximal vs. Closed vs. Frequent', ar: 'التمييز بين Maximal و Closed و Frequent' },
              {
                en: 'Frequent: $\\text{sup}\\ge\\text{minsup}$; Closed: no immediate superset with same support (lossless); Maximal: no frequent superset (lossy).',
                ar: 'المتكررة $\\ge\\text{minsup}$؛ المغلقة لا فوقية لها بنفس الدعم (lossless)؛ القصوى لا فوقية متكررة لها (lossy).',
              },
            ],
            [
              { en: '#9', ar: '#٩' },
              { en: 'K-Means Centroid Updates', ar: 'تحديث مراكز K-Means' },
              {
                en: '$C_1=\\{(2,2),(4,4),(6,6)\\} \\to \\mathbf{(4,4)}$; $C_2=\\{(0,4),(4,0)\\} \\to \\mathbf{(2,2)}$; $C_3=\\{(5,5),(9,9)\\} \\to \\mathbf{(7,7)}$.',
                ar: 'المراكز الجديدة: $C_1:(4,4),\\; C_2:(2,2),\\; C_3:(7,7)$.',
              },
            ],
            [
              { en: '#10', ar: '#١٠' },
              { en: 'Manhattan Distance from Centroid', ar: 'مسافة مانهاتن من المركز' },
              {
                en: 'Point $(9,9)$ to $C_1(4,4) \\implies |9-4| + |9-4| = \\mathbf{10}$.',
                ar: 'المسافة من $(9,9)$ إلى $C_1(4,4)$ هي $|9-4|+|9-4| = \\mathbf{10}$.',
              },
            ],
            [
              { en: '#11', ar: '#١١' },
              { en: 'Dendrogram Horizontal Cut', ar: 'قطع شجرة التجميع (Dendrogram)' },
              {
                en: 'Horizontal line at $y = 2$ cuts through $4$ vertical branches $\\implies$ $4$ **clusters formed**.',
                ar: 'الخط الأفقي عند $y=2$ يقطع $4$ فروع رأسية $\\implies$ $4$ **مجموعات**.',
              },
            ],
            [
              { en: '#12', ar: '#١٢' },
              { en: 'Hierarchical Matrix Single-Linkage', ar: 'مصفوفة المسافات للتجميع الهرمي' },
              {
                en: 'Smallest entry merges first: $(D, F)$ at $0.50$, then $(A, B)$ at $0.71$.',
                ar: 'أصغر مسافة تُدمج أولاً: $(D,F)$ عند $0.50$ ثم $(A,B)$ عند $0.71$.',
              },
            ],
            [
              { en: '#13', ar: '#١٣' },
              { en: 'Decision Tree Entropy', ar: 'إنتروبي شجرة القرار' },
              {
                en: '$8$ rows ($4$ $M$, $4$ $H$) $\\implies \\text{Info}(D) = -0.5\\log_2(0.5)-0.5\\log_2(0.5) = \\mathbf{1.0\\text{ bit}}$.',
                ar: '$8$ صفوف ($4$ M و $4$ H) تعطي إنتروبي أقصى يساوي $\\mathbf{1.0\\text{ bit}}$.',
              },
            ],
            [
              { en: '#14', ar: '#١٤' },
              { en: 'Binary Jaccard & Ordinal Similarity', ar: 'معامل Jaccard وتشابه الـ Ordinal' },
              {
                en: 'Jaccard $= \\frac{q}{q+r+s}$; Ordinal $z_{if}=\\frac{r_{if}-1}{M_f-1}$, exam $S_1=(\\text{Fail,Good,Better}), S_2=(\\text{Good,Better,Good}) \\implies \\mathbf{0.5}$.',
                ar: 'معامل Jaccard $=\\frac{q}{q+r+s}$، ومثال الـ Ordinal في الامتحان يعطي $\\mathbf{0.5}$.',
              },
            ],
            [
              { en: '#15', ar: '#١٥' },
              { en: 'Stock Covariance & Exam Key', ar: 'ارتباط الأسهم ومفتاح الامتحان' },
              {
                en: '$(2,15),(3,18),(5,10),(4,11),(6,14) \\implies \\sum(A_i-\\bar{A})(B_i-\\bar{B}) = \\mathbf{-10.0}$. Exam key circles **B. fall together**.',
                ar: 'مجموع حواصل الضرب $= \\mathbf{-10.0}$ (سالب)، ونموذج الامتحان يختار **B. fall together**.',
              },
            ],
          ],
        },
      ],
    },

    // =========================================================================
    // SECTION 8: FINALS 2024–2026 WRITTEN PROBLEMS (FULL STEP-BY-STEP)
    // =========================================================================
    {
      id: 'dm-finals-written',
      numberLabel: { en: 'Finals 24–26 Written', ar: 'مسائل الفاينال ٢٤–٢٦' },
      title: {
        en: 'Full Step-by-Step Solutions: Final 2024–2025 & Final 2025–2026 Written Questions',
        ar: 'الحلول الكاملة خطوة بخطوة للأسئلة المقالية في فاينال ٢٠٢٤–٢٠٢٥ و ٢٠٢٥–٢٠٢٦',
      },
      subtitle: {
        en: 'Every iteration, distance matrix, F-list, conditional pattern base, and final cluster assignment verified.',
        ar: 'كل تكرار ومصفوفة مسافات و F-list وشجرة شروط ومراكز مجموعات محققة بالأرقام.',
      },
      sectionType: 'worked-problems',
      estimatedReadMinutes: 14,
      blocks: [
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Final 2025–2026 Q1: Two Iterations of K-Means (K=2, Euclidean)',
            ar: 'فاينال ٢٠٢٥–٢٠٢٦ س١: تكراران من خوارزمية K-Means (K=2)',
          },
          examTag: 'on-exam',
          examSource: 'Final 25/26 Q1 (5 Marks)',
          isExamQuestion: true,
        },
        {
          type: 'bullets',
          items: [
            {
              text: {
                en: '**Given**: $P_1(1,1), P_2(1,2), P_3(2,1), P_4(8,8), P_5(9,8), P_6(9,9)$; initial centroids $C_1(1,1), C_2(8,8)$.',
                ar: '**المعطيات**: النقاط $P_1(1,1), P_2(1,2), P_3(2,1), P_4(8,8), P_5(9,8), P_6(9,9)$؛ والمراكز الابتدائية $C_1(1,1), C_2(8,8)$.',
              },
            },
            {
              text: {
                en: '**Iteration 1 Assignments**: $P_1(0\\text{ vs }9.90)\\to C_1$, $P_2(1\\text{ vs }9.22)\\to C_1$, $P_3(1\\text{ vs }9.22)\\to C_1$; $P_4(9.90\\text{ vs }0)\\to C_2$, $P_5(10.63\\text{ vs }1)\\to C_2$, $P_6(11.31\\text{ vs }1.41)\\to C_2$. Thus $G_1=\\{P_1,P_2,P_3\\}$ and $G_2=\\{P_4,P_5,P_6\\}$.',
                ar: '**التكرار الأول**: تنتمي $P_1, P_2, P_3$ إلى $C_1$، وتنتمي $P_4, P_5, P_6$ إلى $C_2$.',
              },
            },
            {
              text: {
                en: '**Updated Centroids**: $C_1^{(1)} = (\\frac{1+1+2}{3}, \\frac{1+2+1}{3}) = \\mathbf{(1.33, 1.33)}$ and $C_2^{(1)} = (\\frac{8+9+9}{3}, \\frac{8+8+9}{3}) = \\mathbf{(8.67, 8.33)}$.',
                ar: '**تحديث المراكز**: $C_1^{(1)} = (1.33, 1.33)$ و $C_2^{(1)} = (8.67, 8.33)$.',
              },
            },
            {
              text: {
                en: '**Iteration 2 & Convergence**: Distances from $P_1,P_2,P_3$ to $C_1^{(1)}$ are $\\le 0.745$ (vs $>9.9$ to $C_2^{(1)}$), and $P_4,P_5,P_6$ to $C_2^{(1)}$ are $\\le 0.745$ (vs $>9.4$ to $C_1^{(1)}$). Clusters remain identical ($G^{(2)} = G^{(1)}$): $\\{P_1,P_2,P_3\\}$ **and** $\\{P_4,P_5,P_6\\}$.',
                ar: '**التكرار الثاني**: لا تتغير أي نقطة عن مجموعتها ($G^{(2)}=G^{(1)}$)، فتثبت الخوارزمية عند المجموعتين $\\{P_1,P_2,P_3\\}$ **و** $\\{P_4,P_5,P_6\\}$.',
              },
            },
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Final 2025–2026 Q2: Single-Linkage Hierarchical Clustering & Dendrogram',
            ar: 'فاينال ٢٠٢٥–٢٠٢٦ س٢: التجميع الهرمي بالربط الفردي (Single-Linkage)',
          },
          examTag: 'on-exam',
          examSource: 'Final 25/26 Q2 (5 Marks)',
          isExamQuestion: true,
        },
        {
          type: 'bullets',
          items: [
            {
              text: {
                en: '**Given**: $X_1(1,1),\\; X_2(1,2),\\; X_3(5,4),\\; X_4(6,5),\\; X_5(10,1)$.',
                ar: '**المعطيات**: $X_1(1,1),\\; X_2(1,2),\\; X_3(5,4),\\; X_4(6,5),\\; X_5(10,1)$.',
              },
            },
            {
              text: {
                en: '**Step 1**: Smallest pairwise Euclidean distance is $d(X_1,X_2)=\\mathbf{1.0} \\implies$ merge $\\{X_1,X_2\\}$ at height $1.0$.',
                ar: '**الخطوة ١**: أصغر مسافة هي $d(X_1,X_2)=\\mathbf{1.0}$ فنُدمج $\\{X_1,X_2\\}$ عند ارتفاع $1.0$.',
              },
            },
            {
              text: {
                en: '**Step 2**: Next smallest is $d(X_3,X_4)=\\sqrt{1^2+1^2}=\\sqrt{2}\\approx\\mathbf{1.414} \\implies$ merge $\\{X_3,X_4\\}$ at height $1.414$.',
                ar: '**الخطوة ٢**: ثاني أصغر مسافة هي $d(X_3,X_4)=\\sqrt{2}\\approx\\mathbf{1.414}$ فنُدمج $\\{X_3,X_4\\}$ عند ارتفاع $1.414$.',
              },
            },
            {
              text: {
                en: '**Step 3**: Single-link between $\\{X_1,X_2\\}$ and $\\{X_3,X_4\\}$ is $\\min(d(X_1,X_3)=5.0, d(X_1,X_4)=6.40, d(X_2,X_3)=\\sqrt{20}, d(X_2,X_4)=\\sqrt{34}) = \\sqrt{20}\\approx\\mathbf{4.472} \\implies$ merge at $4.472$.',
                ar: '**الخطوة ٣**: أقل مسافة بين $\\{X_1,X_2\\}$ و $\\{X_3,X_4\\}$ هي $d(X_2,X_3)=\\sqrt{20}\\approx\\mathbf{4.472}$ فنُدمجهما عند $4.472$.',
              },
            },
            {
              text: {
                en: '**Step 4 (Root)**: Single-link to $X_5(10,1)$ is $\\min(d(X_1,X_5)=9.0, d(X_2,X_5)=9.06, d(X_3,X_5)=5.83, d(X_4,X_5)=\\sqrt{32}) = \\sqrt{32}\\approx\\mathbf{5.657} \\implies$ merge $X_5$ at $5.657$.',
                ar: '**الخطوة ٤**: أقل مسافة إلى $X_5$ هي $d(X_4,X_5)=\\sqrt{32}\\approx\\mathbf{5.657}$ فتتكون الشجرة الكاملة (ترتيب الأوراق: $X_1, X_2, X_3, X_4, X_5$).',
              },
            },
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Final 2024–2025 Q2: Apriori vs. FP-Growth (MONKEY / DONKEY / MAKE / MUCKY / COOKIE)',
            ar: 'فاينال ٢٠٢٤–٢٠٢٥ س٢: Apriori مقابل FP-Growth (جدول T100–T500)',
          },
          examTag: 'on-exam',
          examSource: 'Final 24/25 Q2 (10 Marks)',
          isExamQuestion: true,
        },
        {
          type: 'bullets',
          items: [
            {
              text: {
                en: '**Transactions & Thresholds**: $T_{100}:\\{M,O,N,K,E,Y\\}$, $T_{200}:\\{D,O,N,K,E,Y\\}$, $T_{300}:\\{M,A,K,E\\}$, $T_{400}:\\{M,U,C,K,Y\\}$, $T_{500}:\\{C,O,K,I,E\\}$. $\\text{min\\_sup}=60\\% = 3$ transactions; $\\text{min\\_conf}=80\\%$.',
                ar: '**المعاملات والحدود**: ٥ معاملات، $\\text{min\\_sup}=60\\% = 3$ معاملات، و $\\text{min\\_conf}=80\\%$.',
              },
            },
            {
              text: {
                en: '**Apriori Pass 1 (**$L_1$**)**: $K:5, E:4, M:3, O:3, Y:3$ ($C:2, N:2, D:1, A:1, U:1, I:1$ pruned).',
                ar: '**الخطوة ١ في Apriori (**$L_1$**)**: العناصر المتكررة $K:5, E:4, M:3, O:3, Y:3$ (يُحذف الباقي).',
              },
            },
            {
              text: {
                en: '**Apriori Pass 2 (**$L_2$**) & Pass 3 (**$L_3$**)**: $L_2 = \\{KE:4, KM:3, KO:3, KY:3, EO:3\\}$. Joining gives $L_3 = \\mathbf{\\{K, E, O\\}: 3}$ ($T_{100}, T_{200}, T_{500}$). $C_4 = \\emptyset$.',
                ar: '**الخطوتان ٢ و ٣**: ينتج $L_2 = \\{KE:4, KM:3, KO:3, KY:3, EO:3\\}$ ثم المجموعة الثلاثية الوحيدة $L_3 = \\mathbf{\\{K, E, O\\}: 3}$.',
              },
            },
            {
              text: {
                en: '**Strong Rules (**$\\ge 80\\%$**)**: $E\\Rightarrow K$ ($100\\%$), $K\\Rightarrow E$ ($80\\%$), $M\\Rightarrow K$ ($100\\%$), $O\\Rightarrow K$ ($100\\%$), $Y\\Rightarrow K$ ($100\\%$), $O\\Rightarrow E$ ($100\\%$), $O\\Rightarrow KE$ ($100\\%$), $EO\\Rightarrow K$ ($100\\%$), $KO\\Rightarrow E$ ($100\\%$).',
                ar: '**القواعد القوية (**$\\ge 80\\%$**)**: $E\\Rightarrow K$ ($100\\%$)، $K\\Rightarrow E$ ($80\\%$)، $M\\Rightarrow K$، $O\\Rightarrow K$، $Y\\Rightarrow K$، $O\\Rightarrow E$، $O\\Rightarrow KE$، $EO\\Rightarrow K$، $KO\\Rightarrow E$ (كلها $100\\%$).',
              },
            },
            {
              text: {
                en: '**FP-Growth & Comparison**: $F\\text{-list}=K-E-M-O-Y$; ordered txs: `KEMOY, KEOY, KEM, KMY, KEO`. Conditional Pattern Bases yield identical frequent itemsets in only **2 DB scans** via DFS without generating $C_k$ candidates (much faster than Apriori BFS).',
                ar: '**FP-Growth والمقارنة**: قائمة $F\\text{-list}=K-E-M-O-Y$؛ تبني الشجرة في **مسحتين فقط للقاعدة** بدون توليد مرشحين $C_k$، مما يجعلها أسرع وأكفأ من Apriori.',
              },
            },
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Final 2024–2025 Q3: 3-Cluster K-Means Until Convergence (8 Points)',
            ar: 'فاينال ٢٠٢٤–٢٠٢٥ س٣: تجميع ٨ نقاط لـ ٣ مجموعات K-Means حتى الثبات',
          },
          examTag: 'on-exam',
          examSource: 'Final 24/25 Q3 (10 Marks)',
          isExamQuestion: true,
        },
        {
          type: 'bullets',
          items: [
            {
              text: {
                en: '**Given**: $A_1(2,10), A_2(2,5), A_3(8,4), B_1(5,8), B_2(7,5), B_3(6,4), C_1(1,2), C_2(4,9)$; initial centers $A_1(2,10), B_1(5,8), C_1(1,2)$.',
                ar: '**المعطيات**: ٨ نقاط والمراكز الابتدائية $A_1(2,10), B_1(5,8), C_1(1,2)$.',
              },
            },
            {
              text: {
                en: '**Round 1 — Answer (a)**: $G_1=\\{A_1\\}\\to\\mathbf{(2,10)}$; $G_2=\\{A_3,B_1,B_2,B_3,C_2\\}\\to(\\frac{30}{5},\\frac{30}{5})=\\mathbf{(6,6)}$; $G_3=\\{A_2,C_1\\}\\to\\mathbf{(1.5,3.5)}$.',
                ar: '**الجولة الأولى — إجابة (أ)**: المراكز بعد أول جولة هي $(2,10)$ **و** $(6,6)$ **و** $(1.5,3.5)$.',
              },
            },
            {
              text: {
                en: '**Round 2**: $C_2(4,9)$ moves from $G_2$ to $G_1$ ($d=2.24<3.61$) $\\implies$ Centers: $(3, 9.5),\\; (6.5, 5.25),\\; (1.5, 3.5)$.',
                ar: '**الجولة الثانية**: تنتقل $C_2(4,9)$ إلى $G_1$ وتصبح المراكز $(3, 9.5)$ و $(6.5, 5.25)$ و $(1.5, 3.5)$.',
              },
            },
            {
              text: {
                en: '**Round 3 & Round 4 Convergence — Answer (b)**: $B_1(5,8)$ moves from $G_2$ to $G_1$ ($d=2.50<3.13$) $\\implies$ Final clusters: $C_1=\\{A_1,B_1,C_2\\}$ **center** $(3.67, 9)$**,** $C_2=\\{A_3,B_2,B_3\\}$ **center** $(7, 4.33)$**,** $C_3=\\{A_2,C_1\\}$ **center** $(1.5, 3.5)$. Round 4 shows zero changes.',
                ar: '**الجولة الثالثة والرابعة — إجابة (ب)**: تنتقل $B_1(5,8)$ إلى $G_1$ فتستقر المجموعات النهائية: $\\{A_1,B_1,C_2\\}$ و $\\{A_3,B_2,B_3\\}$ و $\\{A_2,C_1\\}$.',
              },
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SECTION 9: REPEATED EXAM MASTER BANK (28/40 DIRECT REPEATS!)
    // =========================================================================
    {
      id: 'dm-cheat-sheet',
      numberLabel: { en: 'Cheat Sheet', ar: 'بنك الامتحانات' },
      title: {
        en: 'Repeated Exam Master Bank (28/40 Direct Repeats + Exam Traps)',
        ar: 'بنك الأسئلة المتكررة في الامتحانات (٢٨/٤٠ سؤال متكرر حرفياً + الأفخاخ)',
      },
      subtitle: {
        en: 'Ultra-high-yield rapid revision table covering verbatim repeated MCQs across Midterms and Finals 2021–2026.',
        ar: 'مراجعة سريعة مركزة للأسئلة الاختيارية المتكررة حرفياً في الميدترم والفاينال ٢٠٢١–٢٠٢٦.',
      },
      sectionType: 'cheat-sheet',
      estimatedReadMinutes: 8,
      blocks: [
        {
          type: 'table',
          caption: {
            en: '28/40 Verbatim Repeated Exam Keys — Last-Hour Revision',
            ar: 'مفاتيح الـ ٢٨/٤٠ سؤال متكرر حرفياً — مراجعة ليلة الامتحان',
          },
          examTag: 'repeated',
          examSource: 'Final 24/25 & 25/26',
          isExamQuestion: true,
          headers: [
            { en: 'Exam Prompt / Keyword', ar: 'سؤال الامتحان / الكلمة المفتاحية' },
            { en: 'Exact Correct Answer', ar: 'الإجابة الصحيحة المعتمدة' },
          ],
          rows: [
            [
              { en: 'Output of KDD?', ar: 'مُخرج عملية KDD؟' },
              { en: '**Useful Information**', ar: '**Useful Information**' },
            ],
            [
              { en: 'First step in KDD / Combining sources / Essential discovery step?', ar: 'أول خطوة / دمج المصادر / مرحلة الاكتشاف الفعلية؟' },
              { en: '**Data cleaning** / **Data integration** / **Data Mining**', ar: '**Data cleaning** / **Data integration** / **Data Mining**' },
            ],
            [
              { en: 'Why pre-compute summaries of huge data?', ar: 'لماذا تُحسب الملخصات مسبقاً؟' },
              { en: '**To obtain the queries response**', ar: '**To obtain the queries response**' },
            ],
            [
              { en: 'NOT a Data Mining functionality?', ar: 'ليست من وظائف تنقيب البيانات؟' },
              { en: '**Selection and interpretation**', ar: '**Selection and interpretation**' },
            ],
            [
              { en: 'NOT a Data Preprocessing step?', ar: 'ليست من خطوات المعالجة المسبقة؟' },
              { en: '**Discriminization / Discrimination**', ar: '**Discriminization / Discrimination**' },
            ],
            [
              { en: 'Aggregation purposes EXCEPT?', ar: 'أغراض التجميع Aggregation ما عدا؟' },
              { en: '**Remove noise**', ar: '**Remove noise**' },
            ],
            [
              { en: 'Invalid signal overlapping valid data?', ar: 'إشارة غير صالحة تتداخل مع البيانات؟' },
              { en: '**Noise**', ar: '**Noise**' },
            ],
            [
              { en: 'Data Matrix, Document, Transaction datasets?', ar: 'أنواع مجموعات البيانات Data Matrix و Document و Transaction؟' },
              { en: '**Record**', ar: '**Record**' },
            ],
            [
              { en: 'Spatial, Temporal, Sequential, Genetic Sequence?', ar: 'البيانات المكانية والزمنية والتسلسلية والجينية؟' },
              { en: '**Ordered**', ar: '**Ordered**' },
            ],
            [
              { en: 'Professor retirement savings / Number of newborns?', ar: 'مدخرات التقاعد / عدد المواليد؟' },
              { en: '**Regression**', ar: '**Regression**' },
            ],
            [
              { en: 'Main technique for Data Selection / Equal prob / Partitioned?', ar: 'التقنية الأساسية للاختيار / احتمال متساوٍ / مقسمة لطبقات؟' },
              { en: '**Sampling** / **Simple random** / **Stratified sampling**', ar: '**Sampling** / **Simple random** / **Stratified sampling**' },
            ],
            [
              { en: 'Negative Z-score indicates?', ar: 'قيمة Z-score السالبة تعني؟' },
              { en: '**The value is below the mean**', ar: '**The value is below the mean**' },
            ],
            [
              { en: 'Empirical Rule within $2\\sigma$?', ar: 'نسبة البيانات ضمن $2\\sigma$؟' },
              { en: '**95%**', ar: '**95%**' },
            ],
            [
              { en: 'Maps $m$ dimensions to pixels in $m$ separate windows?', ar: 'تمثيل $m$ أبعاد في $m$ نوافذ؟' },
              { en: '**Pixel-Oriented Visualization**', ar: '**Pixel-Oriented Visualization**' },
            ],
            [
              { en: 'Best proximity for text document vectors?', ar: 'أنسب مقياس قرب للمستندات النصية؟' },
              { en: '**Cosine Similarity**', ar: '**Cosine Similarity**' },
            ],
            [
              { en: 'Minkowski becomes Supremum when?', ar: 'متى تصبح Minkowski مسافة Supremum؟' },
              { en: '$h \\to \\infty$', ar: '$h \\to \\infty$' },
            ],
            [
              { en: 'Unlabeled data abstracted patterns / Min variables for clustering?', ar: 'أنماط في بيانات غير مصنفة / أقل عدد متغيرات للتجميع؟' },
              { en: '**Unsupervised learning** / **1**', ar: '**Unsupervised learning** / **1**' },
            ],
            [
              { en: 'Good clustering criteria / Hierarchical approach?', ar: 'معيار جودة التجميع / منهج التجميع الهرمي؟' },
              { en: '**High intra-class & low inter-class similarity** / **Merging (Exploration)**', ar: '**High intra-class & low inter-class similarity** / **Merging (Exploration)**' },
            ],
            [
              { en: 'Incorrect statement about K-Means?', ar: 'الجملة الخاطئة عن K-Means؟' },
              { en: '**Nearest neighbor is the same as K-means**', ar: '**Nearest neighbor is the same as K-means**' },
            ],
            [
              { en: 'Confidence formula / FP-Growth / Candidate vs Frequent?', ar: 'قانون الثقة / عمل FP-Growth / العلاقة بين المرشح والمتكرر؟' },
              { en: '**Support(X ∩ Y)/Support(X)** / **Constructing a FP tree** / **Frequent must be a candidate**', ar: '**Support(X ∩ Y)/Support(X)** / **بناء شجرة FP-Tree** / **كل متكرر مرشح**' },
            ],
          ],
        },
        {
          type: 'callout',
          variant: 'tip',
          title: {
            en: 'Ready to Test Yourself? Practice on ShrimpExams!',
            ar: 'جاهز تختبر نفسك؟ تمنيات شنب الجمبري ليك بالتفوق!',
          },
          body: {
            en: 'Practice full timed MCQs and past exams at https://run-project-three.vercel.app — wishing you a clean A+!',
            ar: 'تقدر تتمرن على امتحانات كاملة بالوقت على https://run-project-three.vercel.app — تمنيات شنب الجمبري بالنجاح والتفوق ليك يا عزيزي/عزيزتي!',
          },
        },
      ],
    },
  ],
};
