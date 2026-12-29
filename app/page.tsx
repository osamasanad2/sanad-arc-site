'use client';

import { useEffect, useState } from 'react';
import { villaArch } from './screenshots/villaArch';
import { villaStruct } from './screenshots/villaStruct';
import { view3d } from './screenshots/view3d';
import { plan } from './screenshots/plan';

type Lang = 'en' | 'ar';
type Pair = { en: string; ar: string };

const t = {
  features: { en: 'Features', ar: 'الميزات' },
  docs: { en: 'Documentation', ar: 'التوثيق' },
  download: { en: 'Download', ar: 'التنزيل' },
  heroTitle: { en: 'One BIM program for every discipline', ar: 'برنامج BIM واحد لكل التخصصات' },
  heroText: {
    en: 'Architecture, interior design, structure, analysis, civil, infrastructure, electrical, mechanical, plumbing, environment and materials — collaborating on a single project model, with AI assistance and deterministic engineering.',
    ar: 'العمارة والتصميم الداخلي والإنشاء والتحليل والمدني والبنية التحتية والكهرباء والميكانيكا والسباكة والبيئة والخامات — يتعاونون على نموذج مشروع واحد، بمساعدة الذكاء الاصطناعي وهندسة حتمية.',
  },
  openLive: { en: 'Open the live web app', ar: 'افتح تطبيق الويب الحي' },
  downloads: { en: 'Downloads', ar: 'التنزيلات' },
  status: {
    en: 'In active development. The live web app is the current product; desktop and mobile releases are coming.',
    ar: 'قيد التطوير النشط. تطبيق الويب الحي هو المنتج الحالي، وإصدارات سطح المكتب والهاتف قادمة.',
  },
  screenshots: { en: 'Screenshots', ar: 'لقطات الشاشة' },
  screenshotsSoon: {
    en: 'Real screenshots from the live app: a neo-classic villa modelled in Sanad Arc — architectural and structural/MEP — plus the Sanad Demo Villa sample project.',
    ar: 'لقطات حقيقية من التطبيق الحي: فيلا نيو كلاسيك مرسومة في سند آرك — معمارية وإنشائية وسباكة — إضافة إلى مشروع فيلا سند التجريبية.',
  },
  shotVillaArch: {
    en: 'Neo-classic villa, architectural 3D — white three-storey facade, portico columns, balconies, tall glass, cornices and fence',
    ar: 'فيلا نيو كلاسيك، عرض معماري ثلاثي الأبعاد — واجهة بيضاء ثلاثة أدوار وأعمدة رواق وشرفات وزجاج طويل وكورنيشات وسور',
  },
  shotVillaStruct: {
    en: 'Same villa, structural & plumbing 3D — columns, beams and slabs on every floor with visible plumbing pipes',
    ar: 'الفيلا نفسها، عرض إنشائي وسباكة ثلاثي الأبعاد — أعمدة وكمرات وبلاطات في كل دور ومواسير سباكة ظاهرة',
  },
  shotPlan: {
    en: 'Ground floor plan — walls, stair, furniture, rooms and quantities',
    ar: 'مسقط الدور الأرضي — جدران وسلم وأثاث وغرف وكميات',
  },
  shot3d: {
    en: '3D view — stone and glass villa with hip roof, garden and car',
    ar: 'العرض ثلاثي الأبعاد — فيلا حجر وزجاج بسقف مائل وحديقة وسيارة',
  },
  footer: {
    en: 'Sanad Arc — built by engineers, for engineers. AI proposes; engineers decide.',
    ar: 'سند آرك — بناه مهندسون للمهندسين. الذكاء يقترح والمهندسون يقررون.',
  },
} satisfies Record<string, Pair>;

