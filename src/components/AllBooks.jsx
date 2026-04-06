import { Star } from "lucide-react";
import React, { use } from "react";
import BookCard from "./BookCard";
const booksPromise = fetch("/booksData.json").then((res) => res.json());

const AllBooks = () => {
  const books = use(booksPromise);
  
  return (
    <div className="my-12 container mx-auto">
      <h2 className="font-semibold text-2xl text-center mt-6">All Books</h2>
      <div className=" grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
        {books.map((book) => {
        return (
          <BookCard book={book}/>
        );
      })}
      </div>
    </div>
  );
};

export default AllBooks;
