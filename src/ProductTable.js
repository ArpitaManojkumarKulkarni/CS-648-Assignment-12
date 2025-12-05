import React, { Component } from 'react';
import ProductRow from './ProductRow';

class ProductTable extends Component {
  constructor(props) {
    super(props);

    this.handleDestroy = this.handleDestroy.bind(this);
  }

  handleDestroy(id) {
    this.props.onDestroy(id);
  }

  render() {
    const { products, filterText } = this.props;
    const rows = [];

    Object.keys(products).forEach((id) => {
      const product = products[id];

      // filter by name (case-insensitive)
      if (
        filterText &&
        product.name.toLowerCase().indexOf(filterText.toLowerCase()) === -1
      ) {
        return;
      }

      rows.push(
        <ProductRow
          product={product}
          key={product.id}
          onDestroy={this.handleDestroy}
        />
      );
    });

    return (
      <table className="table table-striped">
        <thead className="table-dark">
          <tr>
            <th>Name</th>
            <th>Category</th>
            <th>Price</th>
            <th style={{ width: '100px' }}>Actions</th>
          </tr>
        </thead>
        <tbody>{rows}</tbody>
      </table>
    );
  }
}

export default ProductTable;
