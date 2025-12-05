import React, { Component } from 'react';
import Filters from './Filters';
import ProductTable from './ProductTable';
import ProductForm from './ProductForm';

// initial data – replace with your own if you want
const PRODUCTS = {
  '1': { id: 1, category: 'Music',     price: '$459.99', name: 'Clarinet' },
  '2': { id: 2, category: 'Music',     price: '$5,000',  name: 'Cello' },
  '3': { id: 3, category: 'Music',     price: '$4,500',  name: 'Tuba' },
  '4': { id: 4, category: 'Furniture', price: '$799',    name: 'Chaise Lounge' },
  '5': { id: 5, category: 'Furniture', price: '$1,300',  name: 'Dining Table' },
  '6': { id: 6, category: 'Furniture', price: '$100',    name: 'Bean Bag' }
};

class Products extends Component {
  constructor(props) {
    super(props);

    this.state = {
      filterText: '',
      products: PRODUCTS
    };

    this.handleFilter = this.handleFilter.bind(this);
    this.handleSave = this.handleSave.bind(this);
    this.handleDestroy = this.handleDestroy.bind(this);
  }

  // update filter text from Filters component
  handleFilter(filterInput) {
    // filterInput looks like { filterText: 'abc' }
    this.setState(filterInput);
  }

  // add/update product in state
  handleSave(product) {
    if (!product.id) {
      product.id = new Date().getTime();
    }

    this.setState((prevState) => {
      const products = { ...prevState.products };
      products[product.id] = product;
      return { products };
    });
  }

  // delete product from state
  handleDestroy(productId) {
    this.setState((prevState) => {
      const products = { ...prevState.products };
      delete products[productId];
      return { products };
    });
  }

  render() {
    const { filterText, products } = this.state;

    return (
      <div className="container mt-4">
        <div className="row justify-content-center">
          <div className="col-md-8">
            {/* heading like in mockup */}
            <h1 className="text-center mb-4">Inventory Management</h1>

            {/* search input */}
            <Filters
              filterText={filterText}
              onFilter={this.handleFilter}
            />

            {/* products table */}
            <ProductTable
              products={products}
              filterText={filterText}
              onDestroy={this.handleDestroy}
            />

            {/* add product form */}
            <h3 className="mt-4 mb-3">Add a new product</h3>

            <ProductForm onSave={this.handleSave} />
          </div>
        </div>
      </div>
    );
  }
}

export default Products;
