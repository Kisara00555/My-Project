import { useCallback } from "react";
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";

export default function ParticlesBackground() {
  const particlesInit = useCallback(async engine => {
    await loadFull(engine);
  }, []);

  return (
    <Particles
      id="tsparticles"
      init={particlesInit}
      options={{
        background: { color: { value: "transparent" } },
        fpsLimit: 60,
        interactivity: {
          events: { onHover: { enable: true, mode: "repulse" }, resize: true },
          modes: { repulse: { distance: 100, duration: 0.4 } }
        },
        particles: {
          color: { value: ["#a855f7", "#8b5cf6", "#d946ef"] },
          links: { color: "#8b5cf6", distance: 150, enable: true, opacity: 0.3, width: 1 },
          collisions: { enable: false },
          move: { direction: "none", enable: true, outModes: "bounce", random: true, speed: 0.6, straight: false },
          number: { density: { enable: true, area: 800 }, value: 60 },
          opacity: { value: 0.5 },
          shape: { type: "circle" },
          size: { value: { min: 2, max: 4 } }
        },
        detectRetina: true
      }}
    />
  );
}
