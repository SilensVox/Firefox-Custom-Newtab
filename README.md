# A firefox Custom New Tab

A fresh take on your Firefox home page. This extension replaces your boring new tab with a minimalist, dark-themed interface that's as functional as it is beautiful.

## What's Inside

This extension gives you a custom new tab page with everything you actually need:

- **Time & Date Display** - Always know what time it is without hunting around your screen
- **Quick Search** - Search directly from your new tab using Google (press "/" to focus)
- **Dark Pixel Aesthetic** - A sleek, modern design that's easy on the eyes
- **Click-Following Glow** - Interactive visual feedback that responds to your cursor
- **Lizard Mode** - Click the lizard button for a little surprise sound (yes, really)
- **Film Grain Effect** - A subtle texture that adds character without being distracting

## Why You'll Like This

If you're tired of default new tab pages cluttered with shortcuts and recommendations you don't need, this is for you. It's minimal, it's dark, it's fast. Just you, your time, and a quick search box.

## Installation

### For Firefox

1. Clone or download this repository
2. Open Firefox and go to `about:debugging#/runtime/this-firefox`
3. Click "Load Temporary Add-on"
4. Navigate to this folder and select `manifest.json`
5. Done! Your new tab page is now customized

### For Persistent Installation

If you want to keep this installed permanently without reloading:
- Package the extension and install it through the Firefox Add-ons page
- You'll need to submit it through Mozilla's review process

## How to Use

- **Open a new tab** - Your custom page loads automatically
- **Search quickly** - Type in the search box or press "/" to start searching
- **Find the time** - It's right there, center of the screen
- **Click the lizard** - For reasons

## Project Structure

```
manifest.json      - Extension configuration
newtab.html        - The main page structure
newtab.css         - All the styling (dark mode magic happens here)
newtab.js          - The logic (time display, search, interactions)
images/            - Contains the lizard image and other assets
sounds/            - Audio files for interactive elements
```

## Customization

Want to make it your own? Here's what you can change:

- Edit `newtab.css` to modify colors, fonts, or the overall look
- Change the search engine by editing the form action in `newtab.html`
- Adjust timing for the clock or animations in `newtab.js`
- Replace the lizard image or sounds with your own files

## Browser Compatibility

- Firefox 110+
- Chrome/Edge support possible with minor modifications

## Features by Version

**v1.1.2** (Current)
- Full dark theme
- Responsive time and date display
- Functional search bar
- Lizard button with sound integration
- Pixel-perfect design with grain texture

## Contributing

Found a bug or have an idea? Feel free to open an issue or submit a pull request. All feedback is welcome.

## License

This project is provided as-is. Use it, modify it, share it. Just have fun with it.

## About

Built with the goal of reclaiming your new tab page from the cluttered mess of default implementations. Sometimes simpler is better, and a little personality goes a long way.

---

Questions? Open an issue on GitHub or just enjoy the lizard button - it helps.
