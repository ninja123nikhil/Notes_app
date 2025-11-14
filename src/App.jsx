import React, { useState } from 'react'

const App = () => {

   const submithandler=(e)=>{
    e.preventDefault();

   const copyTask=[...task];
   copyTask.push({title,details});
   settask(copyTask);
   console.log(copyTask);
    settitle('');
    setdetails('');
   }

 const [title, settitle] = useState('');
 const [details, setdetails] = useState('');
 const [task, settask] = useState([]);

 function deletenote(idx){
  const copyTask= [...task];
  copyTask.splice(idx,1);
  settask(copyTask);
   alert(`Note ${idx+1} is deleted`);
 }

  return (
    <div className='h-screen lg:flex bg-black text-white '>
 <form onSubmit={(e)=>{
  submithandler(e)
 }} 
 className='flex gap-4 lg:w-1/2 items-start flex-col p-10'>
  <h1 className='text-3xl font-bold'>Add Notes</h1>
    <input type="text" placeholder='Enter Notes Heading' className='px-5 py-2 w-full border-2 rounded outline-none font-medium'  
    value={title}
    onChange={(e)=>{
      settitle(e.target.value);
    }} 
    />
  <textarea type="text" placeholder='Write Details' className='px-5 py-2 border-2 h-32 rounded w-full outline-none font-medium'
  value={details}
    onChange={(e)=>{
      setdetails(e.target.value);
    }}  />

  <button className='bg-white active:bg-gray-600 text-black px-5 py-2 rounded w-full outline-none font-medium'>Add Note</button> 

 </form>
  <div className='p-10 lg:w-1/2 lg:border-l'>
  <h1 className='text-3xl font-bold'>Your Notes</h1>
  <div className='flex flex-wrap gap-5 mt-5 h-full overflow-auto'>
    
    {task.map(function(elem,idx){
         return <div key={idx} className='h-52 w-40 flex bg-yellow-200 justify-between flex-col items-start text-black p-4 rounded-2xl'>

          <div> <h2 className='leading-tight text-xl font-bold'>{elem.title}</h2>
         <p className='mt-2 leading-tight text-xs font-medium text-gray-500'>{elem.details}</p>
         </div> 
         <button onClick={()=>deletenote(idx)} className='w-full bg-red-500 text-white text-xs py-1 active:bg-gray-600 rounded font-bold'>Delete</button>
         </div>


    })}

  </div>
 </div>

    </div>
  )
}

export default App