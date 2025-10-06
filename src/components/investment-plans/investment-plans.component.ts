import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-investment-plans',
  template: `
    <section class="overflow-hidden lg:py-24 pt-16 pb-16 relative">
      <div class="z-10 md:px-8 max-w-7xl mx-auto px-6 relative">
        <div class="text-center max-w-3xl mx-auto">
          <h2 class="mt-4 sm:text-5xl md:text-6xl text-4xl font-normal tracking-tighter font-geist animate-on-scroll [animation:fadeSlideIn_1s_ease-out_0.15s_both]">
            خدماتنا المصممة خصيصاً لك
          </h2>
          <p class="md:mt-4 mt-3 md:text-lg text-base text-white/70 leading-relaxed font-geist animate-on-scroll [animation:fadeSlideIn_1s_ease-out_0.25s_both]">
            سواء كنت تبحث عن منزلك الأول، أو عقار فاخر، أو ترغب في الشراء من خارج الدولة، خدماتنا تلبي جميع احتياجاتك.
          </p>
        </div>
        <div class="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          <!-- Plan 1 -->
          <div class="rounded-3xl bg-slate-900/50 ring-1 ring-white/10 backdrop-blur-md p-6 md:p-8 flex flex-col animate-on-scroll [animation:fadeSlideIn_1s_ease-out_0.2s_both]">
            <div class="flex-1">
              <h3 class="text-xl font-normal tracking-tight font-geist">لمشتري المنزل الأول</h3>
              <p class="mt-6 text-5xl font-normal tracking-tighter font-geist">البداية</p>
              <ul class="mt-8 space-y-3">
                <li class="flex items-start gap-3 text-sm text-slate-300 font-geist">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5 text-blue-300 shrink-0 mt-0.5"><path d="M20 6 9 17l-5-5"></path></svg>
                  <span>استشارة أولية مجانية لفهم احتياجاتك</span>
                </li>
                <li class="flex items-start gap-3 text-sm text-slate-300 font-geist">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5 text-blue-300 shrink-0 mt-0.5"><path d="M20 6 9 17l-5-5"></path></svg>
                  <span>مساعدة في إيجاد أفضل تمويل عقاري</span>
                </li>
              </ul>
            </div>
            <a href="#cta" class="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-white/10 text-white ring-1 ring-white/15 px-4 py-2.5 text-sm font-medium font-geist hover:bg-white/15 transition w-full">
              تحدث مع مستشار
            </a>
          </div>
          <!-- Plan 2 (Featured) -->
          <div class="relative rounded-3xl overflow-hidden ring-2 ring-blue-400/50 bg-gradient-to-b from-white/10 to-white/5 backdrop-blur-md p-6 md:p-8 flex flex-col animate-on-scroll [animation:fadeSlideIn_1s_ease-out_0.28s_both]">
            <div class="absolute top-4 left-4"><span class="inline-flex items-center gap-1 rounded-full bg-blue-400/20 ring-1 ring-blue-400/40 px-2.5 py-1 text-[10px] font-medium text-blue-200 font-geist">الأكثر طلباً</span></div>
            <div class="flex-1">
              <h3 class="text-xl font-normal tracking-tight font-geist">للباحثين عن الفخامة</h3>
              <p class="mt-6 text-5xl font-normal tracking-tighter font-geist">النخبة</p>
               <ul class="mt-8 space-y-3">
                <li class="flex items-start gap-3 text-sm text-slate-200 font-geist">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5 text-blue-300 shrink-0 mt-0.5"><path d="M20 6 9 17l-5-5"></path></svg>
                  <span>وصول حصري للعقارات الفاخرة</span>
                </li>
                <li class="flex items-start gap-3 text-sm text-slate-200 font-geist">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5 text-blue-300 shrink-0 mt-0.5"><path d="M20 6 9 17l-5-5"></path></svg>
                  <span>جولات خاصة للمشاريع المميزة</span>
                </li>
                 <li class="flex items-start gap-3 text-sm text-slate-200 font-geist">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5 text-blue-300 shrink-0 mt-0.5"><path d="M20 6 9 17l-5-5"></path></svg>
                  <span>خدمة كونسيرج متكاملة</span>
                </li>
              </ul>
            </div>
             <a href="#cta" class="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-white text-neutral-900 ring-1 ring-white/20 px-4 py-2.5 text-sm font-medium font-geist hover:bg-neutral-100 transition w-full">
              ابدأ الآن
            </a>
          </div>
          <!-- Plan 3 -->
          <div class="rounded-3xl bg-slate-900/50 ring-1 ring-white/10 backdrop-blur-md p-6 md:p-8 flex flex-col animate-on-scroll [animation:fadeSlideIn_1s_ease-out_0.36s_both]">
            <div class="flex-1">
              <h3 class="text-xl font-normal tracking-tight font-geist">للمشترين الدوليين</h3>
              <p class="mt-6 text-5xl font-normal tracking-tighter font-geist">عالمي</p>
               <ul class="mt-8 space-y-3">
                <li class="flex items-start gap-3 text-sm text-slate-300 font-geist">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5 text-blue-300 shrink-0 mt-0.5"><path d="M20 6 9 17l-5-5"></path></svg>
                  <span>تسهيل إجراءات الإقامة الذهبية</span>
                </li>
                <li class="flex items-start gap-3 text-sm text-slate-300 font-geist">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5 text-blue-300 shrink-0 mt-0.5"><path d="M20 6 9 17l-5-5"></path></svg>
                  <span>استشارات قانونية عن بعد</span>
                </li>
                 <li class="flex items-start gap-3 text-sm text-slate-300 font-geist">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5 text-blue-300 shrink-0 mt-0.5"><path d="M20 6 9 17l-5-5"></path></svg>
                  <span>إدارة الممتلكات عن بعد</span>
                </li>
              </ul>
            </div>
             <a href="#cta" class="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-white/10 text-white ring-1 ring-white/15 px-4 py-2.5 text-sm font-medium font-geist hover:bg-white/15 transition w-full">
              تواصل معنا
            </a>
          </div>
        </div>
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InvestmentPlansComponent {}