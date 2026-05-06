<script>
import DistancesForm from "@/components/DistancesForm.vue";
import DistancesTable from "@/components/DistancesTable.vue";
import DeleteDistancesModal from "@/components/DeleteDistancesModal.vue";
import EditDistancesModal from "@/components/EditDistancesModal.vue";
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
  name: "DistancesPage",
  components: {
    DistancesForm,
    DistancesTable,
    DeleteDistancesModal,
    EditDistancesModal,
    InstructionsModal,
    LoginRequiredToast,
  },
  props: {
    user: { type: Object, default: null }, // from App.vue
  },
  data() {
    return {
      clubs: [],

      showDeleteModal: false,
      clubToDeleteIndex: null,

      showEditModal: false,
      clubToEditIndex: null,
      clubToEdit: { id: null, name: "", yardage: "", confidence: "" },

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
          await this.loadClubsForUser(newUser.uid);
        } else {
          this.clubs = [];
        }
      },
    },
  },
  methods: {
    async loadClubsForUser(uid) {
      try {
        const clubsRef = collection(db, "users", uid, "distances");
        const q = query(clubsRef);
        const snapshot = await getDocs(q);

        const loaded = [];
        snapshot.forEach((docSnap) => {
          const data = docSnap.data();
          loaded.push({
            id: docSnap.id,
            name: data.name,
            yardage: data.yardage,
            confidence: data.confidence,
          });
        });

        this.clubs = loaded;
      } catch (err) {
        console.error("Error loading distances:", err);
      }
    },

    async addClub(newClub) {
      if (!this.hasUser) {
        this.showLoginToast = true;
        return;
      }

      try {
        const clubsRef = collection(db, "users", this.user.uid, "distances");
        const docRef = await addDoc(clubsRef, {
          name: newClub.name,
          yardage: newClub.yardage,
          confidence: newClub.confidence,
        });

        this.clubs.push({
          id: docRef.id,
          name: newClub.name,
          yardage: newClub.yardage,
          confidence: newClub.confidence,
        });
      } catch (err) {
        console.error("Error adding club:", err);
      }
    },

    deleteClub(index) {
      this.clubToDeleteIndex = index;
      this.showDeleteModal = true;
    },

    async confirmDelete() {
      const i = this.clubToDeleteIndex;

      if (i !== null && i >= 0) {
        const club = this.clubs[i];

        if (this.hasUser && club.id) {
          try {
            const clubRef = doc(
              db,
              "users",
              this.user.uid,
              "distances",
              club.id
            );
            await deleteDoc(clubRef);
          } catch (err) {
            console.error("Error deleting club:", err);
          }
        }

        this.clubs.splice(i, 1);
      }

      this.showDeleteModal = false;
      this.clubToDeleteIndex = null;
    },

    closeModal() {
      this.showDeleteModal = false;
      this.clubToDeleteIndex = null;
    },

    startEdit(index) {
      this.clubToEditIndex = index;
      this.clubToEdit = { ...this.clubs[index] };
      this.showEditModal = true;
    },

    async saveEdit(editedClub) {
      const i = this.clubToEditIndex;

      if (i !== null && i >= 0) {
        const existing = this.clubs[i];

        if (this.hasUser && existing.id) {
          try {
            const clubRef = doc(
              db,
              "users",
              this.user.uid,
              "distances",
              existing.id
            );
            await updateDoc(clubRef, {
              name: editedClub.name,
              yardage: editedClub.yardage,
              confidence: editedClub.confidence,
            });
          } catch (err) {
            console.error("Error updating club:", err);
          }
        }

        this.clubs.splice(i, 1, {
          id: existing.id,
          name: editedClub.name,
          yardage: editedClub.yardage,
          confidence: editedClub.confidence,
        });
      }

      this.showEditModal = false;
      this.clubToEditIndex = null;
      this.clubToEdit = { id: null, name: "", yardage: "", confidence: "" };
    },

    closeEdit() {
      this.showEditModal = false;
      this.clubToEditIndex = null;
      this.clubToEdit = { id: null, name: "", yardage: "", confidence: "" };
    },
  },
};
</script>

<template>
  <div class="container border m-3 p-3 mx-auto form-container">
    <div class="container text-center">
      <div class="row">
        <!--Distances Form-->
        <div class="col-12 col-md-8 col-lg-6 mx-auto">
          <div class="card p-3 mb-3">
            <h5 class="fw-bold wallpoet-regular">Add a Golf Club</h5>
            <distances-form @add-club="addClub" />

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

        <!--Distances Table-->
        <div class="col-12">
          <distances-table
            :clubs="clubs"
            :is-logged-in="hasUser"
            @delete-club="deleteClub"
            @edit-club="startEdit"
          />
        </div>

        <!--Delete Modal-->
        <delete-distances-modal
          :show-delete-modal="showDeleteModal"
          @close="closeModal"
          @confirm="confirmDelete"
        />

        <!--Edit Modal-->
        <edit-distances-modal
          :show="showEditModal"
          :club="clubToEdit"
          @close="closeEdit"
          @save="saveEdit"
        />
      </div>
    </div>

    <!--Instructions Modal-->
    <instructions-modal
      :show="showInstructionsModal"
      title="Distance Tracker Instructions"
      :items="[
        'Select a golf club from the dropdown list.',
        'Enter the average yardage you hit with that club.',
        'Rate your confidence level to track which clubs need work.'
      ]"
      @close="showInstructionsModal = false"
    />

    <!--Login Required Toast-->
    <login-required-toast
      :show="showLoginToast"
      message="Please log in to save and view your club distances."
      @close="showLoginToast = false"
    />
  </div>
</template>






