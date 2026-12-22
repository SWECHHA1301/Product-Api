
import React from 'react'
import { Star, ShoppingCart } from 'lucide-react';

const Products = ({ data }) => {

  return (
    <div className="flex flex-wrap justify-center gap-6 p-6 bg-gray-100">

      {data.map((elem) => {

        return (

          <div
            key={elem.id}
            className="bg-red-100 w-72 min-h-[430px] rounded-2xl p-4 flex flex-col gap-3"
          >

            <div className="w-full h-44 flex items-center justify-center bg-gray-50 rounded-xl overflow-hidden">

              <img
                src={elem.thumbnail}
                alt={elem.title}
                className="h-full w-full object-contain p-2"
              />

            </div>

            <div className="flex flex-col flex-1 gap-2">

              <h2 className="text-lg font-bold text-gray-900 line-clamp-1">
                {elem.title}
              </h2>

              <p className="text-gray-500 text-sm line-clamp-2">
                {elem.description}
              </p>

              <p className="flex items-center gap-1 text-sm font-semibold text-gray-700">
                <Star size={17} fill="#FACC15" color="#FACC15" />
                {elem.rating}
              </p>

              <div className="flex flex-wrap gap-2">
                {elem.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="bg-amber-100 text-amber-800 text-xs px-2 py-1 rounded-full font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between gap-2 mt-auto pt-3 border-t border-gray-100">

                <div>
                  <p className="text-xl font-bold text-gray-900">
                    ${elem.price}
                  </p>

                  <p className="text-green-600 text-xs font-semibold">
                    {elem.discountPercentage}% OFF
                  </p>
                </div>

                <button className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm px-3 py-3 rounded-xl font-semibold">
                  <ShoppingCart size={17} />
                  Add Cart
                </button>

              </div>

            </div>

          </div>

        )
      })}

    </div>
  )
}

export default Products
