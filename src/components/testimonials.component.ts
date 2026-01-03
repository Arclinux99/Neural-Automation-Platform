
import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-testimonials',
  standalone: true,
  template: `
    <section class="w-full max-w-7xl mx-auto px-6 py-24 border border-white/5 rounded-3xl bg-neutral-950 mt-12 overflow-hidden relative">
      
      <!-- Mask -->
      <div class="absolute inset-0 z-20 pointer-events-none mask-fade-edges"></div>

      <!-- Header -->
      <div class="flex flex-col lg:flex-row justify-between gap-12 mb-20 relative z-10">
        <div class="max-w-2xl">
          <h2 class="text-5xl md:text-6xl font-bold text-white tracking-tight leading-[1.1]">Trusted by Visionaries</h2>
        </div>
        <div class="max-w-md">
           <p class="text-lg text-neutral-400 font-light leading-relaxed">See how forward-thinking enterprises are achieving autonomy with our neural infrastructure.</p>
        </div>
      </div>

      <!-- Marquee Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 h-[700px] overflow-hidden relative z-0">
        
        <!-- Column 1: Up -->
        <div class="relative w-full h-full">
           <div class="animate-marquee-up flex flex-col gap-6">
              <!-- Content duplicated for loop -->
              @for (i of [1,2,3,1,2,3]; track $index) {
                <div class="glass-card p-8 rounded-2xl bg-gradient-to-br from-white/5 to-transparent">
                  <p class="text-neutral-300 text-lg font-light leading-relaxed mb-6">"The self-healing capabilities have completely eliminated our midnight paging alerts. Autonomous patching is real."</p>
                  <div class="border-t border-white/10 pt-4">
                    <h4 class="text-white font-semibold">Sarah Chen</h4>
                    <p class="text-sm text-neutral-500">CTO, Nexus Systems</p>
                  </div>
                </div>
                <div class="glass-card p-8 rounded-2xl bg-gradient-to-br from-white/5 to-transparent">
                  <p class="text-neutral-300 text-lg font-light leading-relaxed mb-6">"We deployed three custom agents to handle our inbound leads. Conversion rates jumped 40%."</p>
                  <div class="border-t border-white/10 pt-4">
                    <h4 class="text-white font-semibold">Marcus Thorne</h4>
                    <p class="text-sm text-neutral-500">VP Growth, Apex Digital</p>
                  </div>
                </div>
              }
           </div>
        </div>

        <!-- Column 2: Down -->
        <div class="relative w-full h-full hidden md:block">
           <div class="animate-marquee-down flex flex-col gap-6">
              @for (i of [1,2,3,1,2,3]; track $index) {
                <div class="glass-card p-8 rounded-2xl bg-gradient-to-br from-white/5 to-transparent">
                  <p class="text-neutral-300 text-lg font-light leading-relaxed mb-6">"The observability features give us granular insight into every decision the AI makes. It feels transparent."</p>
                  <div class="border-t border-white/10 pt-4">
                    <h4 class="text-white font-semibold">Elena Rodriguez</h4>
                    <p class="text-sm text-neutral-500">Head of Data, FinStream</p>
                  </div>
                </div>
                <div class="glass-card p-8 rounded-2xl bg-gradient-to-br from-white/5 to-transparent">
                  <p class="text-neutral-300 text-lg font-light leading-relaxed mb-6">"Automating our compliance reporting saved us hundreds of hours. The AI parses documents flawlessly."</p>
                  <div class="border-t border-white/10 pt-4">
                    <h4 class="text-white font-semibold">David Park</h4>
                    <p class="text-sm text-neutral-500">Compliance Director, TrustCorp</p>
                  </div>
                </div>
              }
           </div>
        </div>

        <!-- Column 3: Up -->
        <div class="relative w-full h-full hidden lg:block">
           <div class="animate-marquee-up flex flex-col gap-6">
              @for (i of [1,2,3,1,2,3]; track $index) {
                <div class="glass-card p-8 rounded-2xl bg-gradient-to-br from-white/5 to-transparent">
                  <p class="text-neutral-300 text-lg font-light leading-relaxed mb-6">"Scaling our operations used to mean hiring more headcount. Now we just spin up more agent instances."</p>
                  <div class="border-t border-white/10 pt-4">
                    <h4 class="text-white font-semibold">James Wilson</h4>
                    <p class="text-sm text-neutral-500">COO, ScaleUp Inc.</p>
                  </div>
                </div>
                <div class="glass-card p-8 rounded-2xl bg-gradient-to-br from-white/5 to-transparent">
                  <p class="text-neutral-300 text-lg font-light leading-relaxed mb-6">"The natural language interface for building workflows is a game changer for our PMs."</p>
                  <div class="border-t border-white/10 pt-4">
                    <h4 class="text-white font-semibold">Priya Patel</h4>
                    <p class="text-sm text-neutral-500">Product Lead, Innovate</p>
                  </div>
                </div>
              }
           </div>
        </div>

      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TestimonialsComponent {}
