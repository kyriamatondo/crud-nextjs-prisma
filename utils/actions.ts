"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "./db";
import { redirect } from "next/navigation";

export const getAllTasks = async () => {
  const allTasks = await prisma.task.findMany({
    orderBy: {
      createAt: "desc",
    },
  });
  return allTasks;
};

export const createTask = async (formData: FormData) => {
  await new Promise((resolve) => setTimeout(resolve, 2000));
  const task = formData.get("task") as string;
  await prisma.task.create({
    data: {
      content: task,
    },
  });
  revalidatePath("/");
};

export const deleteTask = async (formData: FormData) => {
  await new Promise((resolve) => setTimeout(resolve, 2000));
  const id = formData.get("id") as string;
  await prisma.task.delete({
    where: { id },
  });
  revalidatePath("/");
};

export const getTask = async (id: string) => {
  const updateTask = prisma.task.findUnique({
    where: { id },
  });
  return updateTask;
};

export const updateTask = async (formData: FormData) => {
  try {
    const id = formData.get("id") as string;
    const content = formData.get("task") as string;
    const completed = formData.get("completed") === "on";

    await prisma.task.update({
      where: { id },
      data: { content, completed },
    });
  } catch (error) {
    console.log("Erreur lors de la modification...");
  } finally {
    redirect("/");
  }
};
