import React from 'react'

function Main() {
  return (
    <div><div className='main'>
        <h1 id='m'>Popular Recipes</h1>
        <div>

          <div className='par'>

          <div className='card'>
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLc_I50o16uCaRfr-U1krh-kxZSGDjPZplkA&s" alt=""></img>
              <h3>Pasta</h3>
              <p>Classic Italian dish</p>
          </div>

          <div className='card'>
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOX2YyS0W1LnrD5eyd-7Q9kvO1JGvE80AXXA&s"></img>
            <h3>Burger</h3>
            <p>Juicy and flavorful</p>
          </div>

          <div className='card'>
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRV5Yp0uPt-uqJ5udVjAL71-ArAIvCzE84nYQ&s"></img>
            <h3>Salad</h3>
            <p>Healthy and fresh</p>
          </div>
          </div>
        </div>
      </div>

    </div>
  )
}

export default Main