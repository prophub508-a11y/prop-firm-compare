"use client";
import { useEffect, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

export default function ParticlesBackground() {
  const [init, setInit] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      setInit(true);
    });
  }, []);

  if (!init) return null;

  return (
    <Particles
      id="tsparticles"
      className="absolute inset-0 -z-10"
      options={{
        background: { 
            color: { value: "transparent" } 
        },
        fpsLimit: 120,
        interactivity: {
          detectsOn: "window",
          events: { 
            onHover: { enable: false } // Disabled so the new Glowing Cursor can shine
          }, 
        },
        particles: {
          color: { 
            value: ["#5B9279", "#8FCB9B", "#ffffff"] 
          },
          links: { 
            enable: false // Removes the connecting network lines
          }, 
          move: { 
            enable: true, 
            speed: 0.2, // Very slow, ambient movement like deep space
            direction: "none", 
            random: true,
            straight: false,
          },
          number: { 
            value: 150, 
            density: { enable: true, area: 800 } 
          },
          opacity: { 
            value: { min: 0.1, max: 0.5 } // Fading stars effect
          },
          shape: { 
            type: "circle" 
          },
          size: { 
            value: { min: 0.5, max: 2 } // Tiny pinpricks of light
          },
        },
        detectRetina: true,
      }}
    />
  );
}