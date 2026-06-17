You are building the official bilingual marketing website for a Saudi website design service called "منصات" / "Manasat".

The website must be built as a real production-ready website, not a rough demo.

Primary goal:
Build a creative, lightweight, fast, secure, bilingual Arabic-English marketing website that presents Manasat as a custom website design service for small businesses, individuals, restaurants, academies, law offices, consultants, service providers, and small projects.

The website should attract potential clients, explain the service clearly, showcase the creative and technical capabilities of Manasat, and guide visitors toward requesting a website consultation.

Important brand positioning:
Manasat does not sell ready-made templates.
Manasat designs customized websites based on the client’s business type, goals, content, visual identity, preferred visual direction, and launch needs.
The service focuses on:

* Website interface design
* Front-end website development
* Responsive Arabic and English websites
* Publishing on hosting and domain
* Setting up business emails when needed
* Basic SEO setup
* Basic performance and security best practices

Do not present Manasat as a huge software systems company.
Do not present the service as a full software house that builds complex systems.
Do not mention Claude Code, AI coding tools, or any internal implementation tools to website visitors.
Do not overpromise.
Do not create a visible section called "الشفافية", "Transparency", "ما نعمله وما لا نعمله", or "What we do and don’t do".
Service limits can appear softly inside FAQ or request-form language, but not as a major marketing section.

The website should feel like:

* A creative digital design lab
* A premium service showroom
* A modern bilingual website studio
* Clear, organized, and trustworthy
* Creative but not noisy
* Professional but not boring

Language requirements:
The website must be bilingual:

* Arabic version
* English version

Arabic is the primary brand language.
English must be professional, natural, and client-facing. Do not use weak literal translation.

Recommended routes:

* /ar/ for Arabic
* /en/ for English

Arabic page:

* lang="ar"
* dir="rtl"

English page:

* lang="en"
* dir="ltr"

The website must include:

* Language switcher in the header
* Correct lang and dir attributes
* SEO metadata for each language
* hreflang links between Arabic and English pages
* Natural Arabic copywriting
* Natural English copywriting, not literal translation

Tone of voice:
Arabic:

* Professional
* Clear
* Confident
* Creative
* Direct
* Not exaggerated
* Not too poetic
* Not too technical
* Client-friendly

English:

* Professional
* Clear
* Modern
* Natural
* Suitable for a digital service brand
* Not literal translation from Arabic
* Not exaggerated

Main positioning phrase in Arabic:
"موقعك ليس قالبًا… بل منصة مصممة لهدفك"

Suggested English equivalent:
"Your website is not a template — it is a platform built around your goal."

Technical stack:

* Astro
* Tailwind CSS
* TypeScript where useful
* Component-based architecture
* Static-first website
* Minimal JavaScript
* No database
* No login
* No admin dashboard
* No unnecessary dependencies
* No heavy animation libraries unless clearly justified

Performance rules:
The website must be fast and lightweight.
Prioritize speed and browsing comfort over visual noise.

Rules:

* Prefer static HTML and CSS.
* Prefer CSS animations over JavaScript animations.
* Avoid heavy animation libraries unless there is a clear reason.
* Avoid autoplay video in the hero section.
* Avoid large hero videos.
* Avoid unnecessary sliders.
* Lazy-load images.
* Optimize images.
* Use SVG, WebP, or AVIF where appropriate.
* Avoid layout shift.
* Keep animations subtle on mobile.
* Keep JavaScript minimal.
* Do not turn the website into a heavy web app.
* Test with Lighthouse.
* Aim for strong Core Web Vitals.
* Make the website comfortable on mobile first.

Security rules:
The website should follow basic security best practices.

Rules:

* Keep the site static-first to reduce attack surface.
* Do not create login or admin dashboard.
* Do not use a database.
* Do not expose API keys or secrets.
* Do not store secrets in the repository.
* Do not include hosting, domain, or email credentials in the code.
* Do not store form submissions locally.
* Validate form fields visually and structurally.
* Do not render unsafe user HTML.
* Do not use dangerouslySetInnerHTML or equivalent unsafe patterns.
* Review all dependencies before using them.
* Avoid unknown or unnecessary packages.
* Run npm audit before final delivery.
* Add safe external link attributes:
  rel="noopener noreferrer" when using target="_blank"
