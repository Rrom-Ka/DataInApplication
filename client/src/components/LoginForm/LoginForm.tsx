import { FC, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { z } from 'zod';
import { useForm } from "react-hook-form";
import { zodResolver } from '@hookform/resolvers/zod'
import "./LoginForm.css";
import { FormField } from "../FormField";
import { Button } from "../Button";
import { login } from "../../api/User"
import { queryClient } from "../../api/queryClient";

export interface LoginFormProps { }

//схема
const LoginSchema = z.object({
  email: z.string().min(5, 'Длинна E-mail не менее 5 символов'),
  password: z.string().min(8, 'Длинна пароля не менее 8 символов'),
})
//тип
type LoginForm = z.infer<typeof LoginSchema>

export const LoginForm: FC<LoginFormProps> = () => {
  const [emailError, setEmailError] = useState('');
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>({
    resolver: zodResolver(LoginSchema)
  })

  //для входа
  const loginMutation = useMutation({
    mutationFn: (data: {
      email: string;
      password: string;
    }) => login(data.email, data.password),
    //отслеживаем ошибку сервера и перезапускаем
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
    <form className="login-form" onSubmit={handleSubmit(({ email, password }) => {
      loginMutation.mutate({ email, password })
    })}>
      <FormField label="Email" errorMessage={errors.email?.message}>
        <input type="text" {...register('email')} />
      </FormField>
      <FormField label="Пароль" errorMessage={errors.password?.message}>
        <input type="password" {...register('password')} />
      </FormField>

      {loginMutation.error && <span style={{ color: 'red' }}>{emailError || loginMutation.error.message} </span>}

      <Button isLoading={loginMutation.isPending}>Войти</Button>
    </form>
  );
};
