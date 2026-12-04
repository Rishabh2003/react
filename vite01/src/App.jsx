import Chai from  "./chai"
import Employee, { EmployeeGreeting } from "./employee";
import Welcome from "./welcome";
import Counter from "./counter";
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";


function App() {
  
      return(
        <>
        <Header/>
        
        <BrowserRouter>
          <nav>
            <Link to="/Welcome">Welcome</Link>
            {" | "}
            <Link to="/">Counter</Link>
            {" | "}
            <Link to="/chai">About</Link>
            {" | "}
            <Link to="/employee">Employee</Link>
          </nav>
          <Routes>
            <Route path="/" element={<Counter />  }/>
          </Routes>
          <Routes>
            <Route path="/Welcome" element={<Welcome />  }/>
          </Routes>
          <Routes>
            <Route path="/employee" element={<Employee />  }/>
          </Routes>
          <Routes>
            <Route path="/employee/:name" element={<EmployeeGreeting />} />
          </Routes>
          <Routes>
            <Route
              path="/chai" element={<Chai />}/>
          </Routes>
        </BrowserRouter>

        </> 
    
  );
}

function Header() {
  return (
    
      <h1>My App</h1>
    
  );
}

function Home() {
  return (
    <div>
      <Header />
      <p>Welcome to the home page!</p>
    </div>
  );
}

export default App
