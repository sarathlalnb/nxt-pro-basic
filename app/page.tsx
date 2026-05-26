"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [noteData, setNoteData] = useState([]);

  const [noteInp, setNoteInp] = useState({
    name: "",
    note: "",
  });

  const [editId, setEditId] = useState(null);

  const getData = async () => {
    let response = await fetch("/api/notes");
    let data = await response.json();
    setNoteData(data);
  };

  useEffect(() => {
    getData();
  }, []);

  const onSubmitClick = async () => {
    let response = await fetch("/api/notes", {
      method: "POST",
      body: JSON.stringify(noteInp),
    });

    console.log(response);
    getData();
  };

  const onEdit = async () => {
    let response = await fetch(`/api/notes/${editId}`, {
      method: "PUT",
      body: JSON.stringify(noteInp),
    });

    if (response.status == 200) {
      alert("edited");
      setEditId(null);
      setNoteInp({
        name: "",
        note: "",
      });
      getData();
    }
  };

  const onDeleteClick = async (id: string) => {
    let response = await fetch(`api/notes/${id}`, {
      method: "DELETE",
    });
    if (response.status == 200) {
      alert("deleted");
      getData();
    }
  };

  return (
    <>
      <div className="h-100 flex justify-center items-center">
        <div className="border-4 w-100 p-10 bg-amber-300 ">
          <h1 className="text-center text-3xl">Notes</h1>

          <div className="text-center">
            <input
              onChange={(e) => setNoteInp({ ...noteInp, name: e.target.value })}
              value={noteInp.name}
              placeholder="Name"
              className="border w-full mt-3"
              type="text"
            />
          </div>

          <textarea
            onChange={(e) => setNoteInp({ ...noteInp, note: e.target.value })}
            value={noteInp.note}
            rows={5}
            placeholder="Note"
            className="border w-full mt-3"
            name=""
            id=""
          ></textarea>

          <div className="flex justify-between">
            <button className="bg-black text-white p-2 rounded-full">
              Clear
            </button>
            {editId ? (
              <button
                onClick={onEdit}
                className="bg-black text-yellow-600 p-2 rounded-full"
              >
                Edit
              </button>
            ) : (
              <button
                onClick={onSubmitClick}
                className="bg-white text-black p-2 rounded-full"
              >
                Submit
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 mx-29 mt-3">
        {noteData?.map((eachData: any, index: number) => (
          <div key={index} className="border-4 p-6">
            <h1 className="text-3xl">{eachData.name}</h1>
            <p className="py-10">{eachData.note}</p>

            <div className="flex justify-between">
              <button
                onClick={() => {
                  setNoteInp(eachData);
                  setEditId(eachData._id);
                }}
                className="bg-black text-white p-2 rounded-full"
              >
                Edit
              </button>
              <button
                onClick={() => onDeleteClick(eachData._id)}
                className="bg-white text-black p-2 rounded-full"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