const featureCards: { title: Pair; body: Pair }[] = [
  {
    title: { en: 'Unified BIM model', ar: 'نموذج BIM موحد' },
    body: {
      en: 'Levels, grids, walls, floors, columns, beams, stairs, roofs, rooms and hosted doors/windows — edited in 2D plan and full 3D.',
      ar: 'مناسيب ومحاور وجدران وبلاطات وأعمدة وكمرات وسلالم وأسقف وغرف وأبواب ونوافذ — تُحرر في المسقط وفي 3D كامل.',
    },
  },
  {
    title: { en: 'Sanad Design History', ar: 'سجل تصميم سند' },
    body: {
      en: "Git-like versioning for buildings: every edit versioned, each engineer's contribution attributed, return to any previous version.",
      ar: 'إصدارات للمباني مثل Git: كل تعديل محفوظ، ومساهمة كل مهندس منسوبة، والرجوع لأي نسخة سابقة.',
    },
  },
  {
    title: { en: 'Client Tour', ar: 'جولة العميل' },
    body: {
      en: 'Export one HTML file; the client walks inside the home, sees decor and kitchen, opens doors, and watches day turn to night — no install.',
      ar: 'صدّر ملف HTML واحدًا؛ يمشي العميل داخل المنزل ويرى الديكور والمطبخ ويفتح الأبواب ويشاهد الليل والنهار — دون تثبيت.',
    },
  },
  {
    title: { en: 'AI + voice engineer', ar: 'ذكاء اصطناعي ومهندس صوتي' },
    body: {
      en: 'Call “Sanad” and speak in 20 languages; AI proposes, the engineer approves, the deterministic core executes. Zero LLM math.',
      ar: 'نادِ «سند» وتكلم بعشرين لغة؛ الذكاء يقترح والمهندس يوافق والنواة الحتمية تنفذ. لا حسابات من النموذج اللغوي.',
    },
  },
  {
    title: { en: 'Analysis & code checks', ar: 'التحليل وفحص الأكواد' },
    body: {
      en: 'Direct-stiffness frame analysis, clash detection, quantities, cost and schedule — and code checks stamped by jurisdiction and edition, starting with UK Approved Document K stair checks.',
      ar: 'تحليل إطارات، وكشف تعارضات، وكميات وتكلفة وجدولة — وفحوص أكواد مختومة بالولاية والإصدار، بدءًا بفحوص سلم AD K البريطانية.',
    },
  },
  {
    title: { en: 'Open interoperability', ar: 'تشغيل بيني مفتوح' },
    body: {
      en: 'Native .sanad project files, IFC export and import, OBJ/glTF/STL/DXF import — your model is never locked in.',
      ar: 'ملفات مشروع .sanad أصلية، وتصدير واستيراد IFC، واستيراد OBJ/glTF/STL/DXF — نموذجك غير محبوس أبدًا.',
    },
  },
];

const BASE = '/sanad-arc-site';
const LIVE = 'https://osamasanad2.github.io/sanad-arc/';
const REPO = 'https://github.com/osamasanad2/sanad-arc';

