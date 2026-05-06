<script>
import CourseNotesPage from "@/pages/CourseNotesPage.vue";
import DistancesPage from "@/pages/DistancesPage.vue";
import ScorecardPage from "@/pages/ScoreCardPage.vue";

import LoginModal from "@/components/LoginModal.vue";
import RegisterModal from "@/components/RegisterModal.vue";

import { auth } from "@/firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";

export default {
  components: {
    CourseNotesPage,
    DistancesPage,
    ScorecardPage,
    LoginModal,
    RegisterModal,
  },
  data() {
    return {
      currentPage: "distances",
      currentUser: null,

      showLoginModal: false,
      showRegisterModal: false,
      showAccountMenu: false,
    };
  },
  computed: {
    isLoggedIn() {
      return !!this.currentUser;
    },
    accountLabel() {
      if (!this.currentUser) return "Account";
      // Show first part of email as a simple "name"
      const email = this.currentUser.email || "";
      const namePart = email.split("@")[0];
      return namePart || "Account";
    },
  },
  mounted() {
    onAuthStateChanged(auth, (user) => {
      this.currentUser = user;
      // Close modals & menu whenever auth changes
      this.showLoginModal = false;
      this.showRegisterModal = false;
    });
  },
  methods: {
    setPage(page) {
      this.currentPage = page;
    },
    toggleAccountMenu() {
      this.showAccountMenu = !this.showAccountMenu;
    },
    openLogin() {
      this.showAccountMenu = false;
      this.showLoginModal = true;
      this.showRegisterModal = false;
    },
    openRegister() {
      this.showAccountMenu = false;
      this.showRegisterModal = true;
      this.showLoginModal = false;
    },
    handleLoggedIn() {
      // LoginModal will emit this when login succeeds
      this.showLoginModal = false;
    },
    handleRegistered() {
      // After registering, we can just close the register modal.
      // User is already logged in from Auth.
      this.showRegisterModal = false;
      this.showLoginModal = false;
    },
    async logOut() {
      try {
        await signOut(auth);
        this.showAccountMenu = false;
      } catch (err) {
        console.error("Logout error:", err);
      }
    },
  },
};
</script>

<template>
  <div>
    <nav class="navbar navbar-expand-lg position-relative">
      <div class="container-fluid">
        <ul class="navbar-nav mx-auto">
          <li class="nav-item">
            <button
              class="nav-link fw-bold btn btn-link"
              :class="{ active: currentPage === 'distances' }"
              @click="setPage('distances')"
            >
              Distances
            </button>
          </li>
          <li class="nav-item">
            <button
              class="nav-link fw-bold btn btn-link"
              :class="{ active: currentPage === 'coursenotes' }"
              @click="setPage('coursenotes')"
            >
              Course Notes
            </button>
          </li>
          <li class="nav-item">
            <button
              class="nav-link fw-bold btn btn-link"
              :class="{ active: currentPage === 'scorecard' }"
              @click="setPage('scorecard')"
            >
              Scorecard
            </button>
          </li>
        </ul>

        <!--Account Icon-->
        <div class="d-flex align-items-center position-absolute end-0 me-3">
          <div class="position-relative">
            <button
              type="button"
              class="btn btn-outline-light rounded-circle d-flex align-items-center justify-content-center"
              style="width: 2.4rem; height: 2.4rem;"
              @click="toggleAccountMenu"
            >
              <i class="bi bi-person-circle"></i>
            </button>

            <!--Account Dropdown-->
            <div
              v-if="showAccountMenu"
              class="card shadow-sm position-absolute end-0 mt-2"
              style="min-width: 220px; z-index: 1200;"
            >
              <div class="card-body p-2">
                <!--Not Logged In-->
                <div v-if="!isLoggedIn">
                  <p class="mb-2 small text-muted">You are not logged in.</p>
                  <button
                    class="btn btn-sm btn-primary w-100 mb-1"
                    @click="openLogin"
                  >
                    Log In
                  </button>
                  <button
                    class="btn btn-sm btn-outline-primary w-100"
                    @click="openRegister"
                  >
                    Register
                  </button>
                </div>

                <!--Logged In-->
                <div v-else>
                  <p class="mb-1 fw-semibold">{{ accountLabel }}</p>
                  <p class="mb-2 small text-muted">{{ currentUser.email }}</p>
                  <button
                    class="btn btn-sm btn-outline-danger w-100"
                    @click="logOut"
                  >
                    Log Out
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>

    <!--Pages-->
    <DistancesPage
      v-if="currentPage === 'distances'"
      :user="currentUser"
    />
    <CourseNotesPage
      v-else-if="currentPage === 'coursenotes'"
      :user="currentUser"
    />
    <ScorecardPage
      v-else
      :user="currentUser"
    />

    <!--Auth Modals-->
    <LoginModal
      :show="showLoginModal"
      @close="showLoginModal = false"
      @logged-in="handleLoggedIn"
      @go-register="openRegister"
    />
    <RegisterModal
      :show="showRegisterModal"
      @close="showRegisterModal = false"
      @registered="handleRegistered"
      @go-login="openLogin"
    />
  </div>
</template>


