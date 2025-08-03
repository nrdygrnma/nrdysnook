# NrdySnook

NrdySnook is a modern note-taking application built with Nuxt.js and PrimeVue. It provides a clean, intuitive interface
for managing your notes, notebooks, and tags.

## Features

- **Note Management**: Create, edit, and organize your notes
- **Rich Text Editing**: Format your notes with a powerful editor
- **Notebooks**: Group related notes into notebooks
- **Tags**: Categorize notes with tags for easy filtering
- **Search**: Quickly find notes with full-text search
- **Multiple Views**: Switch between grid and list views
- **Sorting Options**: Sort notes by date created, date updated, or title
- **Pinning**: Pin important notes to the top
- **Archive/Trash**: Move unwanted notes to trash with recovery option
- **Responsive Design**: Works on desktop and mobile devices

## Installation

### Prerequisites

- Node.js (v16 or later)
- npm or yarn

### Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/nrdysnook.git
   cd nrdysnook
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   ```

3. Run the development server:
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. Open your browser and navigate to `http://localhost:3000`

## Building for Production

```bash
npm run build
# or
yarn build
```

## Usage

### Creating Notes

Click the "New Note" button in the sidebar or on the notes page to create a new note. You can add a title and content to
your note.

### Organizing Notes

- **Notebooks**: Create notebooks to group related notes together
- **Tags**: Add tags to notes for easier categorization and filtering
- **Pinning**: Pin important notes to keep them at the top of the list

### Searching

Use the search bar in the header to find notes by title or content.

### Views and Sorting

- Toggle between grid and list views using the view buttons
- Sort notes by date updated, date created, or title using the sort dropdown

### Managing Notes

- Edit notes by clicking on them
- Delete notes by clicking the trash icon (deleted notes go to the trash)
- Restore notes from trash or permanently delete them

## Technologies

- [Nuxt.js](https://nuxt.com/) - Vue.js framework
- [PrimeVue](https://primevue.org/) - UI Component Library
- [Pinia](https://pinia.vuejs.org/) - State Management
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [Lucide Icons](https://lucide.dev/) - Icon library
- [Quill](https://quilljs.com/) - Rich text editor

## Local Storage

NrdySnook uses browser local storage to save your notes. This means your notes are stored in your browser and will
persist between sessions, but they are not synced across devices.

## License

[MIT License](LICENSE)

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request