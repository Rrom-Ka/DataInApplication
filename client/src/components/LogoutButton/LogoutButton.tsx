import { MouseEventHandler } from "react";
import { logout } from "../../api/User";

import { Button } from "../Button";
import "./LogoutButton.css";
import { useMutation } from "@tanstack/react-query";
import { queryClient } from "../../api/queryClient";

export const LogoutButton = () => {
  const logoutMutation = useMutation({
    mutationFn: () => logout(),
    onSuccess() {
      queryClient.invalidateQueries();
    }
  }, queryClient);

  const handleSubmit: MouseEventHandler<HTMLButtonElement> = () => {
    logoutMutation.mutate()
  };
  return (
    <div className="logout-button">
      <Button kind="secondary" isLoading={logoutMutation.isPending} onClick={handleSubmit}>Выйти</Button>
    </div>
  );
};
