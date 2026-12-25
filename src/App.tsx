import { artists } from "./data/artist.ts";
import ArtistCard from "./components/ArtistCard.tsx";
import './index.css'

export default function App() {
  return (
    <main className="container">
      <header className="hero">
        <h1>
          A list of hiphop artists i love
        </h1>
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
