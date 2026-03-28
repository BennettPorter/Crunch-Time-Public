
export interface ButtonInterface {
    text: string;
    status?: "yes" | "maybe" | "no";
    href: string;
    count: number;
}

export interface PostCardInterface {
    field: string;
    level: number;
    location: string;
    date: string;
    time: string;
    user: string;
    desc: string;
}