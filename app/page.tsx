import AddForm from "./components/AddForm";
import TasksTab from "./components/TasksTab";

export default function Home() {
  return (
    <div className="h-screen w-full flex items-center justify-center flex-col pt-10">
      <AddForm />
      <TasksTab />
    </div>
  );
}
