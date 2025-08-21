"use client";

import { deleteTask } from "@/utils/actions";

import { useFormStatus } from "react-dom";

interface DeleteButtonProps {
  id: string;
}

export default function DeleteButton({ id }: DeleteButtonProps) {
  const Btn = () => {
    const { pending } = useFormStatus();
    return (
      <button
        disabled={pending}
        className="text-white bg-red-500 hover:bg-red-600 p-3"
      >
        {pending ? "Suppression..." : "Supprimer"}
      </button>
    );
  };

  return (
    <form action={deleteTask}>
      <input type="hidden" name="id" value={id} />
      <Btn />
    </form>
  );
}
