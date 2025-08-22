# Hair Loss Aggressiveness Calculator

This is a simple HTML/JavaScript calculator to assess the aggressiveness of male pattern hair loss. It takes into account four main factors:

1. Age
2. Current severity of hair loss
3. Treatment goal (stop vs. reverse hair loss)
4. Family history of hair loss

## Features

- Clean, modern UI with responsive design
- Instant calculation without page reload
- Visual score display with interpretation
- Mobile-friendly interface

## How It Works

The calculator assigns weights to different factors known to influence hair loss progression:

- **Severity** (40%): The current state of hair loss
- **Family History** (30%): Genetic predisposition based on relatives with hair loss
- **Age** (20%): Younger age typically indicates more aggressive hair loss
- **Goal** (10%): Whether the user wants to stop or reverse hair loss

The final score is calculated on a scale of 1-5, where:
- 1-1.4: Low aggressiveness
- 1.5-2.4: Mild aggressiveness
- 2.5-3.4: Moderate aggressiveness
- 3.5-4.4: High aggressiveness
- 4.5-5: Very high aggressiveness

## Running the Calculator

Simply open `index.html` in any modern web browser.

## WordPress Implementation Notes

This prototype demonstrates the core functionality and UI that can be implemented in WordPress using:

1. A form plugin like Gravity Forms, WPForms, or Formidable Forms
2. Custom JavaScript for the calculation logic
3. CSS for styling to match your WordPress theme

The calculation logic in `script.js` can be adapted to work with your chosen WordPress form plugin. 