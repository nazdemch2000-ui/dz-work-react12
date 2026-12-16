import { useState } from "react";
import { useEffect } from "react";
import ClickContext from "./ClickContext";

function ClickProvider({children})
{
    const [clicks, setClicks] = useState(() => {
  const saved = localStorage.getItem("clicks");
  return saved ? JSON.parse(saved) : [];
});

    function addClick(event) {
     setClicks(prev => [...prev, {
  id: Date.now(),      
  x: event.clientX,
  y: event.clientY,
  time: Date.now(),
     }])
    
    };
    useEffect(() => {
  localStorage.setItem("clicks", JSON.stringify(clicks));
}, [clicks]);

    function reset() {
        setClicks([]);
        localStorage.clear();
    }
    useEffect(() => {
  if (clicks.length === 0) return;
  const timer = setTimeout(reset, 30000);
  return () => clearTimeout(timer);
}, [clicks]);
  
   useEffect(() => {
  function handleClick(event) {
    addClick(event);
}
  document.addEventListener("click", handleClick);
  return () => {
    document.removeEventListener("click", handleClick);
  };
}, []);
return(
 <ClickContext.Provider value={{ clicks, addClick, reset }}>
  {children}
</ClickContext.Provider>
)
}

export default ClickProvider;