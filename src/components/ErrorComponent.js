import React from "react";
import { useRouteError } from "react-router-dom";

const ErrorComponent = () => {
  const error = useRouteError();
  return (
    <div>
      <h1>
        Oops! Something went wrong getting : {error.status} {error.statusText}
      </h1>
      <h2>
        We are sorry but we are not able to process your request. Please try
        again later.
      </h2>
    </div>
  );
};

export default ErrorComponent;
