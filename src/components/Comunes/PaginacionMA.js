import React from "react";
import { render } from "react-dom";

export default class PaginacionMA extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      nPages: 0,
      pageNumbers: [],
    };
  }

  componentDidMount() {
    this.setState(
      { nPages: Math.ceil(this.props.totalRows / this.props.pageSize) },
      () => {
        this.setState({
          pageNumbers: [...Array(this.state.nPages + 1).keys()].slice(1),
        });
      }
    );
  }

  nextPage = () => {
    if (this.props.pageActual !== this.state.nPages)
      this.props.setPageActual(this.props.pageActual + 1);
  };

  prevPage = () => {
    if (this.props.pageActual !== 1)
      this.props.setPageActual(this.props.pageActual - 1);
  };

  render() {
    return (
      <nav aria-label="Page navigation">
        <ul className="pagination">
          <li className="page-item ">
            <a className="page-link" onClick={this.prevPage}>
              &lt;
            </a>
          </li>
          {this.state.pageNumbers.map((pgNumber) => (
            <li
              key={pgNumber}
              className={`page-item ${
                this.props.pageActual == pgNumber ? "active" : ""
              }`}
            >
              <a
                onClick={() => this.props.setPageActual(pgNumber)}
                className="page-link"
              >
                {pgNumber}
              </a>
            </li>
          ))}
          <li className="page-item">
            <a className="page-link" onClick={this.nextPage}>
              &gt;
            </a>
          </li>
        </ul>
      </nav>
    );
  }
}
