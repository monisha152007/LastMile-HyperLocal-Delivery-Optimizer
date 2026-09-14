/* =========================================
   LASTMILE LOGIN PAGE
   ========================================= */

.login-page {
  min-height: calc(100vh - 70px);
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #f4f7fb;
  padding: 45px 20px;
  box-sizing: border-box;
}

/* =========================================
   LOGIN CARD
   ========================================= */

.login-card {
  width: 100%;
  max-width: 430px;
  background: #ffffff;
  border-radius: 16px;
  padding: 42px 40px 34px;
  box-sizing: border-box;
  border: 1px solid #e2e8f1;
  box-shadow: 0 18px 45px rgba(17, 42, 80, 0.11);
}

/* =========================================
   LOGO
   ========================================= */

.login-logo {
  color: #10264a;
  font-size: 24px;
  font-weight: 800;
  letter-spacing: 1px;
  margin-bottom: 34px;
}

/* =========================================
   HEADING
   ========================================= */

.login-heading {
  margin-bottom: 27px;
}

.login-eyebrow {
  margin: 0 0 9px;
  color: #1769e8;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 1.8px;
}

.login-heading h1 {
  margin: 0;
  color: #10264a;
  font-size: 31px;
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -0.4px;
}

.login-description {
  margin: 10px 0 0;
  color: #71819a;
  font-size: 13px;
  line-height: 1.6;
}

/* =========================================
   ERROR MESSAGE
   ========================================= */

.login-error {
  background: #fff4f4;
  border: 1px solid #f1cccc;
  color: #bd3b3b;
  border-radius: 8px;
  padding: 11px 13px;
  margin-bottom: 21px;
  font-size: 12px;
  line-height: 1.5;
}

/* =========================================
   FORM
   ========================================= */

.login-form {
  width: 100%;
}

/* =========================================
   FORM FIELDS
   ========================================= */

.login-field {
  margin-bottom: 20px;
}

.login-field label {
  display: block;
  color: #29486f;
  font-size: 12px;
  font-weight: 700;
  margin-bottom: 7px;
}

/* Normal input */

.login-field > input {
  width: 100%;
  height: 47px;
  box-sizing: border-box;
  border: 1px solid #d5deea;
  border-radius: 8px;
  background: #ffffff;
  padding: 0 13px;
  color: #172b4d;
  font-size: 13px;
  outline: none;
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease,
    background 0.2s ease;
}

.login-field > input:hover {
  border-color: #b9c7d8;
}

.login-field input::placeholder {
  color: #a4b0c0;
}

/* =========================================
   PASSWORD
   ========================================= */

.password-wrapper {
  position: relative;
  width: 100%;
}

.password-wrapper input {
  width: 100%;
  height: 47px;
  box-sizing: border-box;
  border: 1px solid #d5deea;
  border-radius: 8px;
  background: #ffffff;
  padding: 0 72px 0 13px;
  color: #172b4d;
  font-size: 13px;
  outline: none;
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease,
    background 0.2s ease;
}

.password-wrapper input:hover {
  border-color: #b9c7d8;
}

/* Focus */

.login-field > input:focus,
.password-wrapper input:focus {
  border-color: #2878e8;
  background: #ffffff;
  box-shadow: 0 0 0 3px rgba(40, 120, 232, 0.11);
}

/* =========================================
   SHOW / HIDE PASSWORD
   ========================================= */

.password-toggle {
  position: absolute;
  top: 50%;
  right: 9px;
  transform: translateY(-50%);
  height: 30px;
  padding: 0 8px;
  border: none;
  background: transparent;
  color: #2878e8;
  font-family: inherit;
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
  border-radius: 5px;
}

.password-toggle:hover {
  color: #1769d5;
  background: #f1f6ff;
}

/* =========================================
   LOGIN BUTTON
   ========================================= */

.login-button {
  width: 100%;
  height: 48px;
  margin-top: 7px;
  border: none;
  border-radius: 8px;
  background: #2878e8;
  color: #ffffff;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  transition:
    background 0.2s ease,
    transform 0.1s ease,
    box-shadow 0.2s ease;
}

.login-button:hover:not(:disabled) {
  background: #1769d5;
  box-shadow: 0 7px 17px rgba(40, 120, 232, 0.22);
  transform: translateY(-1px);
}

.login-button:active:not(:disabled) {
  transform: translateY(0);
}

.login-button:disabled {
  background: #91b8ee;
  cursor: not-allowed;
  box-shadow: none;
}

/* =========================================
   REGISTER LINK
   ========================================= */

.register-link {
  text-align: center;
  margin-top: 20px;
  color: #71819a;
  font-size: 12px;
}

.register-link a {
  color: #1769e8;
  font-weight: 700;
  text-decoration: none;
}

.register-link a:hover {
  text-decoration: underline;
}

/* =========================================
   RESPONSIVE
   ========================================= */

@media (max-width: 600px) {
  .login-page {
    padding: 30px 15px;
  }

  .login-card {
    max-width: 430px;
    padding: 34px 25px 28px;
    border-radius: 14px;
  }

  .login-logo {
    margin-bottom: 28px;
  }

  .login-heading h1 {
    font-size: 28px;
  }
}

@media (max-width: 380px) {
  .login-card {
    padding: 30px 20px 25px;
  }

  .login-heading h1 {
    font-size: 26px;
  }
}