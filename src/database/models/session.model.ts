import type { Session } from "@/types/session.type";

export class SessionModel implements Session {
    constructor(
        public id          : number,
        public user_id     : number,
        public title       : string,
        public description : string | null,
        public state       : string,
        public created_at  : string,
        public updated_at  : string | null
    ){}

}
