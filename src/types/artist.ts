export interface Release {
    title: string;
    year: number;
    type: "Album" | "EP" | "Mixtape" | "Single";
    cover: string;
}

export interface Artist {
    id: string;
    name: string;
    image: string;
    origin: string;
    description: string;
    genre: string[];
    albums: Release[];
};


