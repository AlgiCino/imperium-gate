import { Component, ChangeDetectionStrategy, inject, signal, computed, effect, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { DataService, Developer, Project } from '../../services/data.service';

@Component({
  selector: 'app-projects',
  template: `
    <section id="projects" class="overflow-hidden lg:py-24 pt-16 pb-16 relative bg-slate-950/50">
      <div class="pointer-events-none z-0 absolute inset-0">
        <div class="absolute inset-y-0 right-[12.5%] w-px bg-gradient-to-b from-transparent via-white/5 to-transparent"></div>
        <div class="absolute inset-y-0 right-[37.5%] w-px bg-gradient-to-b from-transparent via-white/5 to-transparent"></div>
        <div class="absolute inset-y-0 right-1/2 w-px bg-gradient-to-b from-transparent via-white/8 to-transparent"></div>
        <div class="absolute inset-y-0 right-[62.5%] w-px bg-gradient-to-b from-transparent via-white/5 to-transparent"></div>
      </div>

      <div class="relative z-10 max-w-7xl mx-auto px-6 md:px-8">
        <div class="max-w-3xl mx-auto text-center">
          <h2 class="mt-4 sm:text-5xl md:text-6xl text-4xl font-normal tracking-tighter font-geist animate-on-scroll [animation:fadeSlideIn_1s_ease-out_0.15s_both]">
            أحدث المشاريع العقارية
          </h2>
          <p class="md:mt-4 mt-3 md:text-lg text-base text-white/70 leading-relaxed font-geist animate-on-scroll [animation:fadeSlideIn_1s_ease-out_0.25s_both]">
            تصفح مجموعة حصرية من أفخم المشاريع التي يقدمها شركاؤنا من كبار المطورين في دبي.
          </p>
        </div>

        <!-- Developer Tabs -->
        <div class="mt-10 flex justify-center flex-wrap gap-3 animate-on-scroll [animation:fadeSlideIn_1s_ease-out_0.3s_both]">
          @for (developer of developers(); track developer.id) {
            <button
              (click)="selectDeveloper(developer.id)"
              class="px-4 py-2 text-sm font-medium rounded-full transition-colors duration-300 backdrop-blur-sm font-geist"
              [class]="selectedDeveloperId() === developer.id ? 'bg-white text-slate-900 ring-1 ring-white/20' : 'bg-white/5 text-white/80 ring-1 ring-white/10 hover:bg-white/10'">
              {{ developer.name }}
            </button>
          }
        </div>

        <!-- Projects Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mt-12">
          @if (selectedDeveloperProjects(); as projects) {
            @for (project of projects; track project.id; let i = $index) {
              <div (click)="openModal(project)" class="group cursor-pointer rounded-3xl bg-slate-900/50 ring-1 ring-white/10 backdrop-blur-md flex flex-col overflow-hidden animate-on-scroll [animation:fadeSlideIn_1s_ease-out_0.1s_both] transition-all duration-300 hover:ring-white/20 hover:scale-[1.02] hover:bg-slate-900/80" [style.animation-delay]="(i * 0.08) + 's'">
                <div class="relative overflow-hidden">
                  <img [src]="project.images[0]" [alt]="project.name" class="aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover:scale-110">
                  <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  @if(project.type) {
                    <div class="absolute top-3 right-3 bg-black/40 backdrop-blur-sm px-3 py-1.5 rounded-full text-xs font-geist text-white">
                      {{ project.type }}
                    </div>
                  }
                  @if(project.price) {
                    <div class="absolute bottom-3 right-3">
                        <p class="text-lg font-bold font-geist text-white">{{ project.price }}</p>
                    </div>
                  }
                </div>
                <div class="p-5 md:p-6 flex flex-col flex-1">
                  <h3 class="text-xl md:text-2xl font-normal tracking-tighter font-geist text-white">{{ project.name }}</h3>
                  <p class="text-xs text-slate-400 font-geist mb-3">{{ project.location }}</p>
                  <p class="mt-2 text-sm text-slate-300 font-geist flex-1">{{ project.description }}</p>
                  
                  <div class="mt-5 pt-5 border-t border-white/10">
                    <button (click)="$event.stopPropagation(); openModal(project)" class="w-full inline-flex items-center justify-center gap-2 rounded-full bg-blue-500/80 text-white px-4 py-2.5 text-sm font-medium font-geist hover:bg-blue-500 transition-colors duration-300">
                      عرض التفاصيل والصور
                    </button>
                  </div>
                </div>
              </div>
            }
          } @else {
            <p class="text-center text-slate-400 col-span-full">الرجاء اختيار مطور لعرض المشاريع.</p>
          }
        </div>
      </div>
    </section>

    <!-- Project Details Modal -->
    @if (selectedProject(); as project) {
      <div (click)="closeModal()" class="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4" style="animation: fadeSlideIn 0.3s ease-out both;">
        <div (click)="$event.stopPropagation()" class="bg-slate-900 ring-1 ring-white/10 rounded-3xl w-full max-w-5xl max-h-[90vh] flex flex-col md:flex-row overflow-hidden">
          
          <!-- Image Gallery -->
          <div class="w-full md:w-3/5 relative bg-black">
            <img [src]="project.images[currentImageIndex()]" [alt]="project.name + ' ' + (currentImageIndex() + 1)" class="w-full h-64 md:h-full object-contain transition-opacity duration-300">
            @if(project.images.length > 1) {
              <button (click)="prevImage(project.images.length)" class="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 text-white rounded-full w-10 h-10 flex items-center justify-center hover:bg-black/80 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-6 h-6 transform scale-x-[-1]"><path d="m9 18 6-6-6-6"/></svg>
              </button>
              <button (click)="nextImage(project.images.length)" class="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 text-white rounded-full w-10 h-10 flex items-center justify-center hover:bg-black/80 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-6 h-6"><path d="m9 18 6-6-6-6"/></svg>
              </button>
              <div class="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                @for(img of project.images; track $index) {
                    <div class="w-2 h-2 rounded-full cursor-pointer" (click)="setCurrentImageIndex($index)" [class]="currentImageIndex() === $index ? 'bg-white' : 'bg-white/50'"></div>
                }
              </div>
            }
          </div>
          
          <!-- Project Details -->
          <div class="w-full md:w-2/5 p-6 md:p-8 flex flex-col overflow-y-auto">
            <h3 class="text-2xl md:text-3xl font-bold tracking-tight font-geist text-white">{{ project.name }}</h3>
            <p class="text-sm text-slate-400 font-geist mt-1">{{ project.location }}</p>
            @if (project.price) {
                <p class="text-2xl font-bold font-geist text-blue-400 mt-4">{{ project.price }}</p>
            }
            <p class="mt-4 text-base text-slate-300 font-geist flex-1">{{ project.description }}</p>
            <div class="mt-6 pt-4 border-t border-white/10 space-y-3">
                <h4 class="text-md font-bold text-white/90 font-geist">أبرز المزايا:</h4>
                <ul class="text-sm text-slate-300 font-geist space-y-2">
                    @for(feature of project.features; track feature) {
                        <li class="flex items-start gap-3">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4 text-blue-400 shrink-0 mt-1"><path d="M20 6 9 17l-5-5"></path></svg>
                            <span>{{ feature }}</span>
                        </li>
                    }
                </ul>
            </div>
             <a href="#cta" (click)="closeModal()" class="mt-8 w-full inline-flex items-center justify-center gap-2 rounded-full bg-blue-500 text-white px-4 py-3 text-base font-medium font-geist hover:bg-blue-600 transition-colors duration-300">
              طلب المزيد من المعلومات
            </a>
          </div>
          
          <!-- Close Button -->
          <button (click)="closeModal()" class="absolute top-4 right-4 bg-black/50 text-white rounded-full w-8 h-8 flex items-center justify-center hover:bg-black/80 transition-colors z-10">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
        </div>
      </div>
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectsComponent {
  dataService = inject(DataService);
  developers = this.dataService.developers;
  
  selectedDeveloperId = signal<string>(this.developers()[0]?.id || '');
  selectedProject = signal<Project | null>(null);
  currentImageIndex = signal(0);
  // FIX: Replaced constructor injection with `inject()` to align with best practices and resolve compilation error.
  isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  constructor() {
    effect(() => {
        if (!this.isBrowser) return;
        if (this.selectedProject()) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    });
  }

  selectedDeveloperProjects = computed(() => {
    const selectedId = this.selectedDeveloperId();
    if (!selectedId) return [];
    return this.developers().find(d => d.id === selectedId)?.projects || [];
  });

  selectDeveloper(id: string): void {
    this.selectedDeveloperId.set(id);
  }
  
  openModal(project: Project): void {
    this.selectedProject.set(project);
    this.currentImageIndex.set(0);
  }

  closeModal(): void {
    this.selectedProject.set(null);
  }

  nextImage(imageCount: number): void {
    this.currentImageIndex.update(i => (i + 1) % imageCount);
  }

  prevImage(imageCount: number): void {
    this.currentImageIndex.update(i => (i - 1 + imageCount) % imageCount);
  }

  setCurrentImageIndex(index: number): void {
    this.currentImageIndex.set(index);
  }
}
