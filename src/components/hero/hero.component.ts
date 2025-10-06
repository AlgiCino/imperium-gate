import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-hero',
  template: `
    <div class="relative h-[calc(100vh-80px)] min-h-[600px] overflow-hidden">
      <!-- Decorative grid lines -->
      <div class="pointer-events-none absolute inset-0 z-10">
        <div class="absolute inset-y-0 right-[12.5%] w-px bg-gradient-to-b from-transparent via-white/5 to-transparent"></div>
        <div class="absolute inset-y-0 right-[25%] w-px bg-gradient-to-b from-transparent via-white/5 to-transparent"></div>
        <div class="absolute inset-y-0 right-[37.5%] w-px bg-gradient-to-b from-transparent via-white/5 to-transparent"></div>
        <div class="absolute inset-y-0 right-[50%] w-px bg-gradient-to-b from-transparent via-white/8 to-transparent"></div>
        <div class="absolute inset-y-0 right-[62.5%] w-px bg-gradient-to-b from-transparent via-white/5 to-transparent"></div>
        <div class="absolute inset-y-0 right-[75%] w-px bg-gradient-to-b from-transparent via-white/5 to-transparent"></div>
        <div class="absolute inset-y-0 right-[87.5%] w-px bg-gradient-to-b from-transparent via-white/5 to-transparent"></div>
      </div>
      
      <!-- Background Video -->
      <video 
        src="https://ggfx-onebrokergroup.s3.eu-west-2.amazonaws.com/i/Homepage_Banner_Video2_8328_Bdd5c7_f31f1b5265.mp4" 
        class="pointer-events-none w-full h-full object-cover absolute inset-0 opacity-40"
        autoplay loop muted playsinline>
      </video>
      <div class="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent z-0"></div>

      <!-- Hero Content -->
      <main class="z-20 flex h-full relative items-center">
        <section class="md:px-8 w-full max-w-7xl mx-auto px-6">
          <div class="grid grid-cols-1 md:grid-cols-12 md:gap-6 lg:gap-10 items-center">
            <!-- Column 1: Headline -->
            <div class="md:col-span-8 lg:col-span-7 relative text-center md:text-right">
              <div class="inline-flex text-xs font-medium text-white/80 font-geist bg-white/5 ring-white/10 ring-1 rounded-full mb-5 py-1.5 px-3 backdrop-blur-sm gap-x-2 items-center [animation:fadeSlideIn_1s_ease-out_0.1s_both]">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="h-3.5 w-3.5 text-white/80"><path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"></path><path d="M20 2v4"></path><path d="M22 4h-4"></path><circle cx="4" cy="20" r="2"></circle></svg>
                عقارات فاخرة في دبي
              </div>
              <h1 class="leading-tight sm:text-5xl md:text-6xl lg:text-7xl [animation:fadeSlideIn_1s_ease-out_0.2s_both] text-4xl tracking-tighter font-geist">
                امتلك في نخبة 
                <span class="block bg-clip-text text-transparent tracking-tighter font-geist bg-gradient-to-r from-white via-white to-white/70">مشاريع دبي العقارية</span>
              </h1>
            </div>

            <!-- Column 2: Description & Buttons -->
            <div class="md:col-span-4 lg:col-span-5 [animation:fadeSlideIn_1s_ease-out_0.3s_both] relative mt-8 md:mt-0">
              <p class="leading-relaxed md:text-lg text-base text-white/70 font-geist text-center md:text-right">
                نحن شركاؤك للوصول إلى أفخم الفرص العقارية مع كبار المطورين في دبي. نساعدك في إيجاد منزل أحلامك من أجل مستقبل من النمو والرفاهية.
              </p>
              <div class="mt-8 flex flex-col sm:flex-row lg:flex-col gap-3 justify-center md:justify-start">
                <a href="#projects" class="inline-flex items-center justify-center gap-2 ring-1 ring-white/20 transition hover:bg-neutral-100 whitespace-nowrap [animation:fadeSlideIn_1s_ease-out_0.4s_both] text-sm font-medium text-neutral-900 font-geist bg-white rounded-full py-2.5 px-4">شاهد المشاريع<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="h-4 w-4"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg></a>
                <a href="#cta" class="inline-flex items-center justify-center gap-2 transition hover:bg-white/15 hover:ring-white/25 whitespace-nowrap text-sm font-medium text-white/90 font-geist bg-white/10 ring-white/15 ring-1 rounded-full py-2.5 px-4 backdrop-blur-sm [animation:fadeSlideIn_1s_ease-out_0.5s_both]">احجز استشارة<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="h-4 w-4"><path d="M8 2v4"></path><path d="M16 2v4"></path><rect width="18" height="18" x="3" y="4" rx="2"></rect><path d="M3 10h18"></path></svg></a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroComponent {}