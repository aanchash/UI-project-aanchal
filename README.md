# Image Slider Project

A responsive and interactive image slider/carousel built with HTML, CSS, and JavaScript.

## Features

- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Navigation Controls**: Previous and Next buttons for manual navigation
- **Slide Indicators**: Visual indicators showing current slide position
- **Auto-Play**: Automatic slideshow with 3-second intervals
- **Keyboard Support**: Navigate using arrow keys (Left/Right)
- **Touch Support**: Swipe gestures for mobile devices
- **Smooth Transitions**: CSS animations for smooth slide transitions
- **Looping Functionality**: Infinite loop through all images

## How to Use

### Basic Usage
1. Open `slider.html` in a web browser
2. Use the navigation buttons (← →) to move between slides
3. Click on the slide indicators to jump to specific slides
4. Use the "Pause Auto-Play" button to toggle automatic slideshow

### Keyboard Shortcuts
- **Left Arrow**: Previous slide
- **Right Arrow**: Next slide
- **Space**: Toggle auto-play

### Mobile Gestures
- **Swipe Left**: Next slide
- **Swipe Right**: Previous slide

## File Structure

```
project/
├── slider.html      # Main HTML file
├── styles.css       # CSS styles and animations
├── script.js        # JavaScript functionality
├── README.md        # This documentation file
└── images/          # Directory for slider images (create this)
```

## Adding Your Own Images

1. Create an `images` folder in the project directory
2. Add your images to the `images` folder
3. Update the image paths in `slider.html`:
   ```html
   <img src="images/your-image1.jpg" class="slide" alt="Description">
   <img src="images/your-image2.jpg" class="slide" alt="Description">
   <!-- Add more images as needed -->
   ```

## Customization

### Changing Slide Duration
Edit the `autoPlayDelay` property in `script.js`:
```javascript
this.autoPlayDelay = 5000; // Change to 5 seconds
```

### Modifying Styles
Edit `styles.css` to customize:
- Colors and backgrounds
- Button styles
- Transition animations
- Responsive breakpoints

### Adding More Slides
1. Add more `<img>` tags in `slider.html`
2. The JavaScript will automatically detect and handle additional slides

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## Technical Details

### HTML Structure
- Container div with navigation buttons
- Slides container with individual image elements
- Dynamically generated indicators and controls

### CSS Features
- Flexbox layout for responsive design
- CSS transitions for smooth animations
- Media queries for different screen sizes
- Gradient backgrounds and modern styling

### JavaScript Features
- ES6 class-based architecture
- Event listeners for user interactions
- Touch event handling for mobile devices
- Auto-play functionality with restart capability

## Project Requirements Met

- ✅ HTML structure with container, navigation buttons, and image display
- ✅ CSS styling for visual appeal and responsiveness
- ✅ JavaScript functionality for navigation and looping
- ✅ Automatic slideshow with configurable interval
- ✅ Smooth transitions and user feedback
- ✅ Documentation and code comments
- ✅ Responsive design for all devices

## Bonus Features

- Keyboard navigation support
- Touch/swipe gestures for mobile
- Auto-play toggle functionality
- Visual slide indicators
- Modern, attractive design
- Accessibility features

## Running the Project

Simply open `slider.html` in any modern web browser. No server or additional setup required.

## Testing

Test the slider on:
- Desktop browsers (Chrome, Firefox, Safari, Edge)
- Mobile devices (iOS, Android)
- Different screen sizes
- Various interaction methods (mouse, keyboard, touch)

## License

This project is open source and available under the MIT License.
