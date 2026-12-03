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

## 📖 قاموس المصطلحات

| المصطلح                    | المعنى                                                                            |
| -------------------------- | --------------------------------------------------------------------------------- |
| **App Router**             | نظام الـ routing بمجلد `app/`: المجلدات هي الروابط                                |
| **Route Segment**          | كل جزء من الرابط: `/courses/web` فيه segment‏ين، `courses` و`web`                 |
| **Root Layout**            | `app/layout.tsx`، الغلاف الأساسي، وفيه `<html>` و`<body>`                         |
| **Colocation**             | حط ملفات عادية (مكوّنات) جنب الصفحة بدون ما تصير روابط                            |
| **Fast Refresh / HMR**     | تحديث الكود بالمتصفح فوراً بدون reload، مع الحفاظ على الـ state                   |
| **Hydration**              | ربط React بالـ HTML يلي جاي جاهز من السيرفر                                       |
| **Hydration Mismatch**     | الـ HTML بالمتصفح مختلف عن يلي بعته السيرفر                                       |
| **Turbopack**              | الـ bundler السريع تبع Next، صار الافتراضي بنسخة 16                               |
| **Metadata**               | معلومات الصفحة (title، وdescription، وog) بتنكتب كـ object بدل `<head>`           |
| **Conventional Commits**   | صيغة موحّدة لرسائل الـ commit: `type: description`                                |
| **Client-side Navigation** | التنقّل بين الصفحات بدون reload، والـ `Link` بيجيب الجزء يلي تغيّر بس             |
| **Prefetch**               | تحميل الصفحة بالخلفية قبل ما تكبس عالرابط (بالـ production)                       |
| **Server Component**       | الافتراضي بالـ App Router، بينرسم عالسيرفر وما بيبعت JS للمتصفح                   |
| **Client Component**       | ملف بأولو `"use client"`، بيقدر يستعمل hooks وأحداث المتصفح                       |
| **`usePathname`**          | hook من `next/navigation` بيرجّع المسار الحالي، وبيشتغل بالـ Client Components بس |
| **`aria-current`**         | attribute بيقول لقارئ الشاشة إنو هاد العنصر هو الحالي (`"page"`)                  |
| **Layout Shift**           | قفزة بالمحتوى لما شي يحمّل متأخر (خط، صورة)، و`next/font` بيمنعها للخطوط          |
| **Mobile-first**           | بتكتب شكل الموبايل بدون prefix، وبتزيد `md:` و`lg:` للشاشات الأكبر                |
