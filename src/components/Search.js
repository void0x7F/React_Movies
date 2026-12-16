import "./Search.css";
import React from "react";

class Search extends React.Component {
  state = {
    search: "",
    type: "all",
    page: 1,
  };
  handleKey = (event) => {
    if (event.key === "Enter") {
      this.props.searchMovie(this.state.search, this.state.type);
    }
  };
  handleFilter = (event) => {
    this.setState(
      () => ({ type: event.target.dataset.type }),
      () => {
        this.props.searchMovie(this.state.search, this.state.type);
      },
    );
  };
  prevPage = () => {
    this.setState(
      () => (this.state.page > 1 ? { page: this.state.page - 1 } : { page: 1 }),
      () => {
        this.props.searchMovie(
          this.state.search,
          this.state.type,
          this.state.page,
        );
      },
    );
  };
  nextPage = (totalPages) => {
    if (this.state.page < totalPages) {
      this.setState(
        () => ({ page: this.state.page + 1 }),
        () => {
          this.props.searchMovie(
            this.state.search,
            this.state.type,
            this.state.page,
          );
        },
      );
    }
  };
  setPage = (number) => {
    this.setState(
      () => ({ page: number }),
      () =>
        this.props.searchMovie(
          this.state.search,
          this.state.type,
          this.state.page,
        ),
    );
  };
  render() {
    let itemsPerPage = 10;
    let totalPages =
      this.props.totalItems % itemsPerPage === 0
        ? this.props.totalItems / itemsPerPage
        : parseInt(this.props.totalItems / itemsPerPage + 1); //поправка подсчета страниц
    let numbers = [];
    for (let i = 0; i < totalPages; i++) {
      numbers.push(i + 1);
    }
    return (
      <>
        <div className="search">
          <input
            type="search"
            placeholder="Search"
            value={this.state.search}
            onChange={(e) => this.setState({ search: e.target.value })}
            onKeyUp={this.handleKey}
          />
        </div>
        <div className="radio">
          <label>
            <input
              type="radio"
              name="category"
              data-type="all"
              onChange={this.handleFilter}
              defaultChecked
            />
            All
          </label>
          <label>
            <input
              type="radio"
              name="category"
              data-type="movie"
              onChange={this.handleFilter}
            />
            Movies
          </label>
          <label>
            <input
              type="radio"
              name="category"
              data-type="series"
              onChange={this.handleFilter}
            />
            Series
          </label>
          <label>
            <input
              type="radio"
              name="category"
              data-type="game"
              onChange={this.handleFilter}
            />
            Games
          </label>
        </div>
        <div className="navigation">
          <button className="btn" onClick={this.prevPage}>
            Previous
          </button>
          <div className="pages">
            {numbers.map((element, index) => (
              <button
                className={
                  (index = this.state.page ? "btn current-page" : "btn")
                }
                key={index}
                onClick={() => {
                  this.setPage(element);
                }}
              >
                {element}
              </button>
            ))}
          </div>
          <button className="btn" onClick={() => this.nextPage(totalPages)}>
            Next
          </button>
        </div>
      </>
    );
  }
}
export default Search;
