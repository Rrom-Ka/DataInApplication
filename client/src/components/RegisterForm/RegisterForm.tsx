import { FC, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { z } from 'zod';
import { useForm } from "react-hook-form";
import { zodResolver } from '@hookform/resolvers/zod'

import "./RegisterForm.css";
import { FormField } from "../FormField";
import { Button } from "../Button";

import { registerUser } from "../../api/User"
import { queryClient } from "../../api/queryClient";

export interface RegisterFormProps { }

//схема
const RegisterSchema = z.object({
  username: z.string().min(5, 'Длинна имени не менее 5 символов'),
  email: z.string().email('E-mail не соответствует формату'),
  password: z.string().min(8, 'Длинна пароля не менее 8 символов'),
})
//тип
type RegisterForm = z.infer<typeof RegisterSchema>

export const RegisterForm: FC<RegisterFormProps> = () => {
  const [emailError, setEmailError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterForm>({
    resolver: zodResolver(RegisterSchema)
  })

  const registerMutation = useMutation({
    mutationFn: (data: {
      username: string;
      email: string;
      password: string;
    })=> registerUser(data.username, data.email, data.password),
    onError: (emailError) => {
      setEmailError(JSON.parse(emailError.message)[0].message),
        JSON.parse(emailError.message)[0].message
    },
//помечаем запрос как не актуальный

    onSuccess() {
      queryClient.invalidateQueries({ queryKey: ["users", "emeil", "me"] })
    },
  },
  queryClient
  );

  return (
    <form className="register-form" onSubmit={handleSubmit(({ username, email, password }) => {
      console.log('button register')
      registerMutation.mutate({ username, email, password })
    })}>
      <FormField label="Имя" errorMessage={errors.username?.message}>
        <input  type="text" {...register('username')} />
      </FormField>
      <FormField label="Email" errorMessage={errors.email?.message}>
      <input  type="text" {...register('email')} />
      </FormField>
      <FormField label="Пароль" errorMessage={errors.password?.message}>
      <input type="password" {...register('password')} />
      </FormField>

      {registerMutation.error && <span style={{color: 'red'}}>{emailError || registerMutation.error.message} </span>}

      <Button isLoading = {registerMutation.isPending}>Зарегистрироваться</Button>
      {/* <UserView /> */}
    </form>
  );
};
