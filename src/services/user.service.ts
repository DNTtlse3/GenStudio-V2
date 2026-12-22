import { UserRepository } from "@/database/repositories/user.repository";
import { User } from "@/types/user.type";


export class UserService {

    private repository = new UserRepository();

    getUserByEmail(email : number) : User {

        const user = this.repository.findByEmail(email);

        if(!user){
            throw new Error("Unknown user!");
        }

        return user;
    }

    addUser(data : User) : number {

        if(!data.email.trim()){
            throw new Error("Please provide a not empty email.");
        }

        if(!data.password_hash.trim()){
            throw new Error("Please provide a not empty password.");
        }

        if(!data.name.trim()){
            throw new Error("Please provide a not empty name.");
        }

        if(!data.first_name.trim()){
            throw new Error("Please provide a not empty first name");
        }

        return this.repository.create(data);


    }

    setUserName(id : number, name : string) : void {
        this.repository.updateName(id, name);
    }

    setUserFisrtName(id : number, first_name : string) : void {
        this.repository.updateFirstName(id, first_name);
    }

    setUserEmail(id : number, email : string) : void {
        this.repository.updateEmail(id, email);
    }

    setUserPasswordHash(id : number, password_hash : string) : void {
        this.repository.updatePasswordHash(id, password_hash);
    }

    deleteUser(id : number) : void {
        this.repository.deleteUser(id);
    }

}
