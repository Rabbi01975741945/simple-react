import React, { useEffect, useState } from 'react'

const App = () => {
  const [data, setData] = useState([]);
  const [bookmark, setBookmark] = useState([]);
  const [bookmarkId, setBookmarkId] = useState([]);
  useEffect(() => {
    fetch('data.json')
    .then(res => res.json())
    .then(data => setData(data))
  },[])
  console.log(bookmark, bookmarkId);
  
  const handleAdd = item => {
      if(!bookmark.includes(item)){
        setBookmark([...bookmark, item]);
        setBookmarkId([...bookmarkId, item.id ]);
      }
  }
  const handleRemoveBookMark = item => {
    const newBookmark = bookmark.filter(data => data !== item);
    setBookmark(newBookmark);
    setBookmarkId( bookmarkId.filter(data => data !== item.id));
  }
  return (
    <div className='grid grid-cols-12 max-w-11/12 w-full mx-auto gap-4'>
      {/* left side div */}
      <div className='col-span-8 border grid grid-cols-3 gap-3'>
        {
          data.map(item => (
            <div className='border'>
              <img className='h-[40%] w-full  object-cover' src={item.image} alt="image not found" />
              <div className='p-3'>
                <h2 className='text-2xl font-semibold'>{item.place}</h2>
                <p className='text-lg font-medium'>{item.title}</p>
                <p className='text-gray-700'>{item.shortDescription}</p>
                <p>{item.price} $</p>
                <button className={` btn ${bookmarkId.includes(item.id) ? 'bg-gray-500 text-black':'bg-blue-500 text-white'}`}
                disabled={bookmarkId.includes(item.id)}
                 onClick={() => handleAdd(item)} >Add To Cart</button>
              </div>
            </div>
          ))
        }

      </div>
      {/* right side div */}
      <div className='col-span-4 border'>
        {
          bookmark.map(item => (
          <p>{item.title} <button onClick={() => handleRemoveBookMark(item)} className='btn'>X</button></p> 
          ))
        }
      </div>
    </div>
  )
}

export default App