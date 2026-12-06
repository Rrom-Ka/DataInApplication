import { FC, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { z } from "zod";
import { createNotes } from "../../api/Note";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { FormField } from "../FormField";
import { Button } from "../Button";
import "./NoteForm.css";
import { queryClient } from "../../api/queryClient";

//интерейс
export interface NoteFormProps { }

//СХЕМА
const NoteFormSchema = z.object({
  title: z.string()
    .min(5, "Длинна заголовка не менее 5 сиволов"),
  text: z.string()
    .min(10, "Длинна заемтки не менее 10 символов")
    .max(300, "Длинна заметки не более 300 символов"),
})

//ТИП
type NoteForm = z.infer<typeof NoteFormSchema>

//Функция
export const NoteForm: FC<NoteFormProps> = () => {
  const [titleError, setTitleError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<NoteForm>({
    resolver: zodResolver(NoteFormSchema),
  });

  const createNotesMutation = useMutation(
    {
      mutationFn: createNotes,
      //ошибка
      onError: (titleError) => {
        setTitleError(JSON.parse(titleError.message)[0].message),
          JSON.parse(titleError.message)[0].message
      },
      //--
      onSuccess() {
        queryClient.invalidateQueries({ queryKey: ["notes"] }),
          reset()
      }
    },
    queryClient
  );

  return (
    <form className="note-form" onSubmit={handleSubmit((data) => {
      createNotesMutation.mutate(data)
    })}>
      <FormField label="Заголовок" errorMessage={errors.title?.message}>
        <input
          type="text"
          {...register("title")}
        />
      </FormField>
      <FormField label="Текст" errorMessage={errors.text?.message}>
        <textarea
          {...register("text")}
        />
      </FormField>
      {createNotesMutation.error && <span style={{ color: 'red' }}>{titleError || createNotesMutation.error.message}</span>}
      <Button isLoading={createNotesMutation.isPending}>Сохранить</Button>
    </form>
  );
};
