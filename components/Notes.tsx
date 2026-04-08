"use client";

import { useState, useEffect } from "react";

export default function Notes({
  startDate,
}: {
  startDate: string | null;
}) {
  const [note, setNote] = useState("");
  const [notes, setNotes] = useState<any>({});

  useEffect(() => {
    const saved = localStorage.getItem("planify-notes");
    if (saved) {
      setNotes(JSON.parse(saved));
    }
  }, []);

 useEffect(() => {
  if (startDate && notes[startDate]) {
    setNote(notes[startDate]);
  } else {
    setNote("");
  }
}, [startDate, notes]);

  const handleSave = () => {
    if (!startDate) return;

    const updatedNotes = {
      ...notes,
      [startDate]: note,
    };

    setNotes(updatedNotes);
    localStorage.setItem("planify-notes", JSON.stringify(updatedNotes));
  };

  const handleDelete = () => {
    if (!startDate) return;

    const updatedNotes = { ...notes };
    delete updatedNotes[startDate];

    setNotes(updatedNotes);
    localStorage.setItem("planify-notes", JSON.stringify(updatedNotes));
    setNote("");
  };

  return (
    <div className="mt-6 p-4 bg-gray-50 rounded-lg shadow">
      <h3 className="text-xl font-semibold mb-2 text-black">
        Date Description
      </h3>

      <p className="text-gray-600 mb-2">
        Selected Date: {startDate || "None"}
      </p>

      <textarea
        className="w-full border rounded-lg p-2 mb-3 text-black bg-white"
        rows={4}
        placeholder="Write description..."
        value={note}
        onChange={(e) => setNote(e.target.value)}
      />

      <div className="flex gap-2 mb-4">
        <button
          onClick={handleSave}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Save
        </button>

        <button
          onClick={handleDelete}
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          Delete
        </button>
      </div>

      {/* Saved Description */}
      {startDate && notes[startDate] && (
        <div className="p-3 bg-white border rounded-lg">
          <h4 className="font-semibold text-black mb-1">
            Saved Description
          </h4>
          <p className="text-gray-700">
            {notes[startDate]}
          </p>
        </div>
      )}
    </div>
  );
}