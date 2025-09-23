import React, { useEffect, useState } from 'react'


const Debounce = () => {
    
      const [query, setQuery] = useState("");
      const [debounceQuery, setDebounceQuery] = useState(query);
    
      useEffect(() => {
        const handler = setTimeout(() => {
          setDebounceQuery(query);
        }, 1000);
    
        return () => {
          clearTimeout(handler);
        };
      }, [query]);
    
      useEffect(() => {
        if (debounceQuery.trim()) {
          console.log("🚀 ~ JsString ~ debounceQuery:", debounceQuery);
        }
      }, [debounceQuery]);
  return (
         <div>
        <input
          type="text"
          placeholder="Search..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
  )
}

export default Debounce