import './App.css';
import React, { Component } from 'react'
import Navbar from './components/Navbar';
import News from './components/News'
import {
  BrowserRouter as Router,
  Routes,
  Route
} from "react-router-dom";

export default class App extends Component {
  constructor() {
    super();
    this.pageSize = 15;
  }

  render() {
    return (
      <div>
        <Router>
        <Navbar/>
        
        <Routes>
          <Route path="/" key = "general" element = {<News pageSize={this.pageSize} country= "us" category="general"/>}>
            
          </Route>
          <Route path="/business" key = "business" element = {<News pageSize={this.pageSize} country= "us" category="business"/>}>
            
          </Route>
          <Route path="/entertainment" key= "entertainment" element = {<News pageSize={this.pageSize} country= "us" category="entertainment"/>}>
            
          </Route>
          <Route path="/health" key="health" element={ <News pageSize={this.pageSize} country= "us" category="health"/>}>
           
          </Route>
          <Route path="/science" key="science" element={<News pageSize={this.pageSize} country= "us" category="science"/>}>
            
          </Route>
          <Route path="/sports" key="sports" element={<News pageSize={this.pageSize} country= "us" category="sports"/>}>
            
          </Route>
          <Route path="/technology" key="technology" element={ <News pageSize={this.pageSize} country= "us" category="technology"/>}>
           
          </Route>
        </Routes>

        </Router>
      </div>
    )
  }
}


