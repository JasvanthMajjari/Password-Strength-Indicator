# 🔐 Password Strength Indicator

This is a simple, responsive **Password Strength Indicator** built using HTML, CSS, and JavaScript. It gives visual feedback about the strength of a password as the user types, with strength categorized as **Weak**, **Medium**, or **Strong** based on length.

---

## 🎯 Features

- Real-time password strength feedback
- Simple color-coded UI (Red, Yellow, Green)
- Responsive layout
- Bootstrap Icons support

---

## 📁 Project Structure

      password-strength-indicator/
      │
      ├── index.html
      ├── package.json
      ├── package-lock.json
      ├── .gitignore
      ├── README.md
      ├── public/
      │ ├── favicon.ico
      ├── src/
      │ ├── style.css
      │ └── script.js
      ├── node_modules/
      │ └── bootstrap-icons/



---

## 🛠 Setup Instructions

1. Clone the Repository

    ```bash
    git clone https://github.com/your-username/password-strength-indicator.git
    cd password-strength-indicator
2. Install Dependencies:
    npm install
    This will install bootstrap-icons as listed in your package.json.

💡 How It Works

    1.The JavaScript listens for the input event on the password field.
    2.Depending on the password length, it updates:
`         - Border color
          - Message visibility
          - Text content of the strength indicator

   Strength levels :

            | Length      | Strength | Color  |
            | ----------- | -------- | ------ |
            | `< 4` chars | Weak     | Red    |
            | 4–7 chars   | Medium   | Yellow |
            | `8+` chars  | Strong   | Green  |


📌 To Do

Add minimum character validation.
Improve algorithm to evaluate complexity (symbols, uppercase, etc.)
Toggle password visibility.
Add accessibility improvements.

📝 License
      This project is licensed under the MIT License.
