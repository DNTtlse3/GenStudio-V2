export interface Session {
    id          : number;
    user_id     : number;
    title       : string;
    description : string | null;
    state       : string;
    created_at  : string;
    updated_at  : string | null,
}