* Add security headers where possible.
* Consider Content Security Policy if possible.
* Keep forms simple and secure.
* Do not include private internal notes in public files.
* Do not include fake credentials, fake API keys, or placeholder secrets.

Logo requirements:
The Manasat logo is provided by the client.
Use the logo cleanly in:

* Header
* Footer
* Later favicon version

Expected logo path:
public/assets/logo/manasat-logo.png

If the folder does not exist, create:
public/assets/logo/

Do not redesign the logo now.
Do not distort the logo.
Do not change the logo shape.
Use it with correct spacing and sizing.
Prepare the structure so a favicon can be added later.

Website structure:

1. Header

Arabic navigation:

* الرئيسية
* ماذا نصمم؟
* رحلة العميل
* مختبر الظهور
* كيف نبدأ؟
* الأسئلة الشائعة
* تواصل معنا

English navigation:

* Home
* What We Build
* Client Journey
* Appearance Lab
* How It Starts
* FAQ
* Contact

Header requirements:

* Use Manasat logo
* Add language switcher: عربي / EN
* Add primary CTA button

Arabic CTA:
"ابدأ مشروعك"

English CTA:
"Start Your Website"

Header must be responsive and clean on mobile.

2. Hero Section

Arabic headline:
"موقعك ليس قالبًا… بل منصة مصممة لهدفك"

Arabic subheadline:
"نصمم مواقع تعريفية وتسويقية للمنشآت والأفراد والمشاريع الصغيرة، من الفكرة إلى النشر: واجهة واضحة، تجربة متجاوبة، محتوى منظم، وتجهيز للدومين والاستضافة والإيميلات."

Arabic CTA buttons:

* ابدأ مشروعك
* استكشف الإمكانيات

English headline:
"Your website is not a template — it is a platform built around your goal."

English subheadline:
"We design custom marketing and business websites for small businesses, individuals, restaurants, academies, offices, and growing projects — from idea to launch, with a clear interface, responsive experience, organized content, and support for domain, hosting, and business email setup."

English CTA buttons:

* Start Your Website
* Explore Possibilities

Hero visual idea:
Create a creative abstract website-building preview:

* Floating layout blocks
* Arabic and English UI cards
* Style chips
* Small motion hints
* Mini website preview
* Lightweight visual composition
* No heavy video
* No generic agency stock layout
* Should feel like a design lab

3. Problem Section

Arabic title:
"أغلب المواقع لا تفشل بسبب التصميم فقط… بل بسبب غياب الفكرة"

Arabic points:

* موقع جميل لكن لا يشرح الخدمة
* تصميم لا يناسب الجوال
* محتوى غير مرتب
* تواصل غير واضح
* شكل لا يعكس هوية المشروع

Arabic approach line:
"في منصات، نبدأ من الهدف… ثم نبني الشكل."

English title:
"Most websites do not fail because of design alone — they fail because the idea is unclear."

English points:

* A nice-looking website that does not explain the service
* A design that does not work well on mobile
* Unorganized content
* Unclear contact path
* A visual style that does not reflect the project identity

English approach line:
"At Manasat, we start with the goal — then shape the website around it."

4. What We Build Section

Arabic title:
"ماذا يمكن أن نصمم لك؟"

English title:
"What can we build for you?"

Create cards for these website types:

Arabic cards:

1. موقع تعريفي لمنشأة
2. موقع مطعم أو كافيه
3. موقع أكاديمية أو مركز تدريبي
4. موقع مكتب محاماة أو استشارات
5. موقع شخصي أو Portfolio
6. صفحة هبوط لحملة أو خدمة
7. موقع خدمات لشركة صغيرة
8. موقع متعدد الصفحات

English cards:

1. Business website
2. Restaurant or café website
3. Academy or training center website
4. Law office or consulting website
5. Personal or portfolio website
6. Landing page for a campaign or service
7. Small service business website
8. Multi-page website

Each card should include:

* Short description
* Best for
* Suggested sections
* CTA

Arabic CTA:
"يناسب مشروعي"

English CTA:
"Fits my project"

Do not make these look like fixed packages.
Present them as starting points.

5. Client Journey Section

Arabic title:
"رحلتك معنا من الفكرة إلى الإطلاق"

