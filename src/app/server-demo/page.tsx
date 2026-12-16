import { connection } from 'next/server';
import { Suspense } from 'react';

async function ServerTime() {
  await connection();
  const time = new Date().toISOString();
  return <p>Время на сервере: {time}</p>;
}

export default function ServerDemo() {
  return (
    <div>
      <h1>Server Component</h1>
      <Suspense fallback={<p>Загрузка времени...</p>}>
        <ServerTime />
      </Suspense>
    </div>
  );
}