import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import { HeroUIProvider } from "@heroui/react";
import { QueryClientProvider, QueryClient } from "@tanstack/react-query"
// import ErrorBoundary from "./errorBoundary.jsx";

import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from './App.jsx'

const queryClient=new QueryClient;

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <ErrorBoundary> */}
   <QueryClientProvider client={queryClient}>
      <HeroUIProvider>
        <BrowserRouter basename='/swissbake'>
          <Routes>
            <Route path="/*" element={<App />} />
          </Routes>
        </BrowserRouter>
      </HeroUIProvider>
    </QueryClientProvider>
    {/* </ErrorBoundary> */}
  </StrictMode>,
)
