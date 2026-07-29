import React from 'react'

const practice = () => {

  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')

  const submitHandler=(e)=>{
    e.preventDefault()
    console.log(e);

    setTitle('')
    setDetails('')

  }
  return (
    <div className='h-screen flex bg-white text-white'> 
        <form 
         onSubmit={(e)=>{
          submitHandler(e)
         }}
        
        className='flex p-10 gap-5 item-start flex-col'>
          <h1 className='test-3xl font-bold'>Add Note</h1>
            <input type="text" 
            placeholder='Enter Your Name'
            className='flex px-5 py-2 font-medium w-full border-2 rounded' 
            value={title}
            onChange={(e)=>{
              setTitle(e.target.value)
            }}
            />

            <textarea type="text" 
            className='font-medium px-5 w-full py-2 h-32 flex item-start flex-row border-2 outline-none rounded'
            placeholder='Write Details' />
            value={detail}
            onChange={(e)=>{
              setDetail(e.target.value)
            }}

            <button className='w-full px-5 py-2 bg-white text-black font-medium border-2 rounded'>
              Add Note
              </button>
            
        </form>
        <div className='w-1/2 border-1-2 p-10'>
          <h1 className='text-3xl font-bold'>Recent Note</h1>

          <div className='flex flex-wrap justify-between items-start gap-5 h-[90%] mt-5 overflow-auto'>

          {task.map(function(){
            
            <h3 className=''>Title</h3>
            return <div className='flex justify-between flex-col item-start rounded-xl w-40 h-40 px-5 py-3 relative bg-amber-900'>

            <p>Details</p>
            </div>
            <button>Delete</button>
          })}
          </div>
        </div>
    </div>
  )
}

export default practice