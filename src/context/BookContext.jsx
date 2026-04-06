import { createContext, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { addReadListToLocalDB, getAllReadListFromLocalDB } from "../localDb/localDB";

 export const BookContext = createContext()


const BookContextProvider = ({children})=>{
    const [storeBooks,setStoreBooks]=useState([])
    const [wishList,setWishList] = useState([])
   

    useEffect(()=>{
      const getReadListLocalStorege = getAllReadListFromLocalDB()
      console.log(getReadListLocalStorege)
    },[])

     const handleMarkAsRed= (currentBook)=>{

      addReadListToLocalDB(currentBook)
      
      const isExistsBook = storeBooks.find(book=>book.bookId===currentBook.bookId)
      if(isExistsBook){
        toast.error("The book is already added")
      }else{
        setStoreBooks([...storeBooks,currentBook])
        toast.success(`${currentBook.bookName} is added to list`)
      }
      
    }

     const handleWishtList= (currentBook)=>{
       const existInReadList = storeBooks.find((book)=>book.bookId===currentBook.bookId)
       if(existInReadList){
        toast.error('This book is already in read list')
        return
       }

      const isExistsBook = wishList.find(book => book.bookId === currentBook.bookId)
      if(isExistsBook){
        toast.error("The book is already added")
      }else{
        setWishList([...storeBooks,currentBook])
        toast.success(`${currentBook.bookName} is added to list`)
      }
      
    }

     const value = {
      storeBooks,setStoreBooks,handleMarkAsRed,handleWishtList,wishList
     }


    return (
        <BookContext.Provider value={value}>
            {children}
        </BookContext.Provider>
    )
}

export default BookContextProvider