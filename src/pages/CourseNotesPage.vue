<script>
import CourseNotesForm from "@/components/CourseNotesForm.vue";
import CourseNotesTable from "@/components/CourseNotesTable.vue";
import DeleteNotesModal from "@/components/DeleteNotesModal.vue";
import EditNotesModal from "@/components/EditNotesModal.vue";
import InstructionsModal from "@/components/InstructionsModal.vue";
import LoginRequiredToast from "@/components/LoginRequiredToast.vue";

import { db } from "@/firebase";
import {
  collection,
  doc,
  addDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  query,
} from "firebase/firestore";

export default {
  name: "CourseNotesPage",
  components: {
    CourseNotesForm,
    CourseNotesTable,
    DeleteNotesModal,
    EditNotesModal,
    InstructionsModal,
    LoginRequiredToast,
  },
  props: {
    user: { type: Object, default: null }, // from App.vue
  },
  data() {
    return {
      notes: [],

      showDeleteModal: false,
      noteToDeleteIndex: null,

      showEditModal: false,
      noteToEditIndex: null,
      noteToEdit: { id: null, course: "", notes: "" },

      showInstructionsModal: false,
      showLoginToast: false,
    };
  },
  computed: {
    hasUser() {
      return !!this.user && !!this.user.uid;
    },
  },
  watch: {
    user: {
      immediate: true,
      async handler(newUser) {
        if (newUser && newUser.uid) {
          await this.loadNotesForUser(newUser.uid);
        } else {
          this.notes = [];
        }
      },
    },
  },
  methods: {
    async loadNotesForUser(uid) {
      try {
        const notesRef = collection(db, "users", uid, "courseNotes");
        const q = query(notesRef);
        const snapshot = await getDocs(q);

        const loaded = [];
        snapshot.forEach((docSnap) => {
          const data = docSnap.data();
          loaded.push({
            id: docSnap.id,
            course: data.course,
            notes: data.notes,
          });
        });

        this.notes = loaded;
      } catch (err) {
        console.error("Error loading course notes:", err);
      }
    },

    async addNote(newNote) {
      if (!this.hasUser) {
        this.showLoginToast = true;
        return;
      }

      try {
        const notesRef = collection(db, "users", this.user.uid, "courseNotes");
        const docRef = await addDoc(notesRef, {
          course: newNote.course,
          notes: newNote.notes,
        });

        this.notes.push({
          id: docRef.id,
          course: newNote.course,
          notes: newNote.notes,
        });
      } catch (err) {
        console.error("Error adding course note:", err);
      }
    },

    deleteNote(index) {
      this.noteToDeleteIndex = index;
      this.showDeleteModal = true;
    },

    async confirmDelete() {
      const i = this.noteToDeleteIndex;

      if (i !== null && i >= 0) {
        const note = this.notes[i];

        if (this.hasUser && note.id) {
          try {
            const noteRef = doc(
              db,
              "users",
              this.user.uid,
              "courseNotes",
              note.id
            );
            await deleteDoc(noteRef);
          } catch (err) {
            console.error("Error deleting course note:", err);
          }
        }

        this.notes.splice(i, 1);
      }

      this.showDeleteModal = false;
      this.noteToDeleteIndex = null;
    },

    closeModal() {
      this.showDeleteModal = false;
      this.noteToDeleteIndex = null;
    },

    startEdit(index) {
      this.noteToEditIndex = index;
      this.noteToEdit = { ...this.notes[index] };
      this.showEditModal = true;
    },

    async saveEdit(edited) {
      const i = this.noteToEditIndex;

      if (i !== null && i >= 0) {
        const existing = this.notes[i];

        if (this.hasUser && existing.id) {
          try {
            const noteRef = doc(
              db,
              "users",
              this.user.uid,
              "courseNotes",
              existing.id
            );
            await updateDoc(noteRef, {
              course: edited.course,
              notes: edited.notes,
            });
          } catch (err) {
            console.error("Error updating course note:", err);
          }
        }

        this.notes.splice(i, 1, {
          id: existing.id,
          course: edited.course,
          notes: edited.notes,
        });
      }

      this.showEditModal = false;
      this.noteToEditIndex = null;
      this.noteToEdit = { id: null, course: "", notes: "" };
    },

    closeEdit() {
      this.showEditModal = false;
      this.noteToEditIndex = null;
      this.noteToEdit = { id: null, course: "", notes: "" };
    },
  },
};
</script>

<template>
  <div class="container border m-3 p-3 mx-auto form-container">
    <div class="container mx-auto">
      <div class="container text-center">
        <div class="row">
          <!--Course Notes Form-->
          <div class="col-12 col-md-8 col-lg-6 mx-auto">
            <div class="card p-3 mb-3">
              <h5 class="fw-bold wallpoet-regular">Add Course Notes</h5>
              <course-notes-form @add-note="addNote" />

              <div class="text-end mt-2">
                <button
                  type="button"
                  class="btn btn-link instructions-link p-0 fw-bold"
                  @click="showInstructionsModal = true"
                >
                  Instructions
                </button>
              </div>
            </div>
          </div>

          <!--Course Notes Table-->
          <div class="col-12">
            <course-notes-table
              :notes="notes"
              :is-logged-in="hasUser"
              @delete-note="deleteNote"
              @edit-note="startEdit"
            />
          </div>
        </div>

        <!--Delete Modal-->
        <delete-notes-modal
          :show="showDeleteModal"
          @close="closeModal"
          @confirm-delete="confirmDelete"
        />

        <!--Edit Modal-->
        <edit-notes-modal
          :show="showEditModal"
          :note="noteToEdit"
          @close="closeEdit"
          @save="saveEdit"
        />

        <!--Instructions Modal-->
        <instructions-modal
          :show="showInstructionsModal"
          title="Course Notes Instructions"
          :items="[
            'Write down the name of the course.',
            'Record notes specific to the course you can later refer to.',
            'Refer back to your notes when playing that course.'
          ]"
          @close="showInstructionsModal = false"
        />
      </div>
    </div>

    <!-- Login Required Toast -->
    <login-required-toast
      :show="showLoginToast"
      message="Please log in to save and view your course notes."
      @close="showLoginToast = false"
    />
  </div>
</template>


