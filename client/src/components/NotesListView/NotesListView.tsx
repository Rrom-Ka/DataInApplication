import { FC } from "react";
import { NoteList } from "../../api/Note";

import "./NotesListView.css";
import { NoteView } from "../NoteView";

export interface NotesListViewProps {
  noteList: NoteList;
}

export const NotesListView: FC<NotesListViewProps> = ({ noteList }) => {
  console.log('NLV noteList', noteList)
  return (
    <ul className="note-list-view">
      {noteList.map((note) => (
        <li key={note.id}>
          <NoteView note={note} />
        </li>
      ))}
    </ul>
  );
};
