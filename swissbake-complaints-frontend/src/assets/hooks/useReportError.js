// hooks/useReportError.js

import { useEffect } from "react";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { subscribeToErrors } from "../utils/errorReporter";

export const useReportError = () => {
  const mutation = useMutation({
    mutationFn: async ({ error, info }) => {
      const formData = new FormData();
      formData.append("bugContent", error?.toString());
      formData.append("errorInfo", JSON.stringify(info));
      formData.append("otherInfo", "Triggered from frontend ErrorBoundary");
      return axios.post("/api/settings/reportBug", formData);
    },
  });

  useEffect(() => {
    subscribeToErrors((error, info) => {
      mutation.mutate({ error, info });
    });
  }, []);
};