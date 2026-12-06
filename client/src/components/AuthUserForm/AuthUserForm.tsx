import { useQuery } from "@tanstack/react-query";
import { fetchMe } from "../../api/User";
import { queryClient } from "../../api/queryClient";
import { AuthForm } from "../AuthForm";

import "./AuthUserForm.css";

export const AuthUserForm = () => {

  let authQuery = useQuery({
    queryFn: () => fetchMe(),
    queryKey: ["users", "emeil", "me"], //?
    retry: 0
  }, queryClient);
  console.log('AUTh-authQuery.status- :', authQuery.status)

  return (
    <div className="account_container">
      <AuthForm />
    </div>
  )
};
