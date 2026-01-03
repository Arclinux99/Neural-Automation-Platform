
import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-integrations',
  standalone: true,
  template: `
    <section class="w-full max-w-7xl mx-auto px-6 py-24 border border-white/5 rounded-3xl bg-neutral-950/50 relative overflow-hidden">
      
      <!-- BG Text -->
      <div class="absolute top-24 left-1/2 -translate-x-1/2 pointer-events-none select-none text-center w-full z-0 opacity-10">
         <span class="text-[12rem] font-bold text-white tracking-tighter leading-none">Integrations</span>
      </div>

      <div class="relative z-10 flex flex-col lg:flex-row gap-12 justify-between mb-24">
        <h2 class="text-5xl md:text-6xl font-semibold text-white tracking-tight leading-tight max-w-2xl">Connect Effortlessly</h2>
        <p class="text-lg font-light text-neutral-400 max-w-md leading-relaxed">Our AI solutions are designed to integrate smoothly with your current technology stack.</p>
      </div>

      <!-- Flow Animation Container -->
      <div class="relative w-full max-w-5xl mx-auto flex flex-col items-center z-10">
        
        <!-- Top Pill -->
        <div class="relative z-20 mb-20">
          <div class="px-8 py-3 rounded-full bg-[#0F0F0F] border border-white/10 shadow-xl flex items-center justify-center relative">
            <span class="text-neutral-300 font-medium text-sm tracking-wide">Fueled by</span>
            <!-- Ports -->
            <div class="absolute -bottom-1.5 left-1/2 -translate-x-1/2 flex gap-4 pointer-events-none">
              <div class="w-1 h-1 rounded-full bg-neutral-500 shadow-[0_0_5px_rgba(255,255,255,0.2)]"></div>
              <div class="w-1 h-1 rounded-full bg-neutral-500 shadow-[0_0_5px_rgba(255,255,255,0.2)]"></div>
              <div class="w-1 h-1 rounded-full bg-neutral-500 shadow-[0_0_5px_rgba(255,255,255,0.2)]"></div>
            </div>
          </div>
        </div>

        <!-- SVG Flow Lines -->
        <svg class="absolute top-[48px] left-0 w-full h-[120px] z-0 pointer-events-none overflow-visible hidden md:block" viewBox="0 0 1000 120" preserveAspectRatio="none">
           <defs>
              <linearGradient id="grad1" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#a855f7" stop-opacity="0"/><stop offset="50%" stop-color="#a855f7"/><stop offset="100%" stop-color="#a855f7" stop-opacity="0"/></linearGradient>
              <linearGradient id="grad2" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#f59e0b" stop-opacity="0"/><stop offset="50%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#f59e0b" stop-opacity="0"/></linearGradient>
              <linearGradient id="grad3" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#ec4899" stop-opacity="0"/><stop offset="50%" stop-color="#ec4899"/><stop offset="100%" stop-color="#ec4899" stop-opacity="0"/></linearGradient>
           </defs>
           <!-- Static Paths -->
           <path d="M 500 0 C 500 60, 150 60, 150 120" fill="none" stroke="rgba(255,255,255,0.05)" stroke-width="1" />
           <path d="M 500 0 L 500 120" fill="none" stroke="rgba(255,255,255,0.05)" stroke-width="1" />
           <path d="M 500 0 C 500 60, 850 60, 850 120" fill="none" stroke="rgba(255,255,255,0.05)" stroke-width="1" />
           
           <!-- Animated Paths -->
           <path d="M 500 0 C 500 60, 150 60, 150 120" fill="none" stroke="url(#grad1)" stroke-width="2" class="animate-flow-line" />
           <path d="M 500 0 L 500 120" fill="none" stroke="url(#grad2)" stroke-width="2" class="animate-flow-line" style="animation-delay: 1s;" />
           <path d="M 500 0 C 500 60, 850 60, 850 120" fill="none" stroke="url(#grad3)" stroke-width="2" class="animate-flow-line" style="animation-delay: 2s;" />
        </svg>

        <!-- Cards -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 w-full z-10">
          
          <!-- Card 1 -->
          <div class="glass-card rounded-2xl p-6 relative group hover:bg-neutral-900/80 transition-all duration-300">
             <div class="absolute -top-px left-1/2 -translate-x-1/2 w-1/2 h-px bg-purple-500/50 opacity-50 group-hover:opacity-100 transition-opacity"></div>
             <div class="flex items-center gap-4 mb-6">
                <div class="w-12 h-12 rounded-xl bg-[#1a1a1a] border border-white/10 flex items-center justify-center">
                   <span class="font-bold text-xl text-white">Fi</span>
                </div>
                <h3 class="text-lg font-medium text-white">Figma</h3>
             </div>
             <p class="text-neutral-500 text-sm leading-relaxed">Sync design tokens and assets directly into your production codebase.</p>
          </div>

          <!-- Card 2 -->
          <div class="glass-card rounded-2xl p-6 relative group hover:bg-neutral-900/80 transition-all duration-300">
             <div class="absolute -top-px left-1/2 -translate-x-1/2 w-1/2 h-px bg-orange-500/50 opacity-50 group-hover:opacity-100 transition-opacity"></div>
             <div class="flex items-center gap-4 mb-6">
                <div class="w-12 h-12 rounded-xl bg-[#1a1a1a] border border-white/10 flex items-center justify-center">
                   <span class="font-bold text-xl text-white">Dr</span>
                </div>
                <h3 class="text-lg font-medium text-white">Dribbble</h3>
             </div>
             <p class="text-neutral-500 text-sm leading-relaxed">Automatically update your portfolio when new projects ship.</p>
          </div>

          <!-- Card 3 -->
          <div class="glass-card rounded-2xl p-6 relative group hover:bg-neutral-900/80 transition-all duration-300">
             <div class="absolute -top-px left-1/2 -translate-x-1/2 w-1/2 h-px bg-pink-500/50 opacity-50 group-hover:opacity-100 transition-opacity"></div>
             <div class="flex items-center gap-4 mb-6">
                <div class="w-12 h-12 rounded-xl bg-[#1a1a1a] border border-white/10 flex items-center justify-center">
                   <span class="font-bold text-xl text-white">No</span>
                </div>
                <h3 class="text-lg font-medium text-white">Notion</h3>
             </div>
             <p class="text-neutral-500 text-sm leading-relaxed">Bidirectional sync for documentation and project specs.</p>
          </div>

        </div>
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class IntegrationsComponent {}
