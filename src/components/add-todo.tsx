'use client';

import { createTodoAction } from '@/app/actions';
import { useRef } from 'react';
import { useFormStatus } from 'react-dom';
import { Plus } from 'lucide-react';

function SubmitButton() {
    const { pending } = useFormStatus();

    return (
        <button
            type="submit"
            disabled={pending}
            className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2"
        >
            {pending ? (
                'Adding...'
            ) : (
                <>
                    <Plus className="w-5 h-5" />
                    Add
                </>
            )}
        </button>
    );
}

export function AddTodo() {
    const formRef = useRef<HTMLFormElement>(null);

    return (
        <form
            ref={formRef}
            action={async (formData) => {
                await createTodoAction(formData);
                formRef.current?.reset();
            }}
            className="flex gap-2 mb-8"
        >
            <input
                type="text"
                name="text"
                placeholder="What needs to be done?"
                required
                className="flex-1 px-4 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <SubmitButton />
        </form>
    );
}
