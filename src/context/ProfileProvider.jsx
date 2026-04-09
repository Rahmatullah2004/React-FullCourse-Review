import React, { createContext, useContext, useState } from "react";

const profileContext = createContext();
const ProfileProvider = ({ children }) => {
  const [userName, setUserName] = useState("rahmat");
  return (
    <profileContext.Provider value={{ userName, setUserName }}>
      {children}
    </profileContext.Provider>
  );
};

export const useProfile = () => {
  const context = useContext(profileContext);
  return context;
};

export default ProfileProvider;
