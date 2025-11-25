import { createContext, useState } from "react";
import runChat from "../config/gemini";

export const Context = createContext();

const ContextProvider = (props)=>{


    const[input,setInput] = useState("");
    const[recentPrompt,setrecentPrompt] = useState("");
    const[prevPrompts,setprevPrompts] = useState([]);
    const[showResult,setshowResult] = useState(false);
    const[loading,setLoading] = useState(false);
    const[resultData,setresultData] = useState("");

    const delayPara = (index,nextWord) => {
        setTimeout(function(){
            setresultData(prev=>prev+nextWord);
        },75*index)

    }



    const onSent = async(userPrompt) => {
    setresultData("");
    setLoading(true);
    setshowResult(true);
    setrecentPrompt(input);

    const response = await runChat(input);

    let responseArray = response.split("**");
    let newResponse = "";

    for (let i = 0; i < responseArray.length; i++) {
        if (i === 0 || i%2 !== 1) {
            newResponse += responseArray[i];
        } else {
            newResponse += "<b>"+responseArray[i] +"</b>";
            
        }
    }

    // Replace * with line breaks properly
    let newResponse2 = newResponse.split("*").join("<br/>");

    let newResponseArray = newResponse2.split(" ");
    for(let i = 0; i < newResponseArray.length; i++){
        const nextWord = newResponseArray[i];
        delayPara(i,nextWord+" ")
    }

    setLoading(false);
    setInput("");
}




    
    const contextValue = {
        prevPrompts,
        setprevPrompts,
        onSent,
        setrecentPrompt,
        recentPrompt,
        showResult,
        loading,
        resultData,
        input,
        setInput
    }
    return (
        <Context.Provider value={contextValue}>
            {props.children}
        </Context.Provider>
    )
}
export default ContextProvider