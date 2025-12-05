import React, { Component } from 'react';

class Filters extends Component {
  constructor(props) {
    super(props);

    this.handleChange = this.handleChange.bind(this);
  }

  handleChange(e) {
    const value = e.target.value;
    const name = e.target.name;   // "filterText"

    this.props.onFilter({
      [name]: value
    });
  }

  render() {
    return (
      <form className="mb-3">
        <input
          type="text"
          id="filterText"
          name="filterText"
          className="form-control"
          placeholder="Search..."
          value={this.props.filterText}
          onChange={this.handleChange}
        />
      </form>
    );
  }
}

export default Filters;
