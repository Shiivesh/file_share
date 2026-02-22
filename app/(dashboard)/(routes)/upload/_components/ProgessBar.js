import React from 'react'

function ProgessBar({progess=40}) {
  return (
    <div className='bg-gray-400 w-full h-4 mt-3
    rounded-full'>
        <div className='p-1 bg-blue-600 h-4
        rounded-full text-[10px]'
        style={{width:`${progess}%`}}>
            {`${Number(progess).toFixed(0)}%`}
        </div>
        
    </div>
  )
}

export default ProgessBar