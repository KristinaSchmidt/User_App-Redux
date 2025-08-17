import Filter from "./components/Filter";
import UserList from "./components/UserList";
import "./App.css";

function App() {
  return (
    <div className="app">
      <h1>User</h1>
      <Filter />
      <UserList />
    </div>
  );
}

export default App;
