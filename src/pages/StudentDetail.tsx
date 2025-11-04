import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

const StudentDetail = () => {
    const params = useParams()
    const [info, setInfo] = useState({
        name: "",
        email: "",
        phone: "",
        website: "",

    })

    useEffect( () => {
        const getData = async () => {
            const res = await axios.get(`https://jsonplaceholder.typicode.com/users/${params.id}`)
            setInfo({
                name: res.data.name,
                email: res.data.email,
                phone : res.data.phone,
                website: res.data.website,
            })
        }
        getData()
    })

    return ( 
        <div>
            <div style={{padding: "20px"}}>
                <h2 style={{paddingTop: "8px"}}>Chi tiết sinh viên</h2>
                <p style={{paddingTop: "8px"}}>Tên: {info.name}</p>
                <p style={{paddingTop: "8px"}}>Email: {info.email}</p>
                <p style={{paddingTop: "8px"}}>Điện thoại: {info.phone}</p>
                <p style={{paddingTop: "8px"}}>Website: {info.website}</p>

                <a href="/bai2">quay lại danh sách</a>
            </div>
        </div>
     );
}
 
export default StudentDetail;