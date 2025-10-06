import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-cta',
  template: `
    <section id="cta" class="overflow-hidden lg:py-24 bg-cover pt-16 pb-16 relative bg-[url('https://img.freepik.com/free-photo/beautiful-aerial-view-dubai-skyline-sunset_13027844.jpg?w=2000')]">
      <div class="absolute inset-0 bg-slate-950/70"></div>
      <div class="z-10 md:px-8 animate-on-scroll [animation:fadeSlideIn_1s_ease-out_0.1s_both] max-w-7xl mx-auto px-6 relative">
        <div class="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900/80 to-slate-950/80 ring-1 ring-white/10 backdrop-blur-md">
          <div class="absolute inset-0 opacity-30">
            <div class="absolute top-0 left-0 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl"></div>
            <div class="absolute bottom-0 right-0 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl"></div>
          </div>
          <div class="relative px-6 py-16 md:px-12 md:py-20 lg:px-16 lg:py-24">
            <div class="max-w-3xl mx-auto text-center">
              <h2 class="text-4xl sm:text-5xl md:text-6xl font-normal tracking-tighter font-geist">
                هل أنت مستعد لإيجاد منزلك المثالي؟
              </h2>
              <p class="mt-6 text-lg text-slate-300 leading-relaxed font-geist">
                انضم إلى عملائنا الراضين الذين وجدوا منازل أحلامهم معنا. ابدأ الآن واحجز استشارتك المجانية.
              </p>
              <div class="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
                <a href="#footer" class="inline-flex items-center justify-center gap-2 rounded-full bg-white text-neutral-900 ring-1 ring-white/20 px-6 py-3 text-base font-medium font-geist hover:bg-neutral-100 transition">
                  تواصل مع مستشار
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5 transform -scale-x-100"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
                </a>
                <a href="#footer" class="inline-flex items-center justify-center gap-2 rounded-full bg-white/10 text-white ring-1 ring-white/15 px-6 py-3 text-base font-medium font-geist hover:bg-white/15 transition">
                  احجز استشارة مجانية
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"></rect><line x1="16" x2="16" y1="2" y2="6"></line><line x1="8" x2="8" y1="2" y2="6"></line><line x1="3" x2="21" y1="10" y2="10"></line></svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CtaComponent {}