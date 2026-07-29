import React, { useState } from 'react'

const App = () => {
  const [title, setTitle] = useState('')
  const [detail, setDetail] = useState('')
  const [task, setTask] = useState([])

/*title error javascript */
  const [titleError, setTitleError] = useState('')
  const [detailError, setDetailError] = useState('')

  const submitHandler = (e) => {
    e.preventDefault()
   
    //1. Reset previous error status
    setTitleError('')
    setDetailError('')

    let isValid= true

    // 2. Validate title input
    if (!title.trim()) {
      setTitleError('Please enter a note heading')
      isValid = false
    }

    // 3. Validate detail input
    if (!detail.trim()) {
      setDetailError('Please write note details')
      isValid = false
    }

    // 4. Stop submission if any field is empty
    if (!isValid) return


    // 5. Add note if both fields are valid
    const copyTask = [...task]
    copyTask.push({ title, detail })
    setTask(copyTask)

    //clear form
    setTitle('')
    setDetail('')
  }

  const deleteNote= (idx)=>{
    const copyTask=[...task];
    
    copyTask.splice(idx,1)
    setTask(copyTask)

  }
  return (
    <div className='h-screen lg:flex bg-black text-white'>
      <form
        onSubmit={(e) => {
          submitHandler(e)
        }}
        className='flex p-10 gap-4 lg:w-1/2 items-start flex-col'>
        <h1 className='text-3xl font-bold'>Add Notes</h1>

        {/* Title Input */}
        <input
          type='text'
          placeholder='Enter Notes Heading'
          className='font-medium px-5 w-full py-2 border-2 outline-none rounded'
          value={title}
          onChange={(e) => {
            setTitle(e.target.value)
            if(titleError) setTitleError('')
          }}
        />
        {/* Title Error Message */}
        {titleError && (
          <p className='text-red-200 text-xs font-semibold mb-2'>{titleError}</p>
        )}
        {/* Detail Input */}
        <textarea
          className='font-medium px-5 w-full py-2 h-32 border-2 outline-none rounded'
          placeholder='Write Details'
          value={detail}
          onChange={(e) => {
            setDetail(e.target.value)
            if(detailError) setDetailError('')
          }}
        />
        {/* Details Error message */}
        {detailError &&(
          <p className='text-red-200 text-xs font-semibold mb-2'>{detailError}</p>
        )}

        <button className='font-medium bg-white w-full px-5 py-2 outline-none border-2 rounded text-black'>
          Add Notes
        </button>
      </form>

      <div className='lg:w-1/2 lg:border-l-2 p-10'>
        <h1 className='text-3xl font-bold'>Your Notes</h1>
        <div className='flex flex-wrap items-start justify-start gap-4 mt-5 h-[90%] overflow-auto'>
          {task.map(function(elem,idx){

             return <div key={idx} className="flex justify-between flex-col items-start relative not-even:h-40 w-40 rounded-xl bg-cover text-black py-9 pb-3 px-4 bg-[url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHOI0reQLJbYio3nDn-3Do7tojc55WBcflQZPNwCsBcg&s=10')]">
              <div>
              <h3 className='leading-tight text-xl font-bold'>{elem.title}</h3>
              <p className='mt-3 leading-tight font-medium text-gray-600'>{elem.detail}</p>
            </div>
            <button onClick={()=>{
              deleteNote(idx)
            }} className='w-full cursor-pointer active:scale-95 py-1 text-xs rounded font-bold bg-red-600 text-white'>delete</button>
            </div>
          })}
        </div>
      </div>
    </div>
  )
}

export default App