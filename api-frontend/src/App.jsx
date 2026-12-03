import "./App.css";

import AppHeading from "./Header";
import Home from "./Home";
import Spinner from "./Spinner";
import Failed from "./Failed"

import { useUsers, UserList } from "user-components";

function App() {

  const { usuarios, estado, cargar } = useUsers("http://localhost:3000/users");

  return (
    <section>
      <AppHeading onClick={cargar} usuarios={usuarios.length} estado={estado}/>

      <hr className="divider" />

      {estado !== "success" && (
        <div className="container">
          {estado === "idle" && <Home onClick={cargar}/>}

          {estado === "loading" && <Spinner />}

          {estado === "error" && <Failed onClick={cargar}/>}
        </div>
      )}

      {estado === "success" && <UserList usuarios={usuarios} />}
    </section>
  );
}

export default App;