import React from "react";
import { useCountdown } from "../hooks/useCountdown";

const Countdown = ({ time, size = "sm" }) => {
  const { hours, minutes, seconds, isComplete } = useCountdown(time);

  if (size === "sm")
    return !isComplete ? (
      <span className="countdown font-mono text-xs ">
        <span style={{ "--value": hours }}></span>:
        <span style={{ "--value": minutes }}></span>:
        <span style={{ "--value": seconds }}></span>
      </span>
    ) : (
      <p className="text-xs">SLA BREACHED ☹️</p>
    );
  if (size === "md")
    return !isComplete ? (
      <span className="countdown font-mono text-lg ">
        <span style={{ "--value": hours }}></span>:
        <span style={{ "--value": minutes }}></span>:
        <span style={{ "--value": seconds }}></span>
      </span>
    ) : (
      <p className="text-lg">SLA BREACHED ☹️</p>
    );
   if(size==="lg")
    return !isComplete ? (
        <span className="countdown font-mono text-4xl ">
          <span style={{ "--value": hours }}></span>:
          <span style={{ "--value": minutes }}></span>:
          <span style={{ "--value": seconds }}></span>
        </span>
      ) : (
        <p className="text-2xl">SLA BREACHED ☹️</p>
      );
};

export default Countdown;
