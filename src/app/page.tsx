'use client'

import { useQuery } from '@tanstack/react-query'
import { useCounterStore } from '@/stores/counter'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

interface Todo {
  userId: number
  id: number
  title: string
  completed: boolean
}

async function fetchTodo(): Promise<Todo> {
  const res = await fetch('https://jsonplaceholder.typicode.com/todos/1')
  if (!res.ok) throw new Error('Failed to fetch')
  return res.json()
}

export default function Home() {
  const { data, isLoading } = useQuery({
    queryKey: ['todo'],
    queryFn: fetchTodo,
  })

  const { count, increment, decrement, reset } = useCounterStore()

  return (
    <div className="min-h-screen bg-background font-sans antialiased">
      <main className="mx-auto flex max-w-2xl flex-col items-center gap-8 py-24 px-4">
        <h1 className="text-3xl font-semibold tracking-tight">
          Next.js + TanStack + Zustand + shadcn/ui
        </h1>

        <Card className="w-full">
          <CardHeader>
            <CardTitle>TanStack Query Demo</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <p className="text-muted-foreground">Loading...</p>
            ) : (
              <p className="text-sm text-muted-foreground">
                Fetched: {data?.title ?? 'N/A'}
              </p>
            )}
          </CardContent>
        </Card>

        <Card className="w-full">
          <CardHeader>
            <CardTitle>Zustand Counter</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-mono font-bold">{count}</span>
              <div className="flex gap-2">
                <Button onClick={decrement} variant="outline" size="sm">
                  -1
                </Button>
                <Button onClick={increment} size="sm">
                  +1
                </Button>
                <Button onClick={reset} variant="secondary" size="sm">
                  Reset
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
