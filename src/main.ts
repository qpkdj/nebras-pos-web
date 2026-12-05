import './style.css';
import { APP_CONFIG } from './config';
import { fetchLatestRelease, verifyStoreInCloud } from './api';

function escapeHtml(value: string): string {
  const div = document.createElement('div');
  div.textContent = value;
  return div.innerHTML;
}

const app = document.querySelector<HTMLDivElement>('#app');
if (!app) throw new Error('App root not found');

app.innerHTML = `
  <header>
    <div class="nav">
      <a href="#" class="brand">
        <span class="brand-badge">N</span>
        <span>${escapeHtml(APP_CONFIG.siteName)}</span>
      </a>
      <nav class="nav-links">
        <a href="#features">المميزات</a>
        <a href="#ai">مساعد نبراس Ultra</a>
        <a href="#portal">بوابة السحابة</a>
        <a href="#download">التحميل</a>
        <a href="#faq">الأسئلة الشائعة</a>
        <a href="#contact">التواصل</a>
      </nav>
      <a href="#download" class="btn btn-primary">تحميل النظام</a>
    </div>
  </header>

  <section class="hero">
    <div class="hero-grid">
      <div>
        <div class="chip" id="versionChip">✨ الإصدار ${escapeHtml(APP_CONFIG.fallbackVersion)} • Windows + Android + Supabase</div>
        <h1>نظام محاسبة ونقاط بيع <span>ذكي وآمن</span> لإدارة متجرك</h1>
        <p>
          صُمم <strong>${escapeHtml(APP_CONFIG.siteName)}</strong> ليمنحك سرعة العمل بدون إنترنت، ومزامنة سحابية بين الكمبيوتر والجوال، وصلاحيات محمية للكاشير والمدير، ومساعداً ذكياً لتقاريرك اليومية.
        </p>
        <div class="hero-cta">
          <a href="#download" class="btn btn-primary">⬇️ تحميل أحدث إصدار</a>
          <a href="#portal" class="btn btn-ghost">☁️ فحص ربط المتجر</a>
        </div>
      </div>

      <div class="showcase">
        <div class="showcase-top">
          <span>Nebras SofT Cloud Hub</span>
          <span class="live-dot">● السحابة جاهزة</span>
        </div>
        <div class="mini-grid">
          <div class="mini-stat"><small>المبيعات والربحية</small><strong>تقارير لحظية</strong></div>
          <div class="mini-stat"><small>المخزون والباركود</small><strong>تنبيهات النواقص</strong></div>
          <div class="mini-stat"><small>العملاء والموردون</small><strong>كشوفات وسندات</strong></div>
          <div class="mini-stat"><small>الأمان والصلاحيات</small><strong>مدير / كاشير 🔐</strong></div>
        </div>
        <div class="ai-banner">
          <strong>🤖 مساعد نبراس الذكي Ultra</strong>
          نفّذ المصروفات وتحصيل الديون وتقفيل اليومية، وتابع الأكثر مبيعاً والراكدة، وشارك التقارير عبر واتساب بضغطة زر.
        </div>
      </div>
    </div>
  </section>

  <section id="features">
    <div class="wrap">
      <div class="sec-head">
        <h2>إمكانات مصممة لخدمة النشاط التجاري</h2>
        <p>تجربة متكاملة تجمع بين البساطة في الاستخدام اليومي والدقة في الحسابات والمخزون.</p>
      </div>
      <div class="cards-3">
        <div class="card">
          <h3>🧾 فواتير ونقاط بيع سريعة</h3>
          <p>إصدار فواتير البيع والمشتريات، دعم الباركود، تعدد طرق الدفع، وطباعة حرارية واضحة للفواتير والسندات.</p>
        </div>
        <div class="card">
          <h3>☁️ مزامنة سحابية عبر Supabase</h3>
          <p>اربط جهاز الكمبيوتر بالهاتف عبر مفتاح المتجر لمزامنة المنتجات والفواتير والديون والصندوق والإعدادات.</p>
        </div>
        <div class="card">
          <h3>🛡️ صلاحيات وحماية متقدمة</h3>
          <p>فصل واضح بين وضع الكاشير والمدير المحاسبي بكلمات مرور مستقلة لحماية البيانات والتقارير الحساسة.</p>
        </div>
      </div>
    </div>
  </section>

  <section id="ai" style="background:#fff;border-top:1px solid var(--border);border-bottom:1px solid var(--border);">
    <div class="wrap">
      <div class="sec-head">
        <h2>مساعد نبراس الذكي (AI Ultra)</h2>
        <p>مساعد داخلي يفهم أوامرك النصية والصوتية ويساعدك في المتابعة والتحليل السريع.</p>
      </div>
      <div class="cards-3">
        <div class="card">
          <h3>⚡ تنفيذ فوري من المحادثة</h3>
          <p>تسجيل مصروف أو إيراد، تحصيل دفعة من عميل وطباعة سند القبض، وإضافة أو تعديل الأسعار والكميات.</p>
        </div>
        <div class="card">
          <h3>📊 تحليلات ومقارنات</h3>
          <p>مقارنة اليوم بالأمس، تقرير الشهر، الأكثر مبيعاً، الأصناف الراكدة، أفضل العملاء، وتحليل صحة المتجر.</p>
        </div>
        <div class="card">
          <h3>📲 تقفيل اليوم وتذكير الديون</h3>
          <p>تجهيز تقرير تقفيل اليوم ومشاركته، وتجهيز رسائل تذكير الديون للعملاء عبر واتساب بسهولة.</p>
        </div>
      </div>
    </div>
  </section>

  <section id="portal">
    <div class="wrap">
      <div class="sec-head">
        <h2>بوابة التحقق من ربط المتجر بالسحابة</h2>
        <p>تحقق مباشرة من حالة تسجيل متجرك على سيرفر Supabase وعدد الأصناف والفواتير المتزامنة.</p>
      </div>
      <div class="portal-box">
        <h3>فحص بيانات المتجر المرتبط</h3>
        <form id="storeForm" class="form-row">
          <input
            id="storeKeyInput"
            type="password"
            class="input"
            maxlength="120"
            placeholder="أدخل مفتاح المتجر (Store Key)"
            required
          />
          <button type="submit" id="verifyBtn" class="btn btn-primary">تحقق الآن</button>
        </form>
        <div id="portalStatus" class="status-box"></div>
      </div>
    </div>
  </section>

  <section id="download">
    <div class="wrap">
      <div class="dl-panel">
        <div class="chip" id="dlTag" style="background:rgba(255,255,255,.12);color:#fff;border-color:transparent;">
          الإصدار الرسمي: ${escapeHtml(APP_CONFIG.fallbackVersion)}
        </div>
        <h2>حمّل نظام ${escapeHtml(APP_CONFIG.siteName)}</h2>
        <p>احصل على نسخة الويندوز للكمبيوتر أو نسخة الأندرويد للجوال مع دعم التحديث التلقائي من داخل البرنامج.</p>
        <div class="dl-actions">
          <a id="exeBtn" href="#" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
            💻 تحميل نسخة الكمبيوتر (EXE)
          </a>
          <a id="apkBtn" href="#" target="_blank" rel="noopener noreferrer" class="btn btn-accent">
            📱 تحميل نسخة الجوال (APK)
          </a>
        </div>
      </div>
    </div>
  </section>

  <section id="faq">
    <div class="wrap">
      <div class="sec-head">
        <h2>الأسئلة الشائعة</h2>
        <p>إجابات سريعة حول تشغيل النظام، المزامنة السحابية، الصلاحيات، والمساعد الذكي.</p>
      </div>
      <div class="faq-list">
        <details class="faq-item">
          <summary>هل يعمل نظام Nebras SofT Pos بدون إنترنت؟</summary>
          <p>
            نعم، يعتمد النظام على قاعدة بيانات محلية سريعة تتيح تسجيل الفواتير وإدارة المخزون والديون بدون إنترنت، ثم مزامنة البيانات مع السحابة عند توفر الاتصال.
          </p>
        </details>
        <details class="faq-item">
          <summary>كيف أربط جهاز الكمبيوتر بالهاتف المحمول؟</summary>
          <p>
            يمكن ربط أجهزة Windows وAndroid عبر مفتاح المتجر في إعدادات المزامنة السحابية لمزامنة الأصناف والفواتير والديون وأرصدة الصندوق والمحافظ.
          </p>
        </details>
        <details class="faq-item">
          <summary>هل يدعم النظام صلاحيات منفصلة للكاشير والمدير؟</summary>
          <p>
            نعم، يوفر النظام وضع الكاشير للبيع وفحص الأسعار والآلة الحاسبة، ووضع المدير المحاسبي المحمي بكلمة مرور للوصول إلى التقارير والأرباح والإعدادات.
          </p>
        </details>
        <details class="faq-item">
          <summary>ماذا يقدم مساعد نبراس الذكي Ultra؟</summary>
          <p>
            يساعد في تنفيذ الأوامر السريعة مثل تسجيل المصروفات والإيرادات وتحصيل الديون، وعرض تقارير اليوم والشهر وتقفيل اليومية وتحليل المخزون والعملاء.
          </p>
        </details>
      </div>
    </div>
  </section>

  <section id="contact" style="background:#fff;border-top:1px solid var(--border);">
    <div class="wrap">
      <div class="sec-head">
        <h2>التواصل وطلب النسخة</h2>
        <p>للاستفسار عن التراخيص أو المساعدة الفنية في ربط وتشغيل النظام.</p>
      </div>
      <div class="cards-3">
        <div class="card" style="text-align:center;">
          <h3>📱 واتساب</h3>
          <p style="margin:8px 0 14px;">الدعم المباشر وطلب التفعيل</p>
          <a href="https://wa.me/${escapeHtml(APP_CONFIG.whatsappNumber)}" target="_blank" rel="noopener noreferrer" class="btn btn-accent">
            ${escapeHtml(APP_CONFIG.whatsappDisplay)}
          </a>
        </div>
        <div class="card" style="text-align:center;">
          <h3>✈️ تليجرام</h3>
          <p style="margin:8px 0 14px;">متابعة التحديثات والقناة الرسمية</p>
          <a href="https://t.me/${escapeHtml(APP_CONFIG.telegramHandle)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
            @${escapeHtml(APP_CONFIG.telegramHandle)}
          </a>
        </div>
      </div>
    </div>
  </section>

  <footer>
    <p>© 2026 ${escapeHtml(APP_CONFIG.siteName)} — جميع الحقوق محفوظة.</p>
  </footer>
`;

