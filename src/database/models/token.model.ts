import type { Token } from "@/types/token.type";

export class TokenModel implements Token {
    constructor(
        public  id         : number,
        public  session_id : number,
        public  type       : string,
        private value      : string,
        public  created_at : string,
        public  expired_at : string
    ){}
}
