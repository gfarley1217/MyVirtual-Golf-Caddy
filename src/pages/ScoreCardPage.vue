<script>
import ScorecardForm from "@/components/ScorecardForm.vue";
import ScorecardTable from "@/components/ScorecardTable.vue";
import DeleteScoreModal from "@/components/DeleteScoreModal.vue";
import EditScoreModal from "@/components/EditScoreModal.vue";
import InstructionsModal from "@/components/InstructionsModal.vue";
import HandicapCalculator from "@/components/HandicapCalculator.vue";
import LoginRequiredToast from "@/components/LoginRequiredToast.vue";

import { Score } from "@/models/Score";
import { ScoresCollection } from "@/models/ScoreCollections";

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
  name: "ScorecardPage",
  components: {
    ScorecardForm,
    ScorecardTable,
    DeleteScoreModal,
    EditScoreModal,
    InstructionsModal,
    HandicapCalculator,
    LoginRequiredToast,
  },
  props: {
    user: { type: Object, default: null }, // from App.vue
  },
  data() {
    return {
      scoreCollection: new ScoresCollection([]),
      scoreDocIds: [],

      showDeleteModal: false,
      scoreToDeleteIndex: null,

      showEditModal: false,
      scoreToEditIndex: null,
      scoreToEdit: {
        course: "",
        holes: 18,
        total: null,
        par: null,
        rating: null,
        slope: null,
        date: "",
      },

      showInstructionsModal: false,
      showLoginToast: false,
    };
  },
  computed: {
    scoresList() {
      return this.scoreCollection.scores;
    },
    hasUser() {
      return !!this.user && !!this.user.uid;
    },
  },
  watch: {
    user: {
      immediate: true,
      async handler(newUser) {
        if (newUser && newUser.uid) {
          await this.loadScoresForUser(newUser.uid);
        } else {
          this.scoreCollection = new ScoresCollection([]);
          this.scoreDocIds = [];
        }
      },
    },
  },
  methods: {
    async loadScoresForUser(uid) {
      try {
        const scoresRef = collection(db, "users", uid, "scores");
        const q = query(scoresRef);
        const snapshot = await getDocs(q);

        const scores = [];
        const ids = [];

        snapshot.forEach((docSnap) => {
          const data = docSnap.data();
          scores.push(
            new Score(
              data.course,
              data.holes,
              data.total,
              data.par,
              data.rating,
              data.slope,
              data.date
            )
          );
          ids.push(docSnap.id);
        });

        this.scoreCollection = new ScoresCollection(scores);
        this.scoreDocIds = ids;
      } catch (err) {
        console.error("Error loading scores:", err);
      }
    },

    async addScore(s) {
      if (!this.hasUser) {
        this.showLoginToast = true;
        return;
      }

      // Local
      this.scoreCollection.add(
        new Score(
          s.course,
          s.holes,
          s.total,
          s.par,
          s.rating,
          s.slope,
          s.date
        )
      );

      // Firestore
      try {
        const scoresRef = collection(db, "users", this.user.uid, "scores");
        const docRef = await addDoc(scoresRef, {
          course: s.course,
          holes: s.holes,
          total: s.total,
          par: s.par,
          rating: s.rating,
          slope: s.slope,
          date: s.date,
        });
        this.scoreDocIds.push(docRef.id);
      } catch (err) {
        console.error("Error saving score:", err);
      }
    },

    deleteScore(index) {
      this.scoreToDeleteIndex = index;
      this.showDeleteModal = true;
    },

    async confirmDelete() {
      const i = this.scoreToDeleteIndex;

      if (i !== null && i >= 0) {
        if (this.hasUser && this.scoreDocIds[i]) {
          try {
            const docRef = doc(
              db,
              "users",
              this.user.uid,
              "scores",
              this.scoreDocIds[i]
            );
            await deleteDoc(docRef);
          } catch (err) {
            console.error("Error deleting score from Firestore:", err);
          }
        }

        this.scoreCollection.removeAt(i);
        this.scoreDocIds.splice(i, 1);
      }

      this.showDeleteModal = false;
      this.scoreToDeleteIndex = null;
    },

    closeDelete() {
      this.showDeleteModal = false;
      this.scoreToDeleteIndex = null;
    },

    startEdit(index) {
      this.scoreToEditIndex = index;
      this.scoreToEdit = { ...this.scoreCollection.scores[index] };
      this.showEditModal = true;
    },

    async saveEdit(updated) {
      const i = this.scoreToEditIndex;

      if (i !== null && i >= 0) {
        // Local
        this.scoreCollection.replaceAt(
          i,
          new Score(
            updated.course,
            updated.holes,
            updated.total,
            updated.par,
            updated.rating,
            updated.slope,
            updated.date
          )
        );

        // Firestore
        if (this.hasUser && this.scoreDocIds[i]) {
          try {
            const docRef = doc(
              db,
              "users",
              this.user.uid,
              "scores",
              this.scoreDocIds[i]
            );
            await updateDoc(docRef, {
              course: updated.course,
              holes: updated.holes,
              total: updated.total,
              par: updated.par,
              rating: updated.rating,
              slope: updated.slope,
              date: updated.date,
            });
          } catch (err) {
            console.error("Error updating score in Firestore:", err);
          }
        }
      }

      this.showEditModal = false;
      this.scoreToEditIndex = null;
      this.scoreToEdit = {
        course: "",
        holes: 18,
        total: null,
        par: null,
        rating: null,
        slope: null,
        date: "",
      };
    },

    closeEdit() {
      this.showEditModal = false;
      this.scoreToEditIndex = null;
      this.scoreToEdit = {
        course: "",
        holes: 18,
        total: null,
        par: null,
        rating: null,
        slope: null,
        date: "",
      };
    },
  },
};
</script>

<template>
  <div class="container border m-3 p-3 mx-auto form-container">
    <div class="container text-center">
      <div class="row">
        <!--Scorecard Form-->
        <div class="col-12">
          <div class="col-md-8 col-lg-6 mx-auto">
            <div class="card p-3 mb-3">
              <h5 class="fw-bold wallpoet-regular text-center">Save Scores</h5>
              <scorecard-form @add-score="addScore" />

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
        </div>

        <!--Handicap Calculator-->
        <div class="col-12">
          <div class="col-md-8 col-lg-6 mx-auto">
            <handicap-calculator :scores="scoresList" />
          </div>
        </div>

        <!--Scorecard Table-->
        <div class="col-12">
          <scorecard-table
            :scores="scoresList"
            :is-logged-in="hasUser"
            @delete-score="deleteScore"
            @edit-score="startEdit"
          />
        </div>

        <!--Delete Modal-->
        <delete-score-modal
          :show="showDeleteModal"
          @close="closeDelete"
          @confirm-delete="confirmDelete"
        />

        <!--Edit Modal-->
        <edit-score-modal
          :show="showEditModal"
          :score="scoreToEdit"
          @close="closeEdit"
          @save="saveEdit"
        />
      </div>
    </div>

    <!--Scorecard Instructions Modal-->
    <instructions-modal
      :show="showInstructionsModal"
      title="Scorecard Instructions"
      :items="[
        'Enter the course name.',
        'Choose 9 or 18 holes.',
        'Enter par, score, and any optional rating, slope, and date.',
        'Click “Add Round” to save your scorecard.'
      ]"
      @close="showInstructionsModal = false"
    />

    <!--Login Required Toast-->
    <login-required-toast
      :show="showLoginToast"
      message="Please log in to save and view your scores."
      @close="showLoginToast = false"
    />
  </div>
</template>






