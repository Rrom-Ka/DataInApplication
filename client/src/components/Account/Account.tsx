import { useQuery } from "@tanstack/react-query";
import { fetchMe } from "../../api/User";
import { Loader } from "../Loader";
import { AuthForm } from "../AuthForm";
import { NoteForm } from "../NoteForm";
import { FetchNoteListView } from "../NotesListView/FetchNoteListView";
import { LogoutButton } from "../LogoutButton";
import { UserView } from "../UserView";
import { queryClient } from "../../api/queryClient";
import "./Account.css"

export const Account = () => {
  let meQuery;
  meQuery = useQuery({
    queryFn: () => fetchMe(),
    queryKey: ["users", "emeil", "me"], //?
    retry: 0
  }, queryClient);

  switch (meQuery.status) {
    case "pending":
      return <Loader />;

    case "error":
      return (
        <div className="account_container">
          <AuthForm />
        </div>
      );

    case "success":
      return (
        <div className="account_container">
          <div className="account__wrap account__wrap-top">
            <UserView />
            <LogoutButton />

          </div>
          <div className="account__wrap">
            <NoteForm />
            <FetchNoteListView />
          </div>
        </div>
      );

  }

}