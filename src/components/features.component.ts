
import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-features',
  standalone: true,
  template: `
    <section class="w-full max-w-7xl mx-auto px-6 py-24">
      
      <!-- Section Header -->
      <div class="flex flex-col lg:flex-row justify-between gap-12 mb-20">
        <div class="max-w-2xl">
          <h2 class="text-5xl md:text-6xl font-bold text-white tracking-tight leading-[1.1]">Our AI Capabilities</h2>
        </div>
        <div class="max-w-md">
          <p class="text-lg text-neutral-400 font-light leading-relaxed">
            Discover the cutting-edge capabilities of our AI solutions designed to transform your business operations.
          </p>
        </div>
      </div>

      <!-- Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        
        <!-- Card 1: Predictive -->
        <div class="group glass-card rounded-2xl p-2 h-[540px] flex flex-col relative overflow-hidden transition-all duration-500 hover:border-white/20">
          <div class="flex-1 bg-gradient-to-br from-black/20 to-transparent rounded-xl mb-4 relative overflow-hidden">
             <!-- Chart SVG -->
             <svg class="absolute inset-0 w-full h-full" viewBox="0 0 500 260" preserveAspectRatio="none">
               <g stroke="#333" stroke-width="0.5" opacity="0.3">
                  <path d="M0 40 H500 M0 80 H500 M0 120 H500 M0 160 H500 M0 200 H500 M0 240 H500"/>
               </g>
               <!-- Chart Line -->
               <path d="M0,180 C80,165 150,130 220,125 C290,120 340,130 390,148 C440,160 470,182 500,188" 
                     fill="none" stroke="#818cf8" stroke-width="3" class="animate-draw-line" />
               <!-- Fill -->
               <path d="M0,180 C80,165 150,130 220,125 C290,120 340,130 390,148 C440,160 470,182 500,188 L500,260 L0,260 Z" 
                     fill="#818cf8" fill-opacity="0.1" />
                
                <circle cx="220" cy="125" r="4" fill="white" class="animate-pulse" />
             </svg>
             <!-- Overlay badges -->
             <div class="absolute top-4 left-4 px-3 py-1.5 bg-black/70 border border-white/10 rounded-full text-xs text-white backdrop-blur-sm flex items-center gap-2">
                <span class="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse"></span>
                <span>Risk: 42%</span>
             </div>
          </div>
          <div class="p-4 z-10">
            <h3 class="text-2xl font-semibold text-white mb-2">Predictive Intelligence</h3>
            <p class="text-sm text-neutral-400 font-light leading-relaxed">Proprietary transformer models forecast market outcomes with unprecedented temporal accuracy.</p>
          </div>
        </div>

        <!-- Card 2: Autonomous Agents -->
        <div class="group glass-card rounded-2xl p-2 h-[540px] flex flex-col relative overflow-hidden transition-all duration-500 hover:border-white/20">
          <div class="flex-1 bg-neutral-950/40 rounded-lg p-6 overflow-hidden relative flex flex-col items-center justify-center">
             
             <!-- Step 1 -->
             <div class="w-full flex items-center gap-3 p-3 rounded-xl border border-white/10 bg-black/20 z-10">
                <div class="w-10 h-10 rounded-lg bg-neutral-800 flex items-center justify-center border border-white/5">
                   <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2v4"/><path d="m16.2 7.8 2.9-2.9"/><path d="M18 12h4"/><path d="m16.2 16.2 2.9 2.9"/><path d="M12 18v4"/><path d="m7.8 16.2-2.9 2.9"/><path d="M2 12h4"/><path d="m7.8 7.8-2.9-2.9"/><circle cx="12" cy="12" r="3"/></svg>
                </div>
                <div>
                   <div class="text-[10px] uppercase text-white/40 tracking-wider">Step 1</div>
                   <div class="font-medium text-white">Ingest Signal</div>
                </div>
             </div>

             <!-- Connector -->
             <div class="h-8 w-px bg-white/10 my-1"></div>

             <!-- Step 2 -->
             <div class="w-full flex items-center gap-3 p-3 rounded-xl border border-indigo-500/30 bg-indigo-900/10 z-10 relative">
                <div class="absolute inset-0 bg-indigo-500/5 animate-pulse rounded-xl"></div>
                <div class="w-10 h-10 rounded-lg bg-indigo-600/20 flex items-center justify-center border border-indigo-500/30 text-indigo-300">
                   <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>
                </div>
                <div>
                   <div class="text-[10px] uppercase text-indigo-300/70 tracking-wider">Neural Core</div>
                   <div class="font-medium text-white">Chain of Thought</div>
                </div>
             </div>

             <!-- Connector -->
             <div class="h-8 w-px bg-white/10 my-1"></div>

             <!-- Step 3 -->
             <div class="w-full flex items-center gap-3 p-3 rounded-xl border border-white/10 bg-black/20 z-10">
                <div class="w-10 h-10 rounded-lg bg-neutral-800 flex items-center justify-center border border-white/5">
                   <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
                </div>
                <div>
                   <div class="text-[10px] uppercase text-white/40 tracking-wider">Step 3</div>
                   <div class="font-medium text-white">Auto-Remediate</div>
                </div>
             </div>

          </div>
          <div class="p-4 z-10">
            <h3 class="text-2xl font-semibold text-white mb-2">Autonomous Orchestration</h3>
            <p class="text-sm text-neutral-400 font-light leading-relaxed">Self-correcting workflows that plan, execute, and verify logic chains across your entire stack.</p>
          </div>
        </div>

        <!-- Card 3: Semantic -->
        <div class="group glass-card rounded-2xl p-2 h-[540px] flex flex-col relative overflow-hidden transition-all duration-500 hover:border-white/20">
           <div class="flex-1 bg-neutral-950/40 rounded-lg p-4 relative overflow-hidden flex flex-col justify-center">
              <div class="grid grid-cols-3 gap-2">
                 <!-- Abstract Blocks -->
                 <div class="aspect-[3/2] rounded-lg bg-white/5 border border-white/5"></div>
                 <div class="aspect-[3/2] rounded-lg bg-white/5 border border-white/5 flex flex-col p-2 gap-1 justify-center">
                    <div class="h-1 w-4 bg-neutral-600 rounded-full"></div>
                    <div class="h-1 w-full bg-neutral-700 rounded-full"></div>
                 </div>
                 <div class="aspect-[3/2] rounded-lg bg-white/5 border border-white/5"></div>
                 
                 <div class="aspect-[3/2] rounded-lg bg-white/5 border border-white/5"></div>
                 <div class="aspect-[3/2] rounded-lg bg-white/10 border border-white/20 flex flex-col p-2 gap-1 justify-center relative shadow-[0_0_15px_rgba(255,255,255,0.1)]">
                    <div class="h-1 w-3 bg-neutral-400 rounded-full"></div>
                    <div class="h-1 w-full bg-neutral-600 rounded-full"></div>
                    <!-- Cursor -->
                    <div class="absolute -right-2 top-1/2 w-4 h-4 bg-white rounded-full flex items-center justify-center shadow-lg">
                       <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
                    </div>
                 </div>
                 <div class="aspect-[3/2] rounded-lg bg-white/5 border border-white/5"></div>
                 
                 <div class="aspect-[3/2] rounded-lg bg-white/5 border border-white/5"></div>
                 <div class="aspect-[3/2] rounded-lg bg-white/5 border border-white/5"></div>
                 <div class="aspect-[3/2] rounded-lg bg-white/5 border border-white/5"></div>
              </div>
           </div>
           <div class="p-4 z-10">
            <h3 class="text-2xl font-semibold text-white mb-2">Semantic Intelligence</h3>
            <p class="text-sm text-neutral-400 font-light leading-relaxed">Context-aware natural language understanding that detects nuance and intent.</p>
          </div>
        </div>

      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FeaturesComponent {}
