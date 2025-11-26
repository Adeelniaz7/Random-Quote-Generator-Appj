import { useState } from "react";
import Quote from "./Quote";
import GenerateButton from "./GenerateButton";


const quotes = [
  "The best way to get started is to quit  talking and begin doing",
  "Success is not final,failure is not fatal - it is the courage to continue that counts.",
  "Dream big.Work hard.",
  "Little things make big days.",
  "Don't stop when you're tired.Stop when you're done.",
  "Doubt kills more dreams than failure ever will."
];


function App() {
  const [quote, setQuote] = useState(quotes[0]);

  const generateRandomQuote =()=>{
    const index= Math.floor(Math.random()*quotes.length);
    setQuote(quotes[index]);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "80px" }}>
      <h1>Random Quote Generator</h1>
     <Quote text={quote}/>
      <GenerateButton onClick={generateRandomQuote}/>

     
    </div>
  );
}
export default App;
