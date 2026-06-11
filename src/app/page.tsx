"use client";

import React, { useState } from 'react';
import { Lamp } from '@/components/Lamp';
import { DynamicForm } from '@/components/DynamicForm';
import { cn } from '@/lib/utils';

export default function Home() {
  const [isOn, setIsOn] = useState(false);

  return (
    <main className={cn(
      "relative min-h-screen w-full flex flex-col md:flex-row items-center overflow-hidden transition-colors duration-1000",
      isOn ? "bg-background light-cast-blue" : "bg-black"
    )}>
      {/* Background Ambience */}
      <div className={cn(
        "absolute inset-0 transition-opacity duration-1000 pointer-events-none",
        isOn ? "opacity-40" : "opacity-0"
      )} 
        style={{
          background: 'radial-gradient(circle at 30% 50%, rgba(59, 130, 246, 0.08) 0%, transparent 60%)'
        }}
      />

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
        style={{
          backgroundImage: 'linear-gradient(rgba(59, 130, 246, 0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(59, 130, 246, 0.2) 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }}
      />

      {/* Left Column: Lamp Interaction */}
      <section className="relative w-full md:w-[45%] flex items-center justify-center p-8 z-20">
        <Lamp isOn={isOn} onToggle={() => setIsOn(!isOn)} />
      </section>

      {/* Right Column: Dynamic Form Area */}
      <section className="relative w-full md:w-[55%] flex items-center justify-center p-8 md:p-16 z-10">
        <DynamicForm isVisible={isOn} />
      </section>

      {/* Decorative Brand Text */}
      <div className={cn(
        "fixed bottom-12 left-12 transition-all duration-1000 select-none",
        isOn ? "opacity-20 translate-y-0" : "opacity-0 translate-y-4"
      )}>
        <h1 className="text-9xl md:text-[14rem] font-black tracking-tighter text-primary -mb-6 opacity-20 glow-blue">
          AZURE
        </h1>
        <p className="text-xs font-bold tracking-[1.5em] uppercase text-secondary ml-6">
          System Interface
        </p>
      </div>

      {/* Reactive Overlay for 'OFF' state */}
      <div className={cn(
        "fixed inset-0 pointer-events-none z-0 transition-opacity duration-1000",
        isOn ? "opacity-0" : "opacity-80"
      )}
        style={{
          background: 'radial-gradient(circle at 50% 50%, transparent 0%, rgba(0,0,0,1) 100%)'
        }}
      />
    </main>
  );
}