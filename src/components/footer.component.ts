
import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="w-full max-w-7xl mx-auto mt-12 mb-12 border border-white/5 rounded-3xl bg-neutral-950 overflow-hidden relative">
      
      <!-- Giant Heading -->
      <div class="flex items-center justify-center border-b border-white/5 py-16 md:py-24">
        <h1 class="text-[13vw] leading-[0.8] font-bold text-white/10 tracking-tighter select-none whitespace-nowrap font-manrope">
          start building
        </h1>
      </div>

      <div class="px-8 py-16 relative z-10">
        <div class="flex flex-col lg:flex-row justify-between gap-16">
          
          <!-- CTA -->
          <div class="lg:w-1/2 max-w-xl">
             <h2 class="text-4xl md:text-5xl font-medium tracking-tight mb-6 leading-[1.1]">
               <span class="text-neutral-500">Ready to deploy</span>
               <span class="text-white block">intelligent agents?</span>
             </h2>
             <p class="text-neutral-400 text-lg mb-8">Orchestrate your business logic with self-healing workflows and autonomous systems.</p>
             <div class="flex flex-wrap gap-4">
               <button class="bg-white text-black px-6 py-3.5 rounded-full font-medium text-sm hover:bg-neutral-200 transition-colors flex items-center gap-2">
                  <span>Start automating</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14m-7-7l7 7l-7 7"/></svg>
               </button>
               <button class="bg-neutral-900 border border-white/10 text-white px-6 py-3.5 rounded-full font-medium text-sm hover:border-white/20 transition-colors">
                  Contact Sales
               </button>
             </div>
          </div>

          <!-- Links -->
          <div class="flex gap-16 lg:gap-24 flex-wrap">
             <div>
                <h3 class="text-white font-semibold mb-4 text-sm">Platform</h3>
                <div class="flex flex-col gap-3">
                   <a href="#" class="text-sm text-neutral-400 hover:text-white transition-colors">Agents</a>
                   <a href="#" class="text-sm text-neutral-400 hover:text-white transition-colors">Workflows</a>
                   <a href="#" class="text-sm text-neutral-400 hover:text-white transition-colors">Observability</a>
                   <a href="#" class="text-sm text-neutral-400 hover:text-white transition-colors">Security</a>
                </div>
             </div>
             <div>
                <h3 class="text-white font-semibold mb-4 text-sm">Resources</h3>
                <div class="flex flex-col gap-3">
                   <a href="#" class="text-sm text-neutral-400 hover:text-white transition-colors">Documentation</a>
                   <a href="#" class="text-sm text-neutral-400 hover:text-white transition-colors">API Reference</a>
                   <a href="#" class="text-sm text-neutral-400 hover:text-white transition-colors">Community</a>
                   <a href="#" class="text-sm text-neutral-400 hover:text-white transition-colors">Blog</a>
                </div>
             </div>
          </div>
        </div>

        <!-- Bottom Bar -->
        <div class="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-xs text-neutral-500 font-medium gap-6">
           <div class="flex items-center gap-4">
              <div class="flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-900 border border-white/5">
                 <span class="relative flex h-2 w-2">
                   <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                   <span class="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                 </span>
                 <span class="text-neutral-300">All systems operational</span>
              </div>
           </div>
           
           <div class="flex gap-6">
              <a href="#" class="hover:text-white transition-colors">Privacy</a>
              <a href="#" class="hover:text-white transition-colors">Terms</a>
              <a href="#" class="hover:text-white transition-colors">Twitter</a>
              <a href="#" class="hover:text-white transition-colors">GitHub</a>
           </div>
           
           <div>© 2025 Neural Inc.</div>
        </div>
      </div>
      
      <!-- Footer Ambient Glow -->
      <div class="absolute bottom-0 left-1/2 -translate-x-1/2 w-[40rem] h-[20rem] bg-indigo-500/10 blur-[100px] pointer-events-none rounded-full"></div>
    </footer>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FooterComponent {}
