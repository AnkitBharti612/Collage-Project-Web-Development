import { useState, useRef, useEffect } from "react";
import "./App.css";

// Gaano ka data (List of songs with metadata and links)
const songs = [
  { id: 1, 
    title: "Main Rahoon Ya Na Rahoon", 
    artist: "Armaan Malik", album: "T-Series", 
    cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-ofw88DMkFfjql6NuV2vDKyeP_eAszWKJde0aEXpqvg&s=10", 
    audio: "https://mp3tourl.com/audio/1791899358306-1fbd68c9-e3a4-48cd-8b2e-91b4ac56764b.mp3" },
  { id: 2, 
    title: "Tera Mera Rishta", 
    artist: "Mustafa Zahid", 
    album: "T-Series", 
    cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXdWFL3Hm9Is7531Q3esjJBxb_9MxxzH8zNFjp8txeng&s=10", 
    audio: "https://sporting-copper-o03lqmjd.edgeone.dev/" },
  { id: 3, 
    title: "Love MushUp", 
    artist: "Indie Artist", 
    album: "Dream World", 
    cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9q0zqLJ11ozrPm2XJyn71dZjaUrxHGHDFBcTuw2js3Q&s=10", 
    audio: "https://mp3tourl.com/audio/1791899240034-8e6c1fe2-ced4-4617-8f9f-b3128d7a768b.mp3" },
  { id: 4, 
    title: "Mayi Teri Chunariya Lehrayi", 
    artist: "Arijit Singh", 
    album: "Peaceful Moments", 
    cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZjrsOFP38WQxMOxLj98Q3FOKyuOSz9T55MDo7orEuZw&s=10", 
    audio: "https://mp3tourl.com/audio/1791833389117-2f9ad3da-8fb2-49e2-bfee-3e354451cb1c.mp3" },
  { id: 5, 
    title: "Kabhi Na Kabhi", 
    artist: " Aditya Narayan and Suzanne D'Mello", 
    album: "T-Series",
    cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTs1SukV5v7YXtvJsda6Qck_jPWD7MoMckEPXA5BCvGpg&s=10", 
    audio: "https://fierce-amaranth-fkzmkk0k.edgeone.dev/" },
  { id: 6, 
    title: "Golden Hour", 
    artist: "Acoustic Soul", 
    album: "Golden Memories", 
    cover: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=500", 
    audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3" }
];

// Helper function: Seconds ko standard "MM:SS" time format me convert karta hai
const fmt = (t) => (!t || t < 0 ? "0:00" : `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`);

export default function App() {
  // --- States ---
  const [index, setIndex] = useState(0);              // Current song ka index number
  const [isPlaying, setIsPlaying] = useState(false);  // Play/Pause status track karne ke liye
  const [search, setSearch] = useState("");            // Search bar ka text store karne ke liye
  const [favs, setFavs] = useState([]);                // Liked songs ki IDs ka array
  const [time, setTime] = useState(0);                // Current playback time (seconds me)
  const [dur, setDur] = useState(0);                  // Gaane ki total duration (seconds me)
  const [tab, setTab] = useState("Home");              // Sidebar me active tab ("Home", "Search", "Liked Songs")
  
  // HTML audio element ko direct access karne ke liye ref
  const audioRef = useRef(null);

  // Active song object nikaalna
  const current = songs[index];

  // Jab bhi gaana change ho ya play/pause button click ho, tab audio element ko control karna
  useEffect(() => {
    if (!audioRef.current) return;

    isPlaying ? audioRef.current.play().catch(() => setIsPlaying(false)) : audioRef.current.pause();
  }, [index, isPlaying]);

  const changeTrack = (step) => {
    // Modulo operator (%) se last song ke baad wapas first song par loop ban jata hai
    setIndex((prev) => (prev + step + songs.length) % songs.length);
    setIsPlaying(true);
  };

  // Like button toggle: Agar pehle se liked hai to remove karega, warna add karega
  const toggleFav = (id) => setFavs((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  // Songs filter logic: Search input aur Liked songs tab ke hisaab se list banana
  const displayed = songs
    .filter((s) => `${s.title} ${s.artist} ${s.album}`.toLowerCase().includes(search.toLowerCase()))
    .filter((s) => (tab === "Liked Songs" ? favs.includes(s.id) : true));

  return (
    <div className="music-app">


      {/* Sidebar Navigation */}


      <aside className="sidebar">
        <a href="#home" className="logo" onClick={() => setTab("Home")}>
          <span className="logo-icon">♫</span> Melody<span className="logo-highlight">Wave</span>
        </a>
        <p className="sidebar-heading">MENU</p>
        <button className={`sidebar-link ${tab === "Home" ? "active" : ""}`} onClick={() => setTab("Home")}>⌂ Home</button>
        <button className={`sidebar-link ${tab === "Search" ? "active" : ""}`} onClick={() => setTab("Search")}>⌕ Search</button>
        <p className="sidebar-heading library-heading">YOUR LIBRARY</p>
        <button className={`sidebar-link ${tab === "Liked Songs" ? "active" : ""}`} onClick={() => setTab("Liked Songs")}>♥ Liked Songs</button>
      </aside>


      {/* Main Body Content */}

      <main className="main-content" id="home">
        
        {/* Banner Section */}
        <section className="hero">
          <div className="hero-text">
            <h1>Music for <br /><span>every mood.</span></h1>
            <button className="hero-button" onClick={() => setIsPlaying(!isPlaying)}>
              {isPlaying ? "⏸️ Pause" : "▶ Play"}
            </button>
          </div>
        </section>

        {/* Music Display & Search Section */}
        <section className="music-section">
          {/* Search Input Box */}
          <div className="search-box">
            <input 
              type="search" 
              placeholder="Search songs..." 
              value={search} 
              onChange={(e) => setSearch(e.target.value)} 
            />
            {search && <button onClick={() => setSearch("")}>×</button>}
          </div>

          {/* Gaano ki grid (Song Cards) */}
          <div className="song-grid">
            {displayed.map((song) => (
              <article className="song-card" key={song.id}>
                <div className="cover-wrapper">
                  <img src={song.cover} alt={song.title} className="cover-image" />
                  
                  {/* Card Play/Pause Button */}
                  <button 
                    className="card-play" 
                    onClick={() => { 
                      const songIdx = songs.findIndex((s) => s.id === song.id);
                      setIndex(songIdx); 
                      // Agar same song hai to toggle play/pause, naya song hai to directly play
                      setIsPlaying(index !== songIdx || !isPlaying); 
                    }}
                  >
                    {current.id === song.id && isPlaying ? "⏸️" : "▶"}
                  </button>
                  
                  {/* Card Like/Favorite Button */}
                  <button className={`like-button ${favs.includes(song.id) ? "liked" : ""}`} onClick={() => toggleFav(song.id)}>
                    {favs.includes(song.id) ? "♥" : "♡"}
                  </button>
                </div>
                <h3>{song.title}</h3>
                <p>{song.artist}</p>
              </article>
            ))}
          </div>

          {/* Agar search ya liked filter me koi gaana na mile */}
          {displayed.length === 0 && <p className="empty-state">No songs found.</p>}
        </section>
      </main>

      {/* Bottom Sticky Player */}
      <footer className="player">
        {/* HTML5 Audio Player (UI me visually hidden rehta hai) */}
        <audio
          ref={audioRef}
          src={current.audio}
          onTimeUpdate={(e) => setTime(e.target.currentTime)}
          onLoadedMetadata={(e) => setDur(e.target.duration || 0)}
          onEnded={() => changeTrack(1)}
        />

        {/* Left: Abhi baj rahe gaane ki info */}
        <div className="player-song">
          <img src={current.cover} alt={current.title} />
          <div><h4>{current.title}</h4><p>{current.artist}</p></div>
          <button className="player-like" onClick={() => toggleFav(current.id)}>{favs.includes(current.id) ? "♥" : "♡"}</button>
        </div>

        {/* Center: Controls aur Seek Progress Bar */}
        <div className="player-center">
          <div className="player-controls">
            <button onClick={() => changeTrack(-1)}>|◀</button>
            <button className="main-play" onClick={() => setIsPlaying(!isPlaying)}>{isPlaying ? "⏸️" : "▶"}</button>
            <button onClick={() => changeTrack(1)}>▶|</button>
          </div>
          
          <div className="progress-row">
            <span>{fmt(time)}</span>
            {/* Song Seek Slider */}
            <input
              type="range"
              min="10"
              max={dur || 0}
              value={time}
              onChange={(e) => { 
                const newTime = Number(e.target.value);
                audioRef.current.currentTime = newTime; // Audio ko specific second par seek karna
                setTime(newTime); 
              }}
              className="progress-bar"
            />
            <span>{fmt(dur)}</span>
          </div>
        </div>

        {/* Right: Volume Slider (Direct DOM update bina unnecessary component re-render ke) */}
        <div className="volume-control">
          <span>🔊</span>
          <input 
            type="range" 
            min="0" 
            max="1" 
            step="0.01" 
            defaultValue="0.7" 
            onChange={(e) => (audioRef.current.volume = Number(e.target.value))} 
          />
        </div>
      </footer>
    </div>
  );
}