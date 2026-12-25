export type Artist = {
    id: string;
    name: string;
    image: string;
    origin: string;
    description: string;
    formed?: string;
    albums: {
        title: string;
        year: number;
        cover: string;
    }[];
};
