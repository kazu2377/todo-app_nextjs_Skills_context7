import { unstable_cache } from 'next/cache';

export type Todo = {
    id: string;
    text: string;
    completed: boolean;
    createdAt: number;
};

// Simulate a database
let todos: Todo[] = [
    { id: '1', text: 'Learn Vercel Best Practices', completed: false, createdAt: Date.now() },
    { id: '2', text: 'Implement Server Actions', completed: true, createdAt: Date.now() - 1000 },
];

/**
 * Optimized: Use React.cache() for per-request deduplication (Rule 3.4)
 * If multiple components ask for todos in the same request, we only fetch once.
 */
export const getTodos = unstable_cache(
    async (): Promise<Todo[]> => {
        // Simulate network latency for Waterfall/Suspense demo
        await new Promise((resolve) => setTimeout(resolve, 1500));
        return [...todos].sort((a, b) => b.createdAt - a.createdAt);
    },
    ['getTodos'],
    { tags: ['todos'] }
);

export async function addTodo(text: string): Promise<Todo> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const newTodo: Todo = {
        id: Math.random().toString(36).slice(2),
        text,
        completed: false,
        createdAt: Date.now(),
    };
    todos.push(newTodo);
    return newTodo;
}

export async function toggleTodo(id: string): Promise<void> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    todos = todos.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
    );
}

export async function deleteTodo(id: string): Promise<void> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    todos = todos.filter((t) => t.id !== id);
}
