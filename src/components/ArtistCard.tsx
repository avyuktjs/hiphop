import type { Artist } from "../types/artist";
import { Link } from "react-router-dom";

interface ArtistCardProps {
  artist: Artist;
}

export default function ArtistCard({ artist }: ArtistCardProps) {
  return (
    <Link to={`/artists/${artist.id}`} className="artist-card">
      <div className="artist-card-image">
        <img src={artist.image} alt={artist.name} />
      </div>

      <div className="artist-card-info">
        <h2>{artist.name}</h2>
        <p>{artist.origin}</p>
      </div>
    </Link>
  );
}

