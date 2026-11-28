// Web Audio API generator for relaxing romantic Lo-Fi background chords and chimes
class SoundManager {
  private ctx: AudioContext | null = null;
  private isPlaying: boolean = false;
  private intervalId: number | null = null;
  private masterGain: GainNode | null = null;

  private initContext() {
    if (!this.ctx && typeof window !== "undefined") {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.2, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }
  }

  // Play a soft mellow bell / music box note
  public playTone(freq: number, duration: number = 1.2, type: OscillatorType = "sine") {
    try {
      this.initContext();
      if (!this.ctx || !this.masterGain) return;
      if (this.ctx.state === "suspended") {
        this.ctx.resume();
      }

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

      // Soft envelope (gentle attack, smooth decay)
      gain.gain.setValueAtTime(0, this.ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.15, this.ctx.currentTime + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start();
      osc.stop(this.ctx.currentTime + duration);
    } catch {
      // Audio context might be restricted before user gesture
    }
  }

  // Cute chime when opening letter or clicking heart
  public playLoveChime() {
    const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
    notes.forEach((freq, idx) => {
      setTimeout(() => {
        this.playTone(freq, 1.0, "triangle");
      }, idx * 120);
    });
  }

  // Lo-Fi romantic arpeggios looping in the background
  public startBackgroundMusic(onBeat?: (bar: number) => void) {
    if (this.isPlaying) return;
    this.initContext();
    if (!this.ctx) return;
    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }

    this.isPlaying = true;
    
    // Chord progression: Cmaj7 - Am7 - Fmaj7 - G7 (Romantic Lo-Fi chord arpeggio)
    const chords = [
      [261.63, 329.63, 392.00, 493.88], // Cmaj7
      [220.00, 261.63, 329.63, 392.00], // Am7
      [174.61, 220.00, 261.63, 329.63], // Fmaj7
      [196.00, 246.94, 293.66, 349.23], // G7
    ];

    let chordIdx = 0;
    let noteIdx = 0;
    let step = 0;

    this.intervalId = window.setInterval(() => {
      if (!this.isPlaying) return;

      const currentChord = chords[chordIdx];
      const freq = currentChord[noteIdx];

      // Play soft arpeggio
      this.playTone(freq, 1.4, "sine");

      // Warm bass pulse on first beat of chord
      if (noteIdx === 0) {
        this.playTone(currentChord[0] / 2, 2.0, "triangle");
      }

      if (onBeat) onBeat(step % 16);

      step++;
      noteIdx = (noteIdx + 1) % currentChord.length;
      if (noteIdx === 0) {
        chordIdx = (chordIdx + 1) % chords.length;
      }
    }, 450);
  }

  public stopBackgroundMusic() {
    this.isPlaying = false;
    if (this.intervalId !== null) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  public toggleMusic(onBeat?: (bar: number) => void): boolean {
    if (this.isPlaying) {
      this.stopBackgroundMusic();
      return false;
    } else {
      this.startBackgroundMusic(onBeat);
      return true;
    }
  }

  public setVolume(vol: number) {
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(Math.max(0, Math.min(1, vol)), this.ctx.currentTime);
    }
  }
}

export const soundManager = new SoundManager();
