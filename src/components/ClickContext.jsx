import React from "react";
const defClickContext ={
    clicks:localStorage.getItem("cliks") || [],
    addClick: () => {},
    reset: () => {},
}

const ClickContext = React.createContext(defClickContext);

export default ClickContext;