import React, { useContext, useState } from 'react'
import { BookContext } from '../context/BookContext'
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import ReadListBook from '../components/ReadListBook';
import WishListBooxk from '../components/WishListBooxk';
import { MdArrowDropDown } from 'react-icons/md';

const Books = () => {
  const [sortingType,setShortingType] = useState('')
  return (
    <div className=' container mx-auto my-6'>

    <div className="dropdown dropdown-bottom flex items-center justify-center mt-8">
  <div tabIndex={0} role="button" className="btn m-1 bg-success flex text-white font-bold">Sort By <MdArrowDropDown size={33}/></div>
  <ul tabIndex="-1" className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
    <li onClick={()=>setShortingType('pages')}><a>Pages</a></li>
    <li onClick={()=>setShortingType('rating')}><a>Rating</a></li>
  </ul>
</div>


      <Tabs>
    <TabList>
      <Tab>Read List</Tab>
      <Tab>Wish List</Tab>
     
    </TabList>

    <TabPanel>
      <ReadListBook sortingType={sortingType}/>
    </TabPanel>
    <TabPanel>
      <WishListBooxk sortingType={sortingType}/>
    </TabPanel>
  </Tabs>
    </div>
  )
}

export default Books