fetchLatestRelease().then((rel) => {
  const versionChip = document.getElementById('versionChip');
  const dlTag = document.getElementById('dlTag');
  const exeBtn = document.getElementById('exeBtn') as HTMLAnchorElement | null;
  const apkBtn = document.getElementById('apkBtn') as HTMLAnchorElement | null;

  if (versionChip) versionChip.textContent = `✨ الإصدار ${rel.tagName} • Windows + Android + Supabase`;
  if (dlTag) dlTag.textContent = `الإصدار الرسمي: ${rel.tagName}`;
  if (exeBtn) exeBtn.href = rel.exeUrl;
  if (apkBtn) apkBtn.href = rel.apkUrl;
});

let lastAttemptAt = 0;
const storeForm = document.getElementById('storeForm') as HTMLFormElement | null;
const storeKeyInput = document.getElementById('storeKeyInput') as HTMLInputElement | null;
const portalStatus = document.getElementById('portalStatus');
const verifyBtn = document.getElementById('verifyBtn') as HTMLButtonElement | null;

storeForm?.addEventListener('submit', async (ev) => {
  ev.preventDefault();
  if (!storeKeyInput || !portalStatus || !verifyBtn) return;

  const now = Date.now();
  if (now - lastAttemptAt < 2500) {
    portalStatus.innerHTML = `<div class="alert-err">يرجى الانتظار قليلاً قبل إعادة المحاولة.</div>`;
    return;
  }
  lastAttemptAt = now;

  verifyBtn.disabled = true;
  verifyBtn.textContent = 'جاري الفحص...';
  portalStatus.innerHTML = '';

  try {
    const info = await verifyStoreInCloud(storeKeyInput.value);
    portalStatus.innerHTML = `
      <div class="alert-ok">
        <strong>تم التحقق من الربط السحابي بنجاح ✓</strong><br />
        اسم المتجر: <strong>${escapeHtml(info.storeName)}</strong><br />
        العملة المعتمدة: <strong>${escapeHtml(info.currency)}</strong><br />
        المنتجات المتزامنة: <strong>${info.productsCount}</strong> | الفواتير المتزامنة: <strong>${info.invoicesCount}</strong><br />
        آخر مزامنة: <strong>${escapeHtml(info.updatedAt)}</strong>
      </div>
    `;
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'تعذر الاتصال بالسيرفر حالياً.';
    portalStatus.innerHTML = `<div class="alert-err">${escapeHtml(msg)}</div>`;
  } finally {
    verifyBtn.disabled = false;
    verifyBtn.textContent = 'تحقق الآن';
  }
});
