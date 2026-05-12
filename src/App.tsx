import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, 
  ChevronDown, 
  Plus, 
  Wind, 
  Music, 
  Play, 
  Pause, 
  Volume2, 
  SkipBack, 
  SkipForward,
  Flower2,
  X,
  Sparkles
} from 'lucide-react';
import { INITIAL_PHOTOS, MUSIC_FILE_URL, SONG_DETAILS } from './assets';

// --- Constants ---
const CORRECT_PIN = '042522'; // Update this to your real anniversary!
const PROMISES = [
  "I promise to update you after important moments, no matter how small.",
  "I promise to reach out instead of going quiet when things get heavy.",
  "I promise to say 'I love you' in ways you can actually feel, not just words.",
  "I promise to work on my communication — you deserve clarity, not confusion.",
  "I promise to never let you feel like a burden, because you never are.",
  "I promise to choose staying, every time.",
  "I promise to be your peace, not another source of worry.",
  "I promise to keep growing — for myself, and for us.",
  "I promise that even in silence, you are still the first person on my mind.",
  "I promise that my love for you has never changed and never will.",
];

// --- Components ---

function PinPad({ onUnlocked }: { onUnlocked: () => void }) {
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);

  const handlePress = (num: string) => {
    if (pin.length < 6) {
      const newPin = pin + num;
      setPin(newPin);
      if (newPin.length === 6) {
        if (newPin === CORRECT_PIN) {
          setTimeout(onUnlocked, 500);
        } else {
          setError(true);
          setTimeout(() => {
            setPin('');
            setError(false);
          }, 800);
        }
      }
    }
  };

  const handleDel = () => {
    setPin(pin.slice(0, -1));
    setError(false);
  };

  return (
    <motion.div 
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.95, y: -20 }}
      className="fixed inset-0 bg-cream z-[9999] flex flex-col items-center justify-center p-6 text-center"
    >
      <motion.div 
        animate={{ y: [0, -10, 0], rotate: [-5, 5, -5] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="text-4xl mb-8"
      >
        🌸
      </motion.div>
      
      <h1 className="font-serif text-4xl md:text-5xl font-light leading-tight mb-2">
        This was made<br /><em className="text-rose italic">only for you.</em>
      </h1>
      <p className="text-[0.65rem] tracking-[0.25em] uppercase text-muted mb-10">
        Enter our anniversary to open
      </p>

      <div className="flex gap-4 mb-10">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            animate={error ? { x: [-5, 5, -5, 5, 0] } : {}}
            className={`w-3 h-3 rounded-full border-[1.5px] transition-all duration-200 ${
              i < pin.length 
                ? error ? "bg-red-500 border-red-500 scale-110" : "bg-rose border-rose scale-110"
                : "bg-transparent border-muted"
            }`}
          />
        ))}
      </div>

      <div className="grid grid-cols-3 gap-3">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
          <button
            key={num}
            onClick={() => handlePress(num.toString())}
            className="w-16 h-16 rounded-full border border-dark/10 flex items-center justify-center font-serif text-2xl hover:bg-warm hover:border-rose transition-all active:scale-95"
          >
            {num}
          </button>
        ))}
        <div />
        <button
          onClick={() => handlePress('0')}
          className="w-16 h-16 rounded-full border border-dark/10 flex items-center justify-center font-serif text-2xl hover:bg-warm hover:border-rose transition-all active:scale-95"
        >
          0
        </button>
        <button
          onClick={handleDel}
          className="w-16 h-16 flex items-center justify-center text-muted hover:text-rose transition-colors"
        >
          <X size={20} />
        </button>
      </div>

      <AnimatePresence>
        {error && (
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="mt-6 text-[0.65rem] tracking-wider uppercase text-red-500"
          >
            That's not our date, love.
          </motion.p>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function Section({ title, tag, children }: { title?: string, tag: string, children: React.ReactNode }) {
  return (
    <section className="max-w-[680px] mx-auto px-6 py-20">
      <div className="w-12 h-[1px] bg-rose/30 mx-auto mb-20" />
      <span className="text-[0.6rem] tracking-[0.3em] uppercase text-rose block mb-4">{tag}</span>
      {title && (
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-serif text-3xl md:text-5xl font-light leading-tight mb-12"
        >
          {title.split('<br />').map((line, i) => (
            <React.Fragment key={i}>
              {line.includes('<em>') ? (
                <em className="italic text-rose">{line.replace('<em>', '').replace('</em>', '')}</em>
              ) : line}
              {i < title.split('<br />').length - 1 && <br />}
            </React.Fragment>
          ))}
        </motion.h2>
      )}
      {children}
    </section>
  );
}

export default function App() {
  const [unlocked, setUnlocked] = useState(false);
  const [isBreating, setIsBreathing] = useState(false);
  const [breathePhase, setBreathePhase] = useState<'idle' | 'inhale' | 'exhale'>('idle');
  const [breatheCount, setBreatheCount] = useState(0);
  const [activePromise, setActivePromise] = useState<string | null>(null);
  const [photos, setPhotos] = useState<(string | null)[]>(INITIAL_PHOTOS);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.7);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
  if (!audioRef.current) {
    audioRef.current = new Audio(MUSIC_FILE_URL);
  }

  audioRef.current.volume = volume;

  if (unlocked) {
    audioRef.current.play()
      .then(() => {
        setIsPlaying(true);
      })
      .catch((err) => {
        console.log("Autoplay blocked:", err);
      });
  }
}, [unlocked, volume]);

  const handlePhotoUpload = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const newPhotos = [...photos];
        newPhotos[index] = event.target?.result as string;
        setPhotos(newPhotos);
      };
      reader.readAsDataURL(file);
    }
  };

  const startBreathe = () => {
    if (isBreating) return;
    setIsBreathing(true);
    setBreatheCount(3);
    runBreatheCycle(3);
  };

  const runBreatheCycle = (remaining: number) => {
    if (remaining === 0) {
      setIsBreathing(false);
      setBreathePhase('idle');
      return;
    }
    setBreathePhase('inhale');
    setTimeout(() => {
      setBreathePhase('exhale');
      setTimeout(() => {
        runBreatheCycle(remaining - 1);
      }, 4000);
    }, 4000);
  };

  const openJar = () => {
    const random = PROMISES[Math.floor(Math.random() * PROMISES.length)];
    setActivePromise(random);
  };

  const toggleMusic = () => {
    if (audioRef.current && audioRef.current.src && audioRef.current.src !== window.location.href) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
    }
    setIsPlaying(!isPlaying);
  };

  const handleAudioFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && audioRef.current) {
      audioRef.current.src = URL.createObjectURL(file);
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  return (
    <div className="min-h-screen">
      <AnimatePresence>
        {!unlocked && <PinPad onUnlocked={() => setUnlocked(true)} />}
      </AnimatePresence>

      {unlocked && (
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          {/* HERO */}
          <div className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_70%,rgba(212,145,122,0.13)_0%,transparent_70%)] pointer-events-none" />
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-[0.65rem] tracking-[0.3em] uppercase text-rose mb-6"
            >
              Something I need you to feel
            </motion.p>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="font-serif text-6xl md:text-8xl font-light leading-none mb-8"
            >
              For <em className="italic text-rose">You,</em><br />Love.
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="text-sm md:text-base text-muted tracking-wide leading-relaxed max-w-sm"
            >
              No long explanations. Just my heart, honest and quiet, speaking directly to yours.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.4 }}
              className="absolute bottom-12 flex flex-col items-center gap-2"
            >
              <span className="text-[0.6rem] tracking-[0.25em] uppercase text-muted">Scroll</span>
              <motion.div 
                animate={{ scaleY: [1, 0.5, 1], opacity: [1, 0.4, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-[1px] h-10 bg-gradient-to-b from-rose to-transparent"
              />
            </motion.div>
          </div>

          {/* 01 — SOFT NOTES */}
          <Section tag="01 — What I'm Saying" title="I'm sorry,<br /><em>and I mean it</em><br />deeply.">
            <div className="space-y-4">
              {[
                { icon: "💛", text: "I know I made you feel left out when I didn't update you right after that call. <strong>That wasn't okay.</strong> You deserved to know. You always do." },
                { icon: "🤍", text: "When I'm overwhelmed, I go quiet. I know it looks like I'm shutting you out — but the truth is, <strong>you're still the only person I want to run to.</strong> I just forget how to open the door sometimes." },
                { icon: "🌿", text: "When I said \"if only you knew how much I cried\" — I wasn't blaming you. I was trying to say <strong>I was hurting too</strong>, and I said it poorly. I'm sorry it landed wrong." },
                { icon: "🌸", text: "You said my negativity drags you down. That broke something in me — because the last thing I ever want is to <strong>become a burden to the person I love most.</strong>" },
              ].map((note, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white border border-dark/5 rounded-xl p-8 flex gap-5 hover:shadow-xl hover:shadow-rose/5 transition-all duration-300"
                >
                  <span className="text-2xl pt-1">{note.icon}</span>
                  <p className="text-[0.95rem] leading-relaxed text-dark" dangerouslySetInnerHTML={{ __html: note.text }} />
                </motion.div>
              ))}
            </div>
          </Section>

          {/* 02 — BREATHE */}
          <Section tag="02 — Take a Breath">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-warm rounded-[2rem] p-12 text-center"
            >
              <span className="text-[0.65rem] tracking-[0.25em] uppercase text-muted mb-8 block">A moment just for you, love</span>
              
              <div 
                onClick={startBreathe}
                className="relative w-32 h-32 mx-auto cursor-pointer flex items-center justify-center mb-8"
              >
                <AnimatePresence>
                  {isBreating && (
                    <motion.div 
                      key="ripple"
                      initial={{ scale: 1, opacity: 0.6 }}
                      animate={{ scale: 1.5, opacity: 0 }}
                      transition={{ duration: 3, repeat: Infinity, ease: "easeOut" }}
                      className="absolute inset-0 rounded-full border border-rose/30"
                    />
                  )}
                </AnimatePresence>
                
                <motion.div 
                  animate={
                    breathePhase === 'inhale' ? { scale: 1.4 } : 
                    breathePhase === 'exhale' ? { scale: 1 } : 
                    { scale: 1 }
                  }
                  transition={{ duration: 4, ease: "easeInOut" }}
                  className="w-full h-full rounded-full bg-radial from-rose/35 to-rose/5 flex items-center justify-center"
                >
                  <Wind className="text-dark/40" size={32} />
                </motion.div>
              </div>

              <h3 className="font-serif italic text-xl text-brown mb-2 transition-opacity duration-300">
                {breathePhase === 'inhale' ? 'Breathe in slowly...' : 
                 breathePhase === 'exhale' ? 'Let it all out...' : 
                 'Tap to breathe together'}
              </h3>
              
              <p className="text-[0.85rem] text-muted leading-relaxed max-w-xs mx-auto mt-6">
                If things feel heavy right now, it's okay to pause here. I'll still be here when you're ready.
              </p>
            </motion.div>
          </Section>

          {/* 03 — MEMORIES */}
          <Section tag="03 — Our Memories" title="The moments<br /><em>I never want</em><br />to forget.">
            <div className="grid grid-cols-2 gap-4">
              {photos.map((photo, i) => (
                <div key={i} className="space-y-3">
                  <motion.div 
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="aspect-square bg-warm rounded-2xl border-2 border-dashed border-brown/20 flex flex-col items-center justify-center gap-3 relative overflow-hidden group cursor-pointer hover:border-rose hover:bg-warm/80 transition-all"
                  >
                    {photo ? (
                      <img src={photo} alt="" className="absolute inset-0 w-full h-full object-cover" />
                    ) : (
                      <>
                        <Plus className="text-muted group-hover:text-rose transition-colors" size={24} />
                        <span className="text-[0.6rem] tracking-widest uppercase text-muted group-hover:text-rose transition-colors">Add Photo</span>
                        <input 
                          type="file" 
                          accept="image/*" 
                          onChange={(e) => handlePhotoUpload(i, e)}
                          className="absolute inset-0 opacity-0 cursor-pointer"
                        />
                      </>
                    )}
                  </motion.div>
                  <p className="text-[0.7rem] text-muted text-center tracking-widest uppercase font-light">
                    {["Our Beginning", "Your Smile", "Together", "My Favorite"][i]}
                  </p>
                </div>
              ))}
            </div>
          </Section>

          {/* 04 — REASONS */}
          <Section tag="04 — Why I Love You" title="The reasons<br /><em>why it will always</em><br />be you.">
            <div className="divide-y divide-dark/5">
              {[
                "Because of your strength. You keep going even when it hurts.. and watching you do that makes me want to be a better person standing beside you.",
                "Because you always knew what was right. You've guided me toward better, even when I didn't say I needed it. I see that now more than ever.",
                "Because with you, even the hardest days still feel worth staying for.",
                "Because even while hurting, you still tried. That is the bravest and most loving thing I have ever witnessed from anyone.",
                "Because out of everyone in this world, you’re the one who made me believe something this special can exist at all.. and it was you.",
              ].map((reason, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="py-10 flex gap-8 items-start"
                >
                  <span className="font-serif text-4xl text-rose/50 leading-none min-w-[3rem]">
                    0{i + 1}
                  </span>
                  <p className="text-[1rem] leading-relaxed text-dark pt-1.5 flex-1 font-light">
                    {reason}
                  </p>
                </motion.div>
              ))}
            </div>
          </Section>

          {/* 05 — PROMISE JAR */}
          <Section tag="05 — Little Promises">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-warm rounded-[2rem] p-12 text-center"
            >
              <h3 className="font-serif italic text-2xl text-brown mb-2">A promise jar, just for you</h3>
              <p className="text-[0.75rem] text-muted tracking-wide mb-10">Tap to open one — each one is something I truly mean.</p>
              
              <button 
                onClick={openJar}
                className="bg-rose text-white px-10 py-4 rounded-full text-xs tracking-widest uppercase shadow-lg shadow-rose/30 hover:bg-rose-soft hover:-translate-y-1 transition-all active:translate-y-0"
              >
                Open a promise 🫙
              </button>
              
              <AnimatePresence mode="wait">
                {activePromise && (
                  <motion.div 
                    key={activePromise}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="mt-12 p-8 bg-white/50 border border-brown/10 rounded-2xl font-serif italic text-lg md:text-xl text-brown leading-relaxed min-h-[100px] flex items-center justify-center backdrop-blur-sm"
                  >
                    "{activePromise}"
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </Section>

          {/* 06 — OUR SONG */}
          <Section tag="06 — Our Song">
             <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-dark rounded-[2rem] p-12 text-center"
            >
              <span className="text-[0.6rem] tracking-[0.3em] uppercase text-white/30 mb-10 block">Soundtrack for us</span>
              
              <motion.div 
                animate={isPlaying ? { rotate: 360 } : {}}
                transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                className="w-32 h-32 mx-auto rounded-full bg-conic from-[#3a2820] via-[#5a3a2e] to-[#3a2820] mb-10 flex items-center justify-center relative shadow-2xl"
              >
                <div className="absolute inset-0 rounded-full border-[10px] border-white/5" />
                <div className="w-8 h-8 rounded-full bg-dark border-2 border-rose/40" />
              </motion.div>

              <h3 className="font-serif italic text-xl text-white/90 mb-1">"{SONG_DETAILS.title}"</h3>
              <p className="text-[0.75rem] text-white/40 tracking-[0.1em] mb-10">{SONG_DETAILS.artist}</p>
              
              <div className="flex items-center justify-center gap-6">
                <button className="text-white/40 hover:text-rose transition-colors"><SkipBack size={20} /></button>
                <button 
                  onClick={toggleMusic}
                  className="w-16 h-16 rounded-full bg-rose flex items-center justify-center text-white shadow-lg shadow-rose/20 hover:scale-105 active:scale-95 transition-all"
                >
                  {isPlaying ? <Pause size={24} /> : <Play size={24} className="ml-1" />}
                </button>
                <button className="text-white/40 hover:text-rose transition-colors"><SkipForward size={20} /></button>
              </div>

              <div className="mt-10 flex items-center justify-center gap-4 max-w-[240px] mx-auto">
                <Volume2 size={16} className="text-white/20" />
                <input 
                  type="range" 
                  min="0" max="1" step="0.01" 
                  value={volume}
                  onChange={(e) => {
                    const v = parseFloat(e.target.value);
                    setVolume(v);
                    if (audioRef.current) audioRef.current.volume = v;
                  }}
                  className="w-full h-1 bg-white/10 rounded-full appearance-none cursor-pointer accent-rose"
                />
              </div>

              <p className="text-[0.7rem] text-white/20 leading-relaxed mt-10">
                This song says it better than I ever could.<br />
              </p>
            </motion.div>
          </Section>

          {/* CLOSING */}
          <footer className="text-center py-40 px-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-md mx-auto"
            >
              <h2 className="font-serif italic text-3xl md:text-5xl font-light leading-snug mb-10 text-dark">
                "I may have failed in some moments,<br />but loving you was never one of them."<br />
              </h2>
              <div className="flex items-center justify-center gap-2">
                <span className="text-[0.65rem] tracking-[0.4em] uppercase text-rose">—Lalove</span>
                <Heart size={18} className="text-rose animate-pulse" />
              </div>
            </motion.div>
          </footer>
        </motion.main>
      )}
    </div>
  );
}
