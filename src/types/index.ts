export interface Post {
    id : number;
    userId: number;
    title: string;
    body : string;
}

export interface Todo {
    id: number;
    userId: number;
    title: string;
    completed: boolean
}


export interface User {
    id: number;
    name: string;
    email: string;
    phone : string;
    address : {
        street: string;
        suite: string;
        city : string; 
        zipcode: string;
        geo : {
            lat: string;
            lng : string
        }
    }
}