# دليل استخدام الألوان (Theme Guide)

هذا الملف يشرح بالتفصيل كيفية استخدام الألوان التي تم إضافتها في ملف `index.css` لضمان الحصول على تصميم احترافي يدعم الوضعين الفاتح والداكن (Light/Dark Mode) تلقائياً.

بدلاً من استخدام ألوان ثابتة مثل `bg-white` أو `dark:bg-gray-900`، نستخدم أسماء تعبر عن "وظيفة" اللون (Semantic Colors). 

إليك قائمة بالألوان ومتى يجب استخدامها مع عناصر واجهة المستخدم (UI Elements):

## 1. الألوان الأساسية للصفحة (Background & Foreground)
تُستخدم لتحديد لون خلفية الصفحة ولون النص الأساسي.
- **`bg-background`**: خلفية الصفحة الرئيسية، أو خلفية الحاويات الكبيرة (Containers).
- **`text-foreground`**: لون النص الأساسي (العناوين والفقرات الرئيسية).
**أمثلة الاستخدام:** `<body>`, `<main>`, `<div>` الرئيسي.

## 2. اللون الرئيسي للمشروع (Primary)
يُستخدم للعناصر الأكثر أهمية والتي تريد لفت انتباه المستخدم إليها.
- **`bg-primary`**: خلفية الأزرار الرئيسية (مثل: زر "إنشاء مشروع جديد" أو "تسجيل الدخول").
- **`text-primary-foreground`**: لون النص بداخل هذه الأزرار ليضمن وضوح القراءة.
**أمثلة الاستخدام:** `<button>` الرئيسي، الروابط النشطة.

## 3. اللون الثانوي (Secondary)
يُستخدم للعناصر الأقل أهمية من الرئيسية لتجنب تشتيت الانتباه.
- **`bg-secondary`**: أزرار الإلغاء، أو خلفية الكروت (Cards).
- **`text-secondary-foreground`**: لون النص بداخل العناصر الثانوية.
**أمثلة الاستخدام:** أزرار "إلغاء" (Cancel)، "رجوع"، أو كروت عرض المعلومات.

## 4. الألوان الباهتة (Muted)
تُستخدم للنصوص الفرعية أو الخلفيات غير الملفتة.
- **`bg-muted`**: خلفية للمناطق غير النشطة (Disabled)، أو الجداول أو الكروت البسيطة جداً.
- **`text-muted-foreground`**: لون النصوص التوضيحية، التلميحات (Hints)، الملاحظات الصغيرة، أو الأيقونات الثانوية.
**أمثلة الاستخدام:** `<p>` فرعي، `<span>` للتاريخ أو الوقت، أزرار معطلة (Disabled).

## 5. لون التمييز (Accent)
يُستخدم عند التفاعل مع العناصر (مثل عند تمرير الماوس Hover أو اختيار عنصر من قائمة).
- **`bg-accent`**: لون خلفية يظهر عند الوقوف بالماوس على عنصر في قائمة منسدلة (Dropdown item) أو قائمة جانبية (Sidebar link).
- **`text-accent-foreground`**: لون النص للعنصر النشط.
**أمثلة الاستخدام:** `<li className="hover:bg-accent hover:text-accent-foreground">`، الروابط في القائمة الجانبية.

## 6. لون الخطأ أو الحذف (Destructive)
يُستخدم فقط للإجراءات الخطيرة أو التي لا يمكن التراجع عنها (لتحذير المستخدم).
- **`bg-destructive`**: أزرار الحذف الدائم (Delete).
- **`text-destructive-foreground`**: نص أزرار الحذف.
**أمثلة الاستخدام:** زر "حذف المشروع"، رسائل الخطأ والتنبيهات (Error Messages).

## 7. الحواف والمدخلات (Borders & Inputs)
- **`border-border`**: لون الخطوط الفاصلة (Dividers) وحواف الكروت أو الجداول. (مثل `<hr className="border-border">` أو `<div className="border border-border">`).
- **`bg-input`**: لون خلفية حقول الإدخال (Text Inputs). (مثل `<input className="bg-input border border-border">`).
- **`ring-ring`**: لون الهالة أو الإطار (Focus Ring) الذي يظهر حول حقل الإدخال أو الزر عند الضغط عليه ليظهر أنه مفعل. (مثل `focus:ring-2 focus:ring-ring`).

---
### 💡 مثال شامل يجمع كل ما سبق:

```tsx
<div className="bg-background text-foreground p-6 border border-border rounded-lg">
  <h2 className="text-xl font-bold">إدارة المشروع</h2>
  <p className="text-muted-foreground mb-4">هنا يمكنك التحكم في إعدادات مشروعك الأساسية.</p>
  
  <input 
    type="text" 
    placeholder="اسم المشروع..." 
    className="bg-input border border-border focus:ring-2 focus:ring-ring outline-none p-2 rounded mb-4 w-full" 
  />

  <div className="flex gap-2">
    <button className="bg-primary text-primary-foreground px-4 py-2 rounded hover:opacity-90 transition">
      حفظ التعديلات
    </button>
    <button className="bg-secondary text-secondary-foreground px-4 py-2 rounded hover:bg-accent hover:text-accent-foreground transition">
      إلغاء
    </button>
    <button className="bg-destructive text-destructive-foreground px-4 py-2 rounded ml-auto hover:opacity-90 transition">
      حذف المشروع
    </button>
  </div>
</div>
```
