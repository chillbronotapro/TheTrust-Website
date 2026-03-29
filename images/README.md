# Gallery Images Setup

## Overview
The gallery now supports displaying actual images from the `./images/galleryimages/` folder. The slideshow will auto-load images based on the metadata defined in `images.json`.

---

## 📁 Folder Structure

```
website/
├── images/
│   ├── images.json           ← Image metadata file
│   ├── galleryimages/        ← Your images go here
│   │   ├── 01-prayer.jpg
│   │   ├── 02-meditation.jpg
│   │   ├── 03-scholarship.jpg
│   │   └── ... (more images)
│   └── README.md             ← This file
└── pages/
    └── gallery.html
```

---

## 🖼️ Adding Images

### Step 1: Add Image Files

1. Place your images in `website/images/galleryimages/`
2. Supported formats: **JPG**, **PNG**, **GIF**, **WebP**
3. Recommended dimensions: **800x600px or larger** (will scale to fit)
4. File naming: Use descriptive names like:
   - `01-prayer.jpg`
   - `02-meditation.jpg`
   - `03-scholarship.jpg`

### Step 2: Update `images.json`

Edit `website/images/images.json` and add/update entries for each image:

```json
{
  "images": [
    {
      "file": "galleryimages/01-prayer.jpg",
      "title": "Daily Prayer at Main Temple",
      "category": "spiritual",
      "alt": "Group prayer session at temple"
    },
    {
      "file": "galleryimages/02-meditation.jpg",
      "title": "Meditation Session - Morning Satsang",
      "category": "spiritual",
      "alt": "Meditation group in meditation hall"
    }
  ]
}
```

### Parameters Explained

| Parameter | Description | Example |
|-----------|-------------|---------|
| **file** | Path to image (relative to `website/`) | `galleryimages/01-prayer.jpg` |
| **title** | Image title shown in slideshow | `"Daily Prayer at Main Temple"` |
| **category** | Category for filtering | `spiritual`, `education`, `health`, `social`, `environment` |
| **alt** | Alt text for accessibility | `"Group prayer session at temple"` |

---

## 🏷️ Valid Categories

Images must use one of these categories for filtering to work:

- `spiritual` - Spiritual and religious activities
- `education` - Educational programs
- `health` - Health and wellness programs
- `social` - Social welfare activities
- `environment` - Environmental and rural development

---

## 📝 Example: Adding 3 New Images

### 1. Add image files:
```
website/images/galleryimages/
├── 05-healthcamp.jpg     (NEW)
├── 06-volunteer.jpg      (NEW)
└── 07-children.jpg       (NEW)
```

### 2. Update `images.json`:

```json
{
  "images": [
    {
      "file": "galleryimages/05-healthcamp.jpg",
      "title": "Free Health Camp - Medical Checkups",
      "category": "health",
      "alt": "Medical professionals conducting health checkups"
    },
    {
      "file": "galleryimages/06-volunteer.jpg",
      "title": "Volunteer Training Session",
      "category": "social",
      "alt": "Volunteers during training"
    },
    {
      "file": "galleryimages/07-children.jpg",
      "title": "Children's Education Program",
      "category": "education",
      "alt": "Children participating in education program"
    }
  ]
}
```

---

## 🎨 Image Best Practices

### Optimization
- **File Size**: Keep images under 500KB for fast loading
- **Format**: Use JPG for photos, PNG for graphics with transparency
- **Resolution**: 800x600px minimum (larger is fine, will scale)

### Tool Recommendations
- **Compress Images**: [TinyPNG](https://tinypng.com) or [ImageOptim](https://imageoptim.com)
- **Edit Photos**: [Canva](https://canva.com) or [Pixlr](https://pixlr.com)
- **Batch Resize**: [ImageMagick](https://imagemagick.org) or built-in OS tools

---

## ⚙️ Slideshow Features

Once images are added:

✅ **Gallery Grid** - Click any image to start slideshow from that image
✅ **Auto-Play** - Slides advance every 4 seconds
✅ **Manual Navigation** - Previous/Next buttons
✅ **Play/Pause** - Control auto-play
✅ **Thumbnails** - Click thumbnails to jump to image
✅ **Filtering** - Filter by category (Spiritual, Education, Health, etc.)
✅ **Keyboard Navigation**:
   - ← → Arrow keys to navigate
   - Space to pause/play
   - Escape to close slideshow

---

## 🐛 Troubleshooting

### Images not showing?
1. Verify file paths in `images.json` match actual file locations
2. Check image file extensions (jpg, png, etc.)
3. Ensure `images.json` is valid JSON (use [JSONLint](https://jsonlint.com))
4. Check browser console for errors (F12 → Console tab)

### "Failed to load gallery" message?
1. Ensure `images/images.json` exists
2. Verify JSON syntax is correct
3. Check that image paths are accessible

### Images stretched/distorted?
1. Images use `object-fit: cover` - will crop to fit
2. Square images work best for thumbnails
3. Landscape images work best for slideshow display

---

## 🚀 Deployment

After updating images and `images.json`:

```powershell
cd website
git add images/
git commit -m "Update gallery with new images"
git push
```

Netlify/Vercel will automatically deploy the changes!

---

## 📊 Current Setup

The gallery includes placeholder entries for 12 images:
- 3 Spiritual images
- 3 Education images
- 2 Health images
- 2 Social images
- 2 Environment images

Replace these with your actual images following the naming convention above.

---

## 💡 Tips

- Use consistent image naming: `01-name.jpg`, `02-name.jpg`, etc.
- Add descriptive titles that explain what's in the image
- Use meaningful alt text for accessibility
- Keep images consistent in aspect ratio for better appearance
- Backup your images before updating files

---

Need help? Check the gallery.html page for live slideshow demo!
