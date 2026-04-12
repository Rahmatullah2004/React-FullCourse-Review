import React from "react";
import ProfileProvider from "./src/context/ProfileProvider";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
// import { store } from "./src/store";
import { Provider } from "react-redux";
import { storeCounter } from "./src/storeCounter";

const AppProvider = ({ children }) => {
  const client = new QueryClient({
    defaultOptions: {
      queries: { refetchOnWindowFocus: false },
    },
  });
  return (
    <Provider store={storeCounter}>
      <QueryClientProvider client={client}>
        <ProfileProvider>{children}</ProfileProvider>
      </QueryClientProvider>
    </Provider>
  );
};

export default AppProvider;
