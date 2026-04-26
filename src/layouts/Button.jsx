import React from 'react'

export const Button = ({title}) => {
  return (
    <div>
    <button className="bg-yellow-500 text-color-white  px-4 py-2 rounded-md hover:text-yellow-600 transition-all  cursor-pointer">
        {title}
    </button>
    </div>
  )
}
export default Button;