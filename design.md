# Modern Calculator - Design Style Guide

## Design Philosophy

### Visual Language
- **Minimalist Precision**: Clean, uncluttered interface that prioritizes functionality
- **Modern Sophistication**: Contemporary design with subtle elegance
- **Professional Aesthetic**: Business/SaaS style with focus on usability
- **Subtle Depth**: Gentle shadows and elevation for visual hierarchy

### Color Palette
- **Primary Background**: Deep charcoal (#1a1a1a) for main interface
- **Calculator Body**: Dark gray (#2d2d2d) for calculator container
- **Display Background**: Near-black (#0f0f0f) for high contrast display
- **Button Primary**: Warm gray (#404040) for number buttons
- **Button Operations**: Muted teal (#4a7c7e) for operation buttons
- **Memory Functions**: Soft amber (#b8860b) for MC, M+, M-, MR buttons
- **Text Primary**: Pure white (#ffffff) for display and important text
- **Text Secondary**: Light gray (#cccccc) for secondary information

### Typography
- **Display Font**: 'JetBrains Mono' - Monospace for precise number alignment
- **UI Font**: 'Inter' - Clean, modern sans-serif for buttons and labels
- **Font Hierarchy**: 
  - Display: 2.5rem bold
  - Button text: 1.2rem medium
  - Labels: 0.9rem regular

## Visual Effects

### Used Libraries
- **Anime.js**: Smooth button press animations and display transitions
- **CSS Custom Properties**: Dynamic color theming and responsive sizing
- **Flexbox Grid**: Responsive button layout system
- **CSS Transforms**: Subtle hover effects and button elevation

### Animation Effects
- **Button Press**: Scale down (0.95) with shadow reduction
- **Display Update**: Fade-in transition for new values
- **Memory Indicator**: Gentle pulse when memory operations occur
- **Hover States**: Lift effect (translateY: -2px) with enhanced shadow

### Styling Approach
- **Glass Morphism**: Subtle transparency effects on overlay elements
- **Soft Shadows**: Multiple shadow layers for depth without harshness
- **Rounded Corners**: 12px border radius for modern, friendly appearance
- **Gradient Accents**: Subtle gradients on operation buttons for visual interest

### Header Effect
- **Clean Navigation**: Minimal top navigation with calculator branding
- **Memory Status Bar**: Floating memory indicator with current memory value
- **Subtle Background**: Gentle gradient overlay on main background

### Interactive Elements
- **Button States**: 
  - Default: Soft shadow with neutral color
  - Hover: Elevated with color enhancement
  - Active: Pressed effect with color shift
  - Disabled: Reduced opacity with muted colors
- **Display Effects**: 
  - Cursor blink animation for input mode
  - Smooth number transitions
  - Error state with gentle red glow
- **Memory Feedback**: 
  - Visual pulse on memory operations
  - Color-coded memory status indicator
  - Smooth memory value updates

### Responsive Design
- **Mobile First**: Touch-optimized button sizing (minimum 44px)
- **Tablet Enhancement**: Expanded layout with additional features
- **Desktop Features**: Keyboard shortcuts and advanced scientific mode
- **Adaptive Typography**: Font size scaling based on screen size

## User Interface Components

### Calculator Display
- **Large Digital Display**: High contrast with monospace font
- **Memory Indicator**: Subtle badge showing current memory status
- **Operation Display**: Current operation symbol when active

### Button Grid
- **Number Pad**: Traditional 4x4 layout with 0 button spanning
- **Operations Column**: Right side operations (+, -, ×, ÷)
- **Memory Functions**: Top row dedicated to MC, M+, M-, MR
- **Special Functions**: Clear, percentage, square root, equals

### Visual Hierarchy
- **Primary Actions**: Equal button with prominent styling
- **Secondary Actions**: Operation buttons with consistent styling
- **Tertiary Actions**: Memory and special function buttons
- **Status Elements**: Display and memory indicators with high visibility