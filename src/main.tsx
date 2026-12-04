import { StrictMode, useEffect, useState } from "react"
import { createRoot } from "react-dom/client"
import "./index.css"
import App from "./App.tsx"
import Admin from "./components/admin/admin"
import Download from "./routes/download"
import Downloads from "./routes/downloads"

type Route =
  | { page: "home" }
  | { page: "admin" }
  | { page: "downloads"; current: number }
  | { page: "download"; id: string }

function decode(value: string) {
  try {
    return decodeURIComponent(value)
  } catch {
    return value
  }
}

function readRoute(): Route {
  const raw = window.location.hash.replace(/^#/, "")

  if (raw.startsWith("/admin")) {
    return { page: "admin" }
  }

  const [path, query = ""] = raw.split("?")
  const parts = path.split("/").filter(Boolean)

  if (parts[0] === "download") {
    if (parts[1]) {
      return { page: "download", id: decode(parts[1]) }
    }

    const current = Math.max(
      1,
      Number(new URLSearchParams(query).get("p")) || 1,
    )
    return { page: "downloads", current }
  }

  return { page: "home" }
}

function Root() {
  const [route, setRoute] = useState(readRoute)

  useEffect(() => {
    const onHashChange = () => setRoute(readRoute())

    window.addEventListener("hashchange", onHashChange)
    return () => window.removeEventListener("hashchange", onHashChange)
  }, [])

  switch (route.page) {
    case "admin":
      return <Admin />
    case "downloads":
      return (
        <Downloads
          page={route.current}
          onPage={(next) => {
            window.location.hash =
              next > 1 ? `#/download?p=${next}` : "#/download"
          }}
        />
      )
    case "download":
      return <Download id={route.id} />
    default:
      return <App />
  }
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Root />
  </StrictMode>,
)
