import "./Main.css";
import React from "react";
import MovieList from "./MovieList";
import Preloader from "./Preloader";
import Search from "./Search";

class Main extends React.Component {
  state = {
    movies: [],
    totalItems: 0,
  };
  searchMovie = (str, type = "all", page = 1) => {
    fetch(
      `https://www.omdbapi.com/?apikey=37504352&s=${str}${type !== "all" ? `&type=${type}` : ""}${`&page=${page}`}`,
    )
      .then((response) => response.json())
      .then((data) =>
        this.setState({ movies: data.Search, totalItems: data.totalResults }),
      );
  };
  render() {
    return (
      <main>
        <Search
          searchMovie={this.searchMovie}
          totalItems={this.state.totalItems}
        />
        {this.state.movies == null ? (
          <h2>Doesn't exist</h2>
        ) : this.state.movies.length === 0 ? (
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
