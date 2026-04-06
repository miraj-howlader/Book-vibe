const getAllReadListFromLocalDB = ()=>{
    const allReadList = localStorage.getItem('readList')
    

    if(allReadList) return JSON.parse(allReadList)
    return []
}



const addReadListToLocalDB = (book)=>{
    const allBooks = getAllReadListFromLocalDB()
    const isAlradyExist = allBooks.find(bk=>bk.bookId === book.bookId)

    if(!isAlradyExist){
    allBooks.push(book)
        localStorage.setItem('readList', JSON.stringify())
    }

}

export {getAllReadListFromLocalDB,addReadListToLocalDB}