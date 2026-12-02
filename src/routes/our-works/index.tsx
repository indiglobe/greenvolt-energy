import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/our-works/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/our-works/"!</div>
}
