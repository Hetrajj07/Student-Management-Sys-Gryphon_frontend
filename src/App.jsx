import './App.css';
import {useEffect,useState} from 'react'
import axios from 'axios'


function App(){

  const [students, setStudents] = useState([])
  const [id, setId] = useState("")
  const [name, setName] = useState("")
  const [course, setCourse] = useState("")  
  const [isEdit, setIsEdit] = useState(false)
  const [editId, setEditId] = useState("")
  
  const BASE_URL = 'https://student-management-sys-gryphon.onrender.com'

  async function fetchAllStudents(){
    const responce = await axios.get(`${BASE_URL}/students`)
    const result = responce.data
    setStudents(result)
  }

  //useEffects(function,Array)
  useEffect(() => {
    fetchAllStudents()
  }, [])

  async function submitForm(){

  if(isEdit){
    const responce = await axios.put(`${BASE_URL}/students/${editId}`, {id: id, name: name, course: course})
    window.alert(responce.data.detail)
    setIsEdit(false)
  }
  else{
    const responce = await axios.post(`${BASE_URL}/students`, {id: id, name: name, course: course})
    window.alert(responce.data.detail)
  }
  }


  function saveId(event){
    setId(event.target.value)
  }

  function saveName(event){
    setName(event.target.value)
  }
  
  function saveCourse(event){
    setCourse(event.target.value)
  }

  function editData(s){
    setEditId(s.id)
    setId(s.id)
    setName(s.name)
    setCourse(s.course)
    setIsEdit(true)
  }

  async function deleteData(id){
    await axios.delete(`${BASE_URL}/students/${id}`)
    await fetchAllStudents()
    window.alert("Student deleted successfully")
  }

  return(
    <div className='container'>
      <h1>Student Management System</h1>
      <h2>Welcome to Garage Apna hi garage hai</h2>
    <form className="student-form">
      <input type= "number" placeholder="ID" onChange={saveId} value={id}/>
      <input type= "text" placeholder="Text" onChange={saveName} value={name}/>
      <input type= "text" placeholder="course" onChange={saveCourse} value={course}/>
      <button onClick={submitForm}>{isEdit ? "Update" : "Submit"}</button>
    </form>
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Course</th>
          <th>Edit</th>
          <th>Delete</th>
        </tr>
      </thead>
      <tbody>
        { students.map((s) => {
          return(
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.course}</td>
              <td><button className = 'edit-btn' onClick={() => {editData(s)}}>Edit</button></td>
              <td><button className='delete-btn' onClick={() => deleteData(s.id)}>Delete</button></td>
            </tr>
          )
        })}
      </tbody>
    </table>
    </div>
  );
    
    
}


export default App