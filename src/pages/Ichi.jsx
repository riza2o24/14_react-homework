import axios from "axios"
import { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"

function Ichi() {
    const [student,setStudent] = useState([])
    const params = useParams()

    useEffect(() => {
        axios.get('https://dummyjson.com/users')
        .then(res => setStudent(res.data.users))
        .catch(err => console.error(err))
    })

    const user = student.find((s) => s.id === parseInt(params.id))

    if(!user){
        return <h1>Loging</h1>
    }
  return (
    <div className="">
        <Link to={'/'}>Orqaga</Link>
      
      <div key={user.id} className="w-[200px] h-auto p-[20px] rounded-[12px] border-2 border-[#000]">
            <img src={user.image} alt="image" />
            <h3>{user.lastName}</h3>
            <p>{user.phone}</p>
            <span>{user.age}</span>

        </div>
    </div>
  )
}
export default Ichi
