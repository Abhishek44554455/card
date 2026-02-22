import React from 'react'
import {Bookmark} from 'lucide-react'

const Card = (props) => {
    
  return (
    <div>
        
        <div className='parent'>
      <div className="card">
        <div className="top">
          <img src={props.logo} alt="" />
          <button>save <Bookmark size={12}/> </button>
        </div>
        <div className="center">
            <h3>{props.company} <span>{props.date}</span></h3>
            <h2>{props.post}</h2>
            <div className='tag'>
              <h4>{props.tag1}</h4>
              <h4>{props.tag2}</h4>
            </div>
        </div>
        <div className="bottom">
          <div>
            
            <h3>{props.pay}</h3>
            <h3>{props.location}</h3>
          </div>
          <button>Apply Now</button>

        </div>
      </div>
    </div>
    </div>
  )
}

export default Card