import React from 'react'
import "./home.scss";
import SideBar from "../../Components/SideBar/SideBar";
import NavBar from "../../Components/NavBar/NavBar";
import Widget from "../../Components/Widget/Widget";
const Home = () => {
  return (
    <div className="home">
          <SideBar/>
          <div className="homeContainer">
            <NavBar/>
            <div className="widgets">
            <Widget/>
            <Widget/>
            <Widget/>
            <Widget/>
          </div>
          </div>
         
    </div>
  )
}

export default Home