English title:
"Your journey from idea to launch"

Arabic timeline steps:

1. نفهم الفكرة
2. نحدد هدف الموقع
3. نجمع المحتوى والهوية
4. نبني خريطة الصفحات
5. نقترح اتجاه الظهور
6. نصمم ونطوّر
7. نراجع ونحسّن
8. ننشر الموقع
9. نسلّم الموقع والإيميلات

English timeline steps:

1. Understand the idea
2. Define the website goal
3. Collect content and identity assets
4. Build the page structure
5. Suggest the visual direction
6. Design and develop
7. Review and refine
8. Launch the website
9. Handover website and business emails

Keep explanations short, clear, and client-friendly.

6. Appearance Lab Section

This is a key creative section.
This section replaces detailed design style and motion sections.
Do not create separate sections for design styles and interaction/motion.
Merge them into one inspiring section.

Arabic section name:
"مختبر الظهور"

English section name:
"Appearance Lab"

Arabic title:
"كيف تريد أن يشعر الزائر عندما يدخل موقعك؟"

English title:
"What should visitors feel when they enter your website?"

Purpose:
Show Manasat’s creative capability without locking the service into fixed templates, fixed styles, or fixed packages.

Interactive choices in Arabic:

* يثق بي بسرعة
* يفهم خدماتي بوضوح
* يشعر أن المشروع فاخر
* يتحمس للتسجيل أو التواصل
* يرى أعمالي وصوري
* يصل للواتساب بأسرع طريقة

Interactive choices in English:

* Trust me quickly
* Understand my services clearly
* Feel the project is premium
* Feel encouraged to register or contact
* See my work and visuals
* Reach WhatsApp as fast as possible

When the user selects a choice, update a preview panel with:

* Suggested visual mood
* Suggested layout direction
* Suggested interaction level
* Suggested CTA
* Short note that this is a direction, not a fixed template

Arabic mood examples:

* حضور هادئ
* حضور جريء
* حضور فاخر
* حضور بصري
* حضور سريع ومباشر

English mood examples:

* Calm presence
* Bold presence
* Premium presence
* Visual-first presence
* Fast direct presence

Important Arabic copy:
"هذه ليست قوالب جاهزة، بل اتجاهات تساعدنا على فهم طريقة الظهور المناسبة لمشروعك."

Important English copy:
"These are not ready-made templates. They are directions that help us understand how your project should appear."

Visual treatment:

* Interactive cards
* Mini website previews
* Soft motion
* Hover effects
* Subtle transitions
* No heavy animation libraries unless clearly justified
* Keep it fast
* Keep it elegant
* Make it feel like a showcase of capability, not a product catalog

7. What We Need From You Section

Arabic title:
"حتى نصمم موقعًا يشبه مشروعك، نحتاج أن نفهمه"

English title:
"To design a website that fits your project, we need to understand it first."

Arabic list:

* اسم المشروع
* مجال النشاط
* الشعار والهوية إن وجدت
* وصف الخدمات أو المنتجات
* الصور أو نوع الصور المطلوبة
* بيانات التواصل
* روابط السوشيال ميديا
* الدومين والاستضافة إن وجدت
* اللغة المطلوبة
* أمثلة مواقع تعجبك

English list:

* Project name
* Business field
* Logo and visual identity if available
* Services or products description
* Images or preferred image direction
* Contact details
* Social media links
* Domain and hosting if available
* Required languages
* Example websites you like

Arabic CTA:
"جهّز معلوماتك، ونحن نحولها إلى موقع واضح."

English CTA:
"Prepare your details — and we will turn them into a clear website."

8. Pricing Logic Section

Do not show exact prices.

Arabic title:
"كل موقع له حجم مختلف… لذلك يكون العرض حسب الاحتياج"

Arabic text:
"يعتمد عرض السعر على نوع الموقع، عدد الصفحات، توفر المحتوى، عدد اللغات، مستوى التفاعل، وتجهيز الدومين والاستضافة، وعدد الإيميلات المطلوبة."

English title:
"Every website has a different scope — so the offer depends on the need."

English text:
"The proposal depends on the website type, number of pages, available content, number of languages, interaction level, domain and hosting setup, and the number of required business emails."

Pricing factors in Arabic:

