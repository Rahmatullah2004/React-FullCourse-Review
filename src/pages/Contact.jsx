import React from "react";
import { useQuery } from "@tanstack/react-query";
import Axious from "axios";

const Contact = () => {
  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ["cat"],
    queryFn: () => {
      return Axious.get("https://catfact.ninja/fact").then((res) => res.data);
    },
  });
  return (
    <div className="text-center">
      <h1>It is CONTACT Page!</h1>
      <br />
      <br />
      <h1 className="text-3xl text-blue-500">
        {isLoading ? "Loading..." : isError ? error.message : data.fact}
      </h1>
      <button className="border p-1 px-2 m-4" onClick={refetch}>
        Update
      </button>
    </div>
  );
};

export default Contact;
