import React, { Component } from 'react';
import './App.css';
import HelloWorld from './HelloWorld';
import Counter from './Counter';
import FilteredList from './FilteredList';

// Produce data passed down to FilteredList as the `items` prop.
// Types are "Fruit" or "Vegetable"; names are unique so List can key by name.
const produce = [
    { name: 'Apple', type: 'Fruit' },
    { name: 'Banana', type: 'Fruit' },
    { name: 'Blueberry', type: 'Fruit' },
    { name: 'Mango', type: 'Fruit' },
    { name: 'Orange', type: 'Fruit' },
    { name: 'Pineapple', type: 'Fruit' },
    { name: 'Strawberry', type: 'Fruit' },
    { name: 'Broccoli', type: 'Vegetable' },
    { name: 'Carrot', type: 'Vegetable' },
    { name: 'Celery', type: 'Vegetable' },
    { name: 'Kale', type: 'Vegetable' },
    { name: 'Potato', type: 'Vegetable' },
    { name: 'Spinach', type: 'Vegetable' },
];

/**
 * App
 * The root component: renders HelloWorld, Counter and FilteredList,
 * and hands the produce array to FilteredList through the `items` prop.
 */
class App extends Component {
    render() {
        return (
            <div className="App">
                <a className="skip-link" href="#main">Skip to content</a>

                <header className="site-header">
                    <HelloWorld />
                    <p className="lede">CW-06 · React fundamentals</p>
                </header>

                <main id="main" tabIndex="-1">
                    <Counter />
                    <FilteredList items={produce} />
                </main>

                <footer className="site-footer">
                    <a className="text-link" href="https://github.com/Rawrzilla-720s/CW_6">
                        Source on GitHub
                    </a>
                </footer>
            </div>
        );
    }
}

export default App;
