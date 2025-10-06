import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-why-us',
  template: `
    <section class="overflow-hidden lg:py-20 py-12 relative">
      <!-- Decorative grid lines -->
      <div class="pointer-events-none z-0 absolute inset-0">
        <div class="absolute inset-y-0 right-[15%] w-px bg-gradient-to-b from-transparent via-white/5 to-transparent"></div>
        <div class="absolute inset-y-0 right-[35%] w-px bg-gradient-to-b from-transparent via-white/5 to-transparent"></div>
        <div class="absolute inset-y-0 right-1/2 w-px bg-gradient-to-b from-transparent via-white/8 to-transparent"></div>
        <div class="absolute inset-y-0 right-[65%] w-px bg-gradient-to-b from-transparent via-white/5 to-transparent"></div>
        <div class="absolute inset-y-0 right-[85%] w-px bg-gradient-to-b from-transparent via-white/5 to-transparent"></div>
      </div>

      <div class="z-10 md:px-8 flex flex-col max-w-7xl mx-auto px-6 relative">
        <div class="text-center max-w-3xl mx-auto mb-12">
            <h2 class="mt-4 sm:text-5xl md:text-6xl text-4xl font-normal tracking-tighter font-geist animate-on-scroll [animation:fadeSlideIn_1s_ease-out_0.15s_both]">
                لماذا تختارنا؟
            </h2>
            <p class="md:mt-4 mt-3 md:text-lg text-base text-white/70 leading-relaxed font-geist animate-on-scroll [animation:fadeSlideIn_1s_ease-out_0.25s_both]">
                نقدم لك أكثر من مجرد عقار، بل تجربة متكاملة لإيجاد منزلك المثالي، مما يضمن راحة البال وقيمة استثنائية.
            </p>
        </div>
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 w-full">
          <!-- Card 1 -->
          <div class="rounded-3xl bg-slate-900/40 ring-1 ring-white/10 backdrop-blur-md p-5 md:p-6 flex flex-col h-full animate-on-scroll [animation:fadeSlideIn_1s_ease-out_0.1s_both]">
            <div class="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1.5 text-xs font-medium text-white/80 ring-1 ring-white/10 font-geist w-fit">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5"><path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/></svg>
              وصول مباشر للمشاريع
            </div>
            <div class="mt-4 flex-1">
              <p class="md:text-lg leading-relaxed text-base text-slate-300 font-geist">
                علاقاتنا المباشرة مع كبار المطورين تمنحك أولوية الوصول لأفضل الوحدات والأسعار الحصرية قبل طرحها في السوق.
              </p>
            </div>
          </div>
          <!-- Card 2 -->
          <div class="overflow-hidden md:p-4 flex flex-col bg-gradient-to-b from-white/10 to-white/5 h-full ring-white/10 ring-1 rounded-3xl p-3 relative backdrop-blur-md animate-on-scroll [animation:fadeSlideIn_1s_ease-out_0.2s_both]">
            <div class="relative rounded-2xl overflow-hidden ring-1 ring-white/10 flex-1">
              <img src="https://images.pexels.com/photos/2074767/pexels-photo-2074767.jpeg" alt="Luxury Villa" class="min-h-[256px] w-full h-full object-cover">
            </div>
            <div class="relative px-2 md:px-1 pt-4">
              <h3 class="md:text-xl text-lg font-normal tracking-tighter font-geist">خطط دفع مرنة</h3>
              <p class="text-sm text-slate-400 font-geist">نوفر لك تسهيلات وخطط سداد ميسرة تتناسب مع إمكانياتك وأهدافك.</p>
            </div>
          </div>
          <!-- Card 3 -->
          <div class="rounded-3xl bg-slate-900/40 ring-1 ring-white/10 backdrop-blur-md p-5 md:p-6 flex flex-col h-full animate-on-scroll [animation:fadeSlideIn_1s_ease-out_0.3s_both]">
            <div class="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1.5 text-xs font-medium text-white/80 ring-1 ring-white/10 font-geist w-fit">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5"><circle cx="12" cy="12" r="10"></circle><path d="M8 14s1.5 2 4 2 4-2 4-2"></path><line x1="9" x2="9.01" y1="9" y2="9"></line><line x1="15" x2="15.01" y1="9" y2="9"></line></svg>
              فريق استشاري محترف
            </div>
            <div class="mt-4 flex-1">
              <p class="md:text-lg leading-relaxed text-base text-slate-300 font-geist">
                فريق من الخبراء يرافقك في كل خطوة، من اختيار العقار المناسب حتى إتمام الإجراءات القانونية، لضمان عملية شراء آمنة وناجحة.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WhyUsComponent {}