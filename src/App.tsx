import { Routes, Route } from "react-router-dom";
import { artists } from "./data/artist";
import ArtistCard from "./components/ArtistCard";
import ArtistPage from "./pages/ArtistPage";
import "./index.css";

function Home() {
  return (
    <main className="container">
      <header className="hero">
        <h1>A list of hiphop artists i love</h1>
      </header>

      <section className="artists-section">
        <div className="section-heading">
          <h2>ARTISTS</h2>
          <span>0{artists.length} featured</span>
        </div>

        <div className="artist-grid">
          {artists.map((artist) => (
            <ArtistCard key={artist.id} artist={artist} />
          ))}
        </div>
      </section>
    </main>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/artists/:id" element={<ArtistPage />} />
    </Routes>
  );
}
