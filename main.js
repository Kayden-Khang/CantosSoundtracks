const STORAGE_KEY = 'verified_managers'; // Name used to save registered users in the browser.

// Get accounts from localStorage so login and registration use the same saved list.
function getUsers() {
  // Read the saved users; use an empty list when no users have been saved yet.
  const users = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');

  if (!users.length) {
    const defaultUser = { username: 'admin', password: '123456' }; // Starter account.
    localStorage.setItem(STORAGE_KEY, JSON.stringify([defaultUser])); // Save it for later.
    return [defaultUser]; // Give the rest of the code the starter account.
  }

  return users; // Return all registered users.
}

function showMessage(message, type = 'success') {
  // A Promise keeps the page from navigating until the user has read the message.
  return new Promise((resolve) => {
    const overlay = document.createElement('div'); // Dark background behind the dialog.
    const dialog = document.createElement('div'); // The visible message box.
    const title = document.createElement('h2'); // Dialog heading.
    const text = document.createElement('p'); // Dialog message.
    const button = document.createElement('button'); // Button that closes the dialog.

    overlay.className = 'message-overlay'; // Connect the overlay to the CSS styling.
    dialog.className = `message-dialog ${type}`; // Add success or error styling.
    dialog.setAttribute('role', 'dialog'); // Tell assistive technology this is a dialog.
    dialog.setAttribute('aria-modal', 'true'); // Tell screen readers the dialog is the active area.
    dialog.setAttribute('aria-labelledby', 'message-title'); // Connect the dialog to its heading.
    title.id = 'message-title'; // Provide the ID used by aria-labelledby above.
    title.textContent = type === 'success' ? 'All set' : 'Please check'; // Choose the heading.
    text.textContent = message; // Insert the message passed into this function.
    button.className = 'message-button'; // Connect the button to its CSS styling.
    button.type = 'button'; // Prevent this button from submitting a form.
    button.textContent = 'Continue'; // Label shown to the user.

    const close = () => {
      overlay.remove(); // Remove the dialog from the page.
      resolve(); // Let the waiting login/register code continue.
    };

    button.addEventListener('click', close); // Close when Continue is clicked.
    overlay.addEventListener('click', (event) => {
      if (event.target === overlay) {
        close(); // Also close when the dark background is clicked.
      }
    });
    dialog.append(title, text, button); // Put the heading, message, and button in the dialog.
    overlay.append(dialog); // Put the dialog inside its dark background.
    document.body.append(overlay); // Show the finished dialog on the page.
    button.focus(); // Put keyboard focus on the main action.

    if (type === 'success') {
      console.log(message); // Keep a success message available for debugging.
    }
  });
}

const loginForm = document.getElementById('loginForm');
if (loginForm) {
  loginForm.addEventListener('submit', async (event) => {
    event.preventDefault(); // Stop the browser from refreshing the page.

    const username = document.getElementById('loginUsername').value.trim(); // Read the Manager ID.
    const password = document.getElementById('loginPassword').value.trim(); // Read the password.

    if (!username || !password) { // Reject the form if either field is empty.
      await showMessage('Please enter your Manager ID and Password.', 'error');
      return;
    }

    const users = getUsers(); // Load all saved accounts.
    const matchedUser = users.find(
      (user) => user.username === username && user.password === password
    ); // Find an account with both matching values.

    if (!matchedUser) { // Reject the form when no saved account matches.
      await showMessage('Invalid Manager ID or Password.', 'error');
      return;
    }

    localStorage.setItem('logged_in_manager', username); // Remember who logged in.
    localStorage.removeItem('musicTime'); // Start the music from the beginning.
    sessionStorage.setItem('start_music_after_login', 'true'); // Tell the next page to start music.
    await showMessage('Login successful. Please continue.'); // Wait for the user to close the dialog.
    window.location.href = 'Canto 1/CantoI.html'; // Open the first canto.
  });
}

const registerForm = document.getElementById('registerForm');
if (registerForm) {
  registerForm.addEventListener('submit', async (event) => {
    event.preventDefault(); // Stop the browser from refreshing the page.

    const fullName = document.getElementById('registerName').value.trim(); // Read the full name.
    const username = document.getElementById('registerUsername').value.trim(); // Read the new Manager ID.
    const password = document.getElementById('registerPassword').value.trim(); // Read the new password.
    const confirmPassword = document.getElementById('registerConfirmPassword').value.trim(); // Read the repeated password.

    if (!fullName || !username || !password || !confirmPassword) { // Require every field.
      await showMessage('Please complete all fields.', 'error');
      return;
    }

    if (password.length < 6) { // Require a password with at least six characters.
      await showMessage('Password must be at least 6 characters long.', 'error');
      return;
    }

    if (password !== confirmPassword) { // Make sure both password fields match.
      await showMessage('Passwords do not match.', 'error');
      return;
    }

    const users = getUsers(); // Load existing accounts.
    const userExists = users.some((user) => user.username === username); // Check for a duplicate ID.

    if (userExists) { // Prevent two accounts from using the same Manager ID.
      await showMessage('This Manager ID is already taken.', 'error');
      return;
    }

    users.push({ fullName, username, password }); // Add the new account to the list.
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users)); // Save the updated list.
    await showMessage('Registration successful. Please sign in now.'); // Wait for the user to close the dialog.
    window.location.href = './login.html'; // Return to the login page.
  });
}
