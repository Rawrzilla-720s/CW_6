import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

const names = () => screen.queryAllByRole('listitem').map((li) => li.firstChild.textContent);

const pickType = (label) => {
    fireEvent.click(screen.getByRole('button', { name: /^Type:/ }));
    fireEvent.click(screen.getByText(label, { selector: 'a' }));
};

test('HelloWorld renders its heading', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1, name: 'Hello World!' })).toBeInTheDocument();
});

test('Counter starts at 5 and goes up by one on each click', () => {
    render(<App />);
    expect(screen.getByText('Count:').parentElement).toHaveTextContent('Count: 5');
    fireEvent.click(screen.getByRole('button', { name: 'Increment' }));
    fireEvent.click(screen.getByRole('button', { name: 'Increment' }));
    fireEvent.click(screen.getByRole('button', { name: 'Increment' }));
    expect(screen.getByText('Count:').parentElement).toHaveTextContent('Count: 8');
});

test('empty search with All shows every item', () => {
    render(<App />);
    expect(names()).toHaveLength(13);
});

test('search and type filter combine with AND', () => {
    render(<App />);
    fireEvent.change(screen.getByLabelText('Search by name'), { target: { value: 'app' } });
    expect(names()).toEqual(['Apple', 'Pineapple']);

    pickType('Fruit');
    expect(names()).toEqual(['Apple', 'Pineapple']);

    pickType('Vegetables');
    expect(names()).toEqual([]);
    expect(screen.getByText(/No produce matches/)).toBeInTheDocument();

    pickType('All');
    expect(names()).toEqual(['Apple', 'Pineapple']);
});

test('Vegetables shows only vegetables', () => {
    render(<App />);
    pickType('Vegetables');
    expect(names()).toEqual(['Broccoli', 'Carrot', 'Celery', 'Kale', 'Potato', 'Spinach']);
});

test('search is trimmed and case-insensitive', () => {
    render(<App />);
    fireEvent.change(screen.getByLabelText('Search by name'), { target: { value: '  APP ' } });
    expect(names()).toEqual(['Apple', 'Pineapple']);
});
