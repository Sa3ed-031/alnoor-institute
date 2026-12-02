# ملاحظات Next.js 📘

> رحلتي بتعلّم Next.js + TypeScript عن طريق بناء مشروع **معهد النور** (`alnoor-institute`).
> هالملف بيتحدّث **كل يوم**: المفهوم، والكود، والأخطاء يلي وقعت فيها، وأسئلة اليوم مع أجوبتها.

**كيف أستعمله؟**

- كل يوم إلو قسم بنفس الترتيب: **الخلاصة ← الشرح ← المطبات ← الأسئلة ← اختبر حالك**.
- أقسام **"اختبر حالك"** فيها الجواب مخبّى. حاول تجاوب بعقلك أول، وبعدين افتح الجواب.
- بآخر الملف في **قاموس مصطلحات** بيكبر مع الأيام.

---

## الفهرس

| اليوم                        | الموضوع                                                  | الحالة |
| ---------------------------- | -------------------------------------------------------- | ------ |
| [الأسبوع 1 · اليوم 1](#w1d1) | إنشاء المشروع، وهيكل `app/`، والـ Routing بالمجلدات      | ✅     |
| الأسبوع 1 · اليوم 2          | الـ Layouts، و`next/link`، و`next/font`                  | ⏳     |
| الأسبوع 1 · اليوم 3          | Server مقابل Client Components                           | ⏳     |
| الأسبوع 1 · اليوم 4          | البيانات التجريبية والأنواع                              | ⏳     |
| الأسبوع 1 · اليوم 5          | الـ Dynamic Routes و`generateStaticParams` و`notFound()` | ⏳     |
| الأسبوع 1 · اليوم 6          | `loading` و`error` والـ Metadata و`next/image`           | ⏳     |

---

<a id="w1d1"></a>

## الأسبوع 1 · اليوم 1: إنشاء المشروع والـ Routing بالمجلدات

### 🎯 الخلاصة بسطرين

- بالـ **App Router**، **كل مجلد جوّا `app/` هو جزء من الرابط**، والملف `page.tsx` جوّاه هو يلي بيعرض الصفحة.
- `layout.tsx` هو **الغلاف** يلي بيلف كل الصفحات، وهو البديل عن `index.html` تبع React العادي.

---

### 1. إنشاء المشروع

```bash
npx create-next-app@latest alnoor-institute
```

اخترت **"No, customize settings"** مشان أشوف كل خيار وأفهمه:

| الخيار           | اختياري           | ليش                                                         |
| ---------------- | ----------------- | ----------------------------------------------------------- |
| TypeScript       | ✅                | أساس الخطة                                                  |
| Linter           | ESLint            | الأشهر، ومع قواعد Next الجاهزة                              |
| React Compiler   | ❌                | منحكي فيه بأسبوع الأداء                                     |
| Tailwind CSS     | ✅                | الستاك تبعي                                                 |
| `src/` directory | ❌                | بنية أبسط: `app/` على الجذر                                 |
| Cache Components | ❌                | نظام caching جديد. الكورس والخطة ماشيين على الطريقة العادية |
| Import alias     | `@/*` (الافتراضي) | بكتب `@/lib/data` بدل `../../lib/data`                      |
| AGENTS.md        | ✅                | تعليمات لأدوات الـ AI ليكتبوا Next.js حديث                  |
| Agent feedback   | ❌                | telemetry، ما إلو علاقة بالمشروع                            |

> 💡 بنسخة 16، الـ **App Router** و**Turbopack** صاروا افتراضيين، وما عاد يسأل عنهم.

بعدين:

```bash
cd alnoor-institute
npm run dev      # → http://localhost:3000
```

---

### 2. هيكل المشروع: شو كل ملف؟

```
alnoor-institute/
├── app/                  # كل الصفحات والـ routing هون
│   ├── layout.tsx        # الغلاف العام (html, body, metadata, fonts)
│   ├── page.tsx          # الصفحة الرئيسية  →  /
│   ├── globals.css       # CSS عام + استيراد Tailwind
│   └── favicon.ico
├── public/               # ملفات ثابتة: /next.svg بتوصلها مباشرة
├── next.config.ts        # إعدادات Next
├── tsconfig.json         # إعدادات TypeScript (وفيه الـ alias @/*)
├── eslint.config.mjs
├── AGENTS.md / CLAUDE.md # تعليمات لأدوات الـ AI
└── .gitignore            # بيتجاهل node_modules و .next و .env*
```

| المجلد          | شو فيه                 | بيترفع على GitHub؟ |
| --------------- | ---------------------- | ------------------ |
| `node_modules/` | الـ packages المنزّلة  | ❌                 |
| `.next/`        | ناتج البناء والـ cache | ❌                 |
| `public/`       | صور وأيقونات ثابتة     | ✅                 |

---

### 3. `layout.tsx`: البديل عن `index.html`

بـ React (Vite) كان عندي `index.html` ثابت فيه `<html>` و`<head>` و`<div id="root">`. بـ Next، هالشي كلو صار **React component**:

```tsx
// app/layout.tsx
import type { Metadata } from "next";
import "./globals.css"; // global styles, imported once for the whole app

// Replaces <title> and <meta> tags in <head>
export const metadata: Metadata = {
  title: "Al-Noor Institute",
  description: "...",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body> {/* the current page goes here */}
    </html>
  );
}
```

**شو لازم أتذكر:**

- **`<html>` و`<body>` بينكتبوا هون بس**، وما بينكتبوا بأي صفحة.
- **`metadata`** بدل ما أكتب `<head>` بإيدي، وNext بيحوّلها لـ tags.
- **`LayoutProps<"/">`** هو type جاهز من Next بيعطي `children` نوعه الصح تلقائياً، فما في داعي أكتب `{ children: React.ReactNode }` بإيدي.
- **الـ layout ما بيتبدّل لما أنتقل بين الصفحات**، وبس الـ `children` يلي بيتغيّر.

---

### 4. الـ Routing بالمجلدات ⭐

**القاعدة:** المجلد = جزء من الرابط، و`page.tsx` = محتوى الصفحة.

```
app/
├── page.tsx              →  /
├── courses/
│   └── page.tsx          →  /courses
├── about/
│   └── page.tsx          →  /about
└── contact/
    └── page.tsx          →  /contact
```

كل `page.tsx` لازم يعمل **`export default`** لـ component:

```tsx
// app/about/page.tsx
export default function AboutPage() {
  return <h1>About Us</h1>;
}
```

#### الأسماء المحجوزة

Next ما بيتطلع على كل الملفات، بيتطلع على **أسماء معيّنة** بس:

| الملف           | شغلته                             | منتعلمه    |
| --------------- | --------------------------------- | ---------- |
| `page.tsx`      | محتوى الصفحة، وبيخلّي المجلد رابط | اليوم 1 ✅ |
| `layout.tsx`    | غلاف بيضل ثابت للصفحة وولادها     | اليوم 1–2  |
| `loading.tsx`   | واجهة التحميل                     | اليوم 6    |
| `error.tsx`     | واجهة الخطأ                       | اليوم 6    |
| `not-found.tsx` | صفحة 404 مخصصة                    | اليوم 5    |
| `route.ts`      | API endpoint بدل صفحة             | لاحقاً     |

#### Colocation: ملفات جنب الصفحة بدون ما تصير روابط

أي ملف **اسمه مش محجوز** بيتجاهله الـ routing، فبقدر حط مكوّنات خاصة بالصفحة جنبها:

```
app/courses/
├── page.tsx          →  /courses ✅
└── CourseCard.tsx    →  مكوّن عادي، مش رابط ❌
```

#### مجلد بدون `page.tsx`؟

بيضل جزء من المسار، بس **ما بيصير رابط بحد ذاته**. يعني لو عملت `app/blog/` بدون `page.tsx`، فـ `/blog` بيعطي 404.

#### رابط مش موجود

`/xyz` ← Next بيعرض **صفحة 404 افتراضية** لحاله. وباليوم 5 منعمل وحدة خاصة فينا.

---

### 5. Fast Refresh (HMR)

لما عدّلت الـ `h1` وحفظت، تغيّر **فوراً** بدون reload:

- Next بيبدّل **الموديول يلي تغيّر بس**، وبيحافظ على الـ state.
- لهيك بيطلع بالـ console: `[HMR] connected`.

---

### 6. Hydration (لمحة، ومنتعمق فيه باليوم 3)

1. السيرفر بيبعت **HTML جاهز**.
2. المتصفح بيعرضه فوراً.
3. React بيشتغل و**بيربط الـ JS بالـ HTML الموجود**، وهاد اسمه **hydration**.

إذا الـ HTML يلي بالمتصفح ما طابق يلي بعته السيرفر، بيطلع تحذير **Hydration Mismatch**.

---

### 7. Conventional Commits

الصيغة: `type: short description` (إنكليزي، وحرف صغير، وبدون نقطة بالآخر)

| النوع      | إمتى                           | مثال                                              |
| ---------- | ------------------------------ | ------------------------------------------------- |
| `feat`     | ميزة جديدة                     | `feat: add navbar with active link`               |
| `fix`      | تصليح bug                      | `fix: active link on nested routes`               |
| `chore`    | إعداد أو صيانة                 | `chore: set up Next.js project with basic routes` |
| `style`    | تنسيق كود بس                   | `style: format page files`                        |
| `refactor` | إعادة كتابة بدون تغيير بالسلوك | `refactor: extract CourseCard component`          |
| `docs`     | توثيق                          | `docs: add day 1 notes`                           |

---

### ⚠️ مطبات وقعت فيها

| المشكلة                                                                          | السبب                                                                                           | الحل                                                                                             |
| -------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| `npm install` علّق وما عم يزيد                                                   | النت بطيء، وNext تقيل (الـ SWC binary لحاله +100MB)                                             | الصبر، أو VPN، أو تغيير الـ DNS                                                                  |
| `ETARGET: No matching version found for @typescript-eslint/eslint-plugin@8.74.0` | استعملت `--prefer-offline`، فاعتمد npm على **معلومات قديمة بالـ cache** ما بتعرف النسخة الجديدة | `npm install` عادي بدون `--prefer-offline`                                                       |
| تحذير Hydration Mismatch على `<body>` فيه `cz-shortcut-listen="true"`            | إضافة **ColorZilla** عدّلت الـ HTML قبل ما يشتغل React، **مش غلط بالكود**                       | تجاهل، أو Incognito، أو `suppressHydrationWarning` على `<body>` (بيأثر على هالعنصر بس، مش ولاده) |
| تحذير `Unknown at rule @theme` بـ `globals.css`                                  | VS Code ما بيعرف صيغة Tailwind 4                                                                | إضافة **Tailwind CSS IntelliSense**                                                              |
| مربع أحمر بأول السطر                                                             | الـ indentation مش متناسق (إضافة indent-rainbow)                                                | `Shift+Alt+F` (Format Document)                                                                  |
| مجلد جوّا مجلد (`Al-Noor-Institute/alnoor-institute`)                            | شغّلت الأمر من جوّا مجلد بنفس الاسم                                                             | انتبه من وين بتشغّل `create-next-app`                                                            |

> 💡 **درس:** وقت يطلع error، **اقرا أول سطر `error` بتمعّن**. الـ `warn` الصفرا غالباً مش هي المشكلة.

---

### ❓ أسئلة اليوم

**1. ليش `page.tsx` بيعمل صفحة، وملف تاني بنفس المجلد (متل `CourseCard.tsx`) ما بيصير رابط؟**

كل مجلد جوّا `app/` بيمثّل جزء من الرابط، و`page.tsx` هو المكوّن يلي بيعبّر عن هالرابط، يعني لما يكون جوّا مجلد `about` بيصير هو محتوى `/about`. وNext بيتطلع على **أسماء ملفات محجوزة** بس (`page`، و`layout`، و`loading`، و`error`، و`not-found`، و`route`)، وأي ملف اسمه غير هيك بيتجاهله الـ routing. لهيك بقدر حط `CourseCard.tsx` جنب الصفحة بأمان، وهاد اسمه **Colocation**.

**2. شو هو `children` بـ `layout.tsx`، ومين بيعبّيه؟**

`children` هو **الصفحة الحالية**، وNext هو يلي بيعبّيه حسب الرابط: فوق `/about` بيحط فيه `about/page.tsx`، وفوق `/courses` بيحط `courses/page.tsx`. وبالـ DevTools شفت الـ `h1` تبعي جوّا الـ `<body>`، بالضبط مكان `{children}`. **الـ layout بيضل ثابت، وبس الـ `children` بيتبدّل.**

---

### 🧠 اختبر حالك

<details>
<summary>1. بدي رابط <code>/courses/web</code>. شو لازم أعمل جوّا <code>app/</code>؟</summary>

مجلد `courses/`، وجوّاه مجلد `web/`، وجوّاه `page.tsx`:
`app/courses/web/page.tsx`
(وباليوم 5 منتعلم كيف نعمل هالشي لكل الدورات بملف واحد بـ `[slug]`.)

</details>

<details>
<summary>2. عملت <code>app/services/Services.tsx</code>. ليش <code>/services</code> بيعطي 404؟</summary>

لأنو ما في `page.tsx` جوّا المجلد. الاسم `Services.tsx` مش محجوز، فـ Next بيتجاهله.

</details>

<details>
<summary>3. بدي أضيف خط أو CSS يطبّق على كل الموقع. وين بحطه؟</summary>

بـ `app/layout.tsx`، لأنو هو يلي بيلف كل الصفحات.

</details>

<details>
<summary>4. ليش ما لازم أكتب <code>&lt;html&gt;</code> و<code>&lt;body&gt;</code> بـ <code>page.tsx</code>؟</summary>

لأنهن موجودين بالـ root layout، والصفحة بتنحط جوّا `<body>` مكان `{children}`. لو كتبتهن بالصفحة كمان، بيصير عندي `<html>` جوّا `<html>`، وهاد HTML غلط وبيعمل hydration error.

</details>

<details>
<summary>5. شو الفرق بين <code>.next/</code> و<code>public/</code>؟</summary>

`.next/` ناتج البناء، بيتولّد تلقائياً وما بيترفع على GitHub. أما `public/` فملفات ثابتة أنا بحطها (صور، وأيقونات)، وبتترفع، وبوصلها من الرابط مباشرة: `public/logo.png` ← `/logo.png`.

</details>

---

### 📚 للقراءة والمراجعة

- [Next.js Learn: Chapter 1 · Getting Started](https://nextjs.org/learn/dashboard-app/getting-started)
- [Next.js Learn: Chapter 4 · Creating Layouts and Pages](https://nextjs.org/learn/dashboard-app/creating-layouts-and-pages)
- [Docs: Project Structure](https://nextjs.org/docs/app/getting-started/project-structure) (فيه جدول كل الأسماء المحجوزة)
- [Docs: Layouts and Pages](https://nextjs.org/docs/app/getting-started/layouts-and-pages)
- [Conventional Commits](https://www.conventionalcommits.org/)

**Commit اليوم:** `chore: set up Next.js project with basic routes`

---

## 📖 قاموس المصطلحات

| المصطلح                  | المعنى                                                                  |
| ------------------------ | ----------------------------------------------------------------------- |
| **App Router**           | نظام الـ routing بمجلد `app/`: المجلدات هي الروابط                      |
| **Route Segment**        | كل جزء من الرابط: `/courses/web` فيه segment‏ين، `courses` و`web`       |
| **Root Layout**          | `app/layout.tsx`، الغلاف الأساسي، وفيه `<html>` و`<body>`               |
| **Colocation**           | حط ملفات عادية (مكوّنات) جنب الصفحة بدون ما تصير روابط                  |
| **Fast Refresh / HMR**   | تحديث الكود بالمتصفح فوراً بدون reload، مع الحفاظ على الـ state         |
| **Hydration**            | ربط React بالـ HTML يلي جاي جاهز من السيرفر                             |
| **Hydration Mismatch**   | الـ HTML بالمتصفح مختلف عن يلي بعته السيرفر                             |
| **Turbopack**            | الـ bundler السريع تبع Next، صار الافتراضي بنسخة 16                     |
| **Metadata**             | معلومات الصفحة (title، وdescription، وog) بتنكتب كـ object بدل `<head>` |
| **Conventional Commits** | صيغة موحّدة لرسائل الـ commit: `type: description`                      |
