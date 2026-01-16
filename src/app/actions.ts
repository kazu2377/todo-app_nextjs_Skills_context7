'use server';

import { revalidateTag } from 'next/cache';
import { addTodo, toggleTodo, deleteTodo, Todo } from '@/lib/db';
import { after } from 'next/server';

// Rule 3.5: Use after() for non-blocking operations like logging
function logAction(action: string, data: any) {
    // In a real app, this would be an analytics call
    console.log(`[Analytics] Action performed: ${action}`, data);
}

export async function createTodoAction(formData: FormData) {
    const text = formData.get('text') as string;
    if (!text || text.trim() === '') return;

    await addTodo(text);

    // Non-blocking logging
    after(() => {
        logAction('create_todo', { length: text.length });
    });

    revalidateTag('todos', 'default');
}

export async function toggleTodoAction(id: string, currentState: boolean) {
    await toggleTodo(id);

    after(() => {
        logAction('toggle_todo', { id, newState: !currentState });
    });

    revalidateTag('todos', 'default');
}

export async function deleteTodoAction(id: string) {
    await deleteTodo(id);

    after(() => {
        logAction('delete_todo', { id });
    });

    revalidateTag('todos', 'default');
}
