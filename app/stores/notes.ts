import { defineStore } from "pinia";
import { computed, ref, watch } from "vue";
import type { Note, Notebook, Tag } from "~/types";

export const useNotesStore = defineStore("notes", () => {
  // Notes state
  const notes = ref<Note[]>([
    {
      id: "1a2b3c4d-5e6f-7g8h-9i0j-1k2l3m4n5o6p",
      title: "Welcome to NrdySnook",
      content:
        "This is your first note. You can edit it or create a new one. NrdySnook is a simple note-taking app that helps you organize your thoughts.",
      createdAt: Date.now() - 1000 * 60 * 60 * 24 * 30, // 30 days ago
      updatedAt: Date.now() - 1000 * 60 * 60 * 24 * 15, // 15 days ago
      tags: ["welcome", "getting-started"],
      pinned: true,
      archived: false,
    },
    {
      id: "2b3c4d5e-6f7g-8h9i-0j1k-2l3m4n5o6p7q",
      title: "Project Ideas",
      content:
        "1. Build a personal website\n2. Create a mobile app for task management\n3. Learn a new programming language\n4. Contribute to an open-source project",
      createdAt: Date.now() - 1000 * 60 * 60 * 24 * 25, // 25 days ago
      updatedAt: Date.now() - 1000 * 60 * 60 * 24 * 10, // 10 days ago
      tags: ["projects", "ideas", "coding"],
      notebookId: "notebook1",
      pinned: false,
      archived: false,
    },
    {
      id: "3c4d5e6f-7g8h-9i0j-1k2l-3m4n5o6p7q8r",
      title: "Meeting Notes - Team Sync",
      content:
        "Date: July 15, 2025\nAttendees: John, Sarah, Mike, Lisa\n\nAgenda:\n- Project status update\n- Timeline review\n- Resource allocation\n- Next steps\n\nAction items:\n- John: Complete design review by Friday\n- Sarah: Update documentation\n- Mike: Fix reported bugs\n- Lisa: Prepare demo for next meeting",
      createdAt: Date.now() - 1000 * 60 * 60 * 24 * 20, // 20 days ago
      updatedAt: Date.now() - 1000 * 60 * 60 * 24 * 20, // 20 days ago
      tags: ["meetings", "work"],
      notebookId: "notebook2",
      pinned: true,
      archived: false,
    },
    {
      id: "4d5e6f7g-8h9i-0j1k-2l3m-4n5o6p7q8r9s",
      title: "Shopping List",
      content:
        "- Milk\n- Eggs\n- Bread\n- Apples\n- Chicken\n- Rice\n- Pasta\n- Tomatoes\n- Onions\n- Garlic",
      createdAt: Date.now() - 1000 * 60 * 60 * 24 * 15, // 15 days ago
      updatedAt: Date.now() - 1000 * 60 * 60 * 24 * 5, // 5 days ago
      tags: ["shopping", "personal"],
      pinned: false,
      archived: false,
    },
    {
      id: "5e6f7g8h-9i0j-1k2l-3m4n-5o6p7q8r9s0t",
      title: "Book Recommendations",
      content:
        "Fiction:\n- The Midnight Library by Matt Haig\n- Project Hail Mary by Andy Weir\n- Klara and the Sun by Kazuo Ishiguro\n\nNon-fiction:\n- Atomic Habits by James Clear\n- A Promised Land by Barack Obama\n- The Code Breaker by Walter Isaacson",
      createdAt: Date.now() - 1000 * 60 * 60 * 24 * 10, // 10 days ago
      updatedAt: Date.now() - 1000 * 60 * 60 * 24 * 10, // 10 days ago
      tags: ["books", "reading", "recommendations"],
      notebookId: "notebook3",
      pinned: false,
      archived: false,
    },
    {
      id: "6f7g8h9i-0j1k-2l3m-4n5o-6p7q8r9s0t1u",
      title: "Vacation Planning - Hawaii",
      content:
        "Dates: September 10-20, 2025\n\nAccommodation:\n- Check hotels in Honolulu and Maui\n- Consider Airbnb options\n\nActivities:\n- Hiking at Diamond Head\n- Snorkeling at Molokini Crater\n- Visit Pearl Harbor\n- Attend a luau\n- Helicopter tour of Na Pali Coast\n\nBudget:\n- Flights: ~$800 per person\n- Accommodation: ~$200 per night\n- Activities: ~$1000 total\n- Food: ~$100 per day\n- Transportation: ~$500 total",
      createdAt: Date.now() - 1000 * 60 * 60 * 24 * 5, // 5 days ago
      updatedAt: Date.now() - 1000 * 60 * 60 * 24 * 2, // 2 days ago
      tags: ["travel", "vacation", "planning"],
      notebookId: "notebook3",
      pinned: true,
      archived: false,
    },
    {
      id: "7g8h9i0j-1k2l-3m4n-5o6p-7q8r9s0t1u2v",
      title: "Recipe - Chocolate Chip Cookies",
      content:
        "Ingredients:\n- 2 1/4 cups all-purpose flour\n- 1 tsp baking soda\n- 1 tsp salt\n- 1 cup unsalted butter, softened\n- 3/4 cup granulated sugar\n- 3/4 cup packed brown sugar\n- 2 large eggs\n- 2 tsp vanilla extract\n- 2 cups semi-sweet chocolate chips\n\nInstructions:\n1. Preheat oven to 375°F (190°C)\n2. Combine flour, baking soda, and salt in a small bowl\n3. Beat butter, granulated sugar, and brown sugar in a large mixer bowl\n4. Add eggs one at a time, then vanilla\n5. Gradually beat in flour mixture\n6. Stir in chocolate chips\n7. Drop by rounded tablespoon onto ungreased baking sheets\n8. Bake for 9-11 minutes or until golden brown\n9. Cool on baking sheets for 2 minutes, then transfer to wire racks",
      createdAt: Date.now() - 1000 * 60 * 60 * 24 * 3, // 3 days ago
      updatedAt: Date.now() - 1000 * 60 * 60 * 24 * 3, // 3 days ago
      tags: ["recipes", "cooking", "desserts"],
      notebookId: "notebook4",
      pinned: false,
      archived: false,
    },
    {
      id: "8h9i0j1k-2l3m-4n5o-6p7q-8r9s0t1u2v3w",
      title: "Workout Routine",
      content:
        "Monday - Chest & Triceps:\n- Bench Press: 4 sets x 8-10 reps\n- Incline Dumbbell Press: 3 sets x 10-12 reps\n- Chest Flyes: 3 sets x 12-15 reps\n- Tricep Pushdowns: 3 sets x 10-12 reps\n- Overhead Tricep Extension: 3 sets x 10-12 reps\n\nTuesday - Back & Biceps:\n- Deadlifts: 4 sets x 6-8 reps\n- Pull-ups: 3 sets x 8-10 reps\n- Seated Rows: 3 sets x 10-12 reps\n- Barbell Curls: 3 sets x 10-12 reps\n- Hammer Curls: 3 sets x 10-12 reps\n\nWednesday - Rest\n\nThursday - Legs:\n- Squats: 4 sets x 8-10 reps\n- Leg Press: 3 sets x 10-12 reps\n- Leg Extensions: 3 sets x 12-15 reps\n- Leg Curls: 3 sets x 12-15 reps\n- Calf Raises: 4 sets x 15-20 reps\n\nFriday - Shoulders & Abs:\n- Military Press: 4 sets x 8-10 reps\n- Lateral Raises: 3 sets x 10-12 reps\n- Front Raises: 3 sets x 10-12 reps\n- Planks: 3 sets x 60 seconds\n- Crunches: 3 sets x 15-20 reps",
      createdAt: Date.now() - 1000 * 60 * 60 * 24 * 2, // 2 days ago
      updatedAt: Date.now() - 1000 * 60 * 60 * 24 * 1, // 1 day ago
      tags: ["fitness", "health", "workout"],
      notebookId: "notebook5",
      pinned: false,
      archived: false,
    },
    {
      id: "9i0j1k2l-3m4n-5o6p-7q8r-9s0t1u2v3w4x",
      title: "Goals for 2025",
      content:
        "Personal:\n- Read 24 books\n- Exercise 4 times per week\n- Meditate daily for 10 minutes\n- Learn to play guitar\n\nProfessional:\n- Complete advanced certification\n- Improve public speaking skills\n- Network with industry professionals\n- Mentor a junior colleague\n\nFinancial:\n- Increase savings rate to 25%\n- Max out retirement contributions\n- Create a passive income stream\n- Review investment portfolio quarterly",
      createdAt: Date.now() - 1000 * 60 * 60 * 24,
      updatedAt: Date.now() - 1000 * 60 * 60 * 12, // 12 hours ago
      tags: ["goals", "personal-development"],
      notebookId: "notebook1",
      pinned: true,
      archived: false,
    },
    {
      id: "0j1k2l3m-4n5o-6p7q-8r9s-0t1u2v3w4x5y",
      title: "Gift Ideas",
      content:
        "Mom:\n- Spa gift certificate\n- Cookbook from her favorite chef\n- Gardening tools\n- Scented candles\n\nDad:\n- Wireless headphones\n- Grilling accessories\n- History book\n- Golf lessons\n\nSister:\n- Jewelry box\n- Art supplies\n- Concert tickets\n- Subscription box",
      createdAt: Date.now() - 1000 * 60 * 60 * 24 * 45, // 45 days ago
      updatedAt: Date.now() - 1000 * 60 * 60 * 24 * 45, // 45 days ago
      tags: ["gifts", "shopping", "family"],
      notebookId: "notebook3",
      pinned: false,
      archived: true,
    },
    {
      id: "1k2l3m4n-5o6p-7q8r-9s0t-1u2v3w4x5y6z",
      title: "Old Project Notes",
      content:
        "This project was completed in 2024. Archiving for reference.\n\nProject: Website Redesign\nClient: ABC Company\nTimeline: January - March 2024\n\nKey Deliverables:\n- Responsive design\n- Improved navigation\n- SEO optimization\n- Content management system\n- Analytics integration\n\nTeam:\n- Project Manager: John Smith\n- Designer: Sarah Johnson\n- Developer: Michael Brown\n- Content Writer: Lisa Davis",
      createdAt: Date.now() - 1000 * 60 * 60 * 24 * 180, // 180 days ago
      updatedAt: Date.now() - 1000 * 60 * 60 * 24 * 90, // 90 days ago
      tags: ["work", "projects", "archived"],
      notebookId: "notebook2",
      pinned: false,
      archived: true,
    },
    {
      id: "2l3m4n5o-6p7q-8r9s-0t1u-2v3w4x5y6z7a",
      title: "Today's Tasks",
      content:
        "- [x] Morning workout\n- [ ] Respond to emails\n- [ ] Team meeting at 11:00 AM\n- [ ] Work on project proposal\n- [ ] Call client at 2:00 PM\n- [ ] Review budget spreadsheet\n- [ ] Pick up dry cleaning\n- [ ] Grocery shopping\n- [ ] Cook dinner\n- [ ] Read for 30 minutes",
      createdAt: Date.now() - 1000 * 60 * 60 * 3, // 3 hours ago
      updatedAt: Date.now() - 1000 * 60 * 30, // 30 minutes ago
      tags: ["tasks", "daily", "productivity"],
      pinned: true,
      archived: false,
    },
  ]);
  const notebooks = ref<Notebook[]>([]);
  const tags = ref<Tag[]>([]);

  // Load data from localStorage
  if (import.meta.client) {
    const loadFromStorage = (key: string, target: any) => {
      const saved = localStorage.getItem(key);
      if (saved) target.value = JSON.parse(saved);
    };

    loadFromStorage("notes", notes);
    loadFromStorage("notebooks", notebooks);
    loadFromStorage("tags", tags);

    // Save changes to localStorage
    const saveToStorage = (key: string, value: any) => {
      localStorage.setItem(key, JSON.stringify(value));
    };

    watch(notes, (val) => saveToStorage("notes", val), { deep: true });
    watch(notebooks, (val) => saveToStorage("notebooks", val), { deep: true });
    watch(tags, (val) => saveToStorage("tags", val), { deep: true });
  }

  // Notes CRUD operations
  function addNote(title = "Untitled", content = "", notebookId?: string) {
    const id = crypto.randomUUID();
    const timestamp = Date.now();

    notes.value.push({
      id,
      title,
      content,
      createdAt: timestamp,
      updatedAt: timestamp,
      tags: [],
      notebookId,
      pinned: false,
      archived: false,
    });
    return id;
  }

  function updateNote(
    id: string,
    data: Partial<Omit<Note, "id" | "createdAt">>,
  ) {
    const note = notes.value.find((n) => n.id === id);
    if (!note) return;
    Object.assign(note, data);
    note.updatedAt = Date.now();
  }

  function deleteNote(id: string) {
    notes.value = notes.value.filter((n) => n.id !== id);
  }

  function getNoteById(id: string) {
    return notes.value.find((n) => n.id === id);
  }

  function togglePinNote(id: string) {
    const note = getNoteById(id);
    if (note) {
      note.pinned = !note.pinned;
      note.updatedAt = Date.now();
    }
  }

  function toggleArchiveNote(id: string) {
    const note = getNoteById(id);
    if (note) {
      note.archived = !note.archived;
      note.updatedAt = Date.now();
    }
  }

  // Notebook operations
  function addNotebook(name: string, description = "") {
    const id = crypto.randomUUID();
    const timestamp = Date.now();

    notebooks.value.push({
      id,
      name,
      description,
      createdAt: timestamp,
      updatedAt: timestamp,
    });
    return id;
  }

  function updateNotebook(
    id: string,
    data: Partial<Omit<Notebook, "id" | "createdAt">>,
  ) {
    const notebook = notebooks.value.find((n) => n.id === id);
    if (!notebook) return;
    Object.assign(notebook, data);
    notebook.updatedAt = Date.now();
  }

  function deleteNotebook(id: string) {
    // Remove notebook reference from notes
    notes.value.forEach((note) => {
      if (note.notebookId === id) {
        note.notebookId = undefined;
        note.updatedAt = Date.now();
      }
    });

    // Delete the notebook
    notebooks.value = notebooks.value.filter((n) => n.id !== id);
  }

  function getNotebookById(id: string) {
    return notebooks.value.find((n) => n.id === id);
  }

  // Tag operations
  function addTag(name: string, color?: string) {
    const existingTag = tags.value.find(
      (t) => t.name.toLowerCase() === name.toLowerCase(),
    );

    if (existingTag) {
      return existingTag.id;
    }

    const id = crypto.randomUUID();
    tags.value.push({ id, name, color });
    return id;
  }

  function updateTag(id: string, data: Partial<Omit<Tag, "id">>) {
    const tag = tags.value.find((t) => t.id === id);
    if (!tag) return;
    Object.assign(tag, data);
  }

  function deleteTag(id: string) {
    // Remove tag from notes
    notes.value.forEach((note) => {
      if (note.tags?.includes(id)) {
        note.tags = note.tags.filter((tagId) => tagId !== id);
        note.updatedAt = Date.now();
      }
    });

    // Delete the tag
    tags.value = tags.value.filter((t) => t.id !== id);
  }

  function getTagById(id: string) {
    return tags.value.find((t) => t.id === id);
  }

  // Add/remove tag from note
  function addTagToNote(noteId: string, tagName: string) {
    const note = getNoteById(noteId);
    if (!note) return;

    // Ensure note has tags array
    if (!note.tags) note.tags = [];

    // Find or create tag
    const tagId = addTag(tagName);

    // Add tag to note if not already present
    if (!note.tags.includes(tagId)) {
      note.tags.push(tagId);
      note.updatedAt = Date.now();
    }

    return tagId;
  }

  function removeTagFromNote(noteId: string, tagId: string) {
    const note = getNoteById(noteId);
    if (!note || !note.tags) return;

    note.tags = note.tags.filter((id) => id !== tagId);
    note.updatedAt = Date.now();
  }

  // Computed properties for filtered views
  const pinnedNotes = computed(() =>
    notes.value.filter((note) => note.pinned && !note.archived),
  );

  const archivedNotes = computed(() =>
    notes.value.filter((note) => note.archived),
  );

  const activeNotes = computed(() =>
    notes.value.filter((note) => !note.archived),
  );

  const notesInNotebook = (notebookId: string) =>
    computed(() =>
      notes.value.filter(
        (note) => note.notebookId === notebookId && !note.archived,
      ),
    );

  const notesWithTag = (tagId: string) =>
    computed(() =>
      notes.value.filter(
        (note) => note.tags?.includes(tagId) && !note.archived,
      ),
    );

  return {
    // State
    notes,
    notebooks,
    tags,

    // Computed
    pinnedNotes,
    archivedNotes,
    activeNotes,
    notesInNotebook,
    notesWithTag,

    // Note operations
    addNote,
    updateNote,
    deleteNote,
    getNoteById,
    togglePinNote,
    toggleArchiveNote,

    // Notebook operations
    addNotebook,
    updateNotebook,
    deleteNotebook,
    getNotebookById,

    // Tag operations
    addTag,
    updateTag,
    deleteTag,
    getTagById,
    addTagToNote,
    removeTagFromNote,
  };
});
