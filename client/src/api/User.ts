import { z } from 'zod'
import { validateResponse } from './validateResponse';

//создаем схему для типа USer
export const UserSchema = z.object({
    id: z.string(),
    email: z.string(),
    username: z.string(),
})
export const UserSchemaError = z.object({
    id: z.string(),
    email: z.string(),
    emailEror: z.string().email(),
    username: z.string(),
})
//получаем тип
export type User = z.infer<typeof UserSchema>
export type UserError = z.infer<typeof UserSchemaError>

//функция регистрации
export function registerUser(
    username: string,
    email: string,
    password: string): Promise<void> {
    return fetch("/api/register", { //возможно api/
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, email, password }),
    })
        .then(validateResponse)
        .then(() => undefined);
}

//Функция вход зарегестрированного пользователя
export function login(email: string, password: string): Promise<void> {
    return fetch("/api/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password })
    })
        .then(validateResponse)
        .then(() => undefined)
}

//полученые данных пользвателя

export function fetchMe(): Promise<User> {
    //зарпрос для получения себя
    return fetch("/api/users/me")
        .then(validateResponse)//валидируем запрос, если пользователь не авторизвона сервер вернет  №403
        .then((response) => response.json())//если ошибки нет преобразуем в json
}

//прекращение авторизации пользователя, параметров не принимает.

export function logout(): Promise<void> {
    return fetch("/api/logout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
    }).then(() => undefined)
}
