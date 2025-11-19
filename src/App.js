import React, { Component } from "react";
import "./App.css";

class App extends Component {
  state = {
    Person: {
      fullName: "Sylvestre Ibombo Gakosso",
      bio: "Fullstack Developer Java, Spring Boot, Angular, Laravel, React.",
      imgSrc: "profile.jpg",
      profession: "Fullstack Developer",
    },
    shows: false,
    mountedTime: 0,
  };

  timer = null;

  componentDidMount() {
    // timer qui compte combien de secondes le composant App existe
    this.timer = setInterval(() => {
      this.setState((prev) => ({
        mountedTime: prev.mountedTime + 1,
      }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.timer);
  }

  toggleShow = () => {
    this.setState({ shows: !this.state.shows });
  };

  render() {
    const { Person, shows, mountedTime } = this.state;

    return (
      <div className="App">
        <h1>React Class Component Profile</h1>

        <button onClick={this.toggleShow}>
          {shows ? "Hide Profile" : "Show Profile"}
        </button>

        <h3>Time since component mounted: {mountedTime} seconds</h3>

        {shows && (
          <div className="profile">
            <img src={Person.imgSrc} alt="profile" />
            <h2>{Person.fullName}</h2>
            <p>{Person.bio}</p>
            <h4>{Person.profession}</h4>
          </div>
        )}
      </div>
    );
  }
}

export default App;
