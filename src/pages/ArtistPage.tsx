import { Link, useParams } from "react-router-dom";
import { artists } from "../data/artist";

export default function ArtistPage() {
  const { id } = useParams();
  const artist = artists.find((a) => a.id === id);

  if (!artist) return <p className="container">Not found</p>;

  return (
    <main className="container artist-page">
      <Link to="/">← Back</Link>

      <img src={artist.image} alt={artist.name} />
      <h1>{artist.name}</h1>
      <p>{artist.origin}</p>
      <p>{artist.genre.join(", ")}</p>
      <p>{artist.description}</p>

      <h2>Discography</h2>
      <div className="artist-grid">
        {artist.albums.map((item) => (
          <div key={item.title} className="artist-card">
            <div className="artist-card-image">
              <img src={item.cover} alt={item.title} />
            </div>
            <p>{item.title}</p>
            <span>{item.type} · {item.year}</span>
          </div>
        ))}
      </div>
    </main>
  );
}
