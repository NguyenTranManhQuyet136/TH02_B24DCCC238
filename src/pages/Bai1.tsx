import { useState } from "react";
import axios from "axios";

const Bai1 = () => {
    const [text, setText] = useState("")
    const [temp, setTemp] = useState(null)
    const [status, setStatus] = useState(null)

    const getData = async () => {
        const res = await axios.get(`https://wttr.in/${text}?format=j1`)
        console.log(res.data)
        console.log(res.data.current_condition[0].weatherDesc[0].value)
        setTemp(res.data.current_condition[0].FeelsLikeC)
        setStatus(res.data.current_condition[0].weatherDesc[0].value)
    }

    return ( 
        <div style={{}}>
            <div>
                <h1 style={{padding: "10px"}}>Thời tiết</h1>
                <input style={{padding: "10px"}} placeholder="Nhập tên thành phố..." type="text" onChange={(e) => {
                    setText(e.target.value)
                }} />
                <button style={{padding: "10px"}} onClick={() => getData()}>Xem</button>
                {temp && <h3 style={{padding: "10px"}}>Nhiệt độ: {temp}</h3>}
                {status && <p style={{padding: "10px"}}>{status}</p>}
            </div>
        </div>
     );
}
 
export default Bai1;