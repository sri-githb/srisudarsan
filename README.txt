SRI SUDARSAN - ROOM PORTFOLIO
==========================
A scroll-driven 3D dining room. Scrolling walks the camera through the room;
each wall holds one part of the portfolio.

OPEN IT
  Double-click index.html. No build step. Keep three.min.js next to it.
  (Fonts load from Google Fonts when online; the page falls back to system fonts offline.)

EDIT YOUR DETAILS
  Open index.html in any text editor and find the block at the top of the script
  marked "EDIT YOUR DETAILS HERE" (var CONTENT = {...}). Change the text there:
    name, role, tagline, email, links
    about  (lede, body, facts)
    skills (groups and items)
    projects (title, year, tags, role, text, link, img)
    experience (when, role, org, text)
  The panels, the menu and the project cards in the 3D room all update from it.

CONTROLS
  Scroll / swipe ......... walk through the room
  Menu or Left/Right keys  jump between sections
  Click a card on the table  open that project
  Click a lamp ........... lamps on/off
  Click the window or the Night button  day / night

HOSTING
  Upload the whole folder to any static host (GitHub Pages, Netlify, Vercel, etc.).

PROJECT IMAGES
  Placeholders live in the images folder. Drop your real image there (jpg/png/webp),
  then change that project's img: path inside CONTENT.projects.

LINKS
  Add LinkedIn / GitHub / Behance in the links:[...] list inside CONTENT.

ABOUT THE ROOM
  The room is built in code (Three.js r128, MIT licence), modelled on the scene in
  Estancia_comedor.max. The .max file itself cannot be loaded in a browser. To use the
  original model, export it from 3ds Max or Blender as .glb and it can be swapped in.
