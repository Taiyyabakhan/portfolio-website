import React from 'react'
import { personalInfo } from '../Data'

const Info = () => {
  return (
    <ul className="info-list">
      {personalInfo.map(({title, description}, index)=>{
        return (
            <li className='info-item' key={index}>
                <span className="info-title">{title}</span>
                <span className="info-description">{description}</span>

            </li>
        )
      }
    )}
    </ul>
  )
}

export default Info
