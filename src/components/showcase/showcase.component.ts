import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { DataService, Project } from '../../services/data.service';

@Component({
  selector: 'app-showcase',
  template: `
    @if (featuredProject) {
      <section class="overflow-hidden lg:py-24 bg-cover pt-16 pb-16 relative" [style.background-image]="'url(' + featuredProject.images[1] + ')'">
        <div class="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"></div>
        <!-- Decorative grid lines -->
        <div class="pointer-events-none z-0 absolute inset-0">
            <div class="absolute inset-y-0 right-[12.5%] w-px bg-gradient-to-b from-transparent via-white/5 to-transparent"></div>
            <div class="absolute inset-y-0 right-[37.5%] w-px bg-gradient-to-b from-transparent via-white/5 to-transparent"></div>
            <div class="absolute inset-y-0 right-1/2 w-px bg-gradient-to-b from-transparent via-white/8 to-transparent"></div>
            <div class="absolute inset-y-0 right-[62.5%] w-px bg-gradient-to-b from-transparent via-white/5 to-transparent"></div>
        </div>
        <div class="relative z-10 max-w-7xl mx-auto px-6 md:px-8">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <!-- Image -->
            <div class="lg:col-span-7">
              <div class="aspect-[16/11] md:aspect-[5/4] overflow-hidden rounded-3xl relative animate-on-scroll [animation:fadeSlideIn_1s_ease-out_0.2s_both]">
                <img [src]="featuredProject.images[0]" [alt]="featuredProject.name" class="w-full h-full object-cover">
              </div>
            </div>
            <!-- Copy -->
            <div class="lg:col-span-5">
              <div class="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1.5 text-xs font-medium text-white/80 ring-1 ring-white/10 font-geist animate-on-scroll [animation:fadeSlideIn_1s_ease-out_0.05s_both]">
                مشروع مميز
              </div>
              <h2 class="animate-on-scroll [animation:fadeSlideIn_1s_ease-out_0.15s_both] sm:text-5xl md:text-6xl text-4xl font-semibold tracking-tight font-geist mt-4">
                {{ featuredProject.name }}
              </h2>
              <p class="md:mt-5 md:text-lg leading-relaxed animate-on-scroll [animation:fadeSlideIn_1s_ease-out_0.25s_both] text-base text-white/70 font-geist mt-5">
                {{ featuredProject.description }}
              </p>
              <a href="#projects" class="group inline-flex items-center gap-2 mt-6 text-sm font-medium font-geist text-white underline decoration-white/30 underline-offset-4 hover:decoration-white/60 animate-on-scroll [animation:fadeSlideIn_1s_ease-out_0.35s_both]">
                اكتشف المزيد من المشاريع
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 transform -scale-x-100"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
              </a>
            </div>
          </div>
        </div>
      </section>
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ShowcaseComponent {
  dataService = inject(DataService);
  featuredProject: Project = this.dataService.getFeaturedProject();
}
