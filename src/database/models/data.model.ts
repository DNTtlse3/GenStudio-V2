import type { Data } from "@/types/data.type";

export class DataModel implements Data {
    constructor(
        public  id         : number,
        public  session_id : number,
        public  type       : string,
        private content    : string | null,
        public  created_at : string,
        public  updated_at : string | null,
    ){}
}
