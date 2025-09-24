import React, { useEffect, useState } from 'react'

const ToggleTheme = () => {
    const [theme,setTheme]=useState("light")
    useEffect(()=>{
        const savedTheme = localStorage.getItem("theme") || 'light'
        setTheme(savedTheme)
        document.body.className=savedTheme
    },[])

    useEffect(()=>{
        document.body.className=theme
        localStorage.setItem('theme',theme)
    },[theme])

    const toggleChange =()=>{
        setTheme((prev)=>prev === 'light'?'dark':'light')
    }
  return (
    <><div>ToggleTheme</div>
    <button onClick={toggleChange}>Toggle</button></>
  )
}

export default ToggleTheme