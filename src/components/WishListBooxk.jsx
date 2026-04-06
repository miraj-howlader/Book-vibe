import React, { useContext, useEffect, useState } from 'react'
import { BookContext } from '../context/BookContext'
import BookCard from './BookCard'

const WishListBooxk = ({sortingType}) => {
   const {wishList}=useContext(BookContext)

     const [filteredReadList,setFilteredReadList]=useState(wishList)
   
       useEffect(()=>{
           if(sortingType){
               if(sortingType === 'pages'){
                  const sortedData = [...wishList].sort((a,b)=>a.totalPages - b.totalPages)
                  setFilteredReadList(sortedData)
               }else if(sortingType === 'rating'){
                const sortedData = [...wishList].sort((a,b)=> a.rating - b.rating)
                  setFilteredReadList(sortedData)
               }
           }
   
       },[sortingType,wishList])
   

   if(filteredReadList.length === 0){
    return <div className=' h-[50vh] bg-gray-100 flex items-center justify-center'>
        <h1 className=' font-semibold text-4xl'>No wish list data found!</h1>
    </div>
   }
    
  return (
    <div>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
            {
                filteredReadList.map((book,index)=>(
                    <BookCard key={index} book={book}/>
                ))
            }
        </div>
       
    </div>
  )
}

export default WishListBooxk