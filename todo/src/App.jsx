import axios from 'axios'
import React, { useEffect, useState } from 'react'

const App = () => {
  const [search,setSearch]=useState("")
  const [todo,setTodo]=useState([])

  const loadtodos = async()=>{
    const res = await axios.get("http://localhost:4000/todos")
    setTodo(res.data)
  }
  
  const addTodo = async () =>{
   if (search.trim()==="") return
    const res = await axios.post("http://localhost:4000/add-todo",{
      text:search
    })

    setTodo([...todo,res.data])
    setSearch("")
  }

  const deleteTodo = async(id)=>{
    await axios.delete(`http://localhost:4000/product-p/${id}`)

    setTodo(todo.filter((t)=>t._id !==id))
  }

  useEffect(()=>{
    loadtodos()
  },[])
  return (
    <section className=' flex flex-col items-center h-screen justify-center bg-gradient-to-r from-blue-500 to-blue-600 via-blue-700'>
      <div className=' items-center flex flex-col  py-10 px-5 bg-black/40 rounded-2xl'>
      <div>
        <h1 className=' text-2xl font-bold text-white'> 📝 Todo App</h1>
      </div>
      <div className=' space-x-2 mt-2'>
        <input type="text" placeholder='Entre Task' className=' bg-white/70 px-5 rounded-lg py-1 outline-none focus:ring-1 focus:ring-blue-500 font-bold transition-all duration-300 ease-out' value={search} onChange={(e)=>setSearch(e.target.value)}/>
        <button onClick={addTodo} className=' bg-blue-600 hover:bg-blue-700 transition-all duration-300 hover:scale-105 cursor-pointer px-2 py-1 rounded-lg text-white font-bold'><i className=' fa fa-add'></i></button>
      </div>
      </div>

      <ul className="mt-6 space-y-3 w-80 bg-blue-500/60 shadow-lg scrollbar-thumb-blue-700/70 scrollbar-track-blue-200/30 scroll-smooth scrollbar-thin px-6  overflow-y-auto h-72 py-4 rounded-xl ">
  {todo.map((t) => {
    return (
      <li
        key={t._id}
        className="flex justify-between items-center bg-white/20 backdrop-blur-xl px-4 py-3 rounded-xl shadow-sm border border-white/10 hover:bg-white/30 hover:scale-[1.02] transition-all duration-300 text-white font-medium"
      >
        <span>{t.text || t.task}</span>

        <button onClick={() => deleteTodo(t._id)} className="text-red-500 hover:text-red-600 font-semibold transition-all duration-300"><i className=' fa fa-trash hover:scale-110 cursor-pointer duration-500'></i></button>
      </li>
    );
  })}
</ul>

    </section>
  )
}

export default App