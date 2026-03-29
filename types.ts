import { Post } from "./app/index";

export type Status = "yes" | "maybe" | "no"

export type ReactRow = {name: string; status: Status};

export type ReactList = ReactRow[];

export interface ButtonInterface {
    text: string;
    status: Status;
    href: string;
    onPress: () => void;
    pressable?: boolean;
}

export interface PostCardInterface {
    post: Post;
    currentUser: string;
    setPost: (updatedPost: Post) => void;
}