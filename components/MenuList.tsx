"use client"
import React from 'react'

const sample = [
  { id: 1, title: 'Garbanzo Special', desc: 'Chickpea stew with seasonal vegetables', price: '$12' },
  { id: 2, title: 'Zanish Wrap', desc: 'Grilled vegetables, hummus, greens', price: '$9' },
]

export default function MenuList(){
  return (
    <div className="mt-4 grid gap-4">
      {sample.map(item => (
        <div key={item.id} className="p-4 border rounded flex justify-between">
          <div>
            <h4 className="font-semibold">{item.title}</h4>
            <p className="text-sm text-gray-600">{item.desc}</p>
          </div>
          <div className="text-right font-medium">{item.price}</div>
        </div>
      ))}
    </div>
  )
}
