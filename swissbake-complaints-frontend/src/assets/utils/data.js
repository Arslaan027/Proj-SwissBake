import { useQuery } from "@tanstack/react-query";
import { getAllUsers } from "./APIs";

export const useUsers = () => {
  return useQuery({
    queryKey: ["users"],
    queryFn: getAllUsers,
    staleTime: 1000 * 60 * 5, // 5 minutes
    cacheTime: 1000 * 60 * 10, // 10 minutes
    onError: (error) => {
      console.error("Error fetching users:", error);
    },
  });
};
