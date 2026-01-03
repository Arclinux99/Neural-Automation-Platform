
import { Component, ChangeDetectionStrategy, signal, inject, DestroyRef } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="relative min-h-[900px] w-full flex flex-col items-center justify-center pt-32 pb-20 px-4 overflow-hidden">
      
      <!-- Badge -->
      <div class="flex gap-2 glass-card bg-indigo-950/20 border-indigo-500/20 rounded-full mt-8 py-1.5 px-4 items-center animate-fade-in-up">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-indigo-400">
          <rect width="16" height="16" x="4" y="4" rx="2"/><rect width="8" height="8" x="8" y="8" rx="1"/><path d="M12 20v2m0-20v2m5 16v2m0-20v2M2 12h2m-2 5h2M2 7h2m16 5h2m-2 5h2M20 7h2M7 20v2M7 2v2"/>
        </svg>
        <span class="text-sm font-medium text-indigo-100">Self-Healing Workflows</span>
      </div>

      <!-- Headline -->
      <h1 class="mt-10 text-center text-[15vw] md:text-[9rem] font-semibold tracking-[-0.05em] leading-[0.8] z-20 relative select-none">
        <span class="block text-gradient glow-text">NEURAL</span>
        <span class="block mt-2 text-white/50">AUTOMATION</span>
      </h1>

      <!-- Description -->
      <p class="mt-8 text-lg md:text-xl text-neutral-400 text-center max-w-2xl leading-relaxed font-normal z-20">
        Orchestrate autonomous agents that plan, execute, and optimize business
        processes in real-time. Replace manual toil with intelligent logic.
      </p>

      <!-- CTA Button with Border Beam -->
      <div class="mt-10 z-20">
        <button class="relative group flex items-center gap-4 px-8 py-3 rounded-full bg-neutral-900 border border-white/10 overflow-hidden hover:scale-105 transition-transform duration-300">
           <!-- Animated Border Beam -->
           <div class="absolute inset-0 rounded-full">
            <div class="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,transparent_0_340deg,white_360deg)] animate-beam-spin opacity-40 group-hover:opacity-100 transition-opacity" style="padding: 1px; -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0); -webkit-mask-composite: xor; mask-composite: exclude;"></div>
          </div>
          
          <!-- Inner content -->
          <div class="relative flex items-center gap-3">
             <div class="flex h-8 w-8 items-center justify-center rounded-full bg-[#5E5CE6] text-white shadow-[0_0_15px_rgba(94,92,230,0.5)]">
               <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
             </div>
             <span class="text-lg font-medium text-white">Start Automating</span>
          </div>
        </button>
      </div>

      <!-- FLOATING CARDS (Hidden on mobile, visible on lg) -->
      
      <!-- Top Left: Trigger Source -->
      <div class="hidden lg:block glass-card w-72 rounded-2xl p-4 absolute top-[15%] left-[5%] xl:left-[10%] animate-float-1">
        <div class="flex mb-4 items-center justify-between">
          <span class="text-xs font-medium text-neutral-400">Trigger Source</span>
          <div class="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.8)]"></div>
        </div>
        <div class="w-full bg-neutral-900/50 border border-indigo-500/30 rounded-lg p-2.5 flex items-center justify-between mb-3">
          <div class="flex items-center gap-2.5">
             <svg class="text-indigo-400" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 16.98h-5.99c-1.1 0-1.95.94-2.48 1.9A4 4 0 0 1 2 17c.01-.7.2-1.4.57-2"/><path d="m6 17 3.13-5.78c.53-.97.1-2.18-.5-3.1a4 4 0 1 1 6.89-4.06"/><path d="m12 6 3.13 5.73C15.66 12.7 16.9 13 18 13a4 4 0 0 1 0 8"/></svg>
            <span class="text-sm text-white font-medium">Webhook Event</span>
          </div>
          <span class="text-xs font-mono text-neutral-500">POST</span>
        </div>
        <div class="space-y-1">
          <div class="flex items-center gap-3 p-2 rounded-lg opacity-60">
             <svg class="text-neutral-400" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/></svg>
            <span class="text-sm font-medium">New Email</span>
          </div>
           <div class="flex items-center gap-3 p-2 rounded-lg opacity-60">
             <svg class="text-neutral-400" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            <span class="text-sm font-medium">Scheduled</span>
          </div>
        </div>
      </div>

      <!-- Top Right: AI Models -->
      <div class="hidden lg:block absolute right-[5%] xl:right-[10%] top-[20%] w-64 glass-card rounded-2xl p-1.5 space-y-1 animate-float-2">
        <div class="group flex items-center gap-3 p-3 rounded-xl border border-white/5 bg-neutral-900/40 hover:border-violet-500/30 transition-all cursor-pointer">
          <div class="w-8 h-8 rounded-lg bg-neutral-800 flex items-center justify-center border border-white/5 text-violet-400">
             <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588 4 4 0 1 0 12 18Z"/><path d="M12 13h4"/><path d="M12 8h8"/></svg>
          </div>
          <div class="flex flex-col">
            <span class="text-sm font-medium">Analyze Sentiment</span>
            <span class="text-[10px] text-neutral-500">LLM-v4-Turbo</span>
          </div>
        </div>
        <div class="group flex items-center gap-3 p-3 rounded-xl border border-white/5 bg-neutral-900/40 hover:border-pink-500/30 transition-all cursor-pointer">
          <div class="w-8 h-8 rounded-lg bg-neutral-800 flex items-center justify-center border border-white/5 text-pink-400">
             <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/></svg>
          </div>
          <div class="flex flex-col">
            <span class="text-sm font-medium">Extract Data</span>
            <span class="text-[10px] text-neutral-500">Vision Model</span>
          </div>
        </div>
      </div>

      <!-- Bottom Left: Workflow Logic -->
      <div class="hidden lg:block glass-card w-72 rounded-2xl p-5 absolute bottom-[5%] left-[8%] animate-float-3">
         <div class="flex items-center gap-3 p-3 rounded-xl border border-white/10 bg-neutral-900 shadow-sm mb-3">
           <svg class="text-neutral-400" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="8" x="2" y="2" rx="2" ry="2"/><rect width="20" height="8" x="2" y="14" rx="2" ry="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/></svg>
           <span class="text-sm font-medium">Conditional Route</span>
         </div>
         <div class="pl-4 relative">
            <div class="absolute left-[29px] top-0 bottom-0 w-px bg-white/10"></div>
            <div class="relative flex items-center mb-3">
               <div class="w-4 h-6 border-b border-l border-white/10 rounded-bl-xl absolute -left-[3px] -top-3"></div>
               <div class="ml-6 w-full">
                  <div class="text-[10px] uppercase font-bold text-indigo-500/80 mb-1 tracking-wider">If High Priority</div>
                  <div class="flex items-center justify-between p-2.5 rounded-lg border border-indigo-500/30 bg-indigo-950/20">
                     <div class="flex items-center gap-2">
                        <svg class="text-indigo-400" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>
                        <span class="text-sm font-medium text-indigo-100">Slack Alert</span>
                     </div>
                  </div>
               </div>
            </div>
            <div class="relative flex items-center">
               <div class="w-4 h-6 border-b border-l border-white/10 rounded-bl-xl absolute -left-[3px] -top-3"></div>
               <div class="ml-6 w-full">
                  <div class="flex items-center gap-2 p-2 rounded-lg border border-white/5 bg-neutral-900/50 opacity-60">
                     <span class="text-sm font-medium">Add step</span>
                  </div>
               </div>
            </div>
         </div>
      </div>

      <!-- Bottom Right: Live Log -->
      <div class="hidden lg:block absolute right-[8%] bottom-[8%] w-80 glass-card rounded-2xl p-5 animate-float-4">
        <div class="flex items-center justify-between mb-4">
          <div class="flex items-center gap-2">
            <svg class="text-neutral-400" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/></svg>
            <span class="text-xs font-medium text-neutral-300">Live Execution</span>
          </div>
          <div class="flex items-center gap-1.5">
            <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span class="text-xs font-mono text-emerald-500">RUNNING</span>
          </div>
        </div>
        <div class="space-y-2 font-mono text-[10px] max-h-32 overflow-hidden relative">
          <div class="absolute bottom-0 left-0 w-full h-12 bg-gradient-to-t from-black/80 to-transparent pointer-events-none z-10"></div>
          
          @for (log of logs(); track $index) {
             <div class="flex gap-2 animate-fade-in">
              <span class="text-neutral-600">{{log.time}}</span>
              <span [class]="log.color">{{log.type}}</span>
              <span class="text-neutral-300 truncate">{{log.message}}</span>
            </div>
          }
        </div>
        <div class="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-xs text-neutral-500">
           <span>Latency: <span class="text-neutral-300">240ms</span></span>
           <span>Cost: <span class="text-neutral-300">$0.002</span></span>
        </div>
      </div>

    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    .animate-fade-in { animation: fadeIn 0.3s ease-out; }
    @keyframes fadeIn { from { opacity: 0; transform: translateY(5px); } to { opacity: 1; transform: translateY(0); } }
  `]
})
export class HeroComponent {
  logs = signal([
    { time: '10:42:01', type: 'info', message: 'Trigger received: webhook_01', color: 'text-blue-400' },
    { time: '10:42:02', type: 'processing', message: 'Analyzing payload...', color: 'text-purple-400' },
    { time: '10:42:03', type: 'decision', message: 'Priority > 0.8: True', color: 'text-yellow-400' },
    { time: '10:42:04', type: 'success', message: 'Action executed: Slack Alert', color: 'text-emerald-400' },
  ]);

  constructor() {
     const destroyRef = inject(DestroyRef);
     const interval = setInterval(() => {
        const newLog = { 
           time: new Date().toLocaleTimeString('en-US', {hour12: false, hour: '2-digit', minute:'2-digit', second:'2-digit'}), 
           type: 'check', 
           message: 'Health check passed', 
           color: 'text-neutral-500' 
        };
        this.logs.update(logs => [...logs.slice(1), newLog]);
     }, 3000);
     
     destroyRef.onDestroy(() => clearInterval(interval));
  }
}
