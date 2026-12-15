export type UserResponse = {
    id: string;
    name: string;
    password: string;
    token?: string;
}

export type CreateUserRequest = {
    name:string,
    password:string
}
