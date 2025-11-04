import axios from "axios";
import { useState, useEffect } from "react";

const Bai3 = () => {
    const [blogList, setBlogList] = useState([
        {
            image_url: "",
            title: "",
            summary: "",
            url: "",
            news_site: "",
            updated_at: ""
        }
    ])

    useEffect( () => {
        const getData = async () => {
            const res = await axios.get("https://api.spaceflightnewsapi.net/v4/articles?limit=10")
            console.log(res.data.results)
            setBlogList(res.data.results)
        }
        getData()
    },[])

    return ( 
        <div>
            <div style={{padding: "20px"}}>
                <h2>Tin tức</h2>
                {
                    blogList.map(blog => {
                        return(
                            <div style={{borderBottom: "1px solid gray"}}>
                                <img style={{width: "250px", marginTop: "10px"}} src={blog.image_url} alt="" />
                                <h4 style={{marginTop: "10px"}}>{blog.title}</h4>
                                <p style={{marginTop: "10px"}}>{blog.summary}</p>
                                <a style={{marginTop: "10px"}} href={blog.url}>{`Đọc thêm tại ${blog.news_site}`}</a>
                                <p style={{marginTop: "10px"}}>Ngày đăng: {blog.updated_at.slice(0,10)}</p>
                            </div>
                        )
                    })
                }
            </div>
        </div>
     );
}
 
export default Bai3;