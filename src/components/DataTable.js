import React,{useEffect,useState} from 'react'
import axios from 'axios';
import Entry from './Entry.js';
const DataTable = () => {
    const [data, setData] = useState([])
    const [serachdata,setserachdata] = useState([])
    const [slicedata,setslicedata] = useState([serachdata])
    const [serach, setSerach] = useState("")
    const [currentpage, setcurrentpage] = useState(1)
    const [rpp, setrpm] = useState(100)


     useEffect(() => axios.get('http://universities.hipolabs.com/search?country=United+States')
    .then( res => setData(res.data)), [])

    useEffect(() => {
         const lastrow = currentpage * rpp
        const firstrow = lastrow - rpp
        const slicedata = serachdata.slice(firstrow,lastrow)
        setslicedata(slicedata)
        console.log(currentpage)
    },[serachdata,currentpage])

    

    const handleChange = async (event) => {
        setSerach(event.target.value)
        console.log(serach);
    }

    const setSubmit = async (event) => {
        event.preventDefault()
       
        // const lastrow = currentpage * rpp
        // const firstrow = lastrow - rpp
        // console.log(lastrow);
        // console.log(firstrow);
        // const slicedata = data.slice(firstrow,lastrow)
        // console.log(slicedata)
        
        if (serach === ""){
            setserachdata(data)
        }
         else {
             setserachdata(data.filter((d) => {
                 return d.web_pages.toString().toLowerCase().includes(serach.toString().toLowerCase()) || d.domains.toString().toLowerCase().includes(serach.toString().toLowerCase()) && d  
             }
             ))
            
         }
         
    }
   
    const renderpagenumber = (total,rpp) => {
        const totalpage = Math.ceil(total/rpp)
        const numbers = []
        for(let i=1;i<=totalpage;i++){
            numbers.push( <div  className={currentpage === i ? "page-item active_pagination" : "page-item"}><a class="page-link" onClick={() => {setcurrentpage(i)}}>{i}</a></div>)
        }
        return numbers;
    }
    
   
    return (
        <div >
            <form onSubmit={setSubmit}>
                <input type="text" placeholder="Serarch by year"  name="search" value={serach} onChange={handleChange}/>
                <button type="submit">search</button>
            </form>
            <table className="bd-example ">
                <thead>
                    <tr>
                    <th scope="col">Web page</th>
                    <th scope="col">Country</th>
                    <th scope="col">Domain</th>
                    <th scope="col">Alphacode</th>   
                    </tr>
                </thead>
                <tbody> 
                    {slicedata.map((d)=>
                        ( <tr>
                            <th scope="row">{d.web_pages}</th>
                            <td>{d.country}</td>
                            <td>{d.domains}</td>
                            <td>{d.alpha_two_code}</td>
                            </tr>)
                    )}
                </tbody>
                </table>
                <nav aria-label="Page navigation example">
                    <div className="pagination justify-content-center">
                         <div className={currentpage === 1 ? "page-item disabled" : "page-item"}>
                            <a className="page-link" onClick={() => {setcurrentpage(currentpage-1)}}>Previous</a>
                                </div>
                                {renderpagenumber(serachdata.length,rpp)}
                                <div className={currentpage === Math.ceil(serachdata.length/rpp) ? "page-item disabled" : "page-item"}>
                                <a className="page-link" onClick={() => {setcurrentpage(currentpage+1)}}>Next</a>
                                </div>
                            </div>
                </nav>
        </div>
    )
}

export default DataTable






// const renderdata = () => {
//         serachdata.map((d)=>
//                         return <Entry web = {d.web_pages}
//                                       country = {d.country} 
//                                       domain = {d.domains} 
//                                       code = {d.alpha_two_code} />
//                         )
                    
//     }