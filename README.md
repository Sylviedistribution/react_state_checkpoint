# React Class Component Profile -- README

## Description

This project is a practical exercise designed to help you work with
**React class components**, manage **state**, use **lifecycle methods**,
and handle component **mounting/unmounting**.\
It displays a user profile and includes a **timer** that shows how long
the component has been mounted.

## Features

-   Entire app built using a **class-based React component**
-   Component state includes:
    -   `Person`: `fullName`, `bio`, `imgSrc`, `profession`
    -   `shows`: boolean to toggle profile visibility
    -   `timer`: counts the number of seconds since the component was
        mounted
-   Button to **toggle** the profile visibility
-   Profile is displayed only when `shows === true`
-   Lifecycle methods used:
    -   `componentDidMount()` → starts a `setInterval`
    -   `componentWillUnmount()` → clears the interval
-   Dynamic display of time since mounting

## Project Structure

    src/
    │── App.js
    │── App.css
    │── index.js
    └── ...

## Installation & Usage

### 1. Create the project

    npx create-react-app class-profile
    cd class-profile

### 2. Run the app

    npm start

The app will open automatically at:\
`http://localhost:3000`

## React Concepts Used

### Class Component

Implemented as a class extending `React.Component`.

### Internal State

Stores the person's data and toggle state.

### Lifecycle Methods

-   `componentDidMount` → starts the timer\
-   `componentWillUnmount` → clears the interval

### setInterval

Used to increment the timer every second.

### Conditional Rendering

Profile appears only when `this.state.shows === true`.

## How It Works

1.  Click **Show Profile** → profile appears\
2.  Click **Hide Profile** → profile disappears\
3.  Timer increases as long as the App component is mounted
