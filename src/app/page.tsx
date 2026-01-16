import { Suspense } from 'react';
import { TodoList } from '@/components/todo-list';
import { AddTodo } from '@/components/add-todo';

function TodoSkeleton() {
  return (
    <div className="space-y-3 animate-pulse">
      {[1, 2, 3].map((i) => (
        <div key={i} className="h-16 bg-zinc-200 dark:bg-zinc-800 rounded-lg" />
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-50 dark:bg-zinc-900 py-10 px-4">
      <div className="max-w-md mx-auto">
        <header className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100 mb-2">
            Tasks
          </h1>
          <p className="text-zinc-500">
            High performance React Server Components demo
          </p>
        </header>

        {/* 
          This component handles its own state and doesn't need to wait for data 
        */}
        <AddTodo />

        {/* 
          Rule 1.5: Strategic Suspense Boundaries
          The shell of the application loads immediately.
          Only the list of todos waits for the "slow" database.
        */}
        <Suspense fallback={<TodoSkeleton />}>
          <TodoList />
        </Suspense>
      </div>
    </main>
  );
}
