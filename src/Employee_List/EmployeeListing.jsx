import { Component } from "react";
export class EmployeeListing extends Component{
    constructor(){
        super()
        this.state=
        {
            employees:[
           { 
            empId:1001,
            empName:"Ramya",
            designation:"Software Developer",
            exp:"3 years",
            qualification:"B-Tech IT"

           },
           { 
            empId:1002,
            empName:"Senthil",
            designation:"Software Engineer",
            exp:"5 years",
            qualification:"MSC Software Engineer"

           },
           { 
            empId:1003,
            empName:"Ranjana",
            designation:"Cloud Engineer",
            exp:"2 years",
            qualification:"BE -CSC"

           },
           { 
            empId:1004,
            empName:"Ram",
            designation:"Manager",
            exp:"8 years",
            qualification:"BE ECE"

           }

        ]
    }

    }
    render(){
        return (<div>
            <h1 style={{
                color:"Red",
                textAlign:"center"
            }}>Employee List</h1>
            {this.state.employees.length>0 ?(
                <table border="2" style={{ margin: "auto" }}>
        <thead style={{backgroundColor:"teal"}}>
             <tr>
                <th>Employee ID</th>
                <th>Employee Name</th>
                <th>Designation</th>
                <th>Experience</th>
                <th>Qualification</th>
             </tr>
            </thead>
            <tbody>
            {this.state.employees.map((value,index)=>
             {
                const {empId,empName,designation,exp,qualification}=value
                return <tr key={empId}>
                <td>{empId}</td>   
                <td>{empName}</td> 
                <td>{designation}</td>
                <td>{exp}</td>
                <td>{qualification}</td>
                </tr>
                 
            })}
            </tbody>
                </table>
             
        )
            :
            (<h1>NoRecords found</h1>)
            
    }
        </div>)
    }
}
