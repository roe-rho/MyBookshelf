# Study Shelf

A cosy illustrated bookshelf that works as a homepage for my study simulations.
Live: https://roe-rho.github.io/MyBookshelf/

- Each book opens a simulation in a new tab.
- **+ Add** puts a new book, photo frame or decoration on the shelf.
- Drag items to move them. Right-click or long-press an item to edit or delete it.
- Keyboard: Alt + arrows moves the focused item, Shift+F10 opens its options, Delete removes it.
- The layout is saved in this browser. To share it between devices, click **Not synced → Save online** and paste a fine-grained GitHub key (Contents: read and write, only this repo). Every change is then saved to `shelf/layout.json` on the `main` branch, and every device loads it from there.
- **⋯ → Export / Import layout** still works as a manual backup.

Plain HTML, CSS and JavaScript, no build step. All art is hand-drawn SVG in `art.js`.
