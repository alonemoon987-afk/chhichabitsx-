import './App.css'
import header__logo from "./assets/Group 20.png"
import arrow from "./assets/Group 2 (1).png"
import lupa from "./assets/search-icon.png"
import contact from "./assets/contact.png"
import polygon from "./assets/Polygon 1 (2).png" 
import circle from "./assets/circle.png.png"
import girl from "./assets/Intersect.png"


function App() {
  return (
    <>
  <header>
    <div className="container">
      <div className="header__nav">
        <nav>
          <img src={header__logo} alt="" className="header__logo" />
          <ul className="nav__list">
            <li className="nav__item"><span>Home</span></li>
            <li className="nav__item">Menu</li>
              <img src={arrow} alt=""  className="arrow"/>
            <li className="nav__item">Services</li>
               <img src={arrow} alt="" className="arrow" />
            <li className="nav__item">Offers</li>
          </ul>
          <img src={lupa} alt=""  className="search"/>
          <button className="header__contact ">Contact<img src={contact} alt="" /></button>
    
        </nav>
      </div>
    </div>
  </header>


  <main>
    <div className="container">
      <div className="main__list">
        <div className="main__title">
          <h1>Dive into Delights  <br />Of Delectable <span> Food</span></h1>
          <p className="main__p">Where Each Plate Weaves a Story of Culinary  <br />Mastery and Passionate Craftsmanship</p>
       <div className="zz">
           <button className="main__button1">Order Now</button>
          <h3 className="">Watch video </h3>
           {/* <button className="play"><img src={polygon} alt="" className="polygon" /></button>  */}

      
       </div>
                  
        </div>

        <div className="main__pictures">
          <img src={circle} alt=""  className="circle"/>
          <img src={girl} alt=""  className="women"/>
        </div>
      </div>
    </div>
  </main>
    </>
  )
}

export default App
