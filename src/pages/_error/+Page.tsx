import { Show } from 'solid-js'
import { usePageContext } from 'vike-lite-solid'

export default function Page() {
  const pageContext = usePageContext()
  return (
    <Show when={pageContext.is404} fallback={
      <>
        <h1>500 Internal Server Error</h1>
        <p>Something went wrong.</p>
      </>
    }>
      <h1>404 Page Not Found</h1>
      <p>This page could not be found.</p>
    </Show>
  )
}