export default function Home() {
  const [lang, setLang] = useState<Lang>('en');
  const ar = lang === 'ar';
  const s = (p: Pair) => p[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = ar ? 'rtl' : 'ltr';
  }, [lang, ar]);

  return (
    <>
      <header>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${BASE}/logo.svg`} alt="Sanad Arc logo" />
        <b>Sanad Arc · سند آرك</b>
        <nav>
          <a href="#features">{s(t.features)}</a>
          <a href="#docs">{s(t.docs)}</a>
          <a href="#download">{s(t.download)}</a>
          <button type="button" onClick={() => setLang(ar ? 'en' : 'ar')}>
            {ar ? 'English' : 'العربية'}
          </button>
        </nav>
      </header>
      <main>
        <section className="hero">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${BASE}/logo.svg`} alt="Sanad Arc" />
          <h1>{s(t.heroTitle)}</h1>
          <p>{s(t.heroText)}</p>
          <a className="cta" href={LIVE}>{s(t.openLive)}</a>
          <a className="cta alt" href="#download">{s(t.downloads)}</a>
          <p className="muted">{s(t.status)}</p>
        </section>

        <h2 id="features">{s(t.features)}</h2>
        <div className="grid">
          {featureCards.map((c) => (
            <div className="card" key={c.title.en}>
              <h3>{s(c.title)}</h3>
              <p>{s(c.body)}</p>
            </div>
          ))}
        </div>

        <h2>{s(t.screenshots)}</h2>
        <p className="muted">{s(t.screenshotsSoon)}</p>
        <div className="shots">
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={villaArch} alt={s(t.shotVillaArch)} loading="lazy" />
            <figcaption>{s(t.shotVillaArch)}</figcaption>
          </figure>
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={villaStruct} alt={s(t.shotVillaStruct)} loading="lazy" />
            <figcaption>{s(t.shotVillaStruct)}</figcaption>
          </figure>
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={view3d} alt={s(t.shot3d)} loading="lazy" />
            <figcaption>{s(t.shot3d)}</figcaption>
          </figure>
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={plan} alt={s(t.shotPlan)} loading="lazy" />
            <figcaption>{s(t.shotPlan)}</figcaption>
          </figure>
        </div>

        <h2 id="docs">{s(t.docs)}</h2>
        <div className="grid">
          <div className="card">
            <h3>{ar ? 'المشروع وخارطة الطريق' : 'Project & roadmap'}</h3>
            <p>
              <a href={REPO}>GitHub repository</a><br />
              <a href={`${REPO}/blob/main/ROADMAP.md`}>ROADMAP.md</a><br />
              <a href={`${REPO}/blob/main/ARCHITECTURE.md`}>ARCHITECTURE.md</a>
            </p>
          </div>
          <div className="card">
            <h3>{ar ? 'الصيغ والهندسة' : 'Formats & engineering'}</h3>
            <p>
              <a href={`${REPO}/blob/main/docs/development/sanad-format.md`}>.sanad format specification</a><br />
              <a href={`${REPO}/tree/main/docs/engineering`}>Engineering code dossiers</a><br />
              <a href={`${REPO}/tree/main/docs/adr`}>Architecture decisions (ADR)</a>
            </p>
          </div>
        </div>

        <h2 id="download">{s(t.download)}</h2>
        <div className="grid">
          <div className="card">
            <h3>{ar ? 'تطبيق الويب' : 'Web app'}</h3>
            <p>{ar ? 'متاح الآن مجانًا في متصفحك.' : 'Available now, free, in your browser.'}</p>
            <p><a className="cta" href={LIVE}>{ar ? 'افتح سند آرك' : 'Open Sanad Arc'}</a></p>
          </div>
          <div className="card">
            <h3>{ar ? 'سطح المكتب (ويندوز / ماك / لينكس)' : 'Desktop (Windows / macOS / Linux)'}</h3>
            <p><span className="badge">{ar ? 'قريبًا' : 'Coming soon'}</span></p>
            <p>{ar
              ? 'نسخة سطح المكتب Tauri قيد التطوير. سيظهر رابط التنزيل هنا مع أول إصدار موقّع — لا تنزيل وهمي قبل ذلك.'
              : 'Tauri desktop build is in development. The download link will appear here with the first signed release — no fake download until then.'}</p>
          </div>
          <div className="card">
            <h3>{ar ? 'الهاتف (أندرويد / آيفون)' : 'Mobile (Android / iOS)'}</h3>
            <p><span className="badge">{ar ? 'مخطط' : 'Planned'}</span></p>
            <p>{ar
              ? 'تطبيق الويب يعمل على الهواتف بالفعل؛ والتطبيقات الأصلية مخططة بعد إصدار سطح المكتب.'
              : 'The web app already runs on phones; native mobile apps are planned after the desktop release.'}</p>
          </div>
        </div>
      </main>
      <footer>{s(t.footer)}</footer>
    </>
  );
}
