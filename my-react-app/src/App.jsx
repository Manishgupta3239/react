import { useEffect, useState } from "react";
import "./App.css";
import axios from "axios";

function App() {
  const [input, setInput] = useState("");
  const [debounceQuery, setDebounceQuery] = useState("");
  const [data, setData] = useState([]);

  const fetchData = async () => {
    try {
      const res = await axios(`https://dummyjson.com/users/search?q=${debounceQuery}`);
      setData(res.data.users);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    if (debounceQuery) {
      fetchData();
    }
  }, [debounceQuery]);

  // useEffect(() => {
  //   const debounce = setTimeout(() => {
  //     setDebounceQuery(input);
  //   }, 1000);
  //   return () => clearTimeout(debounce);

  // }, [input])

  useEffect(() => {
  const throttle = setInterval(()=>{
    setDebounceQuery(input);
  } ,100);

    return () => clearInterval(throttle);

  }, [input])

  
  return (
    <div className="app">
      <h2 className="title">Product Search</h2>
      <h1>hello manish </h1>
      <input
        type="text"
        placeholder="Search products..."
        className="search-input"
        onChange={(e) => { setInput(e.target.value) }}
        value={input}
      />

      <div className="results">
        {/* Dummy UI items (remove later) */}
        {data.length > 0 ? (data.map((user) => (
          <p key={user.id}>{user.firstName
          }</p>
        ))) : ("")}
      </div>

    </div>
  );
  // return (
  //   <div id="main">

  //   </div>
  // )
}

export default App;