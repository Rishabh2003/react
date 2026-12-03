function Employee (props){
    
    
    
    
    return(
        

        <div>
            <h1>{greet(props.name)}</h1>
            <h2>Employee Information</h2>
            <p>Name: {props.name}</p>
            <p>Age: {props.age}</p> 
            <p>Position: Software Engineer</p>
        </div>
    );

}

function greet(name) {
  return `Nice to meet you, ${name}!`;
}

export default Employee 