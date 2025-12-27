import React, { useEffect } from 'react'
import Header from '../Header'
import TaskTable from '../TaskTable'
import { useQuery } from '@tanstack/react-query';
import { getAllComplaints } from '../../utils/APIs';

const AllComplaints = () => {
  const[myTaskList, setMyTaskList] = React.useState([]);
   const { data: allComplaintsData } = useQuery({
    queryKey: ["allComplaints"],
    queryFn: getAllComplaints,
    enabled: true,
    cacheTime: 10000,
    staleTime: 10000,
   
    onError: (error) => {
      console.error("Error fetching all complaints:", error);
    },
  });
 useEffect(() => {
  if (allComplaintsData) {
    const complaints = allComplaintsData.complaints;
    console.log("Fetched complaints:", complaints);
    setMyTaskList(complaints);
  }
}, [allComplaintsData]);


  return (
    <div className="flex flex-col gap-5 w-screen h-screen">
    <Header
      title="All Complaints"
      desc="In this section, you can see and collaborate in all the complaints."
    />
    
    <div className="flex-1 w-full p-5">
                <TaskTable myTaskList={myTaskList}/>
            </div>
    </div>
  )
}

export default AllComplaints