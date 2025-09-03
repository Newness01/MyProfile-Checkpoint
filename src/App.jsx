import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import React from 'react'
import PictureLogo from './assets/newness.png'



class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      person: {
        fullName: "Abosede Soyinka",
        bio: "A software developer with a passion for learning.",
        imgSrc: PictureLogo,
        profession: "Software Developer"
      },
      shows: false,
      timeSinceMount: 0
    };
    this.toggleShow = this.toggleShow.bind(this);
  }

  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState(prevState => ({
        timeSinceMount: prevState.timeSinceMount + 1
      }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  toggleShow() {
    this.setState(prevState => ({
      shows: !prevState.shows
    }));
  }

  render() {
    const { person, shows, timeSinceMount } = this.state;
    return (
      <div>
        <button onClick={this.toggleShow}>
          {shows ? "Hide Profile" : "Show Profile"}
        </button>
        {shows && (
          <div>
            <h1>{person.fullName}</h1>
            <p>{person.bio}</p>
            <img src={person.imgSrc} alt={person.fullName} />
            <p>Profession: {person.profession}</p>
          </div>
        )}
        <p>Time since component mounted: {timeSinceMount} seconds</p>
      </div>
    );
  }
}

export default App;