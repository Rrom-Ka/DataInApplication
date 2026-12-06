import { useEffect, useState } from 'react';
import { z } from 'zod';
import { validateResponse } from "../api/validateResponse";

import { useQuery } from "@tanstack/react-query";
import { queryClient } from "../api/queryClient";

//схемы для валидации заметки
export const NoteSchema = z.object({
    id: z.string(),
    title: z.string(),
    text: z.string(),
    userId: z.string(),
    createdAt: z.number()
})
export const NoteList = z.array(NoteSchema);
export const FetchNoteListSchema = z.object({
    list: NoteList,
})

//выводим типы из схемы заметок и списка заметок
export type Note = z.infer<typeof NoteSchema>;
export type NoteList = z.infer<typeof NoteList>;
export type FetchNoteListResponse = z.infer<typeof FetchNoteListSchema>;

//получение заметок
function fetchNoteList(): Promise<FetchNoteListResponse> {
    return fetch("/api/notes")
        .then((response) => response.json())
        .then((data) => FetchNoteListSchema.parse(data));
}

export function useNoteListQuery() {
    const noteListQuery = useQuery({
        queryFn: () => fetchNoteList(),
        queryKey: ["notes"],
    }, queryClient);
    return noteListQuery;
}

//сотояния запросов в виде интерфейсов
interface IdleRequstState {
    status: "idle";
}
//состояние загурзки
interface LoadingRequestState {
    status: "pending";
}
//состояние успеха
interface SuccessRequestState {
    status: "success";
    data: NoteList; //данные которые вернул сервер
}
//состояние ошибки
interface ErrorRequestState {
    status: "error";
    error: unknown;//произошедшая ошбка
}

// объединяем в один - состяние запроса
type RequestState =
    | IdleRequstState
    | LoadingRequestState
    | SuccessRequestState
    | ErrorRequestState;

//хук для получения данных
//созможно нигде не используется
export function useNoteList() {
    const [state, setState] = useState<RequestState>({ status: "idle" });
    useEffect(() => {
        if (state.status === "pending") {
            fetchNoteList()
                .then((data) => {
                    setState({ status: "success", data: data.list })
                })
                .catch((error) => {
                    setState({ status: "error", error });
                })
        }
    }, [state])
    useEffect(() => {
        setState({ status: "pending" });
    }, []);
    const refetch = () => {
        setState({ status: "pending" })
    };

    return {
        state,
        refetch,
    };
}

//--------------
// созание  Заметок
//--------------
type NotesData = {
    title: string,
    text: string
}

export function createNotes(data: NotesData): Promise<void> {
    return fetch("api/notes", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data)
    })
        .then(validateResponse)
        .then(() => undefined)

}