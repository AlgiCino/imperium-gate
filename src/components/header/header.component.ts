import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-header',
  template: `
    <header class="z-20 border-white/5 border-b sticky top-0 bg-slate-950/70 backdrop-blur-md">
      <div class="flex md:px-8 max-w-7xl mx-auto py-4 px-6 items-center justify-between">
        <!-- Right: brand + primary nav -->
        <div class="flex md:gap-6 ring-white/5 ring-1 [animation:fadeSlideIn_1s_ease-out_0.1s_both] rounded-full p-1 gap-x-4 items-center">
          <a href="#" class="inline-flex items-center justify-center bg-center w-[120px] h-[36px] bg-[url(https://hoirqrkdgbmvpwutwuwj-all.supabase.co/storage/v1/object/public/assets/assets/f7466370-2832-4fdd-84c2-0932bb0dd850_800w.png)] bg-cover rounded-full" aria-label="Royal Estates AI"></a>
          <nav class="hidden md:flex gap-2 items-center">
            <a href="#projects" class="inline-flex items-center gap-2 transition hover:bg-white/10 hover:ring-white/20 text-sm font-medium text-white/90 font-geist bg-white/5 ring-white/10 ring-1 rounded-full py-2 px-3.5 backdrop-blur-sm">
              المشاريع
            </a>
            <a href="#trusted-by" class="inline-flex items-center gap-2 transition hover:bg-white/10 hover:ring-white/20 text-sm font-medium text-white/90 font-geist bg-white/5 ring-white/10 ring-1 rounded-full py-2 px-3.5 backdrop-blur-sm">
              الشركاء
            </a>
            <a href="#footer" class="inline-flex items-center gap-2 transition hover:bg-white/10 hover:ring-white/20 text-sm font-medium text-white/90 font-geist bg-white/5 ring-white/10 ring-1 rounded-full py-2 px-3.5 backdrop-blur-sm">
              تواصل معنا
            </a>
          </nav>
        </div>

        <!-- Left: auth -->
        <div class="flex ring-white/5 ring-1 rounded-full p-1 gap-x-2 items-center">
          <a href="#cta" class="hidden sm:inline-flex items-center gap-2 transition hover:bg-white/10 hover:ring-white/20 [animation:fadeSlideIn_1s_ease-out_0.2s_both] text-sm font-medium text-white/90 font-geist bg-white/5 ring-white/10 ring-1 rounded-full py-2 px-3.5 backdrop-blur-sm">
            ابدأ الآن
          </a>
          <a href="#footer" class="inline-flex items-center gap-2 transition hover:bg-white/15 hover:ring-white/25 ring-white/15 ring-1 [animation:fadeSlideIn_1s_ease-out_0.3s_both] text-sm font-medium text-white/90 font-geist bg-white/10 rounded-full py-2 px-3.5 backdrop-blur-sm">
            اتصال
          </a>
        </div>
      </div>
    </header>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent {}
