type User = {
    id:string,
    name: string,
    password:string,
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

export const userLogin = async({name, password}: {name: string, password: string}) => {
    return await fetch(`${api}/users/login`, {
        method: 'POST',
        credentials: 'include',
        headers: {
            'Content-Type':'application/json',
            'Accept' : 'application/json'
        },
        body: JSON.stringify({name, password}),
    })
}

export const userLogout = async() => {
    return await fetch(`${api}/users/logout`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Accept': 'application/json' },
    });
}

export const getUsers = async() => {
    return await fetch(`${api}/users`, {
        credentials: 'include',
    });
}

export const getSession = async() => fetch(`${api}/users/session`, {
    credentials: 'include',
});


