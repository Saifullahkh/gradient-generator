import React, {useEffect, useState} from 'react'
import { ToastContainer, toast } from 'react-toastify';

function App() {
  const [num, setNum] = useState(12);
  const [type, setType] = useState("linear");
  const [gradient, setGradient] = useState([]);

  const getHexColorCode = () => {
      const rgb = 255*255*255;
      const random = Math.random() * rgb;
      const int = Math.floor(random);
      const hexCode = int.toString(16)
      const colorHex = hexCode.padStart(6, '0');
      return `#${colorHex}`;
  }

  const generateGradient = () => {
    const colors = [];

   for (let i = 0; i < num; i++) {
     const color1 = getHexColorCode();
     const color2 = getHexColorCode();
     const degree = Math.floor(Math.random() * 360);
     const degreeString = `${degree}deg`;
     if(type=== 'linear'){
        colors.push({
        gradient: `linear-gradient(${degreeString}, ${color1}, ${color2})`,
        css: `background: 'linear-gradient(${degreeString}, ${color1}, ${color2})'`
     })
     }
     else{
      colors.push({
        gradient: `radial-gradient(circle, ${color1}, ${color2})`,
        css: `background: 'radial-gradient(circle, ${color1}, ${color2})'`
     })
     }
     
   }

   console.log(colors);
   setGradient(colors)
   
  }

  const onCopy = (css) => {
      navigator.clipboard.writeText(css)
      toast.success('Gradient code copied !', {position: 'top-center'})
  }

  useEffect(() => {
    generateGradient();
  }, [num, type]);

  return (
    <>
      <div className='min-h-screen bg-white py-12'>
        <div className='w-9/12 mx-auto space-y-8'>
          <div className='lg:flex  justify-between' >
              <h1 className='md:text-3xl text-2xl font-bold'>
                Gradient Generator
              </h1>
              <div className="flex gap-3 lg:mt-o mt-3">
                <input
                  type="text"
                  placeholder="12"
                  className="border border-slate-300 bg-white rounded-lg md:w-[100px] w-[60px] p-2"
                  value={num}
                  onChange={e => setNum(e.target.value)}
                />
                <select
                  className="border border-slate-300 bg-white rounded-lg w-[100px] p-2"
                  value={type}
                  onChange={e => setType(e.target.value)}
                >
                  <option value="linear">Linear</option>
                  <option value="radial">Radial</option>
                </select>
                <button className='md:px-12 px-2 py-2 bg-rose-500 text-white rounded font-medium' onClick={generateGradient}>Generate</button>
              </div>
              
          </div>

          <div className='grid xl:grid-cols-4 md:grid-cols-3 grid-cols-2 gap-3'>
              {
                gradient.map((item, index) => (
                  <div 
                      key={index}
                      className='h-[180px] rounded-xl relative'
                      style={{
                        background: item.gradient
                      }}
                  >
                      <button onClick={() => onCopy(item.css)} className='bg-black/50 hover:bg-black absolute bottom-3 right-3 rounded text-white text-[10px] py-1 px-2'>COPY</button>
                  </div>
                ))
              }
          </div>
         </div>
         <ToastContainer />
      </div>
    </>
  )
}

export default App
