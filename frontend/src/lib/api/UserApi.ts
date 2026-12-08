type User = {
    id:string,
    username: string,
    email:string,
    password:string,
    npwp: string,
    address: string,
}

const api = import.meta.env.VITE_DATABASE_URL;

export const userRegister = async(user: User) => {
    return await fetch(`${api}/users`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Accept' : 'application/json',
        },
        body: JSON.stringify(user)
    });
}

export const userLogin = async({email, password}: {email: string, password: string}) => {
    return await fetch(`${api}/users/login`, {
        method: 'POST',
        headers: {
            'Content-Type':'application/json',
            'Accept' : 'application/json'
        },
        body: JSON.stringify({email, password}),
    })
}

export const userLogout = async() => {
    return await fetch(`${api}/users/logout`, {
        method: 'POST',
        headers: {
            'Content-Type':'application/json',
            'Accept' : 'application/json'
        },
    })
}