"use client";

import { createTask } from "@/utils/actions";
import { useFormStatus } from "react-dom";

export default function AddForm() {
  const Btn = () => {
    const { pending } = useFormStatus();
    return (
      <button
        type="submit"
        disabled={pending}
        className=" text-white bg-green-500 hover:bg-green-600 p-3"
      >
        {pending ? "Création en cours..." : "Ajouter"}
      </button>
    );
  };

  return (
    <form action={createTask} className="max-w-[700px] flex items-center mb-2">
      <input
        required
        name="task"
        type="text"
        placeholder="Ajouter une tache..."
        className="h-[50px] border border-gray-300 p-2"
      />
      <Btn />
    </form>
  );
}
