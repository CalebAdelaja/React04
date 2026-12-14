import React from 'react'

const Die = (props) => {
    const styles = {
        backgroundColor: props.isHeld ? "#59E391" : "#fff"
    }
  return (
    <main>
        <div>
            <button style={styles} onClick={() => props.handleHeld(props.id)}>{props.value}</button>
        </div>
    </main>
  )
}

export default Die
