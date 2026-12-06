import { FC } from "react";
import { User } from "../../api/User";

import "./UserView.css";

import { useQuery } from '@tanstack/react-query';
import {fetchMe}from '../../api/User';
import {queryClient} from '../../api/queryClient'

export interface UserViewProps {
  user: User;
}

export const UserView:FC = () => {
  const userViewQuery = 
        useQuery({
            queryFn: () => fetchMe(),
            queryKey: ["users", "emeil", "me"]
        },
        queryClient //создан в api/queryClient.ts
        );
  const username = `${userViewQuery.data?.username} E-mail: ${userViewQuery.data?.email}`;

  return (
    <div className="user-view">
      <div className="user-view__logo">
        {username.slice(0, 1).toUpperCase()}
      </div>
      <span className="user-view__name">{username}</span>
    </div>
  );
};
