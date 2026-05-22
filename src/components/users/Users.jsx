import axios from "axios"
import { useEffect, useState } from "react"
import { Link } from "react-router-dom"

function Users() {
    const [student,setStudent] = useState([])

    useEffect(() => {
        axios.get('https://dummyjson.com/users')
        .then(res => setStudent(res.data.users))
        .catch(err => console.error(err))
    })
  return (
    <div className="grid-cols-7  grid gap-[20px] flex">
      {student.map(item=> (
        <div key={item.id} className="w-auto h-auto p-[20px] rounded-[12px] border-2 border-[#000]">
            <img src={item.image} alt="image" />
            <h3>{item.lastName}</h3>
            <p>{item.phone}</p>
            <span>{item.age}</span>

            <Link to={`/ishiga/${item.id}`}><button className="py-[8px] px-[15px] border-2 border-[#000] block mt-[10px] rounded-[8px]">Batafsil malumot</button></Link>
        </div>
      ))

      }
    </div>
  )
}
export default Users
