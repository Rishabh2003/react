import React, { useEffect } from "react";
import { Link, useParams } from "react-router-dom";

function Employee (){
    
    const [users, setUsers] = React.useState([]);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const response = await fetch('https://jsonplaceholder.typicode.com/users');
                const data = await response.json();
                setUsers(data);
            } catch (error) {
                console.error(error);
            }
        };

        fetchUsers();
    }, []);
    
    return(
        

        <div>
            {users.map(user => (
                <p key={user.id}>
                    <Link to={`/employee/${encodeURIComponent(user.name)}`}>
                        {user.name}
                    </Link>
                </p>
            ))}
        </div>
    );
}

export function EmployeeGreeting() {
    const { name } = useParams();

    return <h2>{greet(name)}</h2>;
}

function greet(name) {
  return `Nice to meet you, ${name}!`;
}
export default Employee 