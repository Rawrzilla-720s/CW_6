import React, { Component } from 'react';

/**
 * List
 * Receives `items` from its parent as a read-only prop and renders one row per item.
 * Produce names are unique, so the name works as a stable key.
 */
class List extends Component {
    render() {
        const { items } = this.props;

        if (items.length === 0) {
            return (
                <p className="empty">
                    No produce matches that search and type. Try a shorter name or choose All.
                </p>
            );
        }

        return (
            <ul className="produce-list">
                {items.map((item) => (
                    <li key={item.name} className="produce-item">
                        <span className="produce-name">{item.name}</span>
                        <span className="produce-type">{item.type}</span>
                    </li>
                ))}
            </ul>
        );
    }
}

export default List;
