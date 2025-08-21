import { getTask, updateTask } from "@/utils/actions";
import Link from "next/link";

interface Params {
  id: string;
  content: string;
  completed: boolean;
}

interface UpdatedPageProps {
  params: Params;
}

export default async function page({ params }: UpdatedPageProps) {
  const task = await getTask(params.id);

  if (!task) {
    return "";
  }

  const { id, content, completed } = task;

  return (
    <div className="h-screen w-full flex items-center justify-center flex-col pt-10">
      <Link href="/">Retour</Link>
      <form
        action={updateTask}
        className="max-w-[700px] flex items-center flex-col justify-center my-2"
      >
        <input type="hidden" name="id" value={id} />
        <input
          required
          name="task"
          defaultValue={content}
          placeholder="Ajouter une tache..."
          type="text"
          className="h-[50px] border border-gray-300 p-2 "
        />
        <div className="flex items-center gap-2">
          <label htmlFor="completed">Completed</label>
          <input
            defaultChecked={completed}
            type="checkbox"
            name="completed"
            id=""
            className="border gray-300"
          />
        </div>
        <button
          type="submit"
          className="text-white bg-green-500 hover:bg-green-600 p-3"
        >
          Modifier
        </button>
      </form>
    </div>
  );
}
