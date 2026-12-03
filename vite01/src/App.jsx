import Chai from  "./chai"
import Employee from "./employee";
import Welcome from "./welcome";

function App() {
  
      return(
        <>
        <Header/>
        <Chai/>
        <Welcome/>  
        <Employee name="Rishabh" age={25} />
        <Employee name="mary" age={30} />  
        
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
