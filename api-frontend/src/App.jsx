import { useState } from "react";
import "./App.css";

import { fetchUsers } from "./scripts/getUsers";

import AppHeading from "./Header";
import Home from "./Home";
import Spinner from "./Spinner";
import Failed from "./Failed"
import UserCard from "./UserCard";

function App() {
  const [usuarios, setUsers] = useState([]);
  const [estado, setEstado] = useState("idle");

  const getUsers = async () => {
    setEstado("loading");
    try {
      const datos = await fetchUsers();
      setUsers(datos.users);
      setEstado("success");
    } catch (err) {
      console.error(err);
      setEstado("error");
    }
  };

  return (
    <section>
      <AppHeading onClick={getUsers} usuarios={usuarios.length} estado={estado}/>

      <hr className="divider" />

      {estado !== "success" && (
        <div className="container">
          {estado === "idle" && <Home onClick={getUsers}/>}

          {estado === "loading" && <Spinner />}

          {estado === "error" && <Failed onClick={getUsers}/>}
        </div>
      )}

      {estado === "success" && (
        <ul className="user-grid">
          {usuarios.map((u) => (
            <li key={u.id} className="user-grid__item">
              <UserCard user={u} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default App;