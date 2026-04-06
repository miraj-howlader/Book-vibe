import { Star } from 'lucide-react'
import React from 'react'
import { Link } from 'react-router-dom'

const BookCard = ({book}) => {
  return (
    <Link to={`bookdetails/${book.bookId}`} key={book.bookId} className="card bg-base-100 w-96 shadow-md">
            <figure className=" p-8">
              <img
                src={book.image}
                alt="Image"
                className=" rounded-xl h-63"
              />
            </figure>
            <div className="card-body">
               <div className="flex justify-around gap-4">
                 {book.tags.map(tag=>(
                    <div key={tag} className="badge badge-success">{tag}</div>
                ))}
               </div>
              <h2 className="card-title text-2xl">{book.bookName}</h2>
              <p>
               {book.author}
              </p>
              <div className="card-actions justify-between border-t border-dashed border-gray-300 pt-4">
                <div className="">{book?.category}</div>
                <div className=" flex gap-2 items-center">{book.rating} <Star size={18}/></div>
              </div>
            </div>
          </Link>
  )
}

export default BookCard