"use client";

function Error({error}) {
  return <h1>Something went wrong, {error.message}</h1>;
}
export default Error;
