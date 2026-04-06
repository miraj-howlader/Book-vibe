import React, { use, useContext } from 'react'
import { useParams } from 'react-router-dom'
import { BookContext } from '../context/BookContext';
const booksPromise = fetch("/booksData.json").then((res) => res.json());


const BookDetails = () => {
    const books = use(booksPromise);
    const {storeBooks,handleMarkAsRed,handleWishtList}=useContext(BookContext)

    const {id} =useParams()
    

    const expectedBook = books.find(book=> book.bookId == id)

    console.log("storeBooks",storeBooks)
    

   
    
  return (
    <div className=" grid grid-cols-2 bg-base-100 shadow-sm container mx-auto my-6">
  <figure className='w-full flex items-center justify-center bg-gray-100 rounded-2xl'>
    <img
      src={expectedBook.image}
      className='h-100'
      alt="Album" />
  </figure>
  <div className="card-body">
    <h2 className="card-title">{expectedBook.bookName}</h2>
    <p className="card-title">By: {expectedBook.author}</p>
    <p className="py-2 border-y">By: {expectedBook.category}</p>
    <p>Review: {expectedBook.review}</p>
   <div className='flex items-center gap-4'>
     {
      expectedBook?.tags?.map((tag,index)=>(
        <div key={index} className=' badge text-green-500 bg-green-100 font-bold'>
          {tag}
        </div>
      ))
    }
   </div>
    <div className=" border-t space-y-6">
      <div className='flex items-center gap-2'>
        <span>Number of pages:</span> <span>{expectedBook.totalPages}</span>
      </div>
      <div className='flex  items-center gap-2'>
        <span>Publisher:</span> <span>{expectedBook.publisher}</span>
      </div>
      <div className='flex  items-center gap-2'>
        <span>Publisher Time:</span> <span>{expectedBook.yearOfPublishing}</span>
      </div>
 
      <div className='flex items-center gap-4'>
        <button className="btn " onClick={()=>handleMarkAsRed(expectedBook)}>Mark as Read</button>
        <button className="btn btn-primary" onClick={()=>handleWishtList(expectedBook)}>Add to Wishlist</button>
      </div>
        
    </div>
  </div>
</div>
  )
}

export default BookDetails