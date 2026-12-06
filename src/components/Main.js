import "./Main.css";
import React from "react";
import MovieList from "./MovieList";
import Preloader from "./Preloader";

class Main extends React.Component {
  state = {
    movies: [],
  };
  componentDidMount() {
    fetch(`https://www.omdbapi.com/?apikey=37504352&s=Terminator`)
      .then((response) => response.json())
      .then((data) => this.setState({ movies: data.Search }));
  }
  render() {
    return (
      <main>
        {this.state.movies.length == 0 ? (
          <div className="preloader">
            <Preloader />
          </div>
        ) : (
          <MovieList movies={this.state.movies}></MovieList>
        )}
      </main>
    );
  }
}
export default Main;
