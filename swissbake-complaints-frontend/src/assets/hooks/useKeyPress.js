import { useEffect } from "react";

const useKeyPress = (keys, callback) => {
  useEffect(() => {
    const handleKeyDown = (event) => {
      // If keys array has only one key, handle it separately
      if (
        keys.length === 1 &&
        event.key.toLowerCase() === keys[0].toLowerCase()
      ) {
        event.preventDefault();
        callback();
        return;
      }

      // Check if all keys in the array are pressed simultaneously
      const isMatch = keys.every((key) =>
        key === "meta"
          ? event.metaKey
          : key === "ctrl"
          ? event.ctrlKey
          : key === "shift"
          ? event.shiftKey
          : key === "alt"
          ? event.altKey
          : event.key.toLowerCase() === key.toLowerCase()
      );

      if (isMatch) {
        event.preventDefault(); // Prevent default behavior
        callback(); // Execute callback
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [keys, callback]);
};

export default useKeyPress;
