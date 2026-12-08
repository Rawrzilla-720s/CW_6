import React, { Component } from 'react';
import { DropdownButton, MenuItem } from 'react-bootstrap';
import List from './List';

// Dropdown labels shown to the user, keyed by the type value stored in the data.
const TYPE_LABELS = {
    All: 'All',
    Fruit: 'Fruit',
    Vegetable: 'Vegetables',
};

/**
 * FilteredList
 * Owns the search text and the selected type, and passes only the matching
 * items down to List. An item shows when its name matches the search AND
 * its type matches the dropdown ("All" skips the type check).
 */
class FilteredList extends Component {
    constructor(props) {
        super(props);
        this.state = {
            search: '',
            type: 'All',
        };
    }

    // Store the search already trimmed and lowercased, so filterItem can compare directly.
    onSearch = (event) => {
        this.setState({ search: event.target.value.trim().toLowerCase() });
    };

    // eventKey is the MenuItem's data value: "All", "Fruit" or "Vegetable".
    onFilter = (eventKey) => {
        this.setState({ type: eventKey });
    };

    filterItem = (item) => {
        const matchesSearch = item.name.toLowerCase().includes(this.state.search);
        const matchesType = this.state.type === 'All' || item.type === this.state.type;
        return matchesSearch && matchesType;
    };

    render() {
        const { items } = this.props;
        const { type } = this.state;
        const visibleItems = items.filter(this.filterItem);

        return (
            <section className="section produce" aria-labelledby="produce-title">
                <h2 id="produce-title" className="section-title">Produce</h2>

                <div className="filters">
                    <div className="field">
                        <label htmlFor="produce-search" className="field-label">Search by name</label>
                        <input
                            id="produce-search"
                            name="search"
                            type="search"
                            className="search-input"
                            placeholder="Try “app”…"
                            autoComplete="off"
                            spellCheck="false"
                            onChange={this.onSearch}
                        />
                    </div>

                    <div className="field">
                        <span className="field-label" aria-hidden="true">Type</span>
                        <DropdownButton
                            id="type-filter"
                            title={
                                <span>
                                    <span className="sr-only">Type: </span>
                                    {TYPE_LABELS[type]}
                                </span>
                            }
                            onSelect={this.onFilter}
                        >
                            {Object.keys(TYPE_LABELS).map((key) => (
                                <MenuItem key={key} eventKey={key} active={type === key}>
                                    {TYPE_LABELS[key]}
                                </MenuItem>
                            ))}
                        </DropdownButton>
                    </div>
                </div>

                <p className="result-count" aria-live="polite">
                    Showing {visibleItems.length} of {items.length}
                </p>

                <List items={visibleItems} />
            </section>
        );
    }
}

export default FilteredList;
