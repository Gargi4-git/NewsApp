import './App.css';
import React, { Component } from 'react'
import Navbar from './components/Navbar';
import News from './components/News'
import {
  BrowserRouter as Router,
  Routes,
  Route
} from "react-router-dom";
import LoadingBar, { LoadingBarRef } from "react-top-loading-bar";


export default class App extends Component {
  constructor() {
    super();
    this.pageSize =   5;
  }
  state = {
    progress: 0,
  };
setProgress = (progress) => {
  this.setState({ progress: progress });
}
  render() {
    return (
      <div>
        <Router>
        <Navbar/>
         <LoadingBar color="#0a0002" progress={this.state.progress} shadow={true} />
        
        <Routes>
          <Route path="/" key = "general" element = {<News setPregress ={this.setProgress} pageSize={this.pageSize} country= "us" category="general"/>}>
            
          </Route>
          <Route path="/business" key = "business" element = {<News setPregress ={this.setProgress} pageSize={this.pageSize} country= "us" category="business"/>}>
            
          </Route>
          <Route path="/entertainment" key= "entertainment" element = {<News setPregress ={this.setProgress} pageSize={this.pageSize} country= "us" category="entertainment"/>}>
            
          </Route>
          <Route path="/health" key="health" element={ <News setPregress ={this.setProgress} pageSize={this.pageSize} country= "us" category="health"/>}>
           
          </Route>
          <Route path="/science" key="science" element={<News setPregress ={this.setProgress} pageSize={this.pageSize} country= "us" category="science"/>}>
            
          </Route>
          <Route path="/sports" key="sports" element={<News setPregress ={this.setProgress} pageSize={this.pageSize} country= "us" category="sports"/>}>
            
          </Route>
          <Route path="/technology" key="technology" element={ <News setPregress ={this.setProgress} pageSize={this.pageSize} country= "us" category="technology"/>}>
           
          </Route>
        </Routes>

        </Router>
      </div>
    )
  }
}


