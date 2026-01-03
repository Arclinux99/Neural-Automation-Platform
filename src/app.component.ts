
import { Component, ChangeDetectionStrategy } from '@angular/core';
import { HeroComponent } from './components/hero.component';
import { FeaturesComponent } from './components/features.component';
import { IntegrationsComponent } from './components/integrations.component';
import { TestimonialsComponent } from './components/testimonials.component';
import { FooterComponent } from './components/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    HeroComponent,
    FeaturesComponent,
    IntegrationsComponent,
    TestimonialsComponent,
    FooterComponent
  ],
  template: `
    <div class="min-h-screen bg-black text-neutral-300 overflow-x-hidden selection:bg-indigo-900 selection:text-white">
      <!-- Ambient Background Glows -->
      <div class="fixed top-0 left-1/2 -translate-x-1/2 w-[80rem] h-[50rem] bg-indigo-900/20 rounded-full blur-[120px] pointer-events-none z-0"></div>
      <div class="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[40rem] bg-violet-500/10 rounded-full blur-[100px] pointer-events-none z-0"></div>
      
      <!-- Navbar -->
      <nav class="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-auto">
        <div class="glass-card rounded-full p-1.5 pl-2 pr-2 flex items-center gap-1">
          <!-- Logo -->
          <div class="flex text-white bg-gradient-to-br from-white/10 to-white/5 w-9 h-9 border-white/10 border rounded-full items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z" opacity="0.5"/>
              <path d="M12 6a6 6 0 1 0 6 6 6 6 0 0 0-6-6zm0 10a4 4 0 1 1 4-4 4 4 0 0 1-4 4z"/>
            </svg>
          </div>

          <!-- Links -->
          <div class="hidden md:flex items-center px-4 gap-6">
            <a href="#" class="text-sm font-medium text-white hover:text-neutral-200 transition-colors">Agents</a>
            <a href="#" class="text-sm font-medium text-neutral-400 hover:text-white transition-colors">Workflows</a>
            <a href="#" class="text-sm font-medium text-neutral-400 hover:text-white transition-colors">Observability</a>
            <a href="#" class="text-sm font-medium text-neutral-400 hover:text-white transition-colors">Enterprise</a>
          </div>

          <!-- CTA -->
          <button class="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full px-4 py-2 transition-all group">
            <span class="text-sm font-medium text-white">Deploy Agent</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="group-hover:translate-x-0.5 transition-transform">
              <path d="M5 12h14m-7-7l7 7l-7 7"/>
            </svg>
          </button>
        </div>
      </nav>

      <main class="relative z-10 flex flex-col items-center w-full">
        <app-hero />
        <app-features />
        <app-integrations />
        <app-testimonials />
        <app-footer />
      </main>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AppComponent {}
