import type { User } from "@/types/user.type";

export class UserModel implements User {
    constructor(
        public  id            : number,
        public  email         : string,
        private password_hash : string,
        public  name          : string,
        public  first_name    : string,
        public  created_at    : string
    ){}
}
