import { FC, useState, FormEventHandler } from "react";
import { useMutation } from "@tanstack/react-query";
import { z } from 'zod';
import { useForm } from "react-hook-form";
import {zodResolver} from  '@hookform/resolvers/zod'

import "./LoginForm.css";
import { FormField } from "../FormField";
import { Button } from "../Button";

import { User, login } from "../../api/User"
import { queryClient } from "../../api/queryClient";

export interface LoginFormProps { }
//схема
const LoginSchema = z.object({
  email: z.string().min(10, 'Длинна'),
  password: z.string().min(10, 'Длинна'),
})

type LoginForm = z.infer<typeof LoginSchema>

export const LoginForm: FC<LoginFormProps> = () => {
  // const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const { 
    register,
    handleSubmit,
    formState: {errors},
  } =  useForm<LoginForm>({
    resolver: zodResolver(LoginSchema)
  })

  //для входа
  const loginMutation = useMutation(
    {
    mutationFn:(data: {
      email:string;
      password:string;
    }) => login(data.email, data.password),
    //помечаем запрос как не актуальный
    onSuccess() {
      queryClient.invalidateQueries({queryKey: [ "email", "me"]})
    }
  },
  queryClient
  );

  

  // const handleSubmit: FormEventHandler<HTMLFormElement> = (event) => {
  //   event.preventDefault();
  //   loginMutation.mutate();
  //   if(loginMutation.error) {
  //     console.log('message-', loginMutation.error.message)
  //     console.log('loginMutation-', loginMutation.error)
  //   }else{
  //     console.log('not ERROR')
  //   }
  // };

  return (
    <form className="login-form" onSubmit={handleSubmit(({email}) =>{
      loginMutation.mutate({email, password})
    })}>
      <FormField label="Email" errorMessage={errors.email?.message}>
        <input 
        type="text"
        // name="email"
        // value={email}
        // onChange={(event) => setEmail(event.target.value)}
        {...register("email")}
        />
      </FormField>
      <FormField label="Пароль">
        <input 
        type="password" 
         name="password"
         onChange={(event) => setPassword(event.target.value)}
         value={password}
        />
      </FormField>

      {loginMutation.error && <span>{loginMutation.error.message}</span>}

      <Button  isLoading={loginMutation.isPending}>Войти</Button>
    </form>
  );
};
