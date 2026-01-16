'use client';

import { Todo } from '@/lib/db';
import { toggleTodoAction, deleteTodoAction } from '@/app/actions';
import { useTransition } from 'react';
/* 
  Rule 2.1: Avoid Barrel File Imports 
  Import icons directly to reduce bundle size
*/
import { Check, Trash2, Square } from 'lucide-react';

export function TodoItem({ todo }: { todo: Todo }) {
    const [isPending, startTransition] = useTransition();

    const handleToggle = () => {
        // Rule 5.7: Use Transitions for Non-Urgent Updates
        // This allows the UI to stay responsive while the server processes the request
        startTransition(async () => {
            await toggleTodoAction(todo.id, todo.completed);
        });
    };

    const handleDelete = () => {
        startTransition(async () => {
            await deleteTodoAction(todo.id);
        });
    }

    return (
        <div
            className={`flex items-center justify-between p-4 bg-white dark:bg-zinc-800 rounded-lg shadow-sm border border-zinc-200 dark:border-zinc-700 transition-opacity ${isPending ? 'opacity-50' : 'opacity-100'}`}
        >
            <div className="flex items-center gap-3">
                <button
                    onClick={handleToggle}
                    disabled={isPending}
                    className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-md p-1"
                    aria-label={todo.completed ? "Mark as incomplete" : "Mark as complete"}
                >
                    {todo.completed ? (
                        <Check className="w-6 h-6 text-green-500" />
                    ) : (
                        <Square className="w-6 h-6" />
                    )}
                </button>
                <span className={`text-lg ${todo.completed ? 'line-through text-zinc-400' : 'text-zinc-800 dark:text-zinc-100'}`}>
                    {todo.text}
                </span>
            </div>
            <button
                onClick={handleDelete}
                disabled={isPending}
                className="text-zinc-400 hover:text-red-500 transition-colors p-2 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-700"
                aria-label="Delete todo"
            >
                <Trash2 className="w-5 h-5" />
            </button>
        </div>
    );
}
