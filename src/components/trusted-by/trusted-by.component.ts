import { Component, ChangeDetectionStrategy, inject, Signal } from '@angular/core';
import { DataService, Developer } from '../../services/data.service';

@Component({
  selector: 'app-trusted-by',
  template: `
    <style>
      @keyframes ticker {
        0% { transform: translateX(0); }
        100% { transform: translateX(-100%); }
      }
      .ticker-track {
        animation: ticker 60s linear infinite; /* Slower animation for logos */
      }
      .ticker-container:hover .ticker-track {
        animation-play-state: paused;
      }
    </style>
    <section id="trusted-by" class="z-10 py-12 sm:py-16 relative animate-on-scroll [animation:fadeSlideIn_1s_ease-out_0.5s_both]">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-10">
          <p class="uppercase text-xs font-medium text-zinc-500 tracking-wider font-geist">شركاؤنا من نخبة المطورين في دبي</p>
        </div>
        <div class="ticker-container overflow-hidden relative" style="mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent); -webkit-mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);">
          <div class="ticker-track flex w-[200%]">
            @for(i of [1,2]; track i) {
              <div class="flex-shrink-0 flex justify-around items-center w-1/2 gap-x-20 md:gap-x-24">
                @for(developer of developers(); track developer.id) {
                  @if (developer.logoUrl) {
                    <img [src]="developer.logoUrl" [alt]="developer.name + ' Logo'" class="h-8 w-auto max-w-48 object-contain transition-all duration-300 grayscale opacity-70 hover:grayscale-0 hover:opacity-100">
                  }
                }
              </div>
            }
          </div>
        </div>
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TrustedByComponent {
  private dataService = inject(DataService);
  developers: Signal<Developer[]> = this.dataService.developers;
}