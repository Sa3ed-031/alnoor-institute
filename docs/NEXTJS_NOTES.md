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
| [الأسبوع 1 · اليوم 2](#w1d2) | الـ Layouts، و`next/link`، و`next/font`                  | ✅     |
| [الأسبوع 1 · اليوم 3](#w1d3) | Server مقابل Client Components ⭐                        | ✅     |
| [الأسبوع 1 · اليوم 4](#w1d4) | البيانات التجريبية والأنواع                              | ✅     |
| [الأسبوع 1 · اليوم 5](#w1d5) | الـ Dynamic Routes و`generateStaticParams` و`notFound()` | ✅     |
| [الأسبوع 1 · اليوم 6](#w1d6) | `next/image` والـ Metadata و`loading`/`error`            | ✅     |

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

<a id="w1d2"></a>

## الأسبوع 1 · اليوم 2: الـ Layouts، و`next/link`، و`next/font`

### 🎯 الخلاصة بسطرين

- أي شي بحطه بالـ **layout** (Navbar وFooter) بيظهر بكل الصفحات **وبيضل ثابت**، وبس الـ `children` بيتبدّل.
- **`Link`** بيعمل **client-side navigation**: بيجيب الجزء يلي تغيّر بس، بدون reload للصفحة كلها، عكس `<a>`.

---

### 1. `Link` مقابل `<a>` ⭐

```tsx
import Link from "next/link";

<Link href="/about">About Us</Link>   // ✅ client-side navigation
<a href="/about">About Us</a>         // ❌ full page reload
```

|                                 | `<a>`                        | `Link`                                          |
| ------------------------------- | ---------------------------- | ----------------------------------------------- |
| شو بيطلب                        | صفحة HTML كاملة من جديد      | بس محتوى الصفحة الجديدة                         |
| الـ layout                      | بينرسم من الصفر              | بيضل متل ما هو                                  |
| الـ state (input، قائمة مفتوحة) | بيضيع                        | بيضل                                            |
| الـ prefetch                    | ❌                           | ✅ بالـ production، أول ما يبيّن الرابط بالشاشة |
| الشاشة                          | بترمش ويدور الـ refresh icon | انتقال فوري                                     |

> 🧪 **التجربة يلي عملتها:** بدّلت رابط لـ `<a>` وراقبت، فصار في **refresh كامل**. أما مع `Link` فما في شي.

> متى بستعمل `<a>`؟ للروابط **الخارجية** (موقع تاني)، أو لملف للتنزيل.

---

### 2. وين بحط المكوّنات المشتركة؟

```
alnoor-institute/
├── app/                    # routing بس
│   └── layout.tsx          # بيستعمل Navbar و Footer
├── components/
│   └── layout/
│       ├── Navbar.tsx      # Server Component
│       ├── NavLink.tsx     # Client Component ("use client")
│       ├── Footer.tsx      # Server Component
│       └── Logo.tsx        # Server Component، مستعمل بالـ Navbar والـ Footer
└── lib/
    ├── types.ts            # NavItem
    └── constants.ts        # navLinks
```

- **`components/` برّا `app/`**، لأنو `app/` للـ routing، والمكوّنات المشتركة بين كل الصفحات أنظف بمكان لحالها.
- **فصلت `Logo`** لأنو مستعمل بمكانين، فبعدّله مرة وحدة بس.

#### الـ layout بعد اليوم

```tsx
// app/layout.tsx
<body className="min-h-full flex flex-col">
  <Navbar />
  <main className="flex-1">{children}</main> {/* takes all remaining space */}
  <Footer />
</body>
```

#### الـ Footer لتحت (Sticky Footer)

- الـ `<body>` عنده `min-h-full flex flex-col`، يعني عمود طوله عالأقل طول الشاشة.
- الـ `<main>` عليه **`flex-1`**، يعني ياخد **كل المساحة الباقية**.
- فالـ Footer بينزل لتحت حتى لو الصفحة فاضية.
- وليش `<main>`؟ لأنو الـ tag الـ **semantic** للمحتوى الرئيسي، وقارئ الشاشة بيعرف ينطّ عليه مباشرة.

---

### 3. أول لقاء مع Server vs Client Components (والتفصيل باليوم 3)

حاولت أستعمل `usePathname` بالـ `Navbar` مباشرة، فطلع هاد الخطأ:

> You're importing a module that depends on `usePathname` into a React Server Component module. This API is only available in Client Components.

**ليش؟**

- كل component بالـ App Router هو **Server Component افتراضياً**.
- `usePathname` hook بيشتغل **بالمتصفح بس**.
- فلازم الملف يكون **Client Component** بـ `"use client"` بأول سطر.

**الحل الذكي:** ما حوّلت كل الـ Navbar لـ Client. عزلت الجزء يلي بيحتاج المتصفح بـ component صغير (`NavLink`)، والـ Navbar ضل Server.

```
Navbar (Server)
├── Logo (Server)
└── NavLink × 4 (Client)  ← usePathname بس هون
```

> 💡 **القاعدة:** خلّي الـ `"use client"` **بأصغر component ممكن**. كل ما قل الكود يلي بيروح عالمتصفح، كل ما صار الموقع أسرع.

---

### 4. الرابط النشط (Active Link)

```tsx
// components/layout/NavLink.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavItem } from "@/lib/types";

export default function NavLink({ href, label }: NavItem) {
  const pathname = usePathname(); // e.g. "/courses"
  const isActive = href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <Link
      href={href}
      className={`transition-colors ${isActive ? "text-blue-600/80" : "hover:text-zinc-950"}`}
      aria-current={isActive ? "page" : undefined} // screen readers: "current page"
    >
      {label}
    </Link>
  );
}
```

**ليش الشرط هيك؟** جرّبت 3 محاولات قبل ما يزبط:

| المحاولة                                                         | المشكلة                                                                                        |
| ---------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `pathname.includes(href)`                                        | `"/about".includes("/")` ← true، فـ **Home دايماً active**. وكمان `/my-courses` بيفعّل Courses |
| `href.startsWith(pathname)`                                      | **مقلوب**: بالرئيسية `"/about".startsWith("/")` ← true، فكل الروابط active                     |
| `pathname.startsWith(href)`                                      | أحسن، بس لسا `"/about".startsWith("/")` ← true، فـ Home دايماً active                          |
| ✅ `href === "/" ? pathname === "/" : pathname.startsWith(href)` | Home **مطابقة كاملة**، والباقي `startsWith`، فـ `/courses/web` بيفعّل Courses                  |

> 💡 `aria-current="page"`: اللون بيبيّن للعين، أما هاد فبيبيّن لقارئ الشاشة إنو هي الصفحة الحالية.

---

### 5. بيانات وأنواع مشتركة (`lib/`)

```ts
// lib/types.ts
export type NavItem = {
  href: string;
  label: string;
};
```

```ts
// lib/constants.ts
import type { NavItem } from "./types";

export const navLinks: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/courses", label: "Courses" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];
```

- **ما نسخت الروابط** بالـ Navbar والـ Footer. ملف واحد، وكل component بيعمل import منه مباشرة.
- **`import type`**: بيوضّح إنو type بس، وبينحذف كلياً من الـ JavaScript النهائي.
- **ليش `NavItem[]` صراحة وTypeScript أصلاً بيستنتج؟** لو غلطت وكتبت `lable`، بدون type بيستنتج نوع جديد وما بيعترض هون، والخطأ بيطلع بعدين بمكان بعيد. أما مع `NavItem[]` فبيوقفني **وين غلطت بالضبط**. الـ type الصريح **عقد** للبيانات.
- **`NavLink` بياخد `NavItem` كـ props** بدل type مكرر، لأنو نفس الشكل.

#### Props أو import مباشر؟

بالأول مررت `navLinks` من الـ layout كـ props، وهاد كمان صح، بس:

- لازم اكتب type للـ props، وإلا بيطلع `Binding element 'links' implicitly has an 'any' type`.
- بما إنو البيانات ثابتة وبملف مشترك، **الـ import المباشر أبسط**، والـ layout بيضل نظيف.

---

### 6. الأيقونات بالأسماء المحجوزة

متل `page.tsx`، في أسماء ملفات Next بيلقطها لحاله وبيضيف الـ `<link>` بالـ `<head>`:

| الملف (جوّا `app/`)     | شغلته                                         |
| ----------------------- | --------------------------------------------- |
| `favicon.ico`           | أيقونة التاب (الصيغة القديمة)                 |
| `icon.svg` / `icon.png` | أيقونة التاب (الأحدث، بدّلت فيها الـ favicon) |
| `apple-icon.png`        | الأيقونة لما حدا يضيف الموقع لشاشة الآيفون    |

- **الأسماء لازم تكون بالضبط هيك**: `favicon.svg` أو `apple-touch-icon.png` ما بيشتغلوا.
- إذا ضلّت الأيقونة القديمة ظاهرة: `Ctrl+Shift+R`، لأنو المتصفح بيعمل cache للـ favicon بقوة.

---

### 7. `next/font`

```tsx
// app/layout.tsx
import { Geist } from "next/font/google";

const geistSans = Geist({
  variable: "--font-geist-sans", // exposes the font as a CSS variable
  subsets: ["latin"],
});

// <html className={geistSans.variable}> ...
```

```css
/* app/globals.css */
@theme inline {
  --font-sans: var(--font-geist-sans); /* Tailwind's font-sans → Geist */
}
```

**شو بيعمل `next/font`؟**

- بينزّل الخط **وقت الـ build** وبيستضيفه مع الموقع، فما في طلب لـ Google وقت ما المستخدم يفتح الصفحة.
- بيمنع الـ **layout shift** يلي بيصير لما الخط يحمّل متأخر وتتغيّر أحجام النصوص.

**🕵️ الاكتشاف:** Geist **ما كان مطبّق أصلاً**! بالـ DevTools ← Computed ← `font-family` طلع Arial، والسبب سطر بآخر `globals.css` (موجود بالـ template الافتراضي):

```css
body {
  font-family: Arial, Helvetica, sans-serif; /* overrides Geist! */
}
```

**الحل:** حذفته، فصار Tailwind يطبّق `font-sans` (يعني Geist) تلقائياً.

> 💡 **درس:** لا تفترض إنو الشي شغّال. **تحقق بالـ DevTools** (Computed).

---

### 8. Metadata بسيطة

```tsx
export const metadata: Metadata = {
  title: "Al-Noor Institute",
  description:
    "Al-Noor Training Institute — language, programming and professional skills courses.",
};
```

بتغيّر اسم التاب فوراً. والعنوان الخاص لكل صفحة (`Courses | Al-Noor Institute`) والـ Open Graph منعملهن باليوم 6.

---

### ⚠️ مطبات وقعت فيها

| المشكلة                                                | السبب                                                                  | الحل                                                 |
| ------------------------------------------------------ | ---------------------------------------------------------------------- | ---------------------------------------------------- |
| `*:dark:bg-zinc-900` ما طبّق عالـ header               | الـ `*:` بـ Tailwind 4 معناها **"عالولاد المباشرين"**، مش عالعنصر نفسه | `dark:bg-zinc-900` بدون `*:`                         |
| النص بيختفي بالـ hover                                 | `hover:text-zinc-900/20` = opacity **20%**                             | لون أغمق بدل الشفافية                                |
| `justify-between` ما عمل شي                            | العنصر إلو **ولد واحد بس**                                             | حطه عالعنصر يلي فيه الولدين (الـ `nav`)              |
| Home active بكل الصفحات                                | `includes` أو `startsWith` مع `"/"`                                    | مطابقة كاملة لـ `"/"`                                |
| `usePathname` عطى Build Error                          | استعملته بـ Server Component                                           | `"use client"` بـ component صغير لحاله               |
| `Binding element 'links' implicitly has an 'any' type` | props بدون type                                                        | type للـ props، أو import مباشر بدل props            |
| مسافة زيادة بالـ HTML                                  | `<main> {children}</main>`: الـ JSX بيحسب المسافة نص                   | `<main>{children}</main>`                            |
| رابط كبير بنص سطر الـ copyright                        | حطيت `<Logo />` (وهو `Link` كبير) جوّا الـ `<p>`                       | اسم المعهد كنص عادي                                  |
| `max-[860px]:` / `max-md:`                             | طريقة **desktop-first**، وTailwind مبني على **mobile-first**           | شكل الموبايل بدون prefix، وبعدين `md:` و`lg:` للأكبر |
| الخط Arial مش Geist                                    | `font-family: Arial` بـ `globals.css` بيغطّي عليه                      | حذف السطر                                            |
| `transition-all`                                       | بيراقب كل الخصائص بلا داعي                                             | `transition-colors` إذا اللون بس يلي بيتغيّر         |

---

### ❓ أسئلة اليوم

**1. ليش الـ Navbar ما بيعيد التحميل لما تنتقل بين الصفحات؟**

حطينا الـ Navbar والـ Footer جوّا الـ layout الأساسية. لما نكبس على رابط، كأننا عم ننادي الـ router مشان يدوّر على `page.tsx` الموجود بالمجلد المطابق للرابط، وبناءً عليه بيجيب محتواه وبيعرضه بالـ `children` جوّا الـ layout. فالـ layout ما بيتغيّر.

**والسبب التقني إنو ما في reload:** `Link` بيعمل **client-side navigation**. ما بيطلب صفحة HTML كاملة متل `<a>`، بيجيب بس محتوى الصفحة الجديدة، فالـ layout ما بينرسم من جديد، وأي state فيه بيضل. وبالـ production بيعمل كمان **prefetch** للروابط الظاهرة، فالانتقال بيكون فوري.

**2. (سؤال جانبي) ليش منكتب الـ type صراحة (`NavItem[]`) إذا TypeScript بيستنتجه؟**

لأنو بدون type، أي غلطة بالبيانات (متل `lable`) ما بتنكشف مكانها، وبتطلع بعدين بمكان بعيد. والـ type الصريح بيوقفك بنفس السطر يلي غلطت فيه.

---

### 🧠 اختبر حالك

<details>
<summary>1. بدي رابط لموقع خارجي (متل GitHub). بستعمل <code>Link</code> ولا <code>&lt;a&gt;</code>؟</summary>

`<a>` عادي، ومعه `target="_blank" rel="noopener noreferrer"` إذا بدي يفتح بتاب جديد. الـ `Link` للتنقّل **جوّا** الموقع.

</details>

<details>
<summary>2. ليش ما حطيت <code>"use client"</code> عالـ <code>Navbar</code> كلو وخلصت؟</summary>

لأنو كل شي جوّا Client Component بيروح JavaScript للمتصفح. الـ Logo والروابط الثابتة ما بيحتاجوا المتصفح، فعزلت الجزء يلي بيحتاج `usePathname` بس بـ `NavLink`. كل ما صغر الـ Client Component، كل ما صار الموقع أخف.

</details>

<details>
<summary>3. انت بـ <code>/courses/web</code>. مين من الروابط بيكون active، وليش؟</summary>

**Courses** بس، لأنو `"/courses/web".startsWith("/courses")` ← true. أما Home فبيحتاج مطابقة كاملة (`pathname === "/"`)، فلأ.

</details>

<details>
<summary>4. الـ Footer طالع بنص الشاشة بصفحة قصيرة. شو الحل؟</summary>

الـ `<body>` يكون `flex flex-col min-h-full`، والمحتوى ملفوف بـ `<main className="flex-1">`، فالـ main بياخد كل المساحة الباقية والـ Footer بينزل لتحت.

</details>

<details>
<summary>5. عرّفت خط بـ <code>next/font</code> بس الصفحة لسا Arial. وين بدوّر؟</summary>

1. بالـ DevTools ← Computed ← `font-family` بشوف شو المطبّق فعلياً.
2. بتأكد إنو الـ `variable` تبع الخط مضاف عالـ `<html>`.
3. بتأكد إنو `@theme` رابط `--font-sans` بالـ variable.
4. بدوّر إذا في CSS عم يغطّي عليه، متل `font-family: Arial` عالـ `body`.
</details>

<details>
<summary>6. شو الفرق بين <code>*:dark:bg-zinc-900</code> و<code>dark:bg-zinc-900</code>؟</summary>

`*:` بتطبّق الكلاس على **الولاد المباشرين** للعنصر. أما بدونها فعلى **العنصر نفسه**.

</details>

---

### 📚 للقراءة والمراجعة

- [Next.js Learn: Chapter 5 · Navigating Between Pages](https://nextjs.org/learn/dashboard-app/navigating-between-pages)
- [Next.js Learn: Chapter 2 · CSS Styling](https://nextjs.org/learn/dashboard-app/css-styling)
- [Next.js Learn: Chapter 3 · Optimizing Fonts and Images](https://nextjs.org/learn/dashboard-app/optimizing-fonts-images)
- [Docs: Linking and Navigating](https://nextjs.org/docs/app/getting-started/linking-and-navigating)
- [Docs: `usePathname`](https://nextjs.org/docs/app/api-reference/functions/use-pathname)
- [Docs: Font Optimization](https://nextjs.org/docs/app/getting-started/fonts)
- [Docs: App Icons](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/app-icons)

**Commits اليوم:**

- `feat: add navbar with active link`
- `feat: add site icons`
- `feat: add footer and shared nav links`
- `fix: apply Geist font to body`
- `docs: add day 2 notes`

---

<a id="w1d3"></a>

## الأسبوع 1 · اليوم 3: Server مقابل Client Components ⭐

### 🎯 الخلاصة بسطرين

- كل component بالـ App Router هو **Server Component افتراضياً**: بينرسم عالسيرفر و**ما بيبعت ولا سطر JS** للمتصفح.
- `"use client"` منحطه **بس** لما الـ component بيحتاج شي موجود بالمتصفح (state، أو events، أو browser APIs)، و**بأصغر component ممكن**.

---

### 1. التجربة: وين عم يشتغل الكود فعلياً؟ 🧪

حطيت `console.log` بالـ `Navbar` (Server) وبالـ `NavLink` (Client):

|                    | بالـ refresh                                               | بالتنقّل بـ `Link` |
| ------------------ | ---------------------------------------------------------- | ------------------ |
| `Navbar rendered`  | terminal ✅ (وبالمتصفح مع علامة **`Server`**، بالـ dev بس) | ❌ ما طلع أبداً    |
| `NavLink rendered` | terminal ✅ **و**متصفح ✅                                  | متصفح بس ✅        |

**التفسير:**

- **`Navbar`** بيشتغل **عالسيرفر بس**. وبالـ dev، Next بيعيد عرض logs السيرفر بالـ Console مع علامة `Server` مشان يريّحك. وبالتنقّل ما بينرسم لأنو جزء من الـ layout الثابت.
- **`NavLink`** بينرسم **مرتين**:
  1. **عالسيرفر** مشان يطلّع HTML جاهز (**SSR**)، فالمستخدم بيشوف الروابط فوراً.
  2. **بالمتصفح** مشان الـ **hydration**، يعني يصير "حي".
  - وبالتنقّل بيرجع ينرسم **بالمتصفح** لأنو `usePathname` تغيّر.
- إذا شفت log **مرتين بالمتصفح**: هاد **StrictMode**، يعني React بيرسم مرتين عن قصد بالـ dev مشان يكشف الأخطاء.

> 💡 **أهم فكرة باليوم:** "Client Component" **ما معناها "بالمتصفح بس"**. معناها **"كمان بالمتصفح"**: أول مرة بينرسم عالسيرفر كـ HTML، وبعدين بيتحوّل لـ JS حي.

---

### 2. المقارنة

|                                    | Server Component       | Client Component               |
| ---------------------------------- | ---------------------- | ------------------------------ |
| كيف بعرّفه؟                        | الافتراضي، ما بتكتب شي | `"use client"` بأول سطر بالملف |
| بينرسم عالسيرفر؟                   | ✅                     | ✅ (أول مرة، للـ HTML)         |
| بينرسم بالمتصفح؟                   | ❌                     | ✅ (hydration وكل تحديث)       |
| الـ JS تبعه بيروح للمتصفح؟         | ❌                     | ✅                             |
| `useState` / `useEffect` / hooks   | ❌                     | ✅                             |
| `onClick` وباقي الـ events         | ❌                     | ✅                             |
| `window` / `localStorage`          | ❌                     | ✅                             |
| بيقدر يقرا بيانات مباشرة (ملف، DB) | ✅ (اليوم 4)           | ❌                             |

---

### 3. شو بيجبرني على `"use client"`؟

| ✅ بيحتاج Client                        | ❌ ما بيحتاج Client                    |
| --------------------------------------- | -------------------------------------- |
| `useState`، `useEffect`، `usePathname`… | `Link`                                 |
| `onClick`، `onChange`، `onSubmit`…      | `hover:` وأي حالة CSS (هاد CSS، مش JS) |
| `window`، `document`، `localStorage`    | أيقونات `lucide-react`                 |
|                                         | `map` على بيانات ثابتة                 |
|                                         | صور، ونصوص، وأقسام عرض                 |

**أمثلة من المشروع:**

- `NavLink` ← **`usePathname`**: لازم يعرف الرابط الحالي بالمتصفح ويتحدّث مع كل تنقّل. (**مش** لأنو "بينقّل"، فالـ `Link` بالـ Hero Server.)
- `MobileMenu` ← **`useState`** (مفتوحة أو مسكّرة) و**`onClick`**.
- `Hero` و`About` و`WhyUs` ← Server، مع إنو فيهن روابط وhover وأيقونات.

---

### 4. نمط الجزر (Islands) 🏝️

```
Navbar (Server)
├── Logo (Server)
├── NavLink × 4 (Client)          ← usePathname
└── MobileMenu (Client)           ← useState + onClick
    └── NavLink × 4 (Client)
```

- الـ **Server Component بيقدر يعرض Client Component** (الـ Navbar بيعرض `MobileMenu`).
- كل شي **بتعمله import جوّا ملف Client بيصير Client كمان**، فلهيك منخلّي ملفات الـ Client صغيرة.
- **ليش ما حطيت `"use client"` عالـ Navbar كلو؟** لأنو كل شي جوّا Client بيروح JS للمتصفح. الجزر الصغيرة = JS أقل = موقع أخف.

---

### 5. نقل أقسام من React (Vite) لـ Next

| بـ Vite                                                 | بـ Next                                                                                                   |
| ------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `import heroImg from "../assets/hero.png"` ← **string** | الـ import بيرجّع **object** (`src`، `width`، `height`)، فـ `url(${img})` بيصير `url([object Object])` ❌ |
| صور بـ `src/assets`                                     | صور بـ **`public/images/`** و**بدون import**: `"/images/hero.png"`                                        |
| `<button>` للتنقّل                                      | **`Link`** (إذا بينقلك لصفحة، فهو رابط مش زر)                                                             |
| `id="home"` و`#home` للـ scroll                         | صفحات حقيقية                                                                                              |
| `data-aos`                                              | منشيلها، والأنيميشن بـ Motion بالأسبوع 3                                                                  |

**قائمة التحويل:**

- [ ] الصور بـ `public/`، بدون import، والمسار **بيبلّش بـ `/`**
- [ ] شيل `data-aos` و`data-nav-theme` و`id` القديمة
- [ ] أزرار التنقّل صارت `Link`، والصفحة **موجودة** (ما في روابط ميّتة)
- [ ] المصفوفات برّا الـ JSX
- [ ] `export default function`، والـ semantic صح (`section` للقسم)
- [ ] افحص: في hooks؟ events؟ `window`؟ إذا لأ، فهو Server

#### المسار لازم يبلّش بـ `/`

| انت بـ         | `src="images/about.png"` (نسبي)    | `src="/images/about.png"` |
| -------------- | ---------------------------------- | ------------------------- |
| `/`            | `/images/about.png` ✅ (بالصدفة)   | ✅                        |
| `/courses/web` | `/courses/images/about.png` ❌ 404 | ✅                        |

---

### 6. قائمة الموبايل (`MobileMenu`)

```tsx
"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="md:hidden flex">
      <button
        className="p-2" // touch target ~44px
        onClick={() => setIsOpen((prev) => !prev)} // functional update
        aria-label={isOpen ? "Close menu" : "Open menu"} // icon-only button
        aria-expanded={isOpen}
      >
        {isOpen ? <X /> : <Menu />}
      </button>

      {isOpen && (
        <div
          className="absolute top-full left-0 w-full z-50 ..." // header is "relative"
          onClick={() => setIsOpen(false)} // event bubbling: any link click closes the menu
        >
          {/* NavLink × 4 */}
        </div>
      )}
    </div>
  );
}
```

**أفكار مهمة:**

- **القائمة ما كانت تتسكّر لحالها بعد التنقّل:** لأنو `MobileMenu` جزء من الـ **layout الثابت**، فالـ state تبعه **بيضل**. وهي نفس فكرة اليوم 2، بس هون الميزة صارت مشكلة 😅
- **الحل بـ Event Bubbling:** الكبسة على أي `<a>` بتطلع لأهلها، فـ `onClick` واحد عالـ div بيكفي.
- **ليش مش `useEffect` على `pathname`؟** بيشتغل، بس React بينصح **ما تستعمل `useEffect` مشان تزامن state مع state تاني**. الـ event handler أوضح.
- **`setIsOpen((prev) => !prev)`:** لما الـ state الجديد بيعتمد على القديم، استعمل الـ function مشان دايماً تاخد آخر قيمة.
- **`absolute top-full left-0 w-full`** عالقائمة، و**`relative`** عالـ `header`، فالقائمة بتنزل تحت الـ Navbar بعرض الشاشة.
- **Responsive:** الروابط العادية `hidden md:flex`، والقائمة `md:hidden`.

---

### 7. بيانات فيها أيقونات

```tsx
import { GraduationCap, Award } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Reason = {
  icon: LucideIcon; // the icon component itself, not <Icon />
  title: string;
  description: string;
};

const reasons: Reason[] = [
  { icon: GraduationCap, title: "Expert Trainers", description: "..." },
  { icon: Award, title: "Accredited Certificates", description: "..." },
];

// render
{
  reasons.map((reason) => (
    <div key={reason.title}>
      <reason.icon className="w-full h-full" />{" "}
      {/* or: const Icon = reason.icon */}
    </div>
  ));
}
```

- **❌ مصفوفتين مربوطين بالـ index** (`icons[i]` و`reasons[i]`): أي تغيير بالترتيب بيخربط بدون error. وهي صارت فعلاً: RotateCcw لـ "Expert Trainers" 😄
- **✅ object واحد** فيه كل شي، و`key` من قيمة فريدة (`title`) مش من الـ index.

---

### 8. البيانات لـ `lib/`، والأقسام عرض بس

بآخر اليوم نقلت بيانات الأقسام من جوّا الـ components لـ `lib/`:

```ts
// lib/types.ts
import type { LucideIcon } from "lucide-react";

export type NavItem = { href: string; label: string };
export type Reason = { icon: LucideIcon; title: string; description: string };
export type Stat = { num: string; title: string };
```

```ts
// lib/constants.ts
import { Award, GraduationCap, Hammer, Users } from "lucide-react";
import type { NavItem, Reason, Stat } from "./types";

export const navLinks: NavItem[] = [
  /* ... */
];
export const stats: Stat[] = [
  /* Hero numbers */
];
export const reasons: Reason[] = [
  /* WhyUs items */
];
```

```tsx
// components/sections/WhyUs.tsx
import { reasons } from "@/lib/constants";
// ...render only, no data inside the component
```

**ليش؟**

- **فصل البيانات عن العرض:** الـ component بيعرض بس، والبيانات بمكان واحد بتعدّلها بسهولة.
- **الـ type بيحميك:** إذا كتبت `titel` بدل `title`، بيطلع خطأ أحمر فوراً بنفس السطر.
- **نفس النمط رح نستعمله باليوم 4** للدورات (`Course` بـ `types.ts`، والبيانات بـ `lib/data.ts`)، وبالأسبوع 4 بتصير البيانات جاية من Supabase بدل الملف، والـ components ما بتتغيّر.
- **الأيقونات بتنتقل مع البيانات:** الـ import تبعها صار بـ `constants.ts`، وبيضل بالـ component بس يلي بيستعمله مباشرة (متل `ArrowRight` بالـ Hero).

---

### ⚠️ مطبات وقعت فيها

| المشكلة                                      | السبب                                        | الحل                                               |
| -------------------------------------------- | -------------------------------------------- | -------------------------------------------------- |
| الصورة ما بتبيّن (`url([object Object])`)    | الـ import بـ Next بيرجّع object مش string   | ملفات `public/` **ما بتنعمل import**، بتنكتب كمسار |
| `import ... from "@/public/images/hero.png"` | نفس المشكلة                                  | `"/images/hero.png"`                               |
| `src="images/about.png"`                     | مسار نسبي، بينكسر بالصفحات الفرعية           | `"/images/about.png"`                              |
| `href="/book-session"`                       | صفحة مش موجودة = **رابط ميّت**               | رابط لصفحة موجودة (`/contact`)                     |
| `flex-shrink-0` ما عم يطبّق                  | **انحذف بـ Tailwind 4**                      | `shrink-0`                                         |
| أيقونات ما بتناسب المعنى                     | مصفوفتين مربوطين بالـ index من template قديم | object واحد لكل عنصر                               |
| `key={index}`                                | بيعمل مشاكل لما الترتيب يتغيّر               | قيمة فريدة (`title`، `href`)                       |
| warning: `no-img-element`                    | ESLint تبع Next بينصح بـ `next/image`        | مقبول هلق، ومنحله باليوم 6                         |
| إطار أبيض حوالين الـ Hero                    | `<main className="p-4">` بالـ layout         | الـ padding جوّا الصفحات أو الأقسام، مش عالـ main  |
| القائمة طالعة جنب الزر                       | جوّا `flex` أفقي                             | `absolute top-full` مع `relative` عالـ header      |
| القائمة ما بتتسكّر بعد التنقّل               | state الـ layout بيضل                        | `onClick` عالـ div الأب (bubbling)                 |
| `z-99`                                       | رقم غريب، بيصعّب التتبّع                     | القيم المعروفة: `z-10`…`z-50`                      |

---

### ❓ أسئلة اليوم

**شو الشي يلي بيجبرك تكتب `"use client"`؟**

**جوابي:** لما بدي اشتغل على شي لحظي بين الحالات وما إلو علاقة بالسيرفر، متل فتح وتسكير قائمة، أو لما بدي استعمل React hooks. يعني لما بدي حدث عالواجهة بيتطلب حالة بتتغيّر وتحديث فوري عالشاشة، فبخلّي هاد المكوّن Client وبربطه بأبوه.

**التصحيح والإكمال:**

- **الروابط ما صارت Client لأنها "بتنقّل"**، لأنو `Link` بالـ Hero والـ Logo Server. `NavLink` صار Client بسبب **`usePathname`**، لأنو لازم يعرف الرابط الحالي بالمتصفح.
- **الأسباب التلاتة:** state أو hooks، وevent handlers (`onClick`)، وbrowser APIs (`window`، `localStorage`).
- **ليش مش عالـ Navbar كلو؟** لأنو كل شي جوّا ملف Client بيروح JS للمتصفح، فمنحط `"use client"` **بأصغر component ممكن** (نمط الجزر).

---

### 🧠 اختبر حالك

<details>
<summary>1. component فيه <code>Link</code> و<code>hover:bg-blue-700</code> وأيقونة. بيحتاج <code>"use client"</code>؟</summary>

**لأ.** الـ `Link` بيشتغل بالـ Server Components، و`hover:` هاد CSS، والأيقونة SVG عادي. ما في state ولا events ولا browser APIs.

</details>

<details>
<summary>2. شفت <code>console.log</code> تبع Client Component بالـ terminal. كيف هيك وهو "client"؟</summary>

لأنو الـ Client Component **كمان بينرسم عالسيرفر** أول مرة مشان يطلّع HTML جاهز (SSR)، وبعدين بينرسم بالمتصفح للـ hydration.

</details>

<details>
<summary>3. ليش <code>import img from "@/public/hero.png"</code> وبعدين <code>url(${img})</code> ما بيشتغل؟</summary>

لأنو الـ import بـ Next بيرجّع **object** (`{ src, width, height }`) مش string، فبيصير `url([object Object])`. ملفات `public/` بتنكتب كمسار: `"/hero.png"`.

</details>

<details>
<summary>4. قائمة الموبايل بالـ layout ضلت مفتوحة بعد ما كبست رابط. ليش؟ وشو الحل؟</summary>

لأنو الـ layout **ما بينرسم من جديد** بالتنقّل، فالـ state (`isOpen = true`) بيضل. الحل: `onClick={() => setIsOpen(false)}` عالـ div يلي حوالين الروابط، والكبسة بتوصله بالـ **event bubbling**.

</details>

<details>
<summary>5. عندي صفحة كلها Server بس فيها زر "Add to favorites". شو بعمل؟</summary>

ما بحوّل الصفحة كلها لـ Client. بعمل component صغير `FavoriteButton` فيه `"use client"` والـ `onClick`، وبعرضه جوّا الصفحة الـ Server (نمط الجزر).

</details>

<details>
<summary>6. ليش <code>setIsOpen((prev) =&gt; !prev)</code> أحسن من <code>setIsOpen(!isOpen)</code>؟</summary>

لأنو الـ function دايماً بتاخد **آخر قيمة فعلية** للـ state، حتى لو صار في أكتر من تحديث ورا بعض. أما `!isOpen` فبتاخد القيمة يلي كانت وقت آخر render.

</details>

---

### 📚 للقراءة والمراجعة

- [Next.js Learn: Chapter 7 · Fetching Data](https://nextjs.org/learn/dashboard-app/fetching-data) (قسم Server Components)
- [Docs: Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components) ⭐
- [Docs: `use client`](https://nextjs.org/docs/app/api-reference/directives/use-client)
- [React: You Might Not Need an Effect](https://react.dev/learn/you-might-not-need-an-effect)
- [Lucide React](https://lucide.dev/guide/packages/lucide-react)

**Commits اليوم:**

- `feat: add hero, about and why-us sections`
- `feat: add mobile menu`
- `refactor: move section data to lib with types`
- `docs: add day 3 notes`

---

<a id="w1d4"></a>

## الأسبوع 1 · اليوم 4: البيانات التجريبية والأنواع

### 🎯 الخلاصة بسطرين

- الـ **Server Component** بيشتغل عالسيرفر **قبل** ما ينبعت الـ HTML، فبيقدر يقرا البيانات **مباشرة** (`import` من ملف، وبالأسبوع 4 `await` من Supabase)، والـ HTML بيوصل **والبيانات جوّاه**. ما في `useState` ولا `useEffect` ولا loading.
- الـ **type** هو **عقد** البيانات: بيحدّد **الشكل** (شو الحقول وشو نوعها)، والـ **union** بيحدّد **القيم المسموحة**. بس ما بيفحص **المحتوى**.

---

### 1. العقد أول: تصميم الـ `Course` type

قبل ما أكتب ولا دورة، صمّمت الـ type، وفكّرت بكل حقل **من زاوية شو رح نحتاج لقدّام**:

```ts
// lib/types.ts
export type CourseCategory = "language" | "programming" | "professional";

export type CourseLevel = "beginner" | "intermediate" | "advanced";

export type Course = {
  id: string; // stable identity: favorites, cart, enrollments
  slug: string; // readable URL: /courses/web-development
  category: CourseCategory;
  level: CourseLevel;
  image: string; // path from public/, starts with "/"
  title: string;
  description: string;
  price: number; // number only, "$" is added when displaying
  durationWeeks: number; // the unit lives in the field name
};
```

| الحقل                         | ليش هيك؟                                                                                                                             |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `id` + `slug`                 | الأول هويّة ثابتة للكود، والتاني للرابط (القسم 2)                                                                                    |
| `category` / `level` كـ union | فلاتر الأسبوع 2 (القسم 3)                                                                                                            |
| `price: number`               | سلة الأسبوع 2 بتجمع الأسعار، و`"$149" + "$99"` بيعطي `"$149$99"` 😅                                                                  |
| `durationWeeks: number`       | `"8 weeks"` و`"2 months"` و`"6 wk"` ما بتنقارن ولا بتترتّب. والـ `duration: 8` لحالها غامضة (ساعات؟ أسابيع؟)، فالوحدة **باسم الحقل** |

> 💡 **القاعدة:** خزّن البيانات **بأبسط شكل خام** (رقم، ومفتاح قصير)، والتنسيق (`$`، و`weeks`، و`"Professional Skills"`) **وقت العرض بس**.

> 💡 **قيم الـ union حروف صغيرة وبدون مسافات**، لأنو بالأسبوع 2 رح تنحط بالرابط: `/courses?category=programming`.

---

### 2. `id` مقابل `slug` ⭐

|               | `id`                                         | `slug`                            |
| ------------- | -------------------------------------------- | --------------------------------- |
| مثال          | `"c-04"`                                     | `"web-development"`               |
| مين بيقراه؟   | الكود والـ DB                                | الإنسان، ومحركات البحث            |
| وين بينستعمل؟ | `key`، والمفضلة، والسلة، وجدول `enrollments` | الرابط `/courses/web-development` |
| بيتغيّر؟      | **أبداً**                                    | ممكن، إذا تغيّر اسم الدورة        |

**المثال:** طالب حط "Web Development" بالمفضلة (`localStorage`). بعد شهر تغيّر اسمها لـ "Front-End Development"، فالـ slug صار `front-end-development`.

- لو المفضلة محفوظة بالـ **slug**، بتضيع الدورة من مفضلته.
- لو محفوظة بالـ **id**، ما بيصير شي، لأنو `"c-04"` ما تغيّر.

---

### 3. ليش الـ union أحسن من `string`؟

1. **بيمسك الغلطة بنفس السطر:** `category: "programing"` ← خط أحمر فوراً. ومع `string`، الدورة بتختفي من الفلتر بصمت.
2. **الـ autocomplete:** بتكتب `category: "` والـ editor بيعرض القيم التلاتة.
3. **ربط القيمة بالنص الظاهر بأمان** (بالـ `Record`، القسم 4).
4. **فلاتر الأسبوع 2:** القيمة رح تجي من الرابط، وحدا ممكن يكتب `?category=xyz`. فالـ union هو **المرجع الوحيد** لشو القيم المسموحة، ومنتأكد منها بالـ narrowing قبل ما نفلتر.

---

### 4. `Record` للأسماء الظاهرة

```ts
// lib/constants.ts
import type { CourseCategory } from "./types";

export const categoryLabels: Record<CourseCategory, string> = {
  language: "Languages",
  programming: "Programming",
  professional: "Professional Skills",
};
```

- **`Record<CourseCategory, string>`** = object **لازم** يكون فيه مفتاح لكل قيمة بالـ union، وكل قيمة `string`.
- لو بكرا ضفت `"design"` للـ union ونسيت تضيفها هون، **TypeScript بيعترض**. ومع object عادي، ما في شي بيذكّرك.

**الوصول بمفتاح متغيّر = أقواس مربعة:**

```ts
categoryLabels[course.category]; // ✅ "Professional Skills"
categoryLabels.course.category; // ❌ looks for a key literally named "course"
categoryLabels([course.category]); // ❌ not a function, and [ ] here makes an array
```

---

### 5. البيانات: `lib/data.ts`

```ts
// lib/data.ts
import type { Course } from "./types";

export const courses: Course[] = [
  {
    id: "c-01",
    slug: "general-english",
    category: "language",
    level: "beginner",
    image: "/images/education.png",
    title: "General English",
    description:
      "Build a solid foundation in speaking, listening, reading and writing...",
    price: 99,
    durationWeeks: 8,
  },
  // ... 9 courses: 3 per category, mixed levels
];
```

- **`Course[]` صراحة:** إذا نسيت حقل أو غلطت باسمه، بيوقفني بنفس الـ object.
- **وزّعت المستويات** بكل مسار، مشان فلتر المستوى بالأسبوع 2 يرجّع نتائج مختلفة.
- **الصور مؤقتاً** صورة وحدة لكل مسار من `public/images/`، ومنرتّبها باليوم 6.

> ⚠️ **الـ type بيفحص الشكل، مش المحتوى:** كتبت `title: "General"` بدل `"General English"`، وما كان في غير 5 دورات وما في ولا وحدة `advanced`، وTypeScript **ما اعترض أبداً**. ليش؟ لأنو `"General"` هو `string` صحيح، ومصفوفة فيها 5 عناصر هي `Course[]` صحيحة.

---

### 6. `CourseCard`

```tsx
// components/courses/CourseCard.tsx
import Link from "next/link";
import type { Course } from "@/lib/types";
import { categoryLabels } from "@/lib/constants";

type CourseCardProps = {
  course: Course; // one prop holding the whole course
};

export default function CourseCard({ course }: CourseCardProps) {
  return (
    <article>
      {/* <img> for now, next/image on day 6 */}
      <img src={course.image} alt={course.title} />

      <div>
        <span>{categoryLabels[course.category]}</span>
        <span>{course.level}</span>
      </div>

      <h2>{course.title}</h2>
      <p>{course.description}</p>

      <div>
        <span>{course.durationWeeks} weeks</span>
        <span>${course.price}</span>{" "}
        {/* "$" is plain text, not a template literal */}
      </div>

      <Link
        href={`/courses/${course.slug}`}
        aria-label={`Go to details for ${course.title}`} // starts with the visible text
      >
        Go to details
      </Link>
    </article>
  );
}
```

**أفكار مهمة:**

- **Server Component:** ما فيها state ولا events ولا browser APIs، فالبطاقات التسعة بتوصل **HTML جاهز** بدون ولا سطر JS خاص فيها.
- **prop واحد `course`** بدل ما أفرد 9 حقول: الاستعمال أوضح (`<CourseCard course={course} />`)، والـ type ما بيتكرّر.
- **`<article>`:** محتوى مستقل بيعني شي لحالو. و**`<p>`** للوصف لأنو فقرة، مش `<span>` (للكلمات جوّا سطر).
- **`${course.price}` بالـ JSX:** أي شي برّا `{}` هو نص، فالـ `$` نص عادي وبعده المتغيّر.
- **نص الرابط لازم يكون مفهوم لحاله:** قارئ الشاشة بيعرض قائمة بكل الروابط، و"Go to details" تسع مرات ما بتفيد. الحل: `aria-label` فيه اسم الدورة، و**بيبلّش بنفس النص الظاهر** (Label in Name)، مشان يلي بيستعمل التحكم بالصوت يقدر يقول الكلام يلي شايفو.
- **الرابط بيعطي 404 هلق**، وهاد مقصود: منبني `/courses/[slug]` باليوم 5.

---

### 7. صفحة `/courses`

```tsx
// app/courses/page.tsx
import { courses } from "@/lib/data";
import CourseCard from "@/components/courses/CourseCard";

export default function CoursesPage() {
  return (
    <section className="p-4 flex flex-col gap-4">
      <h1>Courses</h1>
      <p>
        Explore our range of courses and find the perfect fit for your learning
        journey.
      </p>

      <ul className="lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid gap-4">
        {" "}
        {/* lg:grid-cols-3 → 3×3 */}
        {courses.map((course) => (
          <li key={course.id}>
            {" "}
            {/* key on the element returned by map */}
            <CourseCard course={course} />
          </li>
        ))}
      </ul>
    </section>
  );
}
```

- **ما في `useState` ولا `useEffect` ولا loading:** `import` و`map` بس. هاد مفهوم اليوم كلّو.
- **`key={course.id}`:** الهويّة الثابتة، مش الـ slug يلي ممكن يتغيّر.
- **الـ `key` عالعنصر يلي الـ `map` بيرجّعه مباشرة:** لما لفّيت البطاقة بـ `<li>`، الـ `key` انتقل من `CourseCard` لعند الـ `<li>`.
- **`<ul>` و`<li>`:** قارئ الشاشة بيقول "list, 9 items".
- **الـ grid mobile-first:** بدون prefix عمود واحد، وبعدين `sm:` و`md:` و`lg:`. ومع 9 دورات، 3 أعمدة أحسن من 4 (4 + 4 + **1 لحالها**).

---

### 8. التجربة: وين جت البيانات؟ 🧪

|                                | React (Vite) أو مشروع Firebase        | Next (Server Component)                                     |
| ------------------------------ | ------------------------------------- | ----------------------------------------------------------- |
| `Ctrl+U` (View Page Source)    | `<div id="root"></div>` فاضي          | `Database Design` وكل الدورات **جوّا الـ HTML** ✅ (لقيتها) |
| DevTools ← Network ← Fetch/XHR | طلب لجلب البيانات                     | فاضي (ما في ولا طلب للدورات)                                |
| بالكود                         | `useState` + `useEffect` + loading    | `import` و`map` بس                                          |
| أول ما تفتح الصفحة             | لحظة فاضية أو spinner، وبعدين المحتوى | المحتوى فوراً                                               |

> 💡 **بالأسبوع 4:** البيانات بتصير من Supabase، فالصفحة بتصير `async` وفيها `await`، بس **`CourseCard` ما بتتغيّر أبداً**. وهي فايدة فصل البيانات عن العرض.

---

### ⚠️ مطبات وقعت فيها

| المشكلة                              | السبب                                                                         | الحل                                             |
| ------------------------------------ | ----------------------------------------------------------------------------- | ------------------------------------------------ |
| ما عرفت أكتب `CourseCategory`        | نسيت إنو هو نفس `Status` بالـ Kanban                                          | union of string literals: `"a" \| "b" \| "c"`    |
| `price: string`                      | السلة رح تجمع، و`"$149" + "$99"` بيلزق النصوص                                 | `number`، والـ `$` وقت العرض                     |
| `duration: string`                   | ما بينقارن ولا بيترتّب، والوحدة غامضة                                         | `durationWeeks: number`                          |
| `type CourseCardProps = {}` وعلقت    | ما كان واضح إنو الـ props **object** إلو مفاتيح                               | `{ course: Course }` وفكّه بـ `({ course })`     |
| `categoryLabels([course.category])`  | `( )` = استدعاء function، والـ object مش function. و`[ ]` جوّاها بتعمل مصفوفة | `categoryLabels[course.category]`                |
| `title: "General"` وما في `advanced` | TypeScript بيفحص الشكل، مش المحتوى                                            | انتبه للمحتوى بعينك، وفكّر بالفلاتر              |
| الوصف بـ `<span>`                    | الـ span للكلمات جوّا سطر                                                     | `<p>` للفقرة                                     |
| "Go to details" تسع مرات             | نص الرابط مش مفهوم لحاله                                                      | `aria-label` فيه اسم الدورة وبيبلّش بالنص الظاهر |
| `key={course.slug}`                  | الـ slug ممكن يتغيّر                                                          | `key={course.id}`                                |
| البطاقات بدون قائمة                  | ولاد مباشرين للـ `section`                                                    | `<ul>` و`<li>`، والـ `key` عالـ `<li>`           |
| `lg:grid-cols-4` مع 9 دورات          | آخر سطر فيه بطاقة وحدة لحالها                                                 | `lg:grid-cols-3`                                 |

---

### ❓ أسئلة اليوم

**1. ليش ممكن نحتاج `id` و`slug` سوا؟**

**جوابي:** الأول هو المعرّف الفريد، والتاني هو اسم الرابط، أو الشي يلي بيشوفه المستخدم نوعاً ما.

**الإكمال:** والفرق الأهم إنو الـ `id` **ما بيتغيّر أبداً**، أما الـ `slug` فممكن يتغيّر إذا تغيّر اسم الدورة. لهيك منحفظ المفضلة والسلة والـ `key` بالـ `id`.

**2. ليش الـ union أحسن من `string`؟**

ما كنت متأكد من الجواب. **الخلاصة:** بيمسك الغلطات بنفس السطر، وبيعطي autocomplete، وبيخلّي `Record` يجبرني غطّي كل القيم، وهو المرجع الوحيد للقيم المسموحة لما بتجي من الرابط بفلاتر الأسبوع 2.

**3. `CourseCard` Server ولا Client؟**

**جوابي:** لا، ما في شي بحس بيخلّيها تكون client.

**الإكمال:** صح، هي Server. ما فيها state ولا events ولا browser APIs، والـ `Link` والصورة و`categoryLabels` كلهن بيشتغلوا عالسيرفر.

**4. سؤال اليوم: ليش الـ Server Component بيقدر يقرا البيانات مباشرة بدون `useEffect`؟**

**جوابي:** لأنو عم تنرسم عالـ html مباشرة وما عاد بتنربط بالـ states تبع تطبيق الويب. ووظيفة `useEffect` هي مراقبة التغييرات والقيام بأحداث معيّنة عند هالتغييرات، وأكتر شي لما يتغيّر شي معيّن بيفرض تحديث بالواجهة.

**التصحيح والإكمال:**

- **الفكرة الأساسية هي "إمتى ووين":** الـ Server Component بيشتغل **عالسيرفر، قبل** ما ينبعت الـ HTML. فبيقدر يجيب البيانات (من ملف، أو بـ `await` من DB، لأنو بيقدر يكون `async`)، **ويستنّاها**، وبعدين يرسم. فالـ HTML بيطلع والبيانات جوّاه.
- **`useEffect` بيشتغل بالمتصفح، بعد** ما الـ component ينرسم. فبالـ React العادي: رسم أول **فاضي** ← `useEffect` بيجيب البيانات ← `setState` ← رسم تاني بالبيانات. لهيك كنا نحتاج `useState` وloading.
- **وصف `useEffect` الأدق:** مش "مراقبة التغييرات" بشكل عام، هو **مزامنة الـ component مع شي برّا React** (طلب لسيرفر، أو `localStorage`، أو timer) **بعد الرسم**. والـ Server Component ما عندو "بعد الرسم" أصلاً: بينرسم مرة وحدة عالسيرفر وخلص.
- **وكمان:** السيرفر عندو وصول مباشر للملفات والـ DB والمفاتيح السرية، فما في داعي لـ API بالنص.

---

### 🧠 اختبر حالك

<details>
<summary>1. شلت <code>"professional"</code> من <code>CourseCategory</code>. شو بيصير؟</summary>

أخطاء حمرا بـ `data.ts` عند كل دورة `category: "professional"` (3 دورات)، وبـ `categoryLabels` لأنو فيه مفتاح ما عاد موجود بالـ union. يعني TypeScript بيدلّك على **كل مكان** لازم يتعدّل.

</details>

<details>
<summary>2. ليش السعر <code>number</code> مش <code>"$149"</code>؟</summary>

لأنو السلة رح تجمع الأسعار وتقارنها، والنصوص بتنلزق (`"$149" + "$99"` = `"$149$99"`). منخزّن الرقم الخام، والـ `$` منضيفه وقت العرض.

</details>

<details>
<summary>3. المفضلة محفوظة بالـ slug، والمعهد غيّر اسم دورة. شو بيصير؟</summary>

الـ slug تغيّر، فالقيمة المحفوظة ما عادت تطابق ولا دورة، والدورة بتختفي من مفضلة الطالب. لهيك منحفظ بالـ `id` الثابت.

</details>

<details>
<summary>4. شو الغلط بـ <code>categoryLabels.course.category</code>؟</summary>

النقطة بتدوّر على مفتاح **اسمه حرفياً** `course`، وهو مش موجود. لما المفتاح جوّا متغيّر، منستعمل الأقواس المربعة: `categoryLabels[course.category]`.

</details>

<details>
<summary>5. لفّيت كل <code>CourseCard</code> بـ <code>&lt;li&gt;</code>. وين بيروح الـ <code>key</code>؟</summary>

عالـ `<li>`، لأنو هو العنصر يلي الـ `map` بيرجّعه مباشرة. React بيحتاج الـ `key` على الأخوة جوّا المصفوفة، مش على شي جوّاهن.

</details>

<details>
<summary>6. كيف بتتأكد إنو البيانات جاية جاهزة من السيرفر؟</summary>

`Ctrl+U` (View Page Source) ودوّر على اسم دورة: إذا موجود، فالـ HTML وصل والبيانات جوّاه. وبالـ Network ← Fetch/XHR ما في طلب لجلبها.

</details>

<details>
<summary>7. بالأسبوع 4 البيانات بتصير من Supabase. شو بيتغيّر بـ <code>CourseCard</code>؟</summary>

**ولا شي.** الصفحة بس بتصير `async` وبتعمل `await` للبيانات بدل الـ `import`، والبطاقة بتضل تاخد `course: Course` وتعرضه. وهي فايدة فصل البيانات عن العرض.

</details>

---

### 📚 للقراءة والمراجعة

- [Next.js Learn: Chapter 7 · Fetching Data](https://nextjs.org/learn/dashboard-app/fetching-data) (قسم Using Server Components to fetch data)
- [Docs: Fetching Data](https://nextjs.org/docs/app/getting-started/fetching-data)
- [TypeScript: Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
- [TypeScript: `Record<Keys, Type>`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)
- [React: Rendering Lists (keys)](https://react.dev/learn/rendering-lists)
- [WCAG: Label in Name](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html)

**Commits اليوم:**

- `feat: add course types and mock data`
- `feat: add courses page with course cards`
- `docs: add day 4 notes`

---

### ➕ إضافة بعد اليوم 4: `Container` مشترك وعرض موحّد للأقسام

**ليش؟** طلع **scroll أفقي** (شريط أسود عاليمين)، وعلى 2560px الأقسام صارت ممطوطة والمستطيل الأزرق بالـ About انفصل عن الصورة. وAbout كان فيه `xl:px-32` وWhyUs لأ، فعلى 1280px ما كانوا يتصفّوا.

```tsx
// components/ui/Container.tsx
type ContainerProps = {
  children: React.ReactNode;
  className?: string;
};

export default function Container({
  children,
  className = "",
}: ContainerProps) {
  return (
    <div
      className={`lg:px-8 sm:px-6 w-full max-w-6xl px-4 mx-auto ${className}`}
    >
      {children}
    </div>
  );
}
```

```tsx
// every section
<section className="lg:py-20 py-12 bg-white">
  {" "}
  {/* what differs: background + vertical padding */}
  <Container className="lg:grid-cols-2 grid gap-8">
    {" "}
    {/* layout only */}
    ...
  </Container>
</section>
```

| بيضل عالـ `section` (بيختلف بين الأقسام)                       | بالـ `Container` (لازم يكون نفسه بكل مكان) |
| -------------------------------------------------------------- | ------------------------------------------ |
| الخلفية، والـ `py`، والـ border، وطبقات الخلفية الـ `absolute` | الـ `px`، والتوسيط، والـ `max-w-6xl`       |

**أفكار مهمة:**

- **الفايدة مش بعدد العناصر**، بإنو الجزء يلي لازم ما يختلف صار بمكان واحد، فما بيقدر "ينحرف" قسم عن التاني.
- **`mx-auto` استثناء من قاعدة "بدون margin":** القاعدة هدفها المسافات بين العناصر (`gap`)، وهون هو **توسيط**. والبديل كان div زيادة بـ `flex justify-center`.
- **`className` كـ prop:** Tailwind بيدوّر على الكلاسات **كنص كامل**، فـ `` `grid-cols-${n}` `` ما بيشتغل. اكتب الكلاس كامل دايماً.
- **الـ Container Server ولا Client؟ حسب مين بيعمله import:** بالأقسام Server، وبالـ `MobileMenu` (ملف `"use client"`) صار Client. **أما تمرير Client Component كـ `children` فما بيحوّل الأب لـ Client.**
- **طول الـ Hero:** `min-h-[min(calc(100svh-var(--navbar-height)),56rem)]` = طول الشاشة تحت الـ Navbar، بس بحد أقصى. و`svh` بدل `vh` مشان شريط العنوان بالموبايل. وطول الـ Navbar متغيّر CSS واحد (`--navbar-height`) بدل رقم سحري، و`h-(--navbar-height)` صيغة Tailwind 4 المختصرة.
- **المستطيل الأزرق بالـ About:** صار جوّا `div` بـ `relative` **قد الصورة بالضبط**، فبيلحقها. والصورة `relative` مشان تنرسم فوقه (`-z-10` بيبعته ورا خلفية الـ section فبيختفي).
- **`absolute top-full` بيغطّي الـ `border-b` تبع الأب:** المكان بيتحسب من حافة الـ **padding**، مش الـ border. لهيك `border-y` عالقائمة الموبايل صح.
- **`<nav>` تنين بالصفحة** ← `aria-label="Main"` و`aria-label="Footer"`.
- **الـ Footer صار mobile-first** (شلنا `max-md:` و`max-sm:`).

| المشكلة                         | السبب                                                                                                              | الحل                                                         |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| scroll أفقي وشريط أسود          | عنصر أعرض من الشاشة (كان `container` مع كلاسات تانية)، والأسود هو خلفية الـ `body` بالـ dark mode من `globals.css` | لاقي العنصر بالـ DevTools، وما تخبّيه بـ `overflow-x-hidden` |
| أقسام ممطوطة على 2560           | ما في عرض أقصى                                                                                                     | `max-w-6xl` بالـ Container                                   |
| الـ div الداخلي أضيق من المتوقع | جوّا `flex` بياخد عرض محتواه                                                                                       | `w-full` مع `max-w`                                          |
| padding مضاعف                   | نسيت شيل الـ `px` من الـ section بعد الـ Container                                                                 | الـ section: `py` وخلفية بس                                  |
| `3.3rem` بالـ Hero              | رقم محسوب من طول الـ Navbar، بيخرب إذا تغيّر                                                                       | متغيّر CSS واحد                                              |

**Commit:** `refactor: add shared container for consistent section widths`

---

<a id="w1d5"></a>

## الأسبوع 1 · اليوم 5: الـ Dynamic Routes و`generateStaticParams` و`notFound()`

### 🎯 الخلاصة بسطرين

- مجلد اسمه بين أقواس مربعة (`[slug]`) = **جزء متغيّر من الرابط**. صفحة وحدة بتخدم كل الدورات، وNext بيعطيها قيمة الـ slug بـ `params`.
- **`generateStaticParams`** بتقول لـ Next شو القيم الموجودة، فبيبني صفحاتها **وقت الـ build** (`●`) بدل وقت الطلب (`ƒ`). و**`notFound()`** بترجّع **404 حقيقي** للقيم الغلط.

---

### 1. الـ Dynamic Route

```
app/courses/
├── page.tsx              →  /courses
└── [slug]/
    ├── page.tsx          →  /courses/web-development، /courses/german-b1، ...
    └── not-found.tsx     →  when notFound() is called from this segment
```

```tsx
// app/courses/[slug]/page.tsx
export default async function CoursePage({
  params,
}: PageProps<"/courses/[slug]">) {
  const { slug } = await params; // params is a Promise since Next 15
  // ...
}
```

- **`params` هو `Promise`** بـ Next 15 وما بعد، فلازم `await`، ولهيك الـ component صار **`async`** (والـ Server Components بتقدر تكون `async`).
- **`PageProps<"/courses/[slug]">`** أحسن من الـ type اليدوي `{ params: Promise<{ slug: string }> }`، لأنو Next **بيولّده من بنية المجلدات**: لو غيّرت اسم المجلد لـ `[id]`، بيطلع خطأ فوراً.
- **التجربة:** `/courses/anything-123` كانت تعرض "Slug anything-123" عادي. الـ route بيقبل **أي قيمة**، ومسؤوليتك تتأكد إنها موجودة.

---

### 2. جيب الدورة: `getCourseBySlug`

```ts
// lib/data.ts
export function getCourseBySlug(slug: string): Course | undefined {
  return courses.find((course) => course.slug === slug);
}
```

- **`find`** بترجّع **أول** عنصر بيطابق، أو `undefined` إذا ما لقت.
- **الـ return type الصريح `Course | undefined`** بيجبر كل مين بيستعملها يفكّر بحالة "ما لقيت". وفعلاً طلع `'course' is possibly 'undefined'` لما كتبت `course.title` مباشرة.
- **ليش دالة مش `find` بالصفحة؟** بالأسبوع 4 بتصير `async` وبتجيب من Supabase، والصفحة بس بتضيف `await`.

---

### 3. `notFound()` ⭐

```tsx
import { notFound } from "next/navigation";

const course = getCourseBySlug(slug); // Course | undefined
if (!course) notFound(); // returns never
return <h1>{course.title}</h1>; // course is Course here
```

**ليش مش `return <h1>Course not found</h1>`؟** لأنها بترجّع **200 OK** (شفتها بالـ Network)، يعني بالنسبة لـ Google صفحة حقيقية بتنأرشف، وأدوات فحص الروابط الميتة ما بتكتشفها. أما `notFound()` فبترجّع **404**.

**وليش ما في `return` قبلها؟ لأنها بترجّع `never`:**

- `never` = "ما بيصير أبداً" (متل الـ exhaustive switch بالـ Kanban). وfunction بترجّع `never` يعني **ما بترجع أبداً**: بترمي خطأ خاص بيلقطه Next.
- **Control Flow Analysis:** TypeScript بيفهم إنو جوّا الـ `if` الطريق مسدود، فبعد الـ `if` ما بيوصل إلا الحالة يلي فيها `course` موجود، فبيعمل narrowing لحالو.

```ts
// same idea in plain TypeScript
function fail(msg: string): never {
  throw new Error(msg);
}
if (!user) fail("User not found");
user.name; // narrowed to User
```

---

### 4. `not-found.tsx`: الأقرب بيربح

| الملف                              | إمتى بيطلع                                 | الرسالة والرابط                         |
| ---------------------------------- | ------------------------------------------ | --------------------------------------- |
| `app/courses/[slug]/not-found.tsx` | `notFound()` من صفحة دورة (`/courses/xyz`) | "Course Not Found" ← رجوع لـ `/courses` |
| `app/not-found.tsx`                | أي رابط غلط بالموقع (`/xyz`)               | "Page Not Found" ← رجوع للرئيسية        |

- Next بيدوّر على **أقرب** `not-found.tsx` للمكان يلي انطلبت منه `notFound()`. وإذا ما في، بيعرض الافتراضي.
- **ما بياخد props** (ولا حتى `params`)، فما بيقدر يعرض الـ slug الغلط.
- **الاسم بالضبط** `not-found.tsx` (متل `page.tsx`).

**مسافة بين نص ورابط بالـ JSX:**

```tsx
Please check the URL or{" "}   {/* JSX drops the line break, so add an explicit space */}
<Link href="/">return to the home page.</Link>
```

(كنت حاطط `px-1` عالرابط مشان المسافة، بس هيك الـ underline بيطلع أعرض من الكلام.)

---

### 5. `generateStaticParams`

```tsx
// above the component: it runs first, at build time
export async function generateStaticParams() {
  return courses.map((course) => ({ slug: course.slug })); // key = folder name
}
```

**🧪 التجربة بـ `npm run build`:**

```
بدونها:                          معها:
├ ○ /courses                     ├ ○ /courses
├ ƒ /courses/[slug]              ├   /courses/[slug]
                                 │ ├ ● /courses/general-english
                                 │ ├ ● /courses/french-for-beginners
                                 │ ├ ● /courses/german-b1
                                 │ └ ● [+6 more paths]
```

| الرمز | الاسم   | المعنى                                                                     |
| ----- | ------- | -------------------------------------------------------------------------- |
| `○`   | Static  | بدون params، انبنت **مرة وحدة وقت الـ build**                              |
| `●`   | SSG     | صفحة ديناميكية انبنت وقت الـ build **لكل param** من `generateStaticParams` |
| `ƒ`   | Dynamic | بتنبنى **وقت الطلب**، مع كل زيارة                                          |

- **بدونها:** كل زيارة بتشغّل الصفحة و`find` عالسيرفر.
- **معها:** الـ 9 صفحات HTML جاهز، والزيارة بتاخد الملف بس.
- **`/courses/xyz`** لسا بتنرسم وقت الطلب و`notFound()` بترجّع 404. (و`export const dynamicParams = false` بتمنع أي slug برّا القائمة من الأساس.)

### 🕵️ لغز سنة الـ Footer

الـ `/` هي `○`، فـ `new Date().getFullYear()` اشتغل **وقت الـ build بس**، والسنة انطبعت بالـ HTML. يعني بـ 1/1/2027 الفوتر بيضل يقول 2026 لحد الـ build الجاي. مش مشكلة كبيرة (منعمل deploy كتير)، بس هو أوضح مثال: **الكود بالصفحة الـ Static بيشتغل وقت الـ build، مش وقت الزيارة.**

---

### 6. Build ولا Request؟

**المعيار:** هل الصفحة بتعتمد على **الطلب نفسه** (الـ URL، أو المستخدم، أو الـ cookies)، أو على بيانات لازم تكون **طازة بكل زيارة**؟

| الصفحة                                | الاختيار               | ليش                                           |
| ------------------------------------- | ---------------------- | --------------------------------------------- |
| `/courses/web-development`            | Build (`●`)            | نفس المحتوى للكل، وبيتغيّر نادراً             |
| `/courses?level=beginner` (الأسبوع 2) | Request (`ƒ`)          | بتعتمد على الـ URL تبع هالطلب                 |
| `/dashboard` "دوراتي" (الأسبوع 4)     | Request (`ƒ`)          | بتختلف لكل طالب                               |
| قائمة دورات بتنضافلها دورة كل فترة    | **ISR** (`revalidate`) | Static، بس بتنبنى من جديد كل فترة (الأسبوع 4) |

> ⚠️ "البيانات جاية من برّا التطبيق" **مش** سبب كافي لـ Dynamic: Next بيقدر يجيبها وقت الـ build.

---

### 7. صفحة الدورة

```tsx
<section className="py-8 bg-white">
  <Container className="flex flex-col gap-6">
    <Link href="/courses" className="... flex self-start items-center gap-2 ...">
      <ArrowLeft className="w-4 h-4" /> {/* icon INSIDE the link → clickable */}
      All courses
    </Link>

    <div className="lg:grid-cols-2 lg:gap-12 grid grid-cols-1 items-center gap-8">
      <img ... className="w-full aspect-video object-cover rounded-2xl" />
      <div className="flex flex-col gap-4">
        {/* badges (categoryLabels + level) · h1 · description · price + duration */}
        <Link href="/contact" ...>Enroll now</Link> {/* real enrollment in week 4, no dead link */}
      </div>
    </div>
  </Container>
</section>
```

- **`<h1>`** هون لأنو عنوان الصفحة، و**`<h2>`** بالبطاقة لأنها عنصر جوّا صفحة `/courses`.
- **`self-start`** عالـ Link جوّا `flex-col`: وإلا بياخد كل عرض السطر وأي كبسة بالسطر بترجّعك.
- **بطاقات بنفس الطول:** `h-full` عالـ `article`، و`flex-1` عالوصف بيدفش السعر والزر لتحت (بدون margin).
- **البادجات صارت نفس الكود** بالبطاقة والصفحة ← مرشّحة لـ `CourseBadges`.

#### 🌓 الـ dark mode والخلفيات

- كنت فاتح عالـ dark mode، والـ section بدون خلفية، فطلعت سودا من `globals.css`. فاخترت `text-zinc-100` و`text-white`، وهدول كانوا رح **يختفوا** عند أي حدا على light mode.
- **الحل من الجذر:** حذفنا block الـ `@media (prefers-color-scheme: dark)` من `globals.css`، وكل كلاسات `dark:` من الـ Navbar والـ MobileMenu والـ Footer. الموقع light ثابت، وقرار الـ dark mode بأسبوع التلميع.
- **فراغ تحت القسم بصفحة قصيرة:** الـ `<main>` بيتمدد (`flex-1`)، بس الـ section بطول محتواه. الحل: خلفية الصفحة بيضا، أو الخلفية عالـ `<main>` نفسه.
- **`text-muted-foreground` و`bg-muted`** كلاسات من **shadcn/ui**، مش موجودة بالمشروع، فما إلها أي تأثير.

---

### ⚠️ مطبات وقعت فيها

| المشكلة                                     | السبب                              | الحل                                        |
| ------------------------------------------- | ---------------------------------- | ------------------------------------------- |
| رابط غلط بيعرض الصفحة بـ 200                | الـ route بيقبل أي قيمة            | `notFound()`                                |
| `'course' is possibly 'undefined'`          | `find` ممكن ما تلاقي               | narrowing بـ `if`                           |
| `getCourseBySlug().map(...)`                | الدالة بترجّع دورة وحدة وبدها slug | `courses.map(...)`                          |
| `Expected '}', got '<eof>'` بالـ Console    | قوس ناقص وقت التعديل (خطأ قديم)    | Clear للـ Console، وعدّ الأقواس             |
| ظنّيت `/courses/xyz` هي تجربة الـ 404 العام | التنين تحت `[slug]`                | `/xyz` لحالها                               |
| `px-1` كمسافة قبل الرابط                    | الـ JSX بيحذف السطر الجديد         | `{" "}`                                     |
| السهم برّا الـ `Link`                       | بس النص قابل للكبس                 | الأيقونة جوّا الـ Link                      |
| البادج بتعرض `language`                     | `course.category` الخام            | `categoryLabels[course.category]`           |
| نصوص بيضا مختفية عند غيري                   | الألوان مبنية عالـ dark mode تبعي  | خلفية صريحة، وحذف الـ dark من `globals.css` |
| بادج `bg-zinc-100` على قسم `bg-zinc-100`    | نفس اللون                          | `bg-zinc-200`                               |
| `git add .` وبدي commitين                   | —                                  | `git restore --staged <file>`               |

---

### ❓ أسئلة اليوم

**1. شو بيطلع بـ `/courses/anything-123`؟ (بعد الخطوة 1)**

**جوابي:** عرض متل ما كتبت بالرابط، وروابط "Go to details" عرضت كل واحد حسب الـ slug.

**الإكمال:** يعني الصفحة بتقبل أي قيمة وبترجّع 200، فلازم نتحقق إنو الدورة موجودة (الخطوات 2 و3).

**2. ليش طلع خطأ TypeScript لما كتبت `course.title`؟**

**جوابي:** لأنو ممكن يكون `undefined`.

**الإكمال:** صح، `find` ممكن ما تلاقي، والـ return type الصريح `Course | undefined` هو يلي كشف هالشي.

**3. شو الـ type يلي بترجّعه `notFound()`؟ وليش ما بتحتاج `return`؟**

ما كنت متأكد. **الجواب:** `never`، يعني ما بترجع أبداً (بترمي خطأ بيلقطه Next). فـ TypeScript بيعرف إنو بعد الـ `if` ما بيوصل غير حالة `course` موجود.

**4. ليش Next بيدوّر على `not-found.tsx` الأقرب؟**

**جوابي:** بما أنه كل مسار موجود بمجلد، فالمنطقي إني خبّره إنو الشي يلي ضمن هالمسار ما انوجد، بدل ما خبّره إنو "خلص ما انوجد" وبس بضبابية، يعني شو هو يلي ما انوجد.

**الإكمال:** وكمان طريق الرجوع بيكون أنسب (للدورات أو للرئيسية)، وبالأسبوع 2 الـ 404 جوّا لوحة الطالب بيطلع ضمن الـ layout تبعها.

**5. سؤال اليوم: شو الفرق بين صفحة بتنبنى وقت الـ build وصفحة بتنبنى وقت الطلب؟**

**جوابي:** وقت البناء بيكون أسرع لأنو الصفحة بتتوفر أول ما اطلبها، بينما وقت الطلب بدها تنرسم يعني السيرفر يشتغل. بختار وقت البناء لما بكون عندي بيانات ثابتة، ووقت الطلب يمكن لما بدنا نطلب شي من برّا التطبيق.

**التصحيح والإكمال:** السرعة والبيانات الثابتة صح. بس "من برّا التطبيق" مش هو المعيار، لأنو Next بيقدر يجيب من Supabase وقت الـ build. **المعيار:** هل الصفحة بتعتمد على **الطلب نفسه** (searchParams، أو المستخدم المسجّل، أو الـ cookies)، أو لازم تكون طازة بكل زيارة. وفي حل بالنص: **ISR**.

---

### 🧠 اختبر حالك

<details>
<summary>1. بدي رابط <code>/teachers/ahmad</code> لكل مدرّب. شو بعمل بـ <code>app/</code>؟</summary>

`app/teachers/[name]/page.tsx` (أو `[slug]`)، وبقرا القيمة من `params` بعد `await`.

</details>

<details>
<summary>2. ليش <code>const { slug } = params;</code> بدون <code>await</code> غلط بـ Next 16؟</summary>

لأنو `params` هو `Promise`، فبدون `await` بتفك الـ Promise نفسه، و`slug` بيطلع `undefined` (وTypeScript بيعترض).

</details>

<details>
<summary>3. شو الفرق بين <code>return &lt;h1&gt;Not found&lt;/h1&gt;</code> و<code>notFound()</code>؟</summary>

الأولى بترجّع **200** (صفحة عادية بالنسبة للمتصفح وGoogle). الثانية بترجّع **404** وبتعرض أقرب `not-found.tsx`.

</details>

<details>
<summary>4. ليش TypeScript بيعرف إنو <code>course</code> موجود بعد <code>if (!course) notFound();</code>؟</summary>

لأنو `notFound()` بترجّع `never` (ما بترجع أبداً)، فالكود بعد الـ `if` ما بيوصلله إلا لما `course` يكون موجود.

</details>

<details>
<summary>5. شو بيعني <code>●</code> و<code>ƒ</code> و<code>○</code> بجدول الـ build؟</summary>

`○` Static بدون params، و`●` SSG (انبنت وقت الـ build لكل param من `generateStaticParams`)، و`ƒ` Dynamic (وقت الطلب).

</details>

<details>
<summary>6. ضفت دورة عاشرة لـ <code>data.ts</code> وما عملت build. بتشتغل صفحتها؟</summary>

بالـ dev إيه. وبالـ production، الصفحات الجاهزة هي الـ 9 القدام، بس بما إنو `dynamicParams` افتراضياً `true`، العاشرة بتنرسم وقت أول طلب. ولو كان `dynamicParams = false`، بتعطي 404 لحد الـ build الجاي.

</details>

<details>
<summary>7. ليش سنة الفوتر ممكن تكون غلط بعد رأس السنة؟</summary>

لأنو الرئيسية Static (`○`)، فالسنة انحسبت مرة وحدة وقت الـ build وانطبعت بالـ HTML.

</details>

---

### 📚 للقراءة والمراجعة

- [Docs: Dynamic Routes](https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes) ⭐
- [Docs: `generateStaticParams`](https://nextjs.org/docs/app/api-reference/functions/generate-static-params)
- [Docs: `notFound`](https://nextjs.org/docs/app/api-reference/functions/not-found) · [`not-found.js`](https://nextjs.org/docs/app/api-reference/file-conventions/not-found)
- [Next.js Learn: Chapter 8 · Static and Dynamic Rendering](https://nextjs.org/learn/dashboard-app/static-and-dynamic-rendering)
- [Next.js Learn: Chapter 13 · Handling Errors](https://nextjs.org/learn/dashboard-app/error-handling) (جزء `notFound`)
- [TypeScript: The `never` type](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#the-never-type)

**Commits اليوم:**

- `feat: add course details page with dynamic slug`
- `feat: add custom not-found pages`
- (والباقي: `generateStaticParams`، وتنسيق صفحة الدورة والبطاقات، وحذف الـ dark mode)
- `docs: add day 5 notes`

---

<a id="w1d6"></a>

## الأسبوع 1 · اليوم 6: `next/image` والـ Metadata و`loading`/`error`

### 🎯 الخلاصة بسطرين

- **`next/image`** بيخدّم الصورة **بالحجم والصيغة المناسبين** (WebP، و`sizes`)، وبيحمّلها **lazy** إلا إذا قلتله `eager`، وبيحجزلها مكانها. والنتيجة عندي: من **2.8 MB لـ 50 kB**.
- **الأسماء المحجوزة** كمّلت: `metadata`/`generateMetadata` للعنوان والوصف وكرت المعاينة، و`loading.tsx` لحالة التحميل، و`error.tsx` لحالة الخطأ. وNext هو يلي بيركّبهن حوالين الصفحة.

> اليوم كان طويل (3 مواضيع)، فانقسم على كذا جلسة.

---

### 1. `next/image` ⭐

```tsx
import Image from "next/image";

// Option A: known size → width + height (keeps the aspect ratio, reserves space)
<Image src="/images/x.png" alt="..." width={1600} height={900}
  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />

// Option B: fills its parent → fill (parent must be positioned and sized)
<section className="relative ...">
  <Image src="/images/hero.png" alt="" fill sizes="100vw" className="object-cover" />
</section>
```

|         | `<img>`          | `Image`                                     |
| ------- | ---------------- | ------------------------------------------- |
| الملف   | الأصلي متل ما هو | نسخة محسّنة من `/_next/image?url=...&w=...` |
| الصيغة  | png              | **WebP** (أو AVIF)                          |
| الحجم   | ثابت             | **أصغر نسخة بتكفي** حسب `sizes`             |
| التحميل | فوراً            | **lazy** افتراضياً                          |
| المكان  | بيقفز لما تحمّل  | محجوز من `width`/`height`                   |

**🧪 القياس بصفحة `/courses` (3 صور):**

|                      | الصيغة | الحجم                 |
| -------------------- | ------ | --------------------- |
| `<img>`              | png    | **2,786 kB**          |
| `Image` بدون `sizes` | webp   | 282 kB                |
| `Image` مع `sizes`   | webp   | **48.6 kB** (`w=384`) |

**كيف قست؟** Network ← فلتر **Img** ← **Disable cache** (وإلا بيطلع 304 والحجم `0.2 kB`) ← وكبسة على الطلب ← Headers ← **Request URL** ← رقم **`w=`**.

#### `width` و`height` إجباريين (أو `fill`)

الصورة جاية من **مسار نصي**، فـ Next ما بيعرف أبعادها، وبدونهن ما بيقدر يحجز مكانها → **Runtime Error**. حط **الأبعاد الحقيقية** للملف (الـ About: 1040×1249) مشان تنحفظ النسبة.

#### `sizes`: قديش عرض الصورة فعلياً؟

المتصفح بياخد **أول شرط بيتحقق**، فمن الأكبر للأصغر، وآخر شي قيمة بدون شرط:

```
"(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"   ← cards: 3 → 2 → 1 columns
"(min-width: 1152px) 520px, (min-width: 768px) 50vw, 100vw"  ← course page
"100vw"                                                       ← hero (full width)
"448px"                                                       ← about (max-w-md at most)
```

- **ليش `520px` مش `50vw` بالشاشات الكبيرة؟** لأنو الـ Container واقف عند `max-w-6xl`:
  `1152 − 64 (px-8 × 2) = 1088`، و`1088 − 48 (gap-12) = 1040`، و`1040 ÷ 2 = 520`. ولو كتبت `50vw` على شاشة 2560، المتصفح بيحمّل نسخة لـ 1280px على الفاضي.
- **بدون `sizes`** Next بيعتبر الصورة عرضها `width` (1600)، فبيحمّل 1920.
- **`(min-width: 1024)` بدون `px`** = media query غلط، والمتصفح بيتجاهله.

#### `loading`: مين أولاً؟

- **LCP (Largest Contentful Paint):** أكبر عنصر بيبيّن أول ما تفتح الصفحة، والوقت لحد ما يظهر. Next طلّعلي warning: _"detected as the LCP… add `loading="eager"` if above the fold"_.
- **above the fold** = بيبيّن بدون scroll.
- **`eager`** للصور يلي فوق بس (الـ Hero، وصورة صفحة الدورة، وأول 3 بطاقات)، والباقي **lazy** (الافتراضي).

```tsx
// CourseCard: optional prop decides
type CourseCardProps = { course: Course; isAboveFold?: boolean };
<Image ... loading={isAboveFold ? "eager" : "lazy"} />

// courses page: only the first row
{courses.map((course, index) => (
  <li key={course.id}>
    <CourseCard course={course} isAboveFold={index < 3} />
  </li>
))}
```

**ليش مش `eager` لكل الصور؟** لأنو كلهن بيتنافسوا على النت فالمهمة بتتأخر (إذا كلشي أولوية، ما في أولوية)، والصور يلي تحت ممكن المستخدم ما يوصلها أبداً، فليش يدفع حقها من باقته؟

#### `alt`: معلومة ولا زينة؟

| الصورة                                    | الـ `alt`                               |
| ----------------------------------------- | --------------------------------------- |
| بتحمل معلومة (صورة الدورة)                | وصف لمحتواها                            |
| زينة (خلفية الـ Hero، صورة جو بالـ About) | **`alt=""`** (فاضي بس موجود: "تجاهلها") |

- `alt="Home page hero image"` بيخلّي القارئ يقول كلام ما إلو فايدة، وكلمة "image" مرتين.
- **ما في `aria-label` على الصورة:** بيغطّي على الـ `alt`.
- **بدون `alt` أبداً** بعض القرّاء بيقروا اسم الملف.

#### الـ Hero من `bg-[url()]` لـ `Image fill`

- الـ CSS background ما بيلمسه Next (لا WebP ولا أحجام ولا أولوية)، وهو الـ LCP تبع الرئيسية.
- `fill` (الـ section `relative`)، و`object-cover`، و`sizes="100vw"`، و`eager`، و`alt=""`، والـ Image **أول ولد** مشان طبقة اللون والمحتوى ينرسموا فوقه.

---

### 2. الـ Metadata

```tsx
// app/layout.tsx
export const metadata: Metadata = {
  title: {
    template: "%s | Al-Noor Institute", // %s = each page's own title
    default: "Al-Noor Institute", // pages without a title (home)
  },
  description: "...",
  metadataBase: new URL("http://localhost:3000"), // ⚠️ change to the Vercel URL on deploy day
};

// app/courses/page.tsx
export const metadata: Metadata = { title: "Courses", description: "..." };
```

**صفحة الدورة: `generateMetadata`** (لأنو العنوان بيعتمد على الـ `slug`، فبدنا function مش object):

```tsx
export async function generateMetadata({
  params,
}: PageProps<"/courses/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourseBySlug(slug);

  if (!course) return { title: "Course Not Found" };
  return {
    title: course.title,
    description: course.description,
    openGraph: {
      title: course.title,
      description: course.description,
      images: [course.image], // relative → metadataBase makes it absolute
    },
  };
}
```

- **Open Graph** = كرت المعاينة بواتساب وتيليغرام ولينكدإن (`og:title`، `og:image`…). والحجم المثالي للصورة 1200×630.
- **`metadataBase`** = **عنوان الموقع، مرة وحدة بالـ layout**. هو يلي بيحوّل `/images/x.png` لرابط كامل. ولو ضل `localhost` بعد النشر، **سيرفرات واتساب** بتدوّر عالصورة **عندها هي**، فبيطلع كرت بدون صورة.
- **streaming metadata:** بـ `/courses/xyz` (Dynamic) أول `<title>` بالـ source كان الافتراضي، والصح إجا بآخر الصفحة والتاب تحدّث. Next بيبعت أول الـ HTML فوراً وبيكمّل الـ metadata بعدين (ومحركات البحث بيستنّاها). أما الصفحات المبنية مسبقاً (`●`) فالعنوان الصح بالـ `<head>` من الأول.

---

### 3. `loading.tsx`

```tsx
// app/courses/loading.tsx — Next shows it instantly while the page is still loading
export default function CoursesLoading() {
  return (
    <section className="py-8">
      <Container className="...">
        {/* same heading as the real page */}
        <ul className="lg:grid-cols-3 sm:grid-cols-2 sm:gap-6 grid grid-cols-1 gap-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <li key={i}>
              {" "}
              {/* index key is fine: placeholders never reorder */}
              <div className="... animate-pulse ...">
                {/* gray boxes: image, badges, title, text, button */}
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
```

**مين بيستدعيه؟ Next لحالها**، متل `page` و`layout` و`not-found`. بتبني الشجرة تقريباً هيك:

```tsx
<Layout>
  {" "}
  {/* Navbar + Footer stay */}
  <Suspense fallback={<CoursesLoading />}>
    {" "}
    {/* loading.tsx */}
    <CoursesPage /> {/* page.tsx (async) */}
  </Suspense>
</Layout>
```

**`<Suspense>`** تبع React: "إذا يلي جوّاي عم يستنّى (`await`)، اعرض الـ `fallback`، ولما يجهز بدّل".

- **التجربة:** تأخير وهمي مؤقت `await new Promise((resolve) => setTimeout(resolve, 2000))` بالصفحة (وانحذف بعدها)، لأنو بياناتنا من ملف وبتجي فوراً.
- **`Array.from({ length: 3 })`** = مصفوفة فيها 3 عناصر فاضية مشان `map` بدون بيانات، و`_` = "ما بهمني العنصر".
- **skeleton:** مستطيلات رمادية (`bg-zinc-200`) بنفس شكل البطاقة، و`animate-pulse` بيخلّيها تنبض.

---

### 4. `error.tsx`

```tsx
// app/courses/[slug]/error.tsx
"use client"; // error boundaries need the browser, and reset() needs onClick

type CourseErrorProps = {
  error: Error & { digest?: string }; // digest: an id to match server logs
  reset: () => void;                  // re-renders the segment to try again
};

export default function CourseError({ error, reset }: CourseErrorProps) {
  useEffect(() => { console.error(error); }, [error]); // developers only
  return (
    /* "Something went wrong" + short message + <button onClick={() => reset()}>Try again</button> + Link to /courses */
  );
}
```

- **Next بيلف الصفحة بـ Error Boundary** تبع React (متل الـ Suspense)، فإذا صار خطأ وقت الرسم، بيطلع هالملف والـ Navbar والـ Footer بيضلّوا.
- **ليش Client؟** الزر فيه **`onClick`** (تفاعل)، والـ Error Boundary بيلقط الأخطاء **بالمتصفح** كمان (مثلاً وقت التنقّل).
- **ما منعرض `error.message` للمستخدم:** ممكن يكون فيه تفاصيل داخلية. رسالة عامة، والتفاصيل بالـ console للمطوّر.
- **التجربة:** `if (slug === "web-development") throw new Error("Test error");` مؤقتاً (وانحذف). وبالـ dev بيطلع overlay تبع Next فوقها.
- **`notFound()` مش خطأ:** بيروح لـ `not-found.tsx`، مش `error.tsx`.

#### تذكير: Server مقابل Client بالمشروع

| Server (الافتراضي)                                                               | Client (`"use client"`)                                                         |
| -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| الصفحات، والأقسام، و`CourseCard`، و`Container`، و`loading.tsx`، و`not-found.tsx` | `NavLink` (`usePathname`)، و`MobileMenu` (`useState`)، و`error.tsx` (`onClick`) |

---

### ⚠️ مطبات وقعت فيها

| المشكلة                                             | السبب                                      | الحل                                                      |
| --------------------------------------------------- | ------------------------------------------ | --------------------------------------------------------- |
| `missing required "width" property` (Runtime Error) | `Image` بمسار نصي بدون أبعاد               | `width`/`height` الحقيقيين، أو `fill`                     |
| بيحمّل `w=1920` لبطاقة عرضها 330px                  | ما في `sizes`                              | `sizes` حسب الـ grid                                      |
| `sizes="(min-width: 1024) 50vw"`                    | بدون `px`، وما في قيمة افتراضية            | `(min-width: 1024px) 50vw, 100vw`                         |
| `sizes=""`                                          | فاضي                                       | رقم أو شروط                                               |
| الحجم `0.2 kB` بالـ Network                         | 304 من الـ cache                           | **Disable cache**                                         |
| الـ warning مش ظاهر (`1 hidden`)                    | مستوى Warnings مش مفعّل                    | Custom levels ← Warnings، أو كبسة عالمثلث `⚠`             |
| الخط صغير بالمتصفح                                  | zoom المتصفح 80% (أيقونة 🔍 بالعنوان)      | `Ctrl + 0`                                                |
| `alt="Home page hero image"` + `aria-label`         | صورة زينة                                  | `alt=""` وبدون `aria-label`                               |
| انشال `w-full relative` من صورة الـ About           | الصورة ما عبّت، والمستطيل الأزرق طلع فوقها | رجّعهن                                                    |
| `max-w-md` (448px) بالـ About                       | ظنّيت الحد الأقصى 384                      | `sizes="448px"`                                           |
| `await props` بـ `generateMetadata`                 | الـ `slug` جوّا `params`                   | `const { slug } = await params`                           |
| `metadataBase: course.image`                        | خلطت بين عنوان الموقع وصورة الصفحة         | `metadataBase` بالـ layout، والصورة بـ `openGraph.images` |
| `div` جوّا `ul` بالـ skeleton                       | الولاد المباشرين لـ `ul` لازم `li`         | `<li>`                                                    |
| `import { Metadata }`                               | type بس                                    | `import type`                                             |

---

### ❓ أسئلة اليوم

**1. ليش ما منحط `eager` على كل الصور؟**

**جوابي:** مشان الأولوية والأداء.

**الإكمال:** إذا كلهن `eager` بيتنافسوا على النت فالصورة المهمة بتتأخر، والصور يلي تحت ممكن ما ينوصلها أبداً فبتاكل من باقة المستخدم على الفاضي.

**2. ليش صفحة `[slug]` ما بتقدر تستعمل `metadata` ثابت؟**

ما كنت متأكد. **الجواب:** لأنو صفحة وحدة لـ 9 دورات، والعنوان بيعتمد على الـ `slug` (من `params`)، فبدنا **function** بتجيب الدورة وبترجّع الـ metadata: `generateMetadata`.

**3. شو بيصير بكروت المعاينة إذا ضل `localhost:3000` بالـ `metadataBase` بعد النشر؟**

**جوابي:** بتفرش كروت المعاينة وبيطلع مربع افتراضي.

**الإكمال:** لأنو سيرفرات واتساب هي يلي بتجيب الصورة، و`localhost` بالنسبة إلها جهازها هي.

**4. ليش skeleton أحسن من إنو ما يصير شي؟**

**جوابي:** أحسن لتجربة المستخدم، بتعطيه إحساس إنو الصفحة عم تحمّل، وبيتخيّل شكلها.

**الإكمال:** وكمان المستخدم بيعرف إنو كبسته اشتغلت (ما بيكبس مرة تانية)، وما في قفزة لما يجي المحتوى الحقيقي.

**5. ليش `error.tsx` لازم يكون Client؟**

**جوابي:** لازم يكون بالمتصفح مشان يكون عندي تحكم بإدارة الخطأ، إنو اعرض نص أو رسالة.

**التصحيح:** عرض النص بيقدر عليه Server كمان. السبب الحقيقي: الزر فيه **`onClick`** بينادي `reset()`، والـ **Error Boundary** بيلقط الأخطاء بالمتصفح.

**6. سؤال اليوم: ليش `next/image` أحسن من `<img>`؟**

**جوابي:** أحسن مشان التحميل والأولوية والحجم والاستدعاء.

**الإكمال:** WebP بدل png، ونسخة بالحجم المناسب حسب `sizes`، وlazy افتراضياً، و`eager` للصورة المهمة، ومكان محجوز فما في قفزة. **وبالأرقام: من 2,786 kB لـ 48.6 kB.**

---

### 🧠 اختبر حالك

<details>
<summary>1. شو الفرق بين <code>width/height</code> و<code>fill</code>؟ وإمتى بستعمل كل واحد؟</summary>

`width`/`height` لما بعرف الأبعاد (بيحفظوا النسبة وبيحجزوا المكان). و`fill` لما الصورة لازم تعبّي أب حجمه بيتغيّر (متل خلفية الـ Hero)، والأب لازم يكون `relative` وإلو حجم.

</details>

<details>
<summary>2. بطاقة بـ grid عمودين من <code>md:</code>، وعمود واحد تحت. شو الـ <code>sizes</code>؟</summary>

`"(min-width: 768px) 50vw, 100vw"`. (وإذا الـ Container إلو `max-w`، بزيد شرط بـ `px` للشاشات الكبيرة.)

</details>

<details>
<summary>3. صورة بأسفل الصفحة، حطيتلها <code>loading="eager"</code>. شو الغلط؟</summary>

بتتحمّل فوراً وبتنافس الصور المهمة يلي فوق على النت، وممكن المستخدم ما يوصلها أبداً. خلّيها lazy (الافتراضي).

</details>

<details>
<summary>4. صورة خلفية للزينة. شو الـ <code>alt</code>؟</summary>

`alt=""`: فاضي بس موجود، فقارئ الشاشة بيتجاهلها.

</details>

<details>
<summary>5. وين بحط <code>metadataBase</code>، ووين بحط صورة الـ og لكل صفحة؟</summary>

`metadataBase` مرة وحدة بالـ root layout (عنوان الموقع). والصورة بـ `openGraph.images` بكل صفحة (أو بـ `generateMetadata`)، كمسار نسبي.

</details>

<details>
<summary>6. ليش ما في داعي أكتب <code>&lt;Suspense&gt;</code> بإيدي لما أعمل <code>loading.tsx</code>؟</summary>

لأنو Next بيلف `page.tsx` بـ `<Suspense fallback={<Loading />}>` لحالو، بمجرد ما يلاقي الملف بالمجلد.

</details>

<details>
<summary>7. صفحة فيها <code>notFound()</code>. بيطلع <code>error.tsx</code> ولا <code>not-found.tsx</code>؟</summary>

`not-found.tsx`. الـ `notFound()` مش خطأ، هي حالة "مش موجود" إلها ملفها الخاص.

</details>

---

### 📚 للقراءة والمراجعة

- [Next.js Learn: Chapter 3 · Optimizing Fonts and Images](https://nextjs.org/learn/dashboard-app/optimizing-fonts-images)
- [Docs: Image Component](https://nextjs.org/docs/app/api-reference/components/image) ⭐ (`sizes`، `fill`، `loading`)
- [Next.js Learn: Chapter 16 · Adding Metadata](https://nextjs.org/learn/dashboard-app/adding-metadata)
- [Docs: `generateMetadata`](https://nextjs.org/docs/app/api-reference/functions/generate-metadata)
- [Next.js Learn: Chapter 9 · Streaming](https://nextjs.org/learn/dashboard-app/streaming) (جزء `loading.tsx`)
- [Docs: `error.js`](https://nextjs.org/docs/app/api-reference/file-conventions/error)
- [web.dev: Largest Contentful Paint](https://web.dev/articles/lcp)

**Commits اليوم:**

- `perf: migrate images to next/image with sizes and loading`
- `feat: add page titles, descriptions and course open graph`
- `feat: add loading skeleton and error boundary for courses`
- `docs: add day 6 notes`

---

## 📖 قاموس المصطلحات

| المصطلح                          | المعنى                                                                                |
| -------------------------------- | ------------------------------------------------------------------------------------- |
| **App Router**                   | نظام الـ routing بمجلد `app/`: المجلدات هي الروابط                                    |
| **Route Segment**                | كل جزء من الرابط: `/courses/web` فيه segment‏ين، `courses` و`web`                     |
| **Root Layout**                  | `app/layout.tsx`، الغلاف الأساسي، وفيه `<html>` و`<body>`                             |
| **Colocation**                   | حط ملفات عادية (مكوّنات) جنب الصفحة بدون ما تصير روابط                                |
| **Fast Refresh / HMR**           | تحديث الكود بالمتصفح فوراً بدون reload، مع الحفاظ على الـ state                       |
| **Hydration**                    | ربط React بالـ HTML يلي جاي جاهز من السيرفر                                           |
| **Hydration Mismatch**           | الـ HTML بالمتصفح مختلف عن يلي بعته السيرفر                                           |
| **Turbopack**                    | الـ bundler السريع تبع Next، صار الافتراضي بنسخة 16                                   |
| **Metadata**                     | معلومات الصفحة (title، وdescription، وog) بتنكتب كـ object بدل `<head>`               |
| **Conventional Commits**         | صيغة موحّدة لرسائل الـ commit: `type: description`                                    |
| **Client-side Navigation**       | التنقّل بين الصفحات بدون reload، والـ `Link` بيجيب الجزء يلي تغيّر بس                 |
| **Prefetch**                     | تحميل الصفحة بالخلفية قبل ما تكبس عالرابط (بالـ production)                           |
| **Server Component**             | الافتراضي بالـ App Router، بينرسم عالسيرفر وما بيبعت JS للمتصفح                       |
| **Client Component**             | ملف بأولو `"use client"`، بيقدر يستعمل hooks وأحداث المتصفح                           |
| **`usePathname`**                | hook من `next/navigation` بيرجّع المسار الحالي، وبيشتغل بالـ Client Components بس     |
| **`aria-current`**               | attribute بيقول لقارئ الشاشة إنو هاد العنصر هو الحالي (`"page"`)                      |
| **Layout Shift**                 | قفزة بالمحتوى لما شي يحمّل متأخر (خط، صورة)، و`next/font` بيمنعها للخطوط              |
| **Mobile-first**                 | بتكتب شكل الموبايل بدون prefix، وبتزيد `md:` و`lg:` للشاشات الأكبر                    |
| **SSR (Server-Side Rendering)**  | رسم الـ component عالسيرفر لـ HTML جاهز، حتى الـ Client Components بتنرسم هيك أول مرة |
| **Islands (نمط الجزر)**          | صفحة Server فيها جزر Client صغيرة بس للأجزاء التفاعلية                                |
| **Client Boundary**              | الملف يلي فيه `"use client"`، وكل شي بيعمل import جوّاه بيصير Client كمان             |
| **Event Bubbling**               | الحدث (متل الكبسة) بيطلع من العنصر لكل أهله، فبتقدر تلقطه بالأب                       |
| **StrictMode**                   | بالـ dev، React بيرسم الـ components مرتين عن قصد مشان يكشف الأخطاء                   |
| **Functional Update**            | `setState((prev) => ...)`: تحديث الـ state بالاعتماد على آخر قيمة                     |
| **`LucideIcon`**                 | type الأيقونة من `lucide-react`، لما تخزّن الأيقونة نفسها ببيانات                     |
| **Mock Data (بيانات تجريبية)**   | بيانات وهمية بملف (`lib/data.ts`) مكان الـ DB لحد ما نربطه                            |
| **Union of Literals**            | type بيقبل قيم محددة بس: `"beginner" \| "intermediate" \| "advanced"`                 |
| **Slug**                         | نسخة مقروءة من الاسم للرابط: `web-development`                                        |
| **`Record<K, V>`**               | object لازم يكون فيه مفتاح لكل قيمة بـ `K`، وكل قيمة من نوع `V`                       |
| **Bracket Notation**             | الوصول لمفتاح جوّا متغيّر: `obj[key]` بدل `obj.key`                                   |
| **Semantic HTML**                | الـ tag يلي بيعبّر عن المعنى: `article` للبطاقة، و`ul`/`li` للقائمة، و`p` للفقرة      |
| **`aria-label`**                 | النص يلي بيقراه قارئ الشاشة بدل النص الظاهر                                           |
| **Label in Name**                | الـ `aria-label` لازم يبلّش بنفس النص الظاهر، مشان التحكم بالصوت                      |
| **Container**                    | component بيوحّد الـ padding الأفقي والتوسيط والعرض الأقصى لكل الأقسام                |
| **`svh`**                        | طول الشاشة الصغير (مع شريط العنوان بالموبايل)، أدق من `vh`                            |
| **Horizontal Overflow**          | عنصر أعرض من الشاشة، بيعمل scroll أفقي                                                |
| **Dynamic Route**                | مجلد بأقواس مربعة (`[slug]`) = جزء متغيّر من الرابط                                   |
| **`params`**                     | قيم الأجزاء المتغيّرة بالرابط، وهي `Promise` بـ Next 15+                              |
| **`PageProps<"/route">`**        | type جاهز للصفحة، بيولّده Next من بنية المجلدات                                       |
| **`notFound()`**                 | بتوقف الرسم وبترجّع 404 وبتعرض أقرب `not-found.tsx` (نوعها `never`)                   |
| **`never` (كـ return type)**     | function ما بترجع أبداً (بترمي خطأ)، فبتساعد بالـ narrowing                           |
| **Control Flow Analysis**        | TypeScript بيتتبّع مسار الكود (if، return، never) وبيضيّق الأنواع حسبه                |
| **`generateStaticParams`**       | بترجّع قائمة الـ params يلي لازم تنبنى وقت الـ build                                  |
| **SSG (`●`)**                    | Static Site Generation: صفحة ديناميكية مبنية مسبقاً لكل param                         |
| **Static (`○`) / Dynamic (`ƒ`)** | مبنية وقت الـ build / بتنبنى مع كل طلب                                                |
| **`dynamicParams`**              | هل بيقبل params برّا قائمة `generateStaticParams` (افتراضياً `true`)                  |
| **ISR**                          | صفحة Static بتنبنى من جديد كل فترة (`revalidate`)                                     |
| **HTTP 404 / 200**               | "مش موجود" / "تمام"، والفرق مهم لـ Google ولفحص الروابط                               |
| **`next/image`**                 | component بيخدّم الصورة بصيغة وحجم مناسبين، lazy افتراضياً، ومع مكان محجوز            |
| **`sizes`**                      | بيقول للمتصفح قديش عرض الصورة على كل شاشة، مشان ياخد أصغر نسخة بتكفي                  |
| **`fill`**                       | الصورة بتعبّي أبوها (لازم يكون `relative` وإلو حجم)                                   |
| **WebP / AVIF**                  | صيغ صور حديثة أخف بكتير من png وjpg                                                   |
| **Lazy / Eager Loading**         | تحميل الصورة لما تقرب من الشاشة / فوراً                                               |
| **LCP**                          | Largest Contentful Paint: أكبر عنصر بأول الصفحة، والوقت لحد ما يظهر                   |
| **Above the fold**               | الجزء يلي بيبيّن بدون scroll                                                          |
| **`alt=""`**                     | صورة زينة: قارئ الشاشة بيتجاهلها                                                      |
| **Title Template**               | `"%s \| Al-Noor Institute"`: كل صفحة بتعطي جزءها بس                                   |
| **`generateMetadata`**           | function بترجّع metadata حسب `params` (للصفحات الديناميكية)                           |
| **Open Graph**                   | tags (`og:title`، `og:image`) لكرت المعاينة بالسوشال                                  |
| **`metadataBase`**               | عنوان الموقع، بيحوّل مسارات الـ metadata النسبية لروابط كاملة                         |
| **Streaming Metadata**           | بالصفحات الديناميكية، الـ metadata بتنبعت بعد أول الـ HTML                            |
| **`loading.tsx`**                | واجهة تحميل، Next بيلف الصفحة فيها بـ `<Suspense>`                                    |
| **`<Suspense>`**                 | component من React بيعرض `fallback` لحد ما يلي جوّاه يجهز                             |
| **Skeleton**                     | شكل رمادي نابض (`animate-pulse`) بنفس شكل المحتوى وقت التحميل                         |
| **`error.tsx`**                  | واجهة خطأ (Client)، Next بيلف الصفحة فيها بـ Error Boundary                           |
| **Error Boundary**               | component بيلقط أخطاء الرسم ويعرض بديل بدل ما تنهار الصفحة                            |
| **`reset()`**                    | بيعيد رسم الجزء يلي صار فيه الخطأ (Try again)                                         |
