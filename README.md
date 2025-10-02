# Deckoviz - Before & After Visualization Tool

This tool allows you to visualize how Deckoviz products would look in any room by uploading a photo and generating a realistic "after" version with Deckoviz units installed.

## Features

- Upload any room image
- Generate a photorealistic visualization with Deckoviz products
- View placement metadata for all devices
- Responsive design that works on all devices

## How to Use

1. Open `index.html` in a web browser
2. Upload an image of a room using the file upload button
3. Click "Process Image" to generate the visualization
4. View the "Before" and "After" images side by side
5. Check the placement metadata below the images

## Deckoviz Product Features

### Frames
- Wooden curved edges
- Minimal bezel design
- Hyperreal halo backlight that reflects on nearby surfaces
- Screen content with vibrant artwork, dynamic storytelling visuals, or ambient loops

### Wall Versions
- Modular design
- Bezel-less immersive wall panels
- Subtle glow that appears as a natural light source

## Technical Implementation

The visualization is generated using HTML5 Canvas for image processing. The system:

1. Preserves the original photo exactly as `before_original.jpg`
2. Creates an "After" version with Deckoviz product(s) seamlessly integrated
3. Matches the perspective, scale, and depth of the original room
4. Adds contact shadows and soft glow effects for realistic integration
5. Provides placement metadata in JSON format with bounding boxes of all devices

## Outputs

- `before_original.jpg` - The unmodified input image
- `after_deckoviz.jpg` - The same space enhanced with Deckoviz units installed and active
- `placement_metadata.json` - Bounding boxes of devices and their features

## Quality Checks

- Devices are seamlessly integrated and do not appear to be floating
- Backlight glow is subtle and scene-consistent
- Everything else in the room is preserved exactly as-is
- Perspective, scale, and depth match the original room