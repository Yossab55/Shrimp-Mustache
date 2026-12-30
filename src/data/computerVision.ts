import { Course } from '../types/course';

export const computerVisionCourse: Course = {
  slug: 'computer-vision',
  code: 'CS401',
  title: {
    en: 'Computer Vision',
    ar: 'الرؤية بالحاسب (Computer Vision)',
  },
  shortDescription: {
    en: 'Digital image geometry, OpenCV BGR pipelines, Perceptron learning, spatial histograms, CNNs, Object Detection, and Image Segmentation.',
    ar: 'هندسة الصور الرقمية، معالجة OpenCV، شبكة Perceptron، الهستوجرام، شبكات CNN، كشف الكائنات (Object Detection)، وتجزئة الصور (Image Segmentation).',
  },
  lecturer: {
    en: 'Dr. Mohamed Mead',
    ar: 'د. محمد ميعاد',
  },
  lectureCount: 6,
  examCoverage: {
    en: 'Lectures 1–6 + Sheets 1 & 2 + Mid 24/25, Mid 26/27 & Final 2026',
    ar: 'المحاضرات ١–٦ + شيت ١ و٢ + ميدترم ٢٤/٢٥ و٢٦/٢٧ + فاينال ٢٠٢٦',
  },
  pageEstimate: {
    en: '~20 pages',
    ar: '~٢٠ صفحة',
  },
  accentEmoji: '👁️',
  badges: [
    { en: '6 Lectures Complete', ar: '٦ محاضرات كاملة' },
    { en: 'Mid + Final 2026 Mapped', ar: 'ميدترم + فاينال ٢٠٢٦ محلول' },
  ],
  sections: [
    // =========================================================================
    // SECTION 1: LECTURE 1
    // =========================================================================
    {
      id: 'cv-lec-1',
      numberLabel: { en: 'Lecture 1', ar: 'المحاضرة ١' },
      title: {
        en: 'Image Representation, OpenCV & 2D Geometric Transformations',
        ar: 'تمثيل الصور الرقمية و OpenCV والتحويلات الهندسية ثنائية الأبعاد',
      },
      subtitle: {
        en: 'Core foundations, Byte Image vs. Grayscale nuances, BGR/RGB conversion, and 3x3 homogeneous matrices.',
        ar: 'الأساسيات النظرية، الفرق بين Byte Image و Grayscale، تحويل BGR إلى RGB، ومصفوفات التحويل الهندسي.',
      },
      sectionType: 'lecture',
      estimatedReadMinutes: 12,
      blocks: [
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Computer Vision vs. Image Processing & Core Tasks',
            ar: 'الفرق بين الرؤية بالحاسب ومعالجة الصور والمهام الأساسية',
          },
          examTag: 'repeated',
          examSource: 'Mid 24/25, Mid 26/27, Final 2026',
        },
        {
          type: 'paragraph',
          text: {
            en: '**Computer Vision** is concerned with modeling and replicating human visual understanding using computer software and hardware. Its core goal is reconstructing, interpreting, and understanding a **3D scene from its 2D images** based on understanding the content of digital images.',
            ar: 'يهتم علم **Computer Vision** بمحاكاة الرؤية البشرية باستخدام البرمجيات والعتاد لفهم المشاهد البصرية. وهدفه الأساسي هو إعادة بناء وتفسير وفهم **مشهد ثلاثي الأبعاد (3D) من صوره ثنائية الأبعاد (2D)** اعتماداً على فهم محتوى الصور الرقمية.',
          },
          examTag: 'repeated',
          examSource: 'Final 2026 Q4–Q5 & Q8',
          isExamQuestion: true,
        },
        {
          type: 'image',
          src: '/assets/cv_vision_pipeline.png',
          alt: {
            en: 'Computer Vision vs Human Vision Pipeline from Lecture 1',
            ar: 'مقارنة مسار الرؤية بالحاسب بالرؤية البشرية من المحاضرة الأولى',
          },
          caption: {
            en: 'Lecture 1 (p. 5): Biological eye-to-brain vision vs. camera-to-computer interpretation.',
            ar: 'المحاضرة ١ (ص ٥): مقارنة الرؤية البشرية (العين والدماغ) بالرؤية الحاسوبية (الكاميرا والخوارزميات).',
          },
        },
        {
          type: 'image',
          src: '/diagrams/cv-pipeline.svg',
          alt: {
            en: 'Image Processing vs Computer Vision Pipeline Diagram',
            ar: 'مخطط مقارنة معالجة الصور والرؤية بالحاسب',
          },
          caption: {
            en: 'Image Processing outputs an image only (Image -> Image); Computer Vision outputs high-level understanding (Image -> Information).',
            ar: 'في معالجة الصور المخرج هو **صورة فقط** (Image -> Image)، أما في الرؤية بالحاسب فالمخرج هو **فهم ومعلومات** (Image -> Information).',
          },
          examTag: 'repeated',
          examSource: 'Mid 24/25 Q5, Mid 26/27 Q5, Final 2026 Q6',
          isExamQuestion: true,
        },
        {
          type: 'bullets',
          title: {
            en: 'Core Computer Vision Tasks & Applications',
            ar: 'المهام الأساسية وتطبيقات Computer Vision',
          },
          items: [
            {
              text: {
                en: '**Image Classification**: Assigns a class label to an entire image; **Convolutional Neural Networks (CNN)** are the standard algorithm.',
                ar: '**تصنيف الصور (Image Classification)**: إعطاء تصنيف عام للصورة كاملة، وتُعد شبكات **CNN** الخوارزمية الأشهر لهذه المهمة.',
              },
              examTag: 'repeated',
              examSource: 'Mid 24/25 Q2, Mid 26/27 Q2, Sheet 1 Q1',
            },
            {
              text: {
                en: '**Object Detection**: The process of finding and localizing instances of real-world objects in images or videos using bounding boxes.',
                ar: '**كشف الكائنات (Object Detection)**: عملية إيجاد وتحديد مواقع الكائنات الحقيقية داخل الصور أو الفيديو باستخدام صناديق محيطة (Bounding Boxes).',
              },
              examTag: 'repeated',
              examSource: 'Mid 24/25 Q8, Mid 26/27 Q8, Final 2026 Q9',
            },
            {
              text: {
                en: '**Image Segmentation**: Partitions an image into meaningful pixel-level regions; **K-means clustering** is a common classical segmentation algorithm.',
                ar: '**تجزئة الصور (Image Segmentation)**: تقسيم الصورة إلى مناطق ذات معنى على مستوى البكسل؛ ومن أشهر خوارزمياتها الكلاسيكية **K-means clustering**.',
              },
              examTag: 'repeated',
              examSource: 'Mid 24/25 Q4, Final 2026 Q3',
            },
            {
              text: {
                en: '**Optical Character Recognition (OCR)**: Technique used to recognize and understand text in images, scanned documents, or license plates.',
                ar: '**التعرف الضوئي على الحروف (OCR)**: تقنية لاستخراج وفهم النصوص المكتوبة داخل الصور أو المستندات الممسوحة.',
              },
              examTag: 'repeated',
              examSource: 'Mid 24/25 Q3, Mid 26/27 Q3, Final 2026 Q2',
            },
            {
              text: {
                en: '**NOT Computer Vision Tasks**: **Speech recognition** (audio/NLP) and **identifying the sentiment of a sentence** (NLP) are NOT CV tasks or applications.',
                ar: '**مهام ليست من Computer Vision**: التعرف على الكلام (**Speech recognition**) وتحليل مشاعر الجمل (**Sentiment analysis**) تتبعان معالجة الصوت واللغات وليستا من الرؤية بالحاسب.',
              },
              examTag: 'repeated',
              examSource: 'Mid 24/25 Q1, Final 2026 Q1 & Q14',
            },
            {
              text: {
                en: '**Applications**: Robotics, Medicine, Security, Safety, Virtual Fitting, Interactive Gaming (Kinect), Automated Visual Inspection, and Facial Recognition.',
                ar: '**التطبيقات**: الروبوتات، الطب، الأمن، السلامة، القياس الافتراضي، ألعاب Kinect التفاعلية، الفحص الصناعي الآلي، والتعرف على الوجوه.',
              },
              examTag: 'repeated',
              examSource: 'Mid 24/25 Q6, Final 2026 Q7',
            },
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Digital Image Formats, OpenCV & NumPy Arrays',
            ar: 'تنسيقات الصور الرقمية ومكتبة OpenCV ومصفوفات NumPy',
          },
          examTag: 'repeated',
          examSource: 'Mid 24/25, Mid 26/27, Final 2026',
        },
        {
          type: 'bullets',
          items: [
            {
              text: {
                en: '**Pixel**: Short for picture element — the smallest unit of information that makes up a digital picture, modeled as $f(x, y)$.',
                ar: '**البكسل (Pixel)**: اختصار لعنصر الصورة، وهو أصغر وحدة معلومات تكوّن الصورة الرقمية ويُعبر عنه بالدالة $f(x, y)$.',
              },
              examTag: 'on-exam',
              examSource: 'Final 2026 Q11, Sheet 1 Q9',
            },
            {
              text: {
                en: '**Byte Image (8-bit, 0–255)**: Each pixel is stored as an 8-bit unsigned integer (`uint8`) from $0$ (black) to $255$ (white). Color images are 3D tensors of shape $(H \\times W \\times 3)$.',
                ar: '**الصورة البايتية (Byte Image)**: يُخزن البكسل كعدد صحيح 8-bit (`uint8`) في المدى من $0$ (أسود) إلى $255$ (أبيض). أما الصورة الملونة فهي مصفوفة ثلاثية الأبعاد $(H \\times W \\times 3)$.',
              },
              examTag: 'repeated',
              examSource: 'Mid 24/25 Q9, Mid 26/27 Q9, Final 2026 Q10',
            },
            {
              text: {
                en: '**OpenCV (Open Computer Vision)**: The standard open-source CV library. `cv2.imread()` loads images as NumPy `ndarray` in **BGR** (Blue-Green-Red) order, whereas Matplotlib expects **RGB**.',
                ar: '**مكتبة OpenCV**: اختصار لـ **Open Computer Vision** وهي أشهر مكتبة مفتوحة المصدر للرؤية بالحاسب. تقرأ `cv2.imread()` الصور كمصفوفة NumPy بترتيب **BGR** بينما يتوقع Matplotlib ترتيب **RGB**.',
              },
              examTag: 'repeated',
              examSource: 'Mid 24/25 Q12–Q15, Final 2026 Q16–Q17',
            },
            {
              text: {
                en: '**Importing NumPy**: Always imported using the standard alias `import numpy as np`.',
                ar: '**استيراد NumPy**: يتم بالصيغة القياسية `import numpy as np`.',
              },
              examTag: 'repeated',
              examSource: 'Mid 24/25 Q14, Mid 26/27 Q14',
            },
          ],
        },
        {
          type: 'callout',
          variant: 'exam-trap',
          title: {
            en: 'Exam Key Nuance: "Byte image" vs. "Grayscale"',
            ar: 'تنبيه امتحاني مهم: Byte image أم Grayscale؟',
          },
          body: {
            en: 'For the MCQ *"Which is the most common pixel format where this number is stored as an 8-bit integer giving a range of possible values from 0 to 255?"*: **Sheet 1** printed `(d) Grayscale`, whereas **Midterm 24/25, Midterm 26/27, and Final 2026** all treat `(a) Byte image` as the exact format answer (Grayscale is the color mode, Byte image is the 8-bit pixel format). Always choose **Byte image** on exams!',
            ar: 'في سؤال *"أكثر صيغة بكسل شيوعاً تُخزن كعدد صحيح 8-bit من 0 إلى 255"*: طُبع في **شيت ١** الإجابة `Grayscale`، لكن في **ميدترم ٢٤/٢٥ وميدترم ٢٦/٢٧ وفاينال ٢٠٢٦** الإجابة المعتمدة هي `Byte image` (لأن Grayscale هو وضع الألوان أما Byte image فهو صيغة التخزين 8-bit). اختر **Byte image** في الامتحان!',
          },
          examSource: 'Mid 24/25 Q9 & Final 2026 Q10',
          isExamQuestion: true,
        },
        {
          type: 'code',
          language: 'python',
          caption: {
            en: 'OpenCV BGR->RGB Fix & 3 Ways to Convert Images to NumPy Arrays (Midterm Free Response)',
            ar: 'تحويل BGR إلى RGB و ٣ طرق لتحويل الصور إلى مصفوفة NumPy (سؤال مقالي في الميدترم)',
          },
          examTag: 'on-exam',
          examSource: 'Mid 24/25 Q2-A & Q2-B',
          isExamQuestion: true,
          code: `import cv2
import numpy as np
from PIL import Image
from tensorflow.keras.preprocessing.image import load_img, img_to_array

# 1) OpenCV: cv2.imread() already returns a NumPy ndarray (in BGR order!)
img = cv2.imread("sample.jpg")
fix_img = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)  # Fix inverted colors for plt.imshow()

# 2) PIL / Pillow: open image then cast to NumPy array
pil_img = Image.open("sample.jpg")
img_np = np.array(pil_img)  # or np.asarray(pil_img)

# 3) Keras / TensorFlow: load_img + img_to_array
k_img = load_img("sample.jpg")
k_np = img_to_array(k_img)`,
        },
        {
          type: 'heading',
          level: 3,
          text: {
            en: '2D Geometric Transformations (Translation, Scaling, Rotation)',
            ar: 'التحويلات الهندسية ثنائية الأبعاد (الإزاحة والتحجيم والدوران)',
          },
          examTag: 'repeated',
          examSource: 'Mid 26/27 Q17–Q18, Final 2026 Q18–Q20',
        },
        {
          type: 'image',
          src: '/assets/cv_2d_transforms_matrices.png',
          alt: {
            en: '3x3 Homogeneous Transformation Matrices for Translation, Rotation, and Scaling',
            ar: 'مصفوفات التحويل المتجانسة 3x3 للإزاحة والدوران والتحجيم',
          },
          caption: {
            en: 'Lecture 1 (p. 48): 3x3 homogeneous matrix representations unify translation, rotation, and scaling into matrix multiplication.',
            ar: 'المحاضرة ١ (ص ٤٨): المصفوفات المتجانسة 3x3 توحّد الإزاحة والدوران والتحجيم في عملية ضرب مصفوفات.',
          },
        },
        {
          type: 'math',
          caption: {
            en: '2D Translation, Scaling & Rotation Equations + 3x3 Homogeneous Matrices',
            ar: 'معادلات ومصفوفات الإزاحة والتحجيم والدوران ثنائية الأبعاد',
          },
          examTag: 'repeated',
          examSource: 'Final 2026 Q18–Q20 & Sheet 1',
          isFormula: true,
          latex: String.raw`P' = P + T, \quad T = \begin{bmatrix} 1 & 0 & t_x \\ 0 & 1 & t_y \\ 0 & 0 & 1 \end{bmatrix}, \quad S = \begin{bmatrix} s_x & 0 & 0 \\ 0 & s_y & 0 \\ 0 & 0 & 1 \end{bmatrix}, \quad R(\theta) = \begin{bmatrix} \cos\theta & -\sin\theta & 0 \\ \sin\theta & \cos\theta & 0 \\ 0 & 0 & 1 \end{bmatrix}`,
        },
        {
          type: 'bullets',
          items: [
            {
              text: {
                en: '**Translation Equation**: Matrix form is $P\' = P + T$ ($x_{\\text{new}} = x_{\\text{old}} + t_x$, $y_{\\text{new}} = y_{\\text{old}} + t_y$). **Sheet 1 typo alert**: Sheet 1 printed `a) P\'=P-T`, which is wrong; Mid 26/27 & Final 2026 confirm `P\' = P + T`.',
                ar: '**معادلة الإزاحة**: الصيغة المصفوفية هي $P\' = P + T$. **تنبيه خطأ مطبعي في شيت ١**: طُبع في الشيت `P\'=P-T` بالخطأ، والصواب رياضياً وفي امتحانات ميدترم ٢٦/٢٧ وفاينال ٢٠٢٦ هو `P\' = P + T`.',
              },
              examTag: 'trap',
              examSource: 'Mid 26/27 Q17 & Final 2026 Q19',
            },
            {
              text: {
                en: '**Numeric Translation Problem**: Given $P = (5, 7, 3)$ and $T = (-2, -1, 3)$, the translated point is $P_1 = (5 - 2,\\; 7 - 1,\\; 3 + 3) = (3, 6, 6)$. Watch out for faint minus signs in scanned Final 2026 copies!',
                ar: '**مسألة الإزاحة الرقمية**: إذا كانت النقطة $P = (5, 7, 3)$ ومعامل الإزاحة $T = (-2, -1, 3)$، فإن $P_1 = (5-2,\\; 7-1,\\; 3+3) = (3, 6, 6)$. احذر من قراءة علامات السالب بشكل خاطئ في النسخ المصورة من فاينال ٢٠٢٦!',
              },
              examTag: 'trap',
              examSource: 'Mid 26/27 Q18 & Final 2026 Q20',
            },
            {
              text: {
                en: '**Scaling Factors**: If $s_x, s_y < 1$, scaling **reduces the size of the object**; if $s_x, s_y > 1$, it **increases the size of the object**.',
                ar: '**معاملات التحجيم (Scaling)**: إذا كانت $s_x, s_y < 1$ فإنها **تُقلص حجم الكائن**، وإذا كانت $> 1$ فإنها **تُكبر حجم الكائن**.',
              },
              examTag: 'repeated',
              examSource: 'Final 2026 Q18 & Sheet 1',
            },
            {
              text: {
                en: '**2D Rotation**: $x\' = x\\cos\\theta - y\\sin\\theta$ and $y\' = x\\sin\\theta + y\\cos\\theta$.',
                ar: '**الدوران ثنائي الأبعاد**: $x\' = x\\cos\\theta - y\\sin\\theta$ و $y\' = x\\sin\\theta + y\\cos\\theta$.',
              },
              examTag: 'on-exam',
              examSource: 'Sheet 1 Old',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SECTION 2: LECTURE 2
    // =========================================================================
    {
      id: 'cv-lec-2',
      numberLabel: { en: 'Lecture 2', ar: 'المحاضرة ٢' },
      title: {
        en: 'Biological vs. Artificial Neurons, Perceptron & Learning Paradigms',
        ar: 'الخلية العصبية البيولوجية والاصطناعية وقاعدة Perceptron وأنماط التعلم',
      },
      subtitle: {
        en: 'Neuron anatomy, firing thresholds, Perceptron error-correction rule, XOR non-separability, and RNNs.',
        ar: 'تشريح الخلية العصبية، عتبة الإطلاق، قاعدة تحديث الأوزان، مشكلة XOR، والشبكات التكرارية RNN.',
      },
      sectionType: 'lecture',
      estimatedReadMinutes: 10,
      blocks: [
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Biological Neuron vs. Artificial Neural Network (ANN)',
            ar: 'مقارنة الخلية العصبية البيولوجية بالشبكة العصبية الاصطناعية',
          },
          examTag: 'repeated',
          examSource: 'Mid 26/27 Q19–Q20, Final 2026 Q33–Q37',
        },
        {
          type: 'image',
          src: '/assets/cv_bio_vs_ann.png',
          alt: {
            en: 'Biological Neuron vs Artificial Neuron Mapping',
            ar: 'مقارنة الخلية العصبية البيولوجية بالخلية الاصطناعية',
          },
          caption: {
            en: 'Lecture 2 (p. 22): Mapping Dendrites -> Inputs, Soma -> Summation, Synapses -> Weights, and Axon -> Output.',
            ar: 'المحاضرة ٢ (ص ٢٢): ربط الزوائد الشجرية (Dendrites) بالمدخلات، الجسم (Soma) بالجمع، المشابك (Synapses) بالأوزان، والمحور (Axon) بالمخرج.',
          },
        },
        {
          type: 'table',
          caption: {
            en: 'Biological vs. Artificial Neuron High-Yield Mapping',
            ar: 'جدول مطابقة أجزاء الخلية العصبية للامتحان',
          },
          examTag: 'repeated',
          examSource: 'Final 2026 Q34–Q37 & Sheet 1',
          headers: [
            { en: 'Biological Component', ar: 'الجزء البيولوجي' },
            { en: 'Exam Key Description', ar: 'الوصف المتكرر في الامتحان' },
            { en: 'ANN Equivalent', ar: 'المقابل في ANN' },
          ],
          rows: [
            [
              { en: '**Dendrites**', ar: '**الزوائد الشجرية (Dendrites)**' },
              {
                en: '**Fibers of nerves**, shaped like a **tree**, act as **receptors** receiving signals.',
                ar: '**ألياف عصبية** شكلها يشبه **الشجرة (Tree)** وتعمل كمستقبلات (**Receptors**).',
              },
              { en: 'Input features ($x_i$)', ar: 'المدخلات ($x_i$)' },
            ],
            [
              { en: '**Soma (Cell Body)**', ar: '**جسم الخلية (Soma)**' },
              {
                en: 'Integrates incoming electrical potentials; cell **fires** at a **steady threshold value**.',
                ar: 'تجمع الإشارات الواردة؛ وتُطلق الخلية إشارة فقط عند الوصول إلى **عتبة ثابتة (Steady threshold)**.',
              },
              { en: 'Summation + Activation ($\\sum w_i x_i + b$)', ar: 'دالة الجمع + التنشيط' },
            ],
            [
              { en: '**Axon**', ar: '**المحور العصبي (Axon)**' },
              {
                en: 'Fibers acting as **transmission lines** sending activation signals to other neurons.',
                ar: 'ألياف تعمل كـ **خطوط نقل (Transmission lines)** لإرسال الإشارات لخلايا أخرى.',
              },
              { en: 'Neuron output ($\\hat{y}$)', ar: 'مخرج الخلية ($\\hat{y}$)' },
            ],
            [
              { en: '**Synapses**', ar: '**المشابك العصبية (Synapses)**' },
              {
                en: 'Junctions where **chemical reactions** take place to modulate signal strength.',
                ar: 'مناطق التقاء تحدث فيها **التفاعلات الكيميائية (Chemical reactions)** لتحديد قوة الإشارة.',
              },
              { en: 'Connection weights ($w_i$)', ar: 'أوزان الروابط ($w_i$)' },
            ],
          ],
        },
        {
          type: 'bullets',
          title: {
            en: 'Essential Brain & ANN Exam Facts',
            ar: 'حقائق امتحانية أساسية عن الدماغ والشبكات العصبية',
          },
          items: [
            {
              text: {
                en: '**No Central Control in Brain**: Unlike a computer CPU, there is **NO** central control in the biological brain — information is processed **locally and distributedly**.',
                ar: '**لا يوجد تحكم مركزي في الدماغ**: على عكس الحاسب، لا توجد وحدة تحكم مركزية في الدماغ، بل تُعالج المعلومات **محلياً وبشكل موزع**.',
              },
              examTag: 'on-exam',
              examSource: 'Sheet 1 New Lec 2 Q1',
            },
            {
              text: {
                en: '**Three Parts of a Neuron**: **Dendrite, Soma, Axon**. Fundamental unit of a network: **Neuron**.',
                ar: '**الأجزاء الثلاثة للخلية العصبية**: **Dendrite, Soma, Axon**. والوحدة الأساسية للشبكة هي **Neuron**.',
              },
              examTag: 'repeated',
              examSource: 'Mid 26/27 Q19 & Final 2026 Q33',
            },
            {
              text: {
                en: '**Two Subjects Associated with NNs**: **Biology & Artificial-engineering**.',
                ar: '**التخصصان المرتبطان بالشبكات العصبية**: **Biology & Artificial-engineering**.',
              },
              examTag: 'repeated',
              examSource: 'Mid 26/27 Q20 & Sheet 1 Q7',
            },
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Perceptron Learning Rule & Linear Separability',
            ar: 'قاعدة تعلم Perceptron وقابلية الفصل الخطي',
          },
          examTag: 'repeated',
          examSource: 'Final 2026 Q39–Q40, Sheet 1 & Sheet 2',
        },
        {
          type: 'image',
          src: '/assets/cv_and_or_xor.png',
          alt: {
            en: 'Linear Separability of AND/OR vs Non-Linearly Separable XOR',
            ar: 'قابلية الفصل الخطي لبوابتي AND و OR مقارنة بـ XOR غير القابلة للفصل خطياً',
          },
          caption: {
            en: 'Lecture 2 (p. 31): Single-layer Perceptron separates AND/OR with one straight line, but fails on XOR.',
            ar: 'المحاضرة ٢ (ص ٣١): الـ Perceptron أحادي الطبقة يفصل AND و OR بخط مستقيم واحد، لكنه يعجز عن حل XOR.',
          },
        },
        {
          type: 'math',
          caption: {
            en: 'Perceptron Learning Rule (Error-Correction Learning)',
            ar: 'معادلة تحديث أوزان Perceptron (التعلم بتصحيح الخطأ)',
          },
          examTag: 'repeated',
          examSource: 'Lec 2 & Final 2026 Q39',
          isFormula: true,
          latex: String.raw`W_{\text{new}} = W_{\text{old}} + \alpha \cdot X \cdot (\text{Target} - \text{Output}), \qquad 0 < \alpha < 1`,
        },
        {
          type: 'bullets',
          items: [
            {
              text: {
                en: '**Error-Correction Learning**: Strictly a **supervised learning** technique because the desired `Target` output is known and compared against `Output`.',
                ar: '**التعلم بتصحيح الخطأ (Error-correction learning)**: يُعد **تعلماً موجهاً (Supervised learning)** لأن المخرج المطلوب (`Target`) معروف مسبقاً.',
              },
              examTag: 'repeated',
              examSource: 'Final 2026 Q39 & Sheet 1 Q16',
            },
            {
              text: {
                en: '**Single-Layer Perceptron Capability**: Deals with **linearly separable data only** (AND, OR). Solving XOR requires hidden layers (Multi-Layer Perceptron / MLP).',
                ar: '**حدود الـ Perceptron أحادي الطبقة**: يتعامل مع **البيانات القابلة للفصل خطياً فقط** (مثل AND و OR)، ولا يستطيع حل XOR بدون طبقات مخفية.',
              },
              examTag: 'repeated',
              examSource: 'Final 2026 Q40, Sheet 1 Q15, Sheet 2',
            },
            {
              text: {
                en: '**Supervised vs. Unsupervised**: Naive Bayes, Linear Regression, and Decision Trees are **Supervised**; **PCA (Principal Component Analysis)**, K-Means, and SOM are **Unsupervised**.',
                ar: '**التعلم الموجه مقابل غير الموجه**: Naive Bayes و Linear Regression و Decision Tree تعلّم موجه؛ بينما **PCA** و K-Means تعلّم **غير موجه (Unsupervised)**.',
              },
              examTag: 'repeated',
              examSource: 'Sheet 1 New Lec 2 Q4',
            },
            {
              text: {
                en: '**RNN, Epoch & Backpropagation**: **RNN** handles **sequential data** (NLP, time series). An **Epoch** is the number of times the entire dataset passes through the network during training. **Backpropagation** is based on **gradient descent along the error surface** (`True`).',
                ar: '**شبكات RNN والـ Epoch والـ Backpropagation**: تُستخدم **RNN** لمعالجة **البيانات المتسلسلة**؛ الـ **Epoch** هو عدد مرات مرور كامل البيانات عبر الشبكة؛ والـ **Backpropagation** يعتمد على **الانحدار التدرجي (Gradient descent)** على سطح الخطأ (`True`).',
              },
              examTag: 'repeated',
              examSource: 'Mid 26/27 Q16, Final 2026 Q12–Q13, Q32, Q38',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SECTION 3: LECTURES 3 & 4
    // =========================================================================
    {
      id: 'cv-lec-3-4',
      numberLabel: { en: 'Lectures 3 & 4', ar: 'المحاضرات ٣ و ٤' },
      title: {
        en: 'AI Hierarchy, Spatial Histograms & Transfer Learning',
        ar: 'التسلسل الهرمي للذكاء الاصطناعي والهستوجرام ونقل التعلم (Transfer Learning)',
      },
      subtitle: {
        en: 'AI > ML > DL Venn diagram, histogram linearization in the spatial domain, and the 2x2 transfer learning matrix.',
        ar: 'مخطط AI > ML > DL، معادلة الهستوجرام في المجال المكاني، ومصفوفة التجميد والضبط الدقيق في Transfer Learning.',
      },
      sectionType: 'lecture',
      estimatedReadMinutes: 10,
      blocks: [
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'AI vs. Machine Learning vs. Deep Learning Hierarchy',
            ar: 'التسلسل الهرمي بين AI و ML و DL',
          },
          examTag: 'on-exam',
          examSource: 'Sheet 1 New Lec 2 Q17',
        },
        {
          type: 'image',
          src: '/assets/cv_ai_ml_dl.png',
          alt: {
            en: 'Concentric Venn Diagram showing AI > ML > DL',
            ar: 'مخطط فين يوضح احتواء AI لـ ML واحتواء ML لـ DL',
          },
          caption: {
            en: 'Lecture 3–4 (p. 2): Artificial Intelligence is the superset containing Machine Learning, which contains Deep Learning.',
            ar: 'المحاضرة ٣–٤ (ص ٢): الذكاء الاصطناعي (AI) يشمل تعلم الآلة (ML) الذي يشمل بدوره التعلم العميق (DL).',
          },
        },
        {
          type: 'callout',
          variant: 'exam-trap',
          title: {
            en: 'Hierarchy Exam Trap: Deep Learning vs. "All of these"',
            ar: 'فخ شائع في الشيت: Deep Learning أم "كل ما سبق"؟',
          },
          body: {
            en: 'Question: *"A subset of machine learning that involves systems that think and learn like humans using artificial neural networks."* The ONLY correct answer is **c) Deep Learning** — never choose "All of these", because Artificial Intelligence is a **superset** of ML, not a subset of ML!',
            ar: 'السؤال: *"فرع جزئي من Machine Learning يعتمد على الشبكات العصبية الاصطناعية"* — الإجابة الصحيحة هي **Deep Learning** فقط، ولا تختر "كل ما سبق" أبداً لأن الذكاء الاصطناعي هو المظلة الأكبر من ML وليس فرعاً منه!',
          },
          examSource: 'Sheet 1 New Lec 2 Q17 & Sheet 2',
          isExamQuestion: true,
        },
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Image Histograms & Histogram Equalization (Linearization)',
            ar: 'الهستوجرام وتحسين التباين (Histogram Linearization)',
          },
          examTag: 'repeated',
          examSource: 'Mid 26/27 Q11 & Sheet 1 Lec 3',
        },
        {
          type: 'image',
          src: '/assets/cv_histogram_feature.png',
          alt: {
            en: '3x3 Pixel Intensity Matrix Mapped to Intensity Histogram',
            ar: 'تحويل مصفوفة بكسلات 3x3 إلى رسم بياني للتكرارات (Histogram)',
          },
          caption: {
            en: 'Lecture 3–4 (p. 18): A histogram is a 2D bar plot counting pixel frequencies across intensity values 0–255.',
            ar: 'المحاضرة ٣–٤ (ص ١٨): الهستوجرام رسم بياني ثنائي الأبعاد يحسب تكرار كل شدة إضاءة من 0 إلى 255.',
          },
        },
        {
          type: 'bullets',
          items: [
            {
              text: {
                en: '**Histogram Domain**: Image histograms are processed strictly in the **spatial domain** (pixel intensity distributions across coordinates).',
                ar: '**مجال عمل الهستوجرام**: تُعالج تقنيات الهستوجرام في **المجال المكاني (Spatial domain)** مباشرة على قيم البكسلات.',
              },
              examTag: 'repeated',
              examSource: 'Sheet 1 New Lec 3 Q3',
            },
            {
              text: {
                en: '**Dark vs. Bright Images**: In a **dark image**, histogram components cluster on the **low side** of the intensity scale (near $0$); in a **bright image**, they shift toward the **high side / right** (near $255$).',
                ar: '**الصورة المظلمة مقابل المضيئة**: في **الصورة المظلمة (Dark)** تتركز القيم في **الجانب المنخفض (Low side)** قرب $0$، أما في الصورة الساطعة فتتجه لليمين قرب $255$.',
              },
              examTag: 'repeated',
              examSource: 'Sheet 1 New Lec 3 Q1',
            },
            {
              text: {
                en: '**Histogram Equalization = Histogram Linearization**: Stretches the histogram across the entire $0$–$255$ spectrum to maximize image contrast and enhance visual quality.',
                ar: '**معادلة الهستوجرام (Histogram Equalization)**: تُعرف أيضاً باسم **Histogram Linearization** وتعمل على فرد توزيع القيم عبر كامل المدى $0$–$255$ لرفع التباين وتحسين الصورة.',
              },
              examTag: 'repeated',
              examSource: 'Mid 26/27 Q11 & Sheet 1 Lec 3 Q2',
            },
            {
              text: {
                en: '**Histogram Segmentation**: Thresholding separates objects from background (e.g., isolating a rose from a white background peaking near $255$). `image.flatten()` converts the 2D/3D array to 1D so every pixel is counted.',
                ar: '**التجزئة عبر الهستوجرام**: تحديد عتبة (Threshold) لفصل الكائن عن الخلفية (مثل فصل وردة عن خلفية بيضاء قرب $255$). وتُستخدم `image.flatten()` لتحويل المصفوفة إلى بُعد واحد لعدّ كل بكسل.',
              },
            },
          ],
        },
        {
          type: 'code',
          language: 'python',
          caption: {
            en: 'Plotting a Grayscale Histogram in OpenCV + Matplotlib (Lecture 3–4 Lab)',
            ar: 'رسم الهستوجرام لصورة رمادية باستخدام OpenCV و Matplotlib',
          },
          code: `import cv2
import matplotlib.pyplot as plt

image = cv2.imread("cat.4028.jpg", cv2.IMREAD_GRAYSCALE)
plt.hist(image.flatten(), 256, [0, 256])  # Flatten 2D array -> 1D vector of intensities
plt.show()`,
        },
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Transfer Learning: Convolutional Base vs. Classifier Head',
            ar: 'نقل التعلم (Transfer Learning): القاعدة الالتفافية مقابل رأس التصنيف',
          },
          examTag: 'repeated',
          examSource: 'Final 2026 Q27 & Sheet 2 Q6',
        },
        {
          type: 'image',
          src: '/assets/cv_transfer_learning.png',
          alt: {
            en: '2x2 Transfer Learning Freezing and Fine-Tuning Decision Matrix',
            ar: 'مصفوفة القرار 2x2 لتجميد أو ضبط طبقات Transfer Learning',
          },
          caption: {
            en: 'Lecture 3–4 (p. 52): Freezing vs. fine-tuning depends on dataset size (Small vs. Large) and similarity (Similar vs. Different).',
            ar: 'المحاضرة ٣–٤ (ص ٥٢): قرار تجميد الطبقات أو إعادة تدريبها يعتمد على حجم البيانات الجديدة ومدى تشابهها مع بيانات النموذج الأصلي.',
          },
        },
        {
          type: 'callout',
          variant: 'repeated-exam',
          title: {
            en: 'Primary Advantage of Pre-Trained CNN Models',
            ar: 'الميزة الأساسية لاستخدام نماذج CNN المدربة مسبقاً',
          },
          body: {
            en: 'When asked *"What is the primary advantage of using pre-trained CNN models?"*, the exact exam answer is **Improved performance on new tasks** (higher initial accuracy, steeper learning curve/slope, faster convergence, and no need for massive labeled datasets).',
            ar: 'عند السؤال عن *"الميزة الأساسية لاستخدام نماذج CNN المدربة مسبقاً"*، الإجابة المعتمدة في الامتحان هي **Improved performance on new tasks** (أداء أفضل على المهام الجديدة، بداية أعلى، ومنحنى تعلم أسرع مع بيانات أقل).',
          },
          examSource: 'Final 2026 Q27 & Sheet 2 Q6',
          isExamQuestion: true,
        },
        {
          type: 'table',
          caption: {
            en: 'Transfer Learning 2x2 Decision Matrix (Dataset Size × Similarity)',
            ar: 'مصفوفة اتخاذ القرار في Transfer Learning حسب حجم البيانات وتشابهها',
          },
          headers: [
            { en: 'Target Dataset Scenario', ar: 'سيناريو البيانات المستهدفة' },
            { en: 'Freezing / Fine-Tuning Strategy', ar: 'استراتيجية التجميد والضبط الدقيق' },
          ],
          rows: [
            [
              { en: '**Small & Similar**', ar: '**صغيرة ومتشابهة**' },
              {
                en: 'Freeze the **convolutional base**; train only the new **classifier head** (top 1–2 layers) to prevent overfitting.',
                ar: 'تجميد القاعدة الالتفافية (Conv Base) وتدريب رأس التصنيف الجديد فقط لتجنب Overfitting.',
              },
            ],
            [
              { en: '**Large & Similar**', ar: '**كبيرة ومتشابهة**' },
              {
                en: 'Unfreeze more upper convolutional layers and fine-tune with a **small learning rate**.',
                ar: 'فك تجميد الطبقات العليا وإعادة ضبطها بمعدل تعلم منخفض (Small learning rate).',
              },
            ],
            [
              { en: '**Small & Different**', ar: '**صغيرة ومختلفة**' },
              {
                en: 'Fine-tune layers closer to the input / use mid-level representations carefully to adapt features.',
                ar: 'ضبط طبقات أقرب للمدخلات لتعلم خصائص تناسب المجال المختلف.',
              },
            ],
            [
              { en: '**Large & Different**', ar: '**كبيرة ومختلفة**' },
              {
                en: 'Fine-tune the **entire pre-trained model** end-to-end while keeping pre-trained weights as smart initialization.',
                ar: 'إعادة تدريب وضبط الشبكة بالكامل مع الاستفادة من الأوزان المبدئية الجاهزة.',
              },
            ],
          ],
        },
      ],
    },

    // =========================================================================
    // SECTION 4: LECTURES 5 & 6 — CNNs DEEP DIVE
    // =========================================================================
    {
      id: 'cv-lec-5-6-cnn',
      numberLabel: { en: 'Lectures 5 & 6', ar: 'المحاضرات ٥ و ٦ (CNNs)' },
      title: {
        en: 'CNNs Deep Dive: Filters, ReLU, RGB Convolution, Pooling, Padding & Strides',
        ar: 'التعمق في CNN: المرشحات و ReLU والتفاف RGB والتجميع و Padding و Strides',
      },
      subtitle: {
        en: 'Everything from classical Sobel kernels to multi-filter RGB math, pooling, 5 padding modes, and strided output formulas.',
        ar: 'من مرشحات Sobel الكلاسيكية إلى حسابات RGB متعددة المرشحات والتجميع وأنواع Padding وقانون حساب الأبعاد.',
      },
      sectionType: 'lecture',
      estimatedReadMinutes: 16,
      blocks: [
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Classical Handcrafted Filters vs. Learned CNN Kernels',
            ar: 'المرشحات الكلاسيكية اليدوية مقابل مرشحات CNN المتعلَّمة',
          },
          examTag: 'repeated',
          examSource: 'Final 2026 Q21–Q22, Sheet 2 Q1',
        },
        {
          type: 'image',
          src: '/assets/cv_edge_kernels.png',
          alt: {
            en: 'Vertical, Horizontal, Sobel, and Scharr Edge Detection Kernels',
            ar: 'مصفوفات كشف الحواف: العمودية والأفقية و Sobel و Scharr',
          },
          caption: {
            en: 'Lecture 5–6 (p. 10): Classical fixed filters (Vertical, Horizontal, Sobel, Scharr) detect oriented edges without learning from data.',
            ar: 'المحاضرة ٥–٦ (ص ١٠): المرشحات الكلاسيكية المصممة يدوياً (مثل Sobel و Scharr) تكتشف الحواف لكنها ثابتة لا تتكيف مع البيانات.',
          },
        },
        {
          type: 'bullets',
          items: [
            {
              text: {
                en: '**Classical Vision Limitation**: Filters like **Sobel** and **Scharr** are manually designed and fixed before a classifier (SVM, k-NN); they cannot adapt to new data.',
                ar: '**عيوب الرؤية الكلاسيكية**: مرشحات مثل **Sobel** و **Scharr** تُصمم يدوياً وتكون ثابتة قبل المصنف (SVM/k-NN)، لذا لا تتعلم من البيانات.',
              },
            },
            {
              text: {
                en: '**Learned CNN Filters**: Weights are learned automatically via backpropagation: **early layers** learn edges, orientations, and contrast gradients; **intermediate layers** learn textures and corners; **deep layers** learn semantic parts (eyes, wheels, faces).',
                ar: '**مرشحات CNN المتعلَّمة**: تتعلم الأوزان تلقائياً بالانتشار الخلفي؛ **الطبقات المبكرة** تتعلم الحواف والتدرجات، **المتوسطة** تتعلم الأنسجة والزوايا، و**العميقة** تتعلم أجزاء دلالية (عيون، عجلات، وجوه).',
              },
              examTag: 'repeated',
              examSource: 'Final 2026 Q22 & Sheet 1 Q12',
            },
            {
              text: {
                en: '**Primary Purpose of CNNs**: **Image classification** (plus spatial feature extraction and localization).',
                ar: '**الغرض الأساسي من CNN**: **تصنيف الصور (Image classification)** واستخراج الخصائص المكانية.',
              },
              examTag: 'repeated',
              examSource: 'Final 2026 Q21 & Sheet 2 Q1',
            },
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'ReLU Activation & TensorFlow Conv2D Pipeline',
            ar: 'دالة التنشيط ReLU وتطبيقها في TensorFlow',
          },
          examTag: 'repeated',
          examSource: 'Final 2026 Q23, Sheet 2 Q3',
        },
        {
          type: 'image',
          src: '/assets/cv_relu_matrix.png',
          alt: {
            en: 'ReLU Matrix Operation max(0, x) Zeroing Negative Values',
            ar: 'تطبيق دالة ReLU على مصفوفة وتحويل القيم السالبة إلى صفر',
          },
          caption: {
            en: 'Lecture 5–6 (p. 12): ReLU(x) = max(0, x) retains positive activations and zeroes negative entries with zero trainable parameters.',
            ar: 'المحاضرة ٥–٦ (ص ١٢): الدالة ReLU(x) = max(0, x) تُبقي القيم الموجبة وتُصفّر السالبة بدون أي معاملات قابلة للتدريب.',
          },
        },
        {
          type: 'math',
          caption: {
            en: 'Rectified Linear Unit (ReLU) Activation',
            ar: 'معادلة دالة التنشيط ReLU',
          },
          examTag: 'repeated',
          examSource: 'Final 2026 Q23 & Sheet 2 Q3',
          isFormula: true,
          latex: String.raw`\text{ReLU}(x) = \max(0, x) = \begin{cases} x, & x > 0 \\ 0, & x \le 0 \end{cases}`,
        },
        {
          type: 'code',
          language: 'python',
          caption: {
            en: 'TensorFlow Convolution + ReLU Edge Detection (Lecture 5 Lab)',
            ar: 'تطبيق الالتفاف ودالة ReLU في TensorFlow (عملي المحاضرة ٥)',
          },
          code: `import tensorflow as tf

kernel = tf.constant([
    [-1, -1, -1],
    [-1,  8, -1],
    [-1, -1, -1],
], dtype=tf.float32)

image = tf.image.convert_image_dtype(image, dtype=tf.float32)
image = tf.expand_dims(image, axis=0)
kernel = tf.reshape(kernel, [*kernel.shape, 1, 1])

image_filter = tf.nn.conv2d(input=image, filters=kernel, strides=1, padding="SAME")
image_detect = tf.nn.relu(image_filter)  # No trainable parameters to set!`,
        },
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'RGB 3-Channel Convolution & Multiple Filters',
            ar: 'الالتفاف على الصور الملونة RGB وتعدد المرشحات',
          },
        },
        {
          type: 'image',
          src: '/assets/cv_rgb_convolution.png',
          alt: {
            en: '6x6x3 RGB Convolution with 2 Filters Producing 4x4x2 Output Volume',
            ar: 'التفاف صورة RGB بحجم 6x6x3 مع مرشحين لإنتاج مخرج 4x4x2',
          },
          caption: {
            en: 'Lecture 5–6 (p. 20): A 6x6x3 RGB image convolved with 2 filters (3x3x3 each) produces a 4x4x2 output volume.',
            ar: 'المحاضرة ٥–٦ (ص ٢٠): التفاف صورة 6x6x3 باستخدام مرشحين (3x3x3 لكل مرشح) يُنتج مخرجاً بأبعاد 4x4x2.',
          },
        },
        {
          type: 'bullets',
          items: [
            {
              text: {
                en: '**3-Channel Matching**: Each RGB filter has $3$ channel kernels ($R, G, B$). Their dot products are summed together plus a bias to produce **one** scalar in one feature map.',
                ar: '**مطابقة القنوات الثلاث**: كل مرشح RGB يمتلك ٣ نوى ($R, G, B$)؛ تُجمع نواتج ضرب القنوات الثلاث مع Bias لإنتاج قيمة واحدة في خريطة خصائص واحدة.',
              },
            },
            {
              text: {
                en: '**Lecture 5 Worked RGB Sum (p. 21)**: Red sum ($308$) + Green sum ($-498$) + Blue sum ($164$) + Bias ($1$) $= \\mathbf{-25}$.',
                ar: '**مثال المحاضرة ٥ (ص ٢١)**: مجموع القناة الحمراء ($308$) + الخضراء ($-498$) + الزرقاء ($164$) + Bias ($1$) $= \\mathbf{-25}$.',
              },
              isFormula: true,
            },
            {
              text: {
                en: '**Output Depth Rule**: Number of output feature maps (channels) always equals the **number of filters** used (e.g., $2$ filters $\\implies 4 \\times 4 \\times 2$; $10$ filters $\\implies 10$ feature maps).',
                ar: '**قاعدة عمق المخرج**: عدد قنوات المخرج يساوي دائماً **عدد المرشحات** المستخدمة (مثلاً مرشحان $\\implies 4 \\times 4 \\times 2$).',
              },
            },
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Pooling Layers (Downsampling & Translation Invariance)',
            ar: 'طبقات التجميع (Pooling Layers)',
          },
          examTag: 'repeated',
          examSource: 'Sheet 2 Q2',
        },
        {
          type: 'image',
          src: '/assets/cv_max_pooling.png',
          alt: {
            en: '4x4 Feature Map Reduced to 2x2 Using 2x2 Max Pooling with Stride 2',
            ar: 'تقليص مصفوفة 4x4 إلى 2x2 باستخدام Max Pooling بحجم 2x2 وخطوة 2',
          },
          caption: {
            en: 'Lecture 5–6 (p. 25): 2x2 Max Pooling with stride 2 compresses a 4x4 map into 2x2 by picking each block maximum.',
            ar: 'المحاضرة ٥–٦ (ص ٢٥): تطبيق Max Pooling بحجم 2x2 وخطوة 2 يختصر المصفوفة من 4x4 إلى 2x2 بأخذ أكبر قيمة في كل مربع.',
          },
        },
        {
          type: 'bullets',
          items: [
            {
              text: {
                en: '**Purpose of Pooling**: Compresses/shrinks the **spatial dimensions** ($H, W$) of feature maps, lowers memory and compute, mitigates overfitting, and provides **translational invariance**.',
                ar: '**هدف طبقة Pooling**: **تقليل الأبعاد المكانية** ($H, W$) لخرائط الخصائص، مما يقلل استهلاك الذاكرة والحسابات، ويحد من Overfitting، ويوفر **الثبات ضد الإزاحة (Translational invariance)**.',
              },
              examTag: 'repeated',
              examSource: 'Sheet 2 Q2',
            },
            {
              text: {
                en: '**Aggregation Types**: **Max Pooling** (maximum value — most common, preserves dominant features), **Sum Pooling**, and **Average Pooling**.',
                ar: '**أنواع التجميع**: **Max Pooling** (الأكثر شيوعاً لأخذ القيمة العظمى)، **Sum Pooling** (المجموع)، و **Average Pooling** (المتوسط).',
              },
            },
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Padding Strategies, Strides & Output Size Formula',
            ar: 'استراتيجيات الـ Padding والـ Strides وقانون حساب حجم المخرج',
          },
          examTag: 'repeated',
          examSource: 'Final 2026 Q24 & Q29–Q30, Sheet 2 Q4, Q8–Q9',
        },
        {
          type: 'table',
          caption: {
            en: 'The 5 Types of Padding in CNNs (Lecture 5–6)',
            ar: 'أنواع الـ Padding الخمسة في الشبكات الالتفافية',
          },
          headers: [
            { en: 'Padding Type', ar: 'نوع الـ Padding' },
            { en: 'How It Works & Best Use Case', ar: 'آلية العمل ومتى يُستخدم' },
          ],
          rows: [
            [
              { en: '**Zero Padding**', ar: '**Zero Padding**' },
              {
                en: 'Adds rows/columns of zeros around borders; preserves spatial size, though zeros can create artificial dark edges.',
                ar: 'يضيف صفوفاً وأعمدة من الأصفار حول الحواف؛ يحافظ على الحجم لكنه قد يصنع حواف داكنة صناعية.',
              },
            ],
            [
              { en: '**Same Padding**', ar: '**Same Padding**' },
              {
                en: 'Automatically sets $p$ so output spatial size equals input size; ideal for **image segmentation** and dense prediction.',
                ar: 'يحسب $p$ تلقائياً لتبقى أبعاد المخرج مساوية للمدخل؛ مثالي لمهام **Image Segmentation**.',
              },
            ],
            [
              { en: '**Valid Padding** ($p=0$)', ar: '**Valid Padding** ($p=0$)' },
              {
                en: 'No padding added; computes only valid overlaps so output shrinks. Fast and computationally efficient.',
                ar: 'بدون أي حشو ($p=0$)؛ يتقلص حجم المخرج مما يسرّع الحسابات.',
              },
            ],
            [
              { en: '**Reflection Padding**', ar: '**Reflection Padding**' },
              {
                en: 'Mirrors border pixels outward across the image boundary.',
                ar: 'يعكس بكسلات الحافة للخارج كالمرآة للحفاظ على استمرارية الصورة.',
              },
            ],
            [
              { en: '**Circular Padding**', ar: '**Circular Padding**' },
              {
                en: 'Wraps/rotates pixels from the opposite border around the edges.',
                ar: 'يلف بكسلات الطرف المقابل ويضعها حول الحواف (دوري).',
              },
            ],
          ],
        },
        {
          type: 'callout',
          variant: 'exam-trap',
          title: {
            en: 'Final 2026 Q24 Padding Trap + Sheet 2 Padding Math',
            ar: 'فخ سؤال الـ Padding في فاينال ٢٠٢٦ + مسألة أبعاد شيت ٢',
          },
          body: {
            en: '1) True purpose of padding: **To prevent the reduction of spatial dimensions** and preserve border/corner pixels. In **Final 2026 Q24**, the options were *(a) Adjust learning rate*, *(b) Regularize/prevent overfitting*, *(c) None* — so the correct answer was `c) None`!\n2) **Sheet 2 Q8 Math**: Input $15 \\times 15 \\times 8$ with `pad=2` becomes $(15 + 2\\times 2) \\times (15 + 2\\times 2) \\times 8 = \\mathbf{19 \\times 19 \\times 8}$ (channels stay $8$).',
            ar: '١) الهدف الحقيقي من Padding هو **منع تقلص الأبعاد المكانية** والحفاظ على معلومات الحواف. في **فاينال ٢٠٢٦ سؤال ٢٤** كانت الخيارات (ضبط معدل التعلم / منع Overfitting / لا شيء مما سبق)، لذا الإجابة الصحيحة هي `c) None`!\n٢) **مسألة شيت ٢**: مدخل بحجم $15 \\times 15 \\times 8$ مع `pad=2` يصبح $\\mathbf{19 \\times 19 \\times 8}$ (تبقى القنوات 8 ثابتة).',
          },
          examSource: 'Final 2026 Q24 & Sheet 2 Q4, Q8',
          isExamQuestion: true,
        },
        {
          type: 'math',
          caption: {
            en: 'Convolution Output Dimension Formula & Worked Stride Examples (Lecture 5 p. 41–42)',
            ar: 'قانون حساب أبعاد المخرج مع أمثلة الـ Stride المحلولة',
          },
          examTag: 'repeated',
          examSource: 'Lec 5 & Final 2026 Q29–Q30',
          isFormula: true,
          latex: String.raw`O = \left\lfloor \frac{n + 2p - f}{s} \right\rfloor + 1 \qquad \Longrightarrow \qquad \begin{aligned} (n=7, f=3, s=2, p=0) &\implies \frac{7 - 3}{2} + 1 = 3 \times 3 \\ (n=7, f=3, s=2, p=1) &\implies \frac{7 + 2(1) - 3}{2} + 1 = 4 \times 4 \end{aligned}`,
        },
        {
          type: 'table',
          caption: {
            en: 'Fine-Grained (S=1) vs. Coarse-Grained (S>=2) Strides (Lecture 5 p. 45)',
            ar: 'مقارنة الخطوة الصغيرة (S=1) مقابل الخطوة الكبيرة (S>=2)',
          },
          headers: [
            { en: 'Attribute', ar: 'المعيار' },
            { en: 'Fine-Grained (Small Stride, $S=1$)', ar: 'خطوة صغيرة ($S=1$)' },
            { en: 'Coarse-Grained (Large Stride, $S \\ge 2$)', ar: 'خطوة كبيرة ($S \\ge 2$)' },
          ],
          rows: [
            [
              { en: 'Filter Movement', ar: 'حركة المرشح' },
              { en: 'Moves 1 pixel at a time; heavy overlap.', ar: 'يتحرك بكسلاً واحداً بتداخل كبير.' },
              { en: 'Skips pixels; minimal overlap (strided conv).', ar: 'يقفز فوق بكسلات بتداخل قليل.' },
            ],
            [
              { en: 'Spatial Resolution', ar: 'الدقة المكانية' },
              { en: '**High** — stays close to input size.', ar: '**عالية** — قريبة من حجم المدخل.' },
              { en: '**Low** — shrinks sharply (halved at $S=2$).', ar: '**منخفضة** — يتقلص المخرج (النصف عند $S=2$).' },
            ],
            [
              { en: 'Captured Details', ar: 'التفاصيل الملتقطة' },
              { en: 'Low-level edges, exact locations, subtle textures.', ar: 'أنماط تجريدية عامة وأشكال كبرى وسياق شامل.' },
              { en: 'High-level coarse structure & global context.', ar: 'استخلاص تجريدي أسرع لتفاصيل واسعة.' },
            ],
            [
              { en: 'Receptive Field & Cost', ar: 'مجال الاستقبال والتكلفة' },
              { en: 'Slow field growth; higher compute & memory.', ar: 'نمو أبطأ لمجال الاستقبال وتكلفة حسابية أعلى.' },
              { en: 'Expands rapidly; faster training & lower memory.', ar: 'يتسع بسرعة؛ تدريب أسرع وذاكرة أقل.' },
            ],
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Flattening, Batch Normalization, Dropout & Fully Connected Layers',
            ar: 'طبقات التسطيح والتطبيع والإسقاط والاتصال الكامل',
          },
          examTag: 'repeated',
          examSource: 'Final 2026 Q25–Q26 & Q28, Sheet 2',
        },
        {
          type: 'image',
          src: '/assets/cv_full_cnn_pipeline.png',
          alt: {
            en: 'Complete End-to-End CNN Pipeline from Input to Softmax Predictions',
            ar: 'خط أنابيب CNN الكامل من الصورة المدخلة حتى التنبؤ النهائي',
          },
          caption: {
            en: 'Lecture 5–6 (p. 48): Repeated Conv + ReLU + Pooling blocks feed into Flattening -> Dropout -> Fully Connected layers.',
            ar: 'المحاضرة ٥–٦ (ص ٤٨): تتابع طبقات الالتفاف والتجميع ينتهي بالتسطيح (Flattening) ثم Dropout ثم الطبقات المتصلة بالكامل (FC).',
          },
        },
        {
          type: 'bullets',
          items: [
            {
              text: {
                en: '**Flattening Layer**: Converts the 3D pooled feature maps into a single continuous **1D vector** ($n \\times 1$) compatible with dense ANN layers.',
                ar: '**طبقة التسطيح (Flattening)**: تحول خرائط الخصائص ثلاثية الأبعاد إلى **متجه أحادي البُعد (1D vector)** ليكون متوافقاً مع طبقات MLP.',
              },
            },
            {
              text: {
                en: '**Batch Normalization Layer**: Normalizes input activations layer-by-layer to **stabilize and accelerate training**.',
                ar: '**طبقة Batch Normalization**: تعمل على تطبيع مدخلات كل طبقة لتثبيت التدريب وتسريعه.',
              },
              examTag: 'repeated',
              examSource: 'Final 2026 Q26 & Sheet 2 Q5',
            },
            {
              text: {
                en: '**Dropout Layer**: Regularizes the network by **randomly deactivating neurons during training** to prevent co-adaptation and **prevent overfitting** (`True`).',
                ar: '**طبقة Dropout**: تمنع الـ Overfitting عبر **إيقاف نسبة من الخلايا عشوائياً أثناء التدريب** لمنع الاعتماد المتبادل المفرط (`True`).',
              },
              examTag: 'repeated',
              examSource: 'Final 2026 Q28 & Sheet 2 Q7',
            },
            {
              text: {
                en: '**Fully Connected (FC) Layer**: Placed at the end of the CNN; acts as a traditional MLP responsible for **making final predictions** across all combined features.',
                ar: '**طبقة الاتصال الكامل (Fully Connected)**: توجد في نهاية الشبكة كشبكة MLP تقليدية وهي المسؤولة عن **اتخاذ التنبؤات النهائية**.',
              },
              examTag: 'repeated',
              examSource: 'Final 2026 Q25 & Sheet 2',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SECTION 5: LECTURE 6 — OBJECT DETECTION, FRAMEWORKS & SEGMENTATION
    // =========================================================================
    {
      id: 'cv-lec-6-det-seg',
      numberLabel: { en: 'Lecture 6', ar: 'المحاضرة ٦ (Detection & Segmentation)' },
      title: {
        en: 'Object Detection, DL Frameworks & Image Segmentation',
        ar: 'كشف الكائنات وأطر التعلم العميق وتجزئة الصور',
      },
      subtitle: {
        en: 'R-CNN vs. Fast/Faster R-CNN vs. YOLO/SSD, TensorFlow/Keras/PyTorch vs. Scikit-learn, and Semantic/Instance/Panoptic Segmentation.',
        ar: 'مقارنة R-CNN و YOLO و SSD، أطر TensorFlow و Keras و PyTorch مقابل Scikit-learn، وأنواع التجزئة الثلاثة.',
      },
      sectionType: 'lecture',
      estimatedReadMinutes: 12,
      blocks: [
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'CNN-Based Object Detection (Two-Stage vs. One-Stage)',
            ar: 'كشف الكائنات المعتمد على CNN (مرحلتين مقابل مرحلة واحدة)',
          },
        },
        {
          type: 'table',
          caption: {
            en: 'Object Detection Architectures Comparison (Lecture 6 p. 50–51)',
            ar: 'مقارنة معماريات Object Detection من المحاضرة ٦',
          },
          headers: [
            { en: 'Detector', ar: 'النموذج' },
            { en: 'Family', ar: 'الفئة' },
            { en: 'Mechanism & Key Exam Numbers', ar: 'آلية العمل وأهم الأرقام' },
          ],
          rows: [
            [
              { en: '**R-CNN**', ar: '**R-CNN**' },
              { en: 'Two-stage', ar: 'مرحلتين' },
              {
                en: 'Generates external region proposals and runs the CNN separately on every region (very slow).',
                ar: 'يولد مقترحات مناطق خارجية ويشغل CNN بشكل منفصل على كل منطقة (بطيء جداً).',
              },
            ],
            [
              { en: '**Fast R-CNN**', ar: '**Fast R-CNN**' },
              { en: 'Two-stage', ar: 'مرحلتين' },
              {
                en: 'Runs CNN **once** on the entire image: $45\\times$ **faster** during testing and $9\\times$ **faster** during training than R-CNN.',
                ar: 'يشغل CNN **مرة واحدة** على الصورة كاملة: أسرع $45$ مرة في الاختبار و $9$ مرات في التدريب من R-CNN.',
              },
            ],
            [
              { en: '**Faster R-CNN**', ar: '**Faster R-CNN**' },
              { en: 'Two-stage', ar: 'مرحلتين' },
              {
                en: 'Introduces a built-in **Region Proposal Network (RPN)** to generate object regions efficiently.',
                ar: 'يضيف شبكة **RPN** مدمجة لتوليد مقترحات الكائنات بكفاءة عالية.',
              },
            ],
            [
              { en: '**YOLO**', ar: '**YOLO**' },
              { en: 'One-stage', ar: 'مرحلة واحدة' },
              {
                en: '*You Only Look Once*: Single regression pass directly predicting bounding boxes & class probabilities; ideal for **real-time speed**.',
                ar: 'يعالج الكشف كمسألة انحدار واحدة في تمريرة أمامية واحدة؛ مثالي للعمل في **الزمن الحقيقي (Real-time)**.',
              },
            ],
            [
              { en: '**SSD**', ar: '**SSD**' },
              { en: 'One-stage', ar: 'مرحلة واحدة' },
              {
                en: '*Single Shot MultiBox Detector*: Predicts boxes using **multi-scale feature maps** from multiple CNN layers.',
                ar: 'يكتشف الكائنات بمقاييس متعددة باستخدام خرائط خصائص من طبقات CNN مختلفة.',
              },
            ],
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Deep Learning Frameworks vs. Classical ML Libraries',
            ar: 'أطر التعلم العميق مقابل مكتبات تعلم الآلة الكلاسيكية',
          },
          examTag: 'repeated',
          examSource: 'Mid 24/25 Q11, Final 2026 Q15 & Q31',
        },
        {
          type: 'table',
          caption: {
            en: 'Python ML & DL Ecosystem — Repeated Exam Distinction',
            ar: 'مقارنة مكتبات البايثون — موضع سؤال متكرر في الميدترم والفاينال',
          },
          examTag: 'repeated',
          examSource: 'Mid 24/25 Q11, Final 2026 Q15 & Q31',
          headers: [
            { en: 'Library / Framework', ar: 'المكتبة / الإطار' },
            { en: 'Category', ar: 'التصنيف' },
            { en: 'Exam Key Fact', ar: 'المعلومة الامتحانية المهمة' },
          ],
          rows: [
            [
              { en: '**TensorFlow**', ar: '**TensorFlow**' },
              { en: 'Deep Learning Framework', ar: 'إطار تعلم عميق' },
              {
                en: 'Open-source DL framework by **Google (2015)**; standard answer for implementing CNNs.',
                ar: 'إطار مفتوح المصدر من **Google (2015)**؛ الإجابة القياسية لتنفيذ شبكات CNN.',
              },
            ],
            [
              { en: '**Keras**', ar: '**Keras**' },
              { en: 'High-level DL API', ar: 'واجهة تعلم عميق عالية المستوى' },
              {
                en: 'Python framework for rapid experimentation running on TensorFlow, CNTK, or Theano.',
                ar: 'إطار عالي المستوى للتجارب السريعة يعمل فوق TensorFlow وغيره.',
              },
            ],
            [
              { en: '**PyTorch**', ar: '**PyTorch**' },
              { en: 'Deep Learning Framework', ar: 'إطار تعلم عميق' },
              {
                en: 'Popular GPU-accelerated dynamic-graph DL framework widely used in research & CV.',
                ar: 'إطار شائع جداً للتعلم العميق والرسوم البيانية الديناميكية في الرؤية بالحاسب.',
              },
            ],
            [
              { en: '**Scikit-learn** (`sklearn`)', ar: '**Scikit-learn** (`sklearn`)' },
              { en: 'Classical ML (NOT DL!)', ar: 'تعلم آلة كلاسيكي (ليس DL!)' },
              {
                en: 'Used for SVM, Decision Trees, K-Means. **NOT a deep learning framework!**',
                ar: 'مكتبة للخوارزميات التقليدية (SVM, K-Means). **ليست إطار تعلم عميق!**',
              },
            ],
            [
              { en: '**NumPy / SciPy / Pandas**', ar: '**NumPy / SciPy / Pandas**' },
              { en: 'Scientific / Data Tools', ar: 'أدوات علمية ومعالجة بيانات' },
              {
                en: 'Array/math/tabular utilities — NOT dedicated CNN deep learning frameworks.',
                ar: 'مكتبات مصفوفات وبيانات وليست أطر عمل مخصصة لتدريب شبكات CNN.',
              },
            ],
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Image Segmentation: Types, Algorithms & Deep Feature Fusion',
            ar: 'تجزئة الصور (Image Segmentation): الأنواع والخوارزميات ودمج الخصائص',
          },
          examTag: 'on-exam',
          examSource: 'Final 2026 Q1-B & Sheet 2 General',
        },
        {
          type: 'image',
          src: '/assets/cv_segmentation_types.png',
          alt: {
            en: 'Semantic vs Instance vs Panoptic Segmentation Visual Comparison',
            ar: 'مقارنة بصرية بين Semantic و Instance و Panoptic Segmentation',
          },
          caption: {
            en: 'Lecture 6 (p. 59): Semantic labels pixel classes; Instance separates each object; Panoptic unifies both.',
            ar: 'المحاضرة ٦ (ص ٥٩): التجزئة الدلالية تصنف البكسلات؛ تجزئة الكائنات تفصل كل فرد؛ الشاملة (Panoptic) تدمج الاثنين.',
          },
        },
        {
          type: 'table',
          caption: {
            en: 'Semantic vs. Instance vs. Panoptic Segmentation',
            ar: 'مقارنة أنواع تجزئة الصور الثلاثة',
          },
          headers: [
            { en: 'Segmentation Type', ar: 'نوع التجزئة' },
            { en: 'How Pixels Are Labeled', ar: 'كيفية تصنيف البكسلات' },
            { en: 'Lecture 6 Example', ar: 'مثال المحاضرة ٦' },
          ],
          rows: [
            [
              { en: '**Semantic**', ar: '**Semantic (الدلالية)**' },
              {
                en: 'Assigns a class label to every pixel; treats all objects of the same class as identical.',
                ar: 'يعطي فئة لكل بكسل ويعامل كل كائنات نفس الفئة ككيان واحد.',
              },
              {
                en: 'All trees in an image receive the single label `"tree"`.',
                ar: 'جميع الأشجار في الصورة تأخذ نفس التصنيف `"tree"`.',
              },
            ],
            [
              { en: '**Instance**', ar: '**Instance (الكائنات)**' },
              {
                en: 'Labels pixels AND distinguishes every individual object instance of the same class.',
                ar: 'يصنف البكسلات ويميز بين كل كائن مستقل من نفس الفئة.',
              },
              {
                en: 'Separates `"cat 1"`, `"cat 2"`, `"cat 3"` as distinct entities.',
                ar: 'يفصل كل قطة عن الأخرى (`cat 1`, `cat 2`) ككيانات منفصلة.',
              },
            ],
            [
              { en: '**Panoptic**', ar: '**Panoptic (الشاملة)**' },
              {
                en: 'Combines **semantic + instance** segmentation across the entire scene.',
                ar: 'يدمج **Semantic + Instance** لتحليل المشهد بالكامل.',
              },
              {
                en: 'Traffic scene: labels road/sky (semantic) + outlines every car & pedestrian individually (instance).',
                ar: 'مشهد مروري: يصنف الطريق والسماء ويفصل كل سيارة ومشاة على حدة.',
              },
            ],
          ],
        },
        {
          type: 'bullets',
          items: [
            {
              text: {
                en: '**Discontinuity-Based Algorithms**: Partition an image based on **abrupt changes in intensity** — detecting isolated **points, lines, and edges**.',
                ar: '**خوارزميات الانقطاع (Discontinuity)**: تقسم الصورة بناءً على **التغيرات المفاجئة في الإضاءة** (كشف النقاط والخطوط والحواف).',
              },
            },
            {
              text: {
                en: '**Similarity-Based Algorithms**: Partition pixels sharing similar properties using **thresholding, region growing, and region splitting/merging**.',
                ar: '**خوارزميات التشابه (Similarity)**: تجمع البكسلات المتشابهة عبر **Thresholding، وتمديد المناطق (Region growing)، والتقسيم والدمج (Splitting/merging)**.',
              },
            },
            {
              text: {
                en: '**Deep Feature Fusion**: In semantic segmentation, fusing features from multiple layers **enhances feature representation** by combining fine spatial boundaries with deep semantic context.',
                ar: '**دمج الخصائص العميقة (Deep Feature Fusion)**: يعزز تمثيل الخصائص (**Enhances feature representation**) عبر دمج تفاصيل الطبقات المبكرة مع دلالات الطبقات العميقة.',
              },
              examTag: 'on-exam',
              examSource: 'Sheet 2 General Q1',
              isExamQuestion: true,
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SECTION 6: ALGORITHMS ACROSS ALL 7 CV AREAS
    // =========================================================================
    {
      id: 'cv-algos-7-areas',
      numberLabel: { en: 'Algorithms Guide', ar: 'خريطة الخوارزميات' },
      title: {
        en: 'Computer Vision Algorithms Across All 7 Areas',
        ar: 'خوارزميات الرؤية بالحاسب في المجالات السبعة الكاملة',
      },
      subtitle: {
        en: 'Complete reference bridging classical computer vision and modern deep learning.',
        ar: 'مرجع شامل يربط بين خوارزميات الرؤية الكلاسيكية والتعلم العميق الحديث في جميع المجالات.',
      },
      sectionType: 'cheat-sheet',
      estimatedReadMinutes: 8,
      blocks: [
        {
          type: 'table',
          caption: {
            en: 'Master Reference: Classical vs. Deep Learning Algorithms by CV Task',
            ar: 'الجدول المرجعي الشامل للخوارزميات الكلاسيكية والعميقة حسب المهمة',
          },
          headers: [
            { en: 'CV Area', ar: 'المجال' },
            { en: 'Classical / Statistical Algorithms', ar: 'الخوارزميات الكلاسيكية' },
            { en: 'Deep Learning / Modern Models', ar: 'نماذج التعلم العميق الحديثة' },
          ],
          rows: [
            [
              { en: '**1. Image Classification**', ar: '**١. تصنيف الصور**' },
              { en: 'SVM + HOG/SIFT, k-NN, Random Forests, Decision Trees', ar: 'SVM + HOG/SIFT, k-NN, Random Forests' },
              { en: 'LeNet-5, AlexNet, VGG-16/19, **ResNet** (skip connections), Inception, EfficientNet, **ViT**', ar: 'LeNet-5, AlexNet, VGG, **ResNet**, Inception, EfficientNet, **ViT**' },
            ],
            [
              { en: '**2. Object Detection**', ar: '**٢. كشف الكائنات**' },
              { en: 'Viola-Jones (Haar + Integral Image + AdaBoost), HOG + Linear SVM', ar: 'Viola-Jones (Haar + AdaBoost), HOG + SVM' },
              { en: 'Two-stage: R-CNN, Fast/Faster R-CNN (RPN); One-stage: **YOLO**, **SSD**, RetinaNet (Focal Loss); **DETR**', ar: 'مرحلتين: R-CNN / Faster R-CNN؛ مرحلة واحدة: **YOLO**, **SSD**, RetinaNet؛ محولات **DETR**' },
            ],
            [
              { en: '**3. Image Segmentation**', ar: '**٣. تجزئة الصور**' },
              { en: '**K-Means Clustering**, Otsu Thresholding, Watershed, GraphCut / GrabCut', ar: '**K-Means**, عتبة Otsu، Watershed، GraphCut / GrabCut' },
              { en: '**U-Net** (medical skip connections), FCN, DeepLab (Atrous/ASPP), **Mask R-CNN** (RoIAlign)', ar: '**U-Net**, FCN, DeepLab (ASPP), **Mask R-CNN** (RoIAlign)' },
            ],
            [
              { en: '**4. Features & Matching**', ar: '**٤. استخراج ومطابقة الخصائص**' },
              { en: '**Canny Edge Detector** (4 stages), Sobel, Prewitt, LoG, Harris, Shi-Tomasi, FAST, **SIFT**, **ORB**, **RANSAC**', ar: '**Canny Edge Detector**، Sobel، Harris، Shi-Tomasi، FAST، **SIFT**، **ORB**، **RANSAC**' },
              { en: 'Learned keypoint detectors & descriptor matchers (SuperPoint, SuperGlue)', ar: 'كاشفات النقاط المتعلمة (SuperPoint, SuperGlue)' },
            ],
            [
              { en: '**5. OCR & Text**', ar: '**٥. التعرف على النصوص OCR**' },
              { en: 'Tesseract OCR (adaptive binarization + connected components)', ar: 'Tesseract OCR' },
              { en: '**CRNN + CTC** (CNN + BiLSTM + CTC loss), **TrOCR** (Vision-to-Text Transformer)', ar: '**CRNN + CTC**, **TrOCR**' },
            ],
            [
              { en: '**6. Enhancement & Filtering**', ar: '**٦. التحسين والترشيح**' },
              { en: 'Gaussian Blur, **Median Filter** (salt-and-pepper noise), **Bilateral Filter** (edge-preserving), FFT (LPF/HPF), Histogram Equalization, **CLAHE**', ar: 'Gaussian Blur، **Median**، **Bilateral**، **FFT**، معادلة الهستوجرام، **CLAHE**' },
              { en: 'Autoencoder & CNN super-resolution / denoising networks', ar: 'شبكات إزالة الضوضاء ورفع الدقة العميقة' },
            ],
            [
              { en: '**7. Motion & Tracking**', ar: '**٧. الحركة والتتبع**' },
              { en: 'Optical Flow (**Lucas-Kanade** sparse, **Farneback** dense), **Kalman Filter**, MeanShift / CamShift', ar: '**Lucas-Kanade**, **Farneback**, **Kalman Filter**, MeanShift / CamShift' },
              { en: '**SORT** & **DeepSORT** (Kalman + Hungarian + CNN appearance embeddings)', ar: '**SORT** و **DeepSORT** (Kalman + Hungarian + CNN)' },
            ],
          ],
        },
        {
          type: 'callout',
          variant: 'tip',
          title: {
            en: 'Quick Sheet 1 Old Highlight: Canny Edge Detector & Median Filter',
            ar: 'نقطة سريعة من الشيتات: كاشف حواف Canny ومرشح Median',
          },
          body: {
            en: '**Canny Edge Detection** is the standard 4-stage optimal edge detector (**Gaussian smoothing -> Sobel gradients -> Non-Maximum Suppression -> Hysteresis double thresholding**), tested directly in Sheet 1 Old. Meanwhile, **Median Filter** is the non-linear spatial filter best suited for **Salt-and-Pepper** noise, and **Bilateral Filter** smooths images while preserving sharp edges.',
            ar: 'خوارزمية **Canny Edge Detection** هي المعيار الأشهر لكشف الحواف عبر ٤ مراحل (تنعيم غاوسي -> تفاضل Sobel -> إخماد القيم غير العظمى -> عتبة Hysteresis)، وقد وردت في شيت ١ القديم. كما أن **Median Filter** هو الأفضل لضوضاء الملح والفلفل، و **Bilateral Filter** ينعم الصورة مع الحفاظ على الحواف.',
          },
          examSource: 'Sheet 1 Old',
        },
      ],
    },

    // =========================================================================
    // SECTION 7: WORKED EXAM PROBLEMS, ESSAY ANSWERS & REPEATED MASTER KEY
    // =========================================================================
    {
      id: 'cv-worked-exams',
      numberLabel: { en: 'Worked Exams', ar: 'حلول الامتحانات' },
      title: {
        en: 'Final 2026 Essays, Worked Problems & Repeated Exam Master Key',
        ar: 'إجابات مقالي فاينال ٢٠٢٦ والمسائل المحلولة وخريطة التكرار',
      },
      subtitle: {
        en: 'Complete coverage of Final cv-2026, Mid 24/25, Mid 26/27, and Vision Sheets 1 & 2.',
        ar: 'تغطية شاملة لفاينال ٢٠٢٦ وميدترم ٢٤/٢٥ وميدترم ٢٦/٢٧ وشيت ١ و٢ مع تنبيهات الأفخاخ.',
      },
      sectionType: 'worked-problems',
      estimatedReadMinutes: 14,
      blocks: [
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Final 2026 Question 1: Essay Model Answers (10 Marks)',
            ar: 'السؤال الأول في فاينال ٢٠٢٦: الإجابات النموذجية للمقالي (١٠ درجات)',
          },
          examTag: 'on-exam',
          examSource: 'Final cv-2026 Q1 (A, B, C)',
          isExamQuestion: true,
        },
        {
          type: 'callout',
          variant: 'on-exam',
          title: {
            en: 'Essay Q1-A [4 Marks]: What is "Recognition"? Explain its challenges.',
            ar: 'مقالي Q1-A [٤ درجات]: ما هو "التعرف" (Recognition)؟ واشرح تحدياته.',
          },
          body: {
            en: '**Definition**: Visual **Recognition** is the process of identifying, categorizing, and interpreting objects, faces, scenes, or text in digital images or videos by matching extracted visual features against learned semantic classes.\n**The 6 Core Challenges**: (1) **Viewpoint Variation** — appearance changes dramatically with camera angle; (2) **Illumination Changes** — shadows, glare, and lighting alter pixel intensities; (3) **Scale Variation** — objects appear large or tiny depending on distance; (4) **Occlusion** — foreground objects partially block the target; (5) **Deformation** — non-rigid objects (people, animals, clothing) change shape; (6) **Background Clutter & Intra-Class Variation** — complex backgrounds blend with objects, and instances within one class (e.g., chairs) look diverse.',
            ar: '**التعريف**: **التعرف البصري (Recognition)** هو مهمة تحديد وتصنيف الكائنات أو الوجوه أو المشاهد أو النصوص داخل الصور أو الفيديو عبر مطابقة الخصائص البصرية المستخرجة مع الفئات الدلالية المتعلَّمة.\n**التحديات الستة الأساسية**: (١) **تغير زاوية الرؤية (Viewpoint Variation)**؛ (٢) **تغير الإضاءة والظلال (Illumination)**؛ (٣) **تغير الحجم والمسافة (Scale Variation)**؛ (٤) **الانسداد أو الحجب الجزئي (Occlusion)**؛ (٥) **تشوه الشكل للأجسام المرنة (Deformation)**؛ (٦) **تشتت الخلفية والتباين داخل نفس الفئة (Background Clutter & Intra-Class Variation)**.',
          },
          examSource: 'Final cv-2026 Q1-A & Sheet 2 General',
          isExamQuestion: true,
        },
        {
          type: 'callout',
          variant: 'on-exam',
          title: {
            en: 'Essay Q1-B [3 Marks]: What is Image Segmentation? Give an example.',
            ar: 'مقالي Q1-B [٣ درجات]: ما هي تجزئة الصور (Image Segmentation)؟ مع ذكر مثال.',
          },
          body: {
            en: '**Definition**: **Image Segmentation** is a computer vision technique that divides a digital image into multiple meaningful segments or regions (classifying every pixel) based on shared characteristics (color, intensity, texture) or intensity discontinuities, making object boundaries easier to analyze.\n**Example**: Segmenting brain MRI scans into tumor vs. healthy tissue pixels in medical imaging, separating road/cars/pedestrians in autonomous driving, or isolating a rose from a bright white background ($I \\approx 255$) using a histogram threshold.',
            ar: '**التعريف**: **تجزئة الصور (Image Segmentation)** هي تقنية لتقسيم الصورة الرقمية إلى عدة مناطق ذات معنى (بتصنيف كل بكسل) بناءً على التشابه في اللون أو الشدة أو النسيج أو الانقطاعات المفاجئة لتسهيل تحديد حدود الكائنات.\n**أمثلة**: تحديد مناطق الأورام في صور الرنين المغناطيسي الطبية، أو فصل الطريق والسيارات والمشاة في القيادة الذاتية، أو عزل وردة عن خلفية بيضاء ($I \\approx 255$) باستخدام عتبة الهستوجرام.',
          },
          examSource: 'Final cv-2026 Q1-B & Sheet 2 General',
          isExamQuestion: true,
        },
        {
          type: 'callout',
          variant: 'on-exam',
          title: {
            en: 'Essay Q1-C [3 Marks]: Explain the structure of a typical CNN architecture.',
            ar: 'مقالي Q1-C [٣ درجات]: اشرح هيكل الشبكة الالتفافية (CNN) النموذجية.',
          },
          body: {
            en: 'A typical **CNN** processes raw tensors sequentially through: (1) **Input Layer** ($H \\times W \\times C$); (2) **Convolutional Layer** applying learned filters to extract spatial feature maps, paired with **ReLU** ($\\max(0, x)$) for non-linearity and **Batch Normalization** to stabilize/expedite training; (3) **Pooling Layer** (Max/Avg) to shrink spatial dimensions and provide translational invariance; (4) **Flattening Layer** converting 3D feature maps into a 1D vector; (5) **Dropout Layer** randomly deactivating neurons during training to prevent overfitting; (6) **Fully Connected (Dense) Layer** acting as an MLP to output final class predictions.',
            ar: 'تتكون شبكة **CNN** النموذجية بالترتيب من: (١) **طبقة الإدخال** ($H \\times W \\times C$)؛ (٢) **طبقة الالتفاف (Convolutional)** التي تطبق مرشحات متعلَّمة لاستخراج الخصائص المكانية مع دالة **ReLU** لإدخال اللاخطية و **Batch Normalization** لتثبيت التدريب؛ (٣) **طبقة التجميع (Pooling)** لتقليص الأبعاد المكانية وتحقيق الثبات ضد الإزاحة؛ (٤) **طبقة التسطيح (Flattening)** لتحويل المصفوفات إلى متجه أحادي البُعد؛ (٥) **طبقة Dropout** لمنع Overfitting؛ (٦) **طبقة الاتصال الكامل (Fully Connected)** لإخراج التصنيف النهائي.',
          },
          examSource: 'Final cv-2026 Q1-C & Sheet 2',
          isExamQuestion: true,
        },
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Numeric Worked Exam Problems',
            ar: 'المسائل الرقمية المحلولة من الامتحانات والشيتات',
          },
          examTag: 'repeated',
          examSource: 'Mid 26/27, Final 2026, Sheet 2',
          isExamQuestion: true,
        },
        {
          type: 'callout',
          variant: 'repeated-exam',
          title: {
            en: 'Worked Problem 1: 3D Translation Point (Mid 26/27 Q18 & Final 2026 Q20)',
            ar: 'مسألة محلولة ١: إزاحة نقطة ثلاثية الأبعاد (ميدترم ٢٦/٢٧ وفاينال ٢٠٢٦)',
          },
          body: {
            en: 'Given $P = (5, 7, 3)$ and $T = (-2, -1, 3)$, compute $P_1 = P + T$: $x\' = 5 + (-2) = 3$, $y\' = 7 + (-1) = 6$, $z\' = 3 + 3 = 6 \\implies \\mathbf{P_1 = (3, 6, 6)}$ (Option `d`). **Scan Trap**: Do not confuse faint minus signs in $T$ into choosing `(3, 6, 0)` or `(7, 8, 6)`!',
            ar: 'بإعطاء النقطة $P = (5, 7, 3)$ ومعامل الإزاحة $T = (-2, -1, 3)$: نحسب $P_1 = P + T = (5-2,\\; 7-1,\\; 3+3) = \\mathbf{(3, 6, 6)}$ (الخيار `d`). **تنبيه المسح الضوئي**: راجع علامات السالب بدقة حتى لا تقع في فخ `(3, 6, 0)` أو `(7, 8, 6)`.',
          },
          examSource: 'Mid 26/27 Q18 & Final 2026 Q20',
          isExamQuestion: true,
        },
        {
          type: 'callout',
          variant: 'on-exam',
          title: {
            en: 'Worked Problem 2: Padding Volume & Strided Convolution Dimensions',
            ar: 'مسألة محلولة ٢: أبعاد الحجم بعد الـ Padding والـ Strided Convolution',
          },
          body: {
            en: '**A) Padding (Sheet 2 Q8)**: Input $15 \\times 15 \\times 8$ with `pad=2` $\\implies (15 + 2\\times 2) \\times (15 + 2\\times 2) \\times 8 = \\mathbf{19 \\times 19 \\times 8}$.\n**B) Stride (Lec 5 p. 42)**: $7 \\times 7$ image with $3 \\times 3$ filter and stride $s=2$: for $p=0 \\implies \\lfloor (7-3)/2 \\rfloor + 1 = \\mathbf{3 \\times 3}$; for $p=1 \\implies \\lfloor (7+2-3)/2 \\rfloor + 1 = \\mathbf{4 \\times 4}$.\n**C) RGB Conv (Lec 5 p. 20–21)**: $6 \\times 6 \\times 3$ image with $2$ filters ($3 \\times 3 \\times 3$) $\\implies \\mathbf{4 \\times 4 \\times 2}$; single output cell $= 308 - 498 + 164 + 1 = \\mathbf{-25}$.',
            ar: '**أ) الـ Padding (شيت ٢)**: مدخل $15 \\times 15 \\times 8$ مع `pad=2` يصبح $\\mathbf{19 \\times 19 \\times 8}$.\n**ب) الـ Stride (محاضرة ٥)**: صورة $7 \\times 7$ مع مرشح $3 \\times 3$ وخطوة $2$: عند $p=0$ المخرج $\\mathbf{3 \\times 3}$، وعند $p=1$ المخرج $\\mathbf{4 \\times 4}$.\n**ج) التفاف RGB**: صورة $6 \\times 6 \\times 3$ مع مرشحين تُعطي $\\mathbf{4 \\times 4 \\times 2}$، وقيمة الخلية بالمثال $= 308 - 498 + 164 + 1 = \\mathbf{-25}$.',
          },
          examSource: 'Sheet 2 Q8 & Lecture 5',
          isExamQuestion: true,
        },
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'Repeated-Question Frequency Master Key (Mid 24/25, Mid 26/27, Final 2026 & Sheets)',
            ar: 'خريطة تكرار الأسئلة عبر الامتحانات والشيتات',
          },
          examTag: 'repeated',
          examSource: 'All Exams 2024–2026',
        },
        {
          type: 'table',
          caption: {
            en: 'Top Repeated Exam Questions & Verified Answers',
            ar: 'أكثر الأسئلة تكراراً في امتحانات د. محمد ميعاد وإجاباتها المعتمدة',
          },
          examTag: 'repeated',
          examSource: 'Mid 24/25 + Mid 26/27 + Final 2026',
          headers: [
            { en: 'Repeated Topic / Question', ar: 'السؤال / الموضوع المتكرر' },
            { en: 'Exact Exam Answer', ar: 'الإجابة المعتمدة' },
            { en: 'Appearances', ar: 'مرات الظهور' },
          ],
          rows: [
            [
              { en: 'Not a fundamental CV task / application', ar: 'مهمة ليست من Computer Vision' },
              { en: '**Speech recognition** / **Sentiment of a sentence**', ar: '**Speech recognition** / **Sentiment analysis**' },
              { en: 'Mid 24/25, Mid 26/27, Final 26 (Q1, Q14)', ar: '٣ امتحانات' },
            ],
            [
              { en: 'Input & output of image processing', ar: 'مدخل ومخرج معالجة الصور' },
              { en: '**image only**', ar: '**image only**' },
              { en: 'Mid 24/25, Mid 26/27, Final 26, Sheet 1', ar: '٤ مرات' },
            ],
            [
              { en: '8-bit integer pixel format (0–255)', ar: 'صيغة البكسل 8-bit من 0 إلى 255' },
              { en: '**Byte image** *(Sheet 1 printed Grayscale)*', ar: '**Byte image** *(شيت ١ طبع Grayscale)*' },
              { en: 'Mid 24/25, Mid 26/27, Final 26, Sheet 1', ar: '٤ مرات' },
            ],
            [
              { en: 'OpenCV full name & pixel color order', ar: 'الاسم الكامل لـ OpenCV وترتيب الألوان' },
              { en: '**Open Computer Vision** / **BGR**', ar: '**Open Computer Vision** / **BGR**' },
              { en: 'Mid 24/25, Mid 26/27, Final 26, Sheet 1', ar: '٤ مرات' },
            ],
            [
              { en: 'Not a popular deep learning framework', ar: 'مكتبة ليست إطار تعلم عميق' },
              { en: '**Scikit-learn**', ar: '**Scikit-learn**' },
              { en: 'Mid 24/25 Q11, Final 26 Q15', ar: 'مرتين (مهم)' },
            ],
            [
              { en: '2D translation matrix equation & numeric', ar: 'معادلة الإزاحة المصفوفية والمسألة الرقمية' },
              { en: '$P\' = P + T$ / $(3, 6, 6)$', ar: '$P\' = P + T$ / $(3, 6, 6)$' },
              { en: 'Mid 26/27, Final 26, Sheet 1', ar: '٣ مرات' },
            ],
            [
              { en: 'CNN activation, BatchNorm, Dropout, Stride, FC', ar: 'تنشيط CNN والتطبيع والإسقاط والخطوة و FC' },
              { en: '**ReLU**, **BatchNorm**, **True (prevents overfitting)**, **Stride**, **FC**', ar: '**ReLU**, **BatchNorm**, **True**, **Stride**, **FC**' },
              { en: 'Final 26 Q23–Q30, Sheet 2', ar: 'مكرر بالكامل' },
            ],
            [
              { en: 'Primary advantage of pre-trained CNNs', ar: 'الميزة الأساسية للنماذج المدربة مسبقاً' },
              { en: '**Improved performance on new tasks**', ar: '**Improved performance on new tasks**' },
              { en: 'Final 26 Q27, Sheet 2 Q6', ar: 'مرتين' },
            ],
            [
              { en: 'RNN purpose & Epoch & Backprop', ar: 'غرض RNN وتعريف Epoch و Backpropagation' },
              { en: '**Sequential data** / **Entire dataset passes** / **Gradient descent (True)**', ar: '**Sequential data** / **مرور كامل البيانات** / **Gradient descent (True)**' },
              { en: 'Mid 26/27, Final 26, Sheet 1, Sheet 2', ar: '٤ مرات' },
            ],
            [
              { en: 'Neuron unit, Dendrites, Synapses, Perceptron, Error-correction', ar: 'وحدة الشبكة والزوائد والمشابك و Perceptron' },
              { en: '**Neuron** / **Fibers of nerves, tree, receptors** / **Synapses** / **Linearly data** / **Supervised**', ar: '**Neuron** / **ألياف شجرية ومستقبلات** / **Synapses** / **Linearly data** / **Supervised**' },
              { en: 'Final 26 Q33–Q40, Sheet 1, Sheet 2', ar: '٣ مرات' },
            ],
          ],
        },
        {
          type: 'callout',
          variant: 'exam-trap',
          title: {
            en: 'Master Exam Traps Checklist (Don’t Lose Easy Marks!)',
            ar: 'قائمة أفخاخ الامتحانات — لا تضيع درجات مضمونة!',
          },
          body: {
            en: 'Review these 6 traps right before entering the exam hall:',
            ar: 'راجع هذه الأفخاخ الستة قبل دخول لجنة الامتحان مباشرة:',
          },
          examSource: 'Sheets 1–2 & Final 2026',
          isExamQuestion: true,
          items: [
            {
              en: '**Byte image vs. Grayscale**: Pick **Byte image** on Mid/Final exams for the 8-bit `0–255` pixel format question.',
              ar: '**Byte image مقابل Grayscale**: اختر **Byte image** في الميدترم والفاينال لسؤال صيغة `0–255`.',
            },
            {
              en: '**Sheet 1 Translation Typo**: True matrix equation is $P\' = P + T$ (ignore Sheet 1’s misprinted `P\'=P-T`).',
              ar: '**خطأ شيت ١ في الإزاحة**: المعادلة الصحيحة هي $P\' = P + T$ وليس `P\'=P-T`.',
            },
            {
              en: '**Final 2026 Q20 Scan Trap**: Read signs carefully: $P=(5,7,3) + T=(-2,-1,3) = (3,6,6)$.',
              ar: '**فخ مسح فاينال ٢٠٢٦**: تأكد من إشارات $T=(-2,-1,3)$ ليصبح الناتج $(3,6,6)$.',
            },
            {
              en: '**Final 2026 Q24 Padding Trap**: When *"prevent reduction of spatial dimensions"* is NOT listed among options, choose `None`!',
              ar: '**فخ Padding في فاينال ٢٠٢٦**: إذا غاب خيار الحفاظ على الأبعاد المكانية، اختر `None`!',
            },
            {
              en: '**Sheet 1 Q17 AI/ML/DL Trap**: Subset of ML using ANNs is **Deep Learning**, NOT `All of these`.',
              ar: '**فخ AI/ML/DL**: الفرع الجزئي من ML هو **Deep Learning** وليس `All of these`.',
            },
            {
              en: '**Scikit-learn & PCA Traps**: **Scikit-learn** is NOT a DL framework, and **PCA** is NOT supervised learning.',
              ar: '**فخ Scikit-learn و PCA**: مكتبة **Scikit-learn** ليست للتعلم العميق، و **PCA** ليس تعلماً موجهاً.',
            },
          ],
        },
      ],
    },
  ],
};
