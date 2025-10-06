import { Component, ChangeDetectionStrategy, AfterViewInit, PLATFORM_ID, Inject, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

import { HeaderComponent } from './components/header/header.component';
import { HeroComponent } from './components/hero/hero.component';
import { TrustedByComponent } from './components/trusted-by/trusted-by.component';
import { WhyUsComponent } from './components/why-us/why-us.component';
import { ShowcaseComponent } from './components/showcase/showcase.component';
import { ProjectsComponent } from './components/projects/projects.component';
import { InvestmentPlansComponent } from './components/investment-plans/investment-plans.component';
import { CtaComponent } from './components/cta/cta.component';
import { FooterComponent } from './components/footer/footer.component';

declare var particlesJS: any;

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    HeaderComponent,
    HeroComponent,
    TrustedByComponent,
    WhyUsComponent,
    ShowcaseComponent,
    ProjectsComponent,
    InvestmentPlansComponent,
    CtaComponent,
    FooterComponent
  ]
})
export class AppComponent implements AfterViewInit {
  isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  ngAfterViewInit(): void {
    if (this.isBrowser) {
      this.initParticles();
      // Re-initialize scroll animations after components are rendered
      setTimeout(() => (window as any).initInViewAnimations(), 0);
    }
  }

  private initParticles(): void {
    particlesJS('particles-js', {
      "particles": {
        "number": {
          "value": 60,
          "density": {
            "enable": true,
            "value_area": 800
          }
        },
        "color": {
          "value": "#ffffff"
        },
        "shape": {
          "type": "circle"
        },
        "opacity": {
          "value": 0.3,
          "random": true,
          "anim": {
            "enable": false,
          }
        },
        "size": {
          "value": 2,
          "random": true,
          "anim": {
            "enable": false,
          }
        },
        "line_linked": {
          "enable": true,
          "distance": 150,
          "color": "#ffffff",
          "opacity": 0.15,
          "width": 1
        },
        "move": {
          "enable": true,
          "speed": 1,
          "direction": "none",
          "random": false,
          "straight": false,
          "out_mode": "out",
          "bounce": false,
        }
      },
      "interactivity": {
        "detect_on": "canvas",
        "events": {
          "onhover": {
            "enable": true,
            "mode": "repulse"
          },
          "onclick": {
            "enable": false,
          },
          "resize": true
        },
        "modes": {
          "repulse": {
            "distance": 100,
            "duration": 0.4
          }
        }
      },
      "retina_detect": true
    });
  }
}
