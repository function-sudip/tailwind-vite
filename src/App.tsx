import { useEffect, useState } from 'react'
import './App.css'
import Page from './page';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (localStorage.getItem('theme') === 'dark') {
      setDarkMode(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleTheme = () => {
    if (darkMode) {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    }
    setDarkMode(!darkMode);
  };

  return (
    <div>
      <h1 className="text-center text-lg text-blue-400 mt-2">Hello Tailwind</h1>
    <h2 className="text-center text-green-500">Yo what is up there</h2>
    <ol className="text-center text-red-400">
        Best people list:
        <li>sudip</li>
        <li>sudip</li>
        <li>sudip</li>
        <li>sudip</li>
        <li>sudip</li>
    </ol>
    <div className="bg-violet-200 h-30 w-full border-2 border-violet-600 rounded-md my-4 p-2 flex justify-center items-center">
        <h1 className="font-mono font-extrabold text-yellow-500 text-[33px]">Welcome</h1>
    </div>

    <h1 className="text-center text-[30px]">Time to Flex and Grid</h1>
    <div className="w-full h-[2px] bg-green-400 mt-6"></div>
    <div className="flex flex-col items-center space-y-8 mt-3">
        <div className="rounded-full bg-blue-500 w-16 h-16"></div>
        <div className="rounded-full bg-orange-500 w-16 h-16"></div>
        <div className="rounded-full bg-yellow-500 w-16 h-16"></div>
    </div>
    <div className="w-full h-[2px] bg-green-400 my-6 "></div>
    <div className="grid grid-cols-3 gap-2 col-end-2">
        <div className="rounded-full bg-blue-500  h-16"></div>
        <div className="rounded-full bg-orange-500  h-16"></div>
        <div className="rounded-full bg-yellow-500  h-16"></div>
    </div>
    <div className="w-full h-[2px] bg-black my-6 "></div>
    <h1 className=" text-center md:text-[30px] sm:text-sm">Media Queries and Responsive Design</h1>
    <div className="w-full h-[2px] bg-black my-6 "></div>

    <div className="max-md:bg-slate-400 text-center max-sm:bg-blue-100 text-gray-800">
        <h1>Just playing with media device</h1>
            <ul className="">
                <li>sm = small</li>
                <li>md = medium</li>
                <li>lg = large</li>
                <li>xl = extra large</li>
                <li>2xl = double xl</li>
            </ul>
        
    </div>
    <div className="w-full h-[2px] bg-black my-6 "></div>
        <h1 className="text-center text-[30px]">Theme</h1>
    <div className="w-full h-[2px] bg-black my-6 "></div>

    <div className="dark:bg-gray-900 dark:text-white bg-white text-black h-52 w-full flex items-center justify-center">
        <p className="text-[20px]">The theme is Responsive to your browsers setting</p>
    </div>
    <div className="w-full  flex flex-col justify-center items-center ">
        <h1 className="text-[30px]">Switch theme</h1>
        <div className="dark:bg-gray-900 bg-green-400  dark:text-white text-black p-2.5 max-w-96 text-justify rounded-md">
            <h3 className="text-2xl text-yellow-200">Toggle</h3>
            <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Illum repudiandae quis molestias dolor suscipit excepturi cumque praesentium, porro facere blanditiis itaque obcaecati! Accusamus debitis officiis culpa soluta? Dolorem, odio aut?
            </p>
            <br />
            <label className="relative inline-flex items-center cursor-pointer">
        <input
          type="checkbox"
          id="theme-changer"
          className="sr-only peer"
          checked={darkMode}
          onChange={toggleTheme}
        />
        <div className="w-14 h-8 bg-gray-300 rounded-full peer peer-checked:bg-blue-500 
                        after:content-[''] after:absolute after:top-1 after:left-1 
                        after:bg-white after:border after:border-gray-300 
                        after:h-6 after:w-6 after:rounded-full after:transition-all 
                        peer-checked:after:translate-x-6"></div>
      </label>
      
            
        </div>
        
        
    </div>
    <Page />
    </div>
  )
}

export default App
