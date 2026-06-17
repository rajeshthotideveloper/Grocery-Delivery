import { Outlet } from "react-router-dom"


const AppLayout = () => {
  return (
    <>
    <p>navbar</p>
    <p>banner</p>
    <main className="min-h-screen">
        <Outlet/>
    </main>
    <p>footer</p>
    <p>cardsidebar</p>
    </>
  )
}

export default AppLayout