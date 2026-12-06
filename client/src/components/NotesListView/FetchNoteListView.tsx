import { NotesListView } from ".";
import { useNoteListQuery } from "../../api/Note"
import { Loader } from "../Loader";
import { Button } from "../Button";


export const FetchNoteListView = () => {
    const noteListQuery = useNoteListQuery()
    switch (noteListQuery.status) {
        case "pending":
            return <Loader />;

        case "success":
            return <NotesListView noteList={noteListQuery.data.list} />;

        case "error":
            return <div>
                <span>Произошла ошибка</span>
                <Button onClick={() => noteListQuery.refetch()}>Повторить запрос</Button>
            </div>
    }
}