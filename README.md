
# the-readme-editor

A modern, fullscreen markdown editor and live previewer built with ReactJS and Vite.  
Supports dark mode, KaTeX math rendering, and image/GIF embedding.

## Features

- **Split view:** Edit markdown and see live preview side-by-side.
- **Dark mode:** Toggle between light and dark themes.
- **Math support:** Render LaTeX/KaTeX math expressions.
- **Image/GIF support:** Embed images and GIFs from URLs or local `public` folder.
- **Responsive UI:** Clean, distraction-free fullscreen layout.

## Usage

1. **Start the app:**
	```bash
	npm run dev
	```
2. **Edit markdown:**  
	Type in the left pane. Preview updates instantly on the right.

3. **Math rendering:**  
	Use `$...$` for inline math and `$$...$$` for block math.

4. **Images/GIFs:**  
	- Remote:  
	  `![Alt text](https://example.com/image.png)`
	- Local:  
	  Place your image in the `public` folder and use:  
	  `![Alt text](/your-image.png)`

5. **Dark mode:**  
	Use the switch at the top right to toggle themes.

## Dependencies

- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [react-markdown](https://github.com/remarkjs/react-markdown)
- [remark-math](https://github.com/remarkjs/remark-math)
- [rehype-katex](https://github.com/remarkjs/rehype-katex)
- [react-katex](https://github.com/garciparedes/react-katex)
- [KaTeX](https://katex.org/)

## License

MIT
