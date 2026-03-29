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
    field: string;
    level: number;
    location: string;
    date: string;
    time: string;
    user: string;
    desc: string;
    userList: ReactList;
    currentUser: string;
}