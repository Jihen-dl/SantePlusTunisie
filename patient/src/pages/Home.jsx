import Nav from "../components/Calendar/nav/MainNav";
import Sidebar from "../components/sidebar/SideBar";
import { Outlet } from 'react-router-dom';

function Home() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar fixe */}
      <Sidebar />

      {/* Contenu principal */}
      <div className="flex-1 flex flex-col ml-[250px] pt-5"> {/* Ajuster la marge selon la largeur de la sidebar */}
        {/* Navbar fixe */}
        <Nav />

        {/* Contenu scrollable */}
        <div className="flex-1 overflow-y-auto pt-4 p-6"> {/* pt-4 pour l'espace sous la navbar */}
          <Outlet />
        </div>
      </div>
    </div>
  )
}

export default Home;