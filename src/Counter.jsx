import React, { Component } from 'react';

/**
 * Counter
 * Keeps `count` in its own state and raises it by one on each click.
 * State is only changed through setState(), which tells React to re-render.
 */
class Counter extends Component {
    constructor(props) {
        super(props);
        this.state = { count: 5 };
    }

    // The updater form reads the latest pending state, so fast clicks are never lost.
    incrementCount = () => {
        this.setState((previous) => ({ count: previous.count + 1 }));
    };

    render() {
        return (
            <section className="section counter" aria-labelledby="counter-title">
                <h2 id="counter-title" className="section-title">Counter</h2>
                <div className="counter-row">
                    <p className="count" aria-live="polite">
                        Count: <strong className="count-value">{this.state.count}</strong>
                    </p>
                    <button type="button" className="button" onClick={this.incrementCount}>
                        Increment
                    </button>
                </div>
            </section>
        );
    }
}

export default Counter;
