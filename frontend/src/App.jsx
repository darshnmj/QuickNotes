import { useEffect, useState } from "react";

import "./App.css";
import "./pages/NotesPageList";
import NotesPageList from "./pages/NotesPageList";
import Header from "./components/header";
import {HashRouter as Router ,Routes,Route} from 'react-router-dom'
// import {BrowserRouter as Router ,Routes,Route} from 'react-router-dom'
import NotePage from "./pages/NotePage";

function App() {
  return (
    <Router>
      <div className="container dark">
      <div className="app">
      <Header/>
        <Routes>
          <Route path="/" element={<NotesPageList/>}/>
          <Route path="/note/:id" element={<NotePage/>}/>
        </Routes>
      </div>
    </div>
    </Router>
  );
}

export default App;
