import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-footer',
  template: `
    <footer id="footer" class="overflow-hidden bg-slate-950 border-white/5 border-t relative">
      <div class="pointer-events-none z-0 absolute inset-0">
        <div class="absolute inset-y-0 right-[12.5%] w-px bg-gradient-to-b from-white/5 via-white/5 to-transparent"></div>
        <div class="absolute inset-y-0 right-[37.5%] w-px bg-gradient-to-b from-white/5 via-white/5 to-transparent"></div>
        <div class="absolute inset-y-0 right-1/2 w-px bg-gradient-to-b from-white/8 via-white/5 to-transparent"></div>
        <div class="absolute inset-y-0 right-[62.5%] w-px bg-gradient-to-b from-white/5 via-white/5 to-transparent"></div>
      </div>
      <div class="z-10 md:px-8 lg:py-20 max-w-7xl mx-auto pt-16 px-6 pb-8 relative">
        <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 lg:gap-12">
          <div class="col-span-2">
            <a href="#" class="inline-flex items-center justify-center bg-center w-[120px] h-[36px] bg-[url(https://hoirqrkdgbmvpwutwuwj-all.supabase.co/storage/v1/object/public/assets/assets/f7466370-2832-4fdd-84c2-0932bb0dd850_800w.png)] bg-cover rounded-full"></a>
            <p class="mt-4 text-sm text-slate-400 leading-relaxed font-geist max-w-xs">
              بناء مستقبل الأنظمة المدعومة بالذكاء الاصطناعي للفرق ذات التفكير المستقبلي.
            </p>
          </div>
          <div>
            <h3 class="text-sm font-medium text-white font-geist">المشاريع</h3>
            <ul class="mt-4 space-y-3">
              <li><a href="#" class="text-sm text-slate-400 hover:text-white transition font-geist">فلل</a></li>
              <li><a href="#" class="text-sm text-slate-400 hover:text-white transition font-geist">شقق</a></li>
              <li><a href="#" class="text-sm text-slate-400 hover:text-white transition font-geist">تاون هاوس</a></li>
            </ul>
          </div>
          <div>
            <h3 class="text-sm font-medium text-white font-geist">الشركة</h3>
            <ul class="mt-4 space-y-3">
              <li><a href="#" class="text-sm text-slate-400 hover:text-white transition font-geist">من نحن</a></li>
              <li><a href="#" class="text-sm text-slate-400 hover:text-white transition font-geist">المدونة</a></li>
              <li><a href="#" class="text-sm text-slate-400 hover:text-white transition font-geist">تواصل معنا</a></li>
            </ul>
          </div>
          <div>
            <h3 class="text-sm font-medium text-white font-geist">قانوني</h3>
            <ul class="mt-4 space-y-3">
              <li><a href="#" class="text-sm text-slate-400 hover:text-white transition font-geist">الخصوصية</a></li>
              <li><a href="#" class="text-sm text-slate-400 hover:text-white transition font-geist">الشروط</a></li>
            </ul>
          </div>
        </div>
        <div class="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p class="text-sm text-slate-400 font-geist">© 2025 Royal Estates AI. جميع الحقوق محفوظة.</p>
          <div class="flex items-center gap-6">
            <a href="#" class="text-sm text-slate-400 hover:text-white transition font-geist">سياسة الخصوصية</a>
            <a href="#" class="text-sm text-slate-400 hover:text-white transition font-geist">شروط الخدمة</a>
          </div>
        </div>
      </div>
    </footer>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FooterComponent {}
