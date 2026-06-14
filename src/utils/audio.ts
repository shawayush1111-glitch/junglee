// Procedural Web Audio Synthesizer for Jungles Cafe Mystique
// Generates warm, organic, biophilic soundscapes and micro-sound effects instantly
// Avoids remote MP3 load failures, CORS blocks, and latency.

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    // Create new AudioContext on demand
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  
  // Resume if suspended (browser safety autoplay policy)
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume();
  }
  return audioCtx;
}

/**
 * 1. Warm Biophilic Wood Click (Organic Bamboo Tap)
 * Perfect for standard buttons, options, and menu links.
 */
export function playOrganicClick(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  
  // Osc 1: Primary Wood Tone
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  
  osc.type = "sine";
  // Pitch slide: high crisp attack to deep warm wood hollow
  osc.frequency.setValueAtTime(1200, now);
  osc.frequency.exponentialRampToValueAtTime(180, now + 0.08);

  // Ampl envelope
  gain.gain.setValueAtTime(0.25, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

  // Gentle low pass filter to make it softer and warmer
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(1500, now);

  osc.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + 0.1);
}

/**
 * 2. Dewdrop Tick (Forest Water Droplet sound)
 * Perfect for expanding images in the gallery or selecting special filters.
 */
export function playDropletClick(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  // Osc 1: Sine frequency sweeping upwards (creates "boop" water ripple effect)
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = "sine";
  osc.frequency.setValueAtTime(600, now);
  osc.frequency.exponentialRampToValueAtTime(1400, now + 0.12);

  // Gain envelope: fast decay with slightly longer tail for water resonance
  gain.gain.setValueAtTime(0.18, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(2000, now);

  osc.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + 0.18);
}

/**
 * 3. Canopy Harp Chime (Success / Submission Sound)
 * Elegant ambient pentatonic chime celebrating successful table reservation.
 */
export function playSuccessChime(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  
  // Pentatonic scale frequencies: C5, E5, G5, A5, C6
  const pitches = [523.25, 659.25, 783.99, 880.00, 1046.50];

  pitches.forEach((freq, idx) => {
    // Staggered trigger times for natural arpeggio ripple
    const triggerTime = now + idx * 0.08;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, triggerTime);

    // Harmonic shimmer
    gain.gain.setValueAtTime(0, triggerTime);
    gain.gain.linearRampToValueAtTime(0.12, triggerTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, triggerTime + 0.8);

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1800, triggerTime);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(triggerTime);
    osc.stop(triggerTime + 0.9);
  });
}

/**
 * Global option-click interceptor
 * Automatically binds organic click feedback on any interactable element
 */
export function initGlobalClickSound(): () => void {
  if (typeof window === "undefined") return () => {};

  const handleGlobalClick = (event: MouseEvent) => {
    const target = event.target as HTMLElement | null;
    if (!target) return;

    // Check if clicked element or its closest ancestor is interactable (button, link, custom options)
    const interactable = target.closest(
      "button, a, select, input[type='submit'], input[type='checkbox'], input[type='radio'], [role='button'], .cursor-pointer"
    );

    if (interactable) {
      // Avoid playing double sound if the element has custom overrides, 
      // but standard fallback is playOrganicClick.
      // Special check: if it is a lightbox gallery thumbnail, let's play the droplet sound instead!
      const isGalleryThumb = interactable.closest("#gallery");
      const isSuccessSubmit = interactable.closest("button[type='submit']");
      
      if (isGalleryThumb) {
        playDropletClick();
      } else {
        playOrganicClick();
      }
    }
  };

  window.addEventListener("click", handleGlobalClick, { capture: true });

  // Return cleanup mechanism
  return () => {
    window.removeEventListener("click", handleGlobalClick, { capture: true });
  };
}
