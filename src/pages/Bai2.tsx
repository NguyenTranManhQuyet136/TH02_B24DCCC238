import axios from "axios";
import { useEffect, useState } from "react";

const Bai2 = () => {
    const [studentList, setStudentList] = useState([{
        id: "",
        name: "",
        email: "",
    }])

    useEffect(() => {
        const getData = async () => {
            const res = await axios.get("https://jsonplaceholder.typicode.com/users") 
            console.log(res.data)
            setStudentList(res.data)
        }
        getData()
    },[])

    return ( 
        <div>
            <div>
                <h2 style={{padding: "20px"}}>Danh sách sinh viên</h2>
                <ul style={{padding: "20px", textDecoration: "none"}}>
                    {studentList && studentList.map( (student) => {
                        return(
                            <li>
                                <a href={`/bai2/${student.id}`}>{student.name}</a> - <p style={{display: "inline"}}>{student.email}</p>
                            </li>
                        )
                    } )}
                </ul>
            </div>
        </div>
     );
}
 
export default Bai2;