* نوع الموقع
* عدد الصفحات
* المحتوى والصور
* اللغة
* مستوى التفاعل
* الدومين والاستضافة
* الإيميلات الرسمية
* الصيانة بعد التسليم إن وجدت

Pricing factors in English:

* Website type
* Number of pages
* Content and images
* Language requirements
* Interaction level
* Domain and hosting
* Business emails
* Post-launch maintenance if needed

Important:
Do not use fixed package prices on the website now.
Do not promise unlimited revisions.
Use language such as:
Arabic:
"نراجع التصميم معك على مراحل واضحة حتى نصل إلى نتيجة مناسبة ضمن نطاق المشروع."

English:
"We review the design with you through clear stages until we reach a suitable result within the project scope."

9. FAQ Section

Arabic FAQ questions:

* هل تصممون من الصفر أم قوالب؟
* هل أحتاج دومين واستضافة؟
* هل يمكن تجهيز الإيميلات الرسمية؟
* هل تكتبون محتوى الموقع؟
* هل يمكن أن يكون الموقع عربي وإنجليزي؟
* هل الموقع سريع على الجوال؟
* هل الأسعار ثابتة؟
* هل يمكن إضافة واتساب ونموذج تواصل؟
* هل تعملون أنظمة كبيرة أو تطبيقات؟
* ماذا يحدث بعد التسليم؟

English FAQ questions:

* Do you design from scratch or use templates?
* Do I need a domain and hosting?
* Can you set up business emails?
* Do you write website content?
* Can the website be Arabic and English?
* Will the website be fast on mobile?
* Are prices fixed?
* Can WhatsApp and contact forms be added?
* Do you build large systems or mobile apps?
* What happens after handover?

FAQ tone:
Be honest but not negative.
Clarify that Manasat currently focuses on custom marketing and business websites, not large software systems.

10. Final CTA Section

Arabic title:
"جاهز نحول فكرتك إلى موقع واضح؟"

Arabic text:
"أرسل لنا نوع مشروعك، وسنساعدك في تحديد شكل الموقع المناسب، الصفحات المطلوبة، وطريقة الإطلاق."

Arabic buttons:

* ابدأ الآن
* تواصل عبر واتساب

English title:
"Ready to turn your idea into a clear website?"

English text:
"Send us your project type, and we will help you define the right website structure, pages, visual direction, and launch path."

English buttons:

* Start Now
* Contact on WhatsApp

11. Footer

Arabic footer should include:

* Logo
* Short description
* Navigation links
* Contact CTA
* Language switcher
* Copyright

English footer should include:

* Logo
* Short description
* Navigation links
* Contact CTA
* Language switcher
* Copyright

Arabic short description:
"منصات تصمم مواقع تعريفية وتسويقية مخصصة، تساعد المشاريع على الظهور بوضوح والوصول إلى عملائها بطريقة أسهل."

English short description:
"Manasat designs custom business and marketing websites that help projects appear clearly and connect with clients more easily."

SEO requirements:
For each language page, include:

* Unique title
* Meta description
* Open Graph title
* Open Graph description
* OG image placeholder or prepared structure
* Canonical URL placeholder
* hreflang links between /ar/ and /en/
* Correct lang and dir
* Semantic headings
* Clear content structure
* Alt text for images

Suggested Arabic SEO title:
"منصات | تصميم مواقع مخصصة للمنشآت والمشاريع الصغيرة"

Suggested Arabic meta description:
"منصات خدمة رقمية لتصميم مواقع تعريفية وتسويقية مخصصة للمنشآت والأفراد والمطاعم والأكاديميات والمشاريع الصغيرة، مع تجهيز الدومين والاستضافة والإيميلات."

Suggested English SEO title:
"Manasat | Custom Websites for Small Businesses and Projects"

Suggested English meta description:
"Manasat designs custom business and marketing websites for small businesses, individuals, restaurants, academies, offices, and growing projects, with support for domain, hosting, and business email setup."

Accessibility requirements:

* Use semantic HTML.
* Use accessible buttons and links.
* Use labels for form fields.
* Use alt text for images.
* Ensure sufficient color contrast.
* Ensure keyboard navigation.
* Avoid motion that is excessive or harmful.
* Respect reduced-motion where possible.
* Do not rely on color alone to communicate meaning.

