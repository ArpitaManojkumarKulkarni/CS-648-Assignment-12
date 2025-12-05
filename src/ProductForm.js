import React, { Component } from 'react';

const RESET_VALUES = { id: '', category: '', price: '', name: '' };

class ProductForm extends Component {
  constructor(props) {
    super(props);

    this.state = {
      product: Object.assign({}, RESET_VALUES),
      errors: {}
    };

    this.handleChange = this.handleChange.bind(this);
    this.handleSave = this.handleSave.bind(this);
  }

  handleChange(e) {
    const target = e.target;
    const value = target.value;
    const name = target.name;

    this.setState((prevState) => {
      const product = { ...prevState.product };
      product[name] = value;
      return { product };
    });
  }

  handleSave(e) {
    e.preventDefault();

    this.props.onSave(this.state.product);

    this.setState({
      product: Object.assign({}, RESET_VALUES),
      errors: {}
    });
  }

  render() {
    const { product } = this.state;

    return (
      <form className="mt-2">
        <div className="mb-3">
          <label className="form-label" htmlFor="name">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            className="form-control"
            value={product.name}
            onChange={this.handleChange}
          />
        </div>

        <div className="mb-3">
          <label className="form-label" htmlFor="category">
            Category
          </label>
          <input
            id="category"
            name="category"
            type="text"
            className="form-control"
            value={product.category}
            onChange={this.handleChange}
          />
        </div>

        <div className="mb-3">
          <label className="form-label" htmlFor="price">
            Price
          </label>
          <input
            id="price"
            name="price"
            type="text"
            className="form-control"
            value={product.price}
            onChange={this.handleChange}
          />
        </div>

        <button
          type="button"
          className="btn btn-info btn-sm"
          onClick={this.handleSave}
        >
          Save
        </button>
      </form>
    );
  }
}

export default ProductForm;
