import React, { useEffect } from 'react'
import Header from '../Header'
import TaskTable from '../TaskTable'
import useLocalStorage from '../../hooks/useLocalStorage';
import { useQuery } from '@tanstack/react-query';
import { getAllComplaints, getUserStats } from '../../utils/APIs';

const RaisedComplaints = () => {
  const[myTaskList, setMyTaskList] = React.useState([]);
  const userDetails = JSON.parse(localStorage.getItem("user_details"));
  const userId = userDetails?.email
  const { data: allComplaintsData } = useQuery({
     queryKey: ["userStatsByMe",userId],
     queryFn: ()=> getUserStats(userId),
     enabled: true,
     cacheTime: 10000,
     staleTime: 10000,
    
     onError: (error) => {
       console.error("Error fetching all complaints:", error);
     },
   });
   
  useEffect(() => {
   if (allComplaintsData) {
     const complaints = allComplaintsData.assigned_to_me_complaints;
     console.log("Fetched complaints:", complaints);
     setMyTaskList(complaints);
   }
 }, [allComplaintsData]); 

  return (
    <div className="flex flex-col gap-5 w-screen h-screen">
    <Header
      title="Raised Complaints"
      desc="In this section, you can manage all the complaints which you have raised."
    />
    
    <div className="flex-1 w-full p-5">
                <TaskTable myTaskList={myTaskList}/>
            </div>
    </div>
  )
}

export default RaisedComplaints