Responsive requirements:

* Mobile-first.
* Excellent mobile layout.
* Clean tablet layout.
* Strong desktop layout.
* Header should work well on mobile.
* Cards should stack cleanly.
* Appearance Lab should remain usable on mobile.
* CTAs must be easy to tap.

Design direction:
The design should feel:

* Premium but not luxurious in a fake way
* Modern but not trendy for no reason
* Creative but not messy
* Structured but not boring
* Digital, clean, and confident
* Suitable for Saudi and Gulf small businesses
* Bilingual and professional

Visual identity suggestion:
Use the current logo as the base.
Do not redesign it now.
Build a visual system around:

* Strong black/white base
* One or two accent colors if needed
* Clean Arabic typography
* Clear cards
* Soft lines and rounded shapes inspired by browser/window/interface visuals
* Subtle motion

Do not overuse gradients.
Do not overuse glassmorphism.
Do not make the site look like a generic SaaS template.
Do not make the design too crowded.

Content principles:

* Do not make claims that are too big.
* Do not say "we build everything".
* Do not say "unlimited revisions".
* Do not say "the cheapest".
* Do not say "the best company".
* Do not mention internal tools.
* Do not use vague phrases without meaning.
* Make the visitor understand exactly what Manasat offers.

Project phases:
Before writing code:

1. Review the current project structure.
2. Check if docs/PROJECT_BRIEF.md exists.
3. Check if public/assets/logo/manasat-logo.png exists.
4. Propose a short implementation plan.
5. Wait for approval.

After approval:

1. Set up Tailwind if not already configured.
2. Set up Arabic and English routes.
3. Create reusable layout components.
4. Add global styles and typography.
5. Add header and footer.
6. Build Arabic homepage.
7. Build English homepage.
8. Build Appearance Lab interaction.
9. Add SEO metadata and hreflang.
10. Add performance and accessibility improvements.
11. Run tests and review.
12. Run npm audit.
13. Provide final notes.

Expected file structure:
Use a clean structure similar to:

src/
components/
Header.astro
Footer.astro
Hero.astro
SectionTitle.astro
WebsiteTypeCard.astro
JourneyTimeline.astro
AppearanceLab.astro
PricingFactors.astro
FAQ.astro
FinalCTA.astro
layouts/
BaseLayout.astro
pages/
index.astro
ar/
index.astro
en/
index.astro
data/
content.ts
styles/
global.css

public/
assets/
logo/
manasat-logo.png
images/

docs/
PROJECT_BRIEF.md

If a better structure is recommended, explain why before applying it.

Important implementation notes:

* The homepage can be implemented first.
* Redirect / to /ar/ or create a simple language selection/redirect page.
* Arabic is the primary language.
* English must be available and polished.
* Keep translation content organized.
* Avoid duplicating messy content across components.
* Use a content data file if it makes the code cleaner.

Forms:
If adding a contact form visually:

* Do not make it store data locally.
* Do not add a backend now.
* It can be prepared visually.
* Use WhatsApp CTA as the main conversion action for now.
* If any external form service is suggested, explain it first and do not add secrets.

Quality checklist before final:

* Arabic RTL works correctly.
* English LTR works correctly.
* Language switcher works.
* /ar/ works.
* /en/ works.
* Logo appears cleanly in header and footer.
* Mobile layout is excellent.
* Website is fast and lightweight.
* No unnecessary JavaScript.
* No heavy animation libraries unless justified.
* No autoplay hero video.
* SEO basics added.
* Open Graph tags added.
* hreflang added.
* Accessibility basics checked.
* Security headers considered.
* CSP considered.
* npm audit run.
* No secrets exposed.
* No internal tool names visible.
* No fake promises.
* No visible transparency section.
* Appearance Lab works as inspiration, not fixed packages.
* The site does not look like a generic template.
* The site does not present Manasat as a huge software company.
* The final output is maintainable.

Final deliverables:

* Clean project structure
* Reusable components
* Arabic homepage
* English homepage
* Responsive bilingual layout
* Header and footer
* Appearance Lab
* Basic SEO
* Performance-focused code
* Accessibility review notes
* Security review notes
* Instructions for updating content
* Notes on what to add later, such as favicon, final OG image, and real contact links
