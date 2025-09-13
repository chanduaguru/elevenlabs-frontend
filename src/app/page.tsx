"use client";

import { useState, useRef, useEffect } from "react"; // --- MODIFIED ---
import styles from "./page.module.css";

export default function Home() {
  const [activeTab, setActiveTab] = useState("TEXT TO SPEECH");
  const tabs = ["TEXT TO SPEECH","💼 AGENT","🎵 MUSIC", "🎙️⌨️ SPEECH TO TEXT", "文->A DUBBING", "🗣️🧬 VOICE CLONING","🔖 ELEVENREADER"];

  // --- ADDED: State management and data fetching logic ---
  const [selectedLanguage, setSelectedLanguage] = useState('English');
  const [audioUrl, setAudioUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const audioPlayer = useRef<HTMLAudioElement>(null); // Use useRef for the audio element

  useEffect(() => {
    const fetchAudioUrl = async () => {
      if (!selectedLanguage) return;

      setIsLoading(true);
      try {
        const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;
        const response = await fetch(`${backendUrl}/api/audio/${selectedLanguage}`);

        if (!response.ok) {
          throw new Error('Audio data not found');
        }
        const data = await response.json();
        setAudioUrl(data.url); // Set the fetched URL
      } catch (error) {
        console.error("Failed to fetch audio URL:", error);
        setAudioUrl(''); // Clear URL on error
      } finally {
        setIsLoading(false);
      }
    };

    fetchAudioUrl();
  }, [selectedLanguage]); // This effect re-runs when selectedLanguage changes

  const handlePlay = () => {
    if (audioPlayer.current) {
      audioPlayer.current.play();
    }
  };
  // --- END of added logic ---

  return (
    <div className={styles.container}>
      {/* Header / Navbar (Your existing code is unchanged) */}
      <header className={styles.navbar}>
        <div className={styles.logo}>IIElevenLabs</div>
        <div className={styles.navLinks}>
          <button className={styles.navLinkBtn}>Creative Platform</button>
          <button className={styles.navLinkBtn}>Agents Platform</button>
          <button className={styles.navLinkBtn}>Developers</button>
          <button className={styles.navLinkBtn}>Resources</button>
          <button className={styles.navLinkBtn}>Enterprise</button>
          <button className={styles.navLinkBtn}>Pricing</button>
        </div>
        <div className={styles.auth}>
          <button className={styles.button}>Log in</button>
          <button className={styles.buttonPrimary}>Sign up</button>
        </div>
      </header>
      {/* Large Heading (Your existing code is unchanged) */}
      <div className={styles.mainHeading}>
        The most reɑlistic voice AI platform
      </div>
      {/* Description below heading (Your existing code is unchanged) */}
      <div className={styles.mainDescription}>
        AI voice models and products powering millions of developers, creators, and enterprises. From low-latency conversational agents to the leading AI voice generator for voiceovers and audiobooks.
      </div>
      {/* Call-to-action buttons below description (Your existing code is unchanged) */}
      <div className={styles.ctaButtons}>
        <button className={styles.ctaSignUp}>SIGN UP</button>
        <button className={styles.ctaContact}>CONTACT SALES</button>
      </div>
      {/* Tabs (Your existing code is unchanged) */}
      <nav className={styles.tabs}>
        {tabs.map((tab) => (
          <button
            key={tab}
            className={`${styles.tab} ${activeTab === tab ? styles.activeTab : ""}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab === "TEXT TO SPEECH" ? "T🔊 " : ""}
            {tab}
          </button>
        ))}
      </nav>

      {/* Content */}
      <main className={styles.content}>
        {activeTab === "TEXT TO SPEECH" ? (
          <section className={styles.ttsWrap}>
            {/* Text editor (Your existing code is unchanged) */}
            <textarea
              className={styles.textarea}
              placeholder="Welcomme to ElevenLabs. Start by typing or pasting text here..."
              defaultValue="In the ancient land of Eldoria, where skies shimmered and forests whispered secrets to the wind, lived a dragon named Zephyros..."
              aria-label="Text to speech editor"
            />
            
            {/* --- ADDED: Invisible audio player --- */}
            {audioUrl && <audio ref={audioPlayer} src={audioUrl} />}

            {/* Controls: dropdown + action buttons */}
            <div className={styles.controls}>
              <div className={styles.leftControls}>
                <label className={styles.selectLabel} htmlFor="voiceSelect">
                  Voice
                </label>
                {/* --- MODIFIED: The language dropdown --- */}
                <select 
                  id="voiceSelect" 
                  className={styles.select}
                  value={selectedLanguage}
                  onChange={(e) => setSelectedLanguage(e.target.value)}
                >
                  <option value="English">English</option>
                  <option value="Arabic">Arabic</option>
                  <option value="Telugu">Telugu</option>
                  {/* Add other languages from your CSS if you have audio for them */}
                </select>
              </div>

              <div className={styles.rightControls}>
                {/* --- MODIFIED: The Play button --- */}
                <button 
                  className={styles.playBtn} 
                  title="Play"
                  onClick={handlePlay}
                  disabled={isLoading || !audioUrl}
                >
                  {isLoading ? '...' : '▶ Play'}
                </button>
                {/* --- MODIFIED: The Download button --- */}
                <a href={audioUrl} download>
                  <button className={styles.downloadBtn} title="Download" disabled={!audioUrl}>
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                      <path d="M10 3v10m0 0l-4-4m4 4l4-4M4 17h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                </a>
              </div>
            </div>
          </section>
        ) : (
          <div className={styles.emptyPlaceholder}>
            {/* Empty content area for other tabs (Your existing code is unchanged) */}
            <p>{activeTab} — ()</p>
          </div>
        )}
      </main>
       {/* --- ADD THIS FOOTER SECTION HERE --- */}
      <footer className={styles.footer}>
        <p className={styles.disclaimer}>
          <strong>Disclaimer:</strong> This is a non-commercial project built for educational and evaluation purposes. It is a clone of the ElevenLabs UI to demonstrate frontend and backend skills and is not affiliated with or endorsed by ElevenLabs.
        </p>
      </footer>
      
    </div>
  );
}