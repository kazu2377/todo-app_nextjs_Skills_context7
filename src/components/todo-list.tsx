import { getTodos } from '@/lib/db';
import { TodoItem } from './todo-item';

export async function TodoList() {
    /*
      Rule 1.1: Defer Await Until Needed
      We fetch data here, inside the Suspense boundary of the parent page.
      This allows the page shell to load instantly.
    */
    const todos = await getTodos();

    if (todos.length === 0) {
        return (
            <div className="text-center py-10 text-zinc-500">
                No todos yet. Add one above!
            </div>
        );
    }

    return (
        <div className="space-y-3">
            {todos.map((todo) => (
                <TodoItem key={todo.id} todo={todo} />
            ))}
        </div>
    );
}
