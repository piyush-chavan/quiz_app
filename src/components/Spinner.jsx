import React from 'react'

export default function Spinner() {
  return (
    <div style={{position:'fixed',top:'48%',left:'48%'}}>
      <div className="spin2">
            <div className="spin2_balls"></div>
            <div className="spin2_balls"></div>
            <div className="spin2_balls"></div>
            <div className="spin2_balls"></div>
        </div>
    </div>
  )
}
