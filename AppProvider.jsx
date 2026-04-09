import React from "react";
import ProfileProvider from "./src/context/ProfileProvider";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const AppProvider = ({ children }) => {
  const client = new QueryClient({
    defaultOptions: {
      queries: { refetchOnWindowFocus: false },
    },
  });
  return (
    <QueryClientProvider client={client}>
      <ProfileProvider>{children}</ProfileProvider>
    </QueryClientProvider>
  );
};

export default AppProvider;
