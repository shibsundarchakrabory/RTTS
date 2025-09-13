# Theme Guide for ViveView

This guide explains how to apply and customize the theme for the ViveView application.

## File Structure

The theme files are located in `components/Theme/`:

-   `ThemeToggle.jsx`: A React component that allows the user to switch between the light and dark themes.
-   `Themeconfig.css`: Contains the CSS variables for both the light and dark themes.

## Implementation

The theming is implemented using CSS variables. The `Themeconfig.css` file defines two sets of variables: one for the light theme (default) and one for the dark theme (under the `.dark-theme` class).

The `ThemeToggle.jsx` component toggles the `.dark-theme` class on the `<body>` element of the document, which in turn applies the dark theme's CSS variables.

## How the Theme is Applied

The theme is already applied to the application. The `ThemeToggle` component is included in the `Navbar` component (`components/NavBar/Navbar.jsx`), so the theme can be switched from the navigation bar.

The global styles in `src/index.css` and `src/App.css` can be updated to use the theme variables from `components/Theme/Themeconfig.css` to ensure all components are themed correctly.

## How to Apply the Theme to New Components

To apply the theme to your components, you can use the CSS variables defined in `Themeconfig.css`.

For example, to set the background color of a `div` to the primary background color of the current theme, you would use the following CSS:

```css
.my-component {
  background-color: var(--background-color);
  color: var(--text-color);
}
```

## Customizing the Theme

To customize the themes, you can modify the CSS variables in `components/Theme/Themeconfig.css`.

### Light Theme

To change the colors for the light theme, modify the variables within the `:root` selector:

```css
:root {
  --primary-color: #3498db;
  --secondary-color: #f39c12;
  --background-color: #ffffff;
  --text-color: #333333;
}
```

### Dark Theme

To change the colors for the dark theme, modify the variables within the `.dark-theme` selector:

```css
.dark-theme {
  --primary-color: #2980b9;
  --secondary-color: #f1c40f;
  --background-color: #333333;
  --text-color: #ecf0f1;
}
```

You can also add new variables to either theme and use them throughout your application.