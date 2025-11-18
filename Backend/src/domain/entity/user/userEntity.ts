interface User{
    userId?:string;
    userName:string;
    email:string;
    phoneNumber:string;
    password:string;
    preference:string[] | string
}

export class UserEntity{
    public userId?:string;
    public userName:string;
    public email:string;
    public phoneNumber:string;
    public preference:string[] | string;
    public password:string;

    constructor(public userData:User){
        this.userId=userData.userId
        this.userName=userData.userName
        this.email=userData.email
        this.phoneNumber=userData.phoneNumber
        this.preference=userData.preference
        this.password=userData.password
    }
}