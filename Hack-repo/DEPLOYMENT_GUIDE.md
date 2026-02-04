# Hack Hub - Deployment & Usage Guide

## Quick Start

### Step 1: Open the Project

1. Navigate to the project folder: `c:\Users\Abhi\OneDrive\Desktop\hack\Hack-repo`
2. Double-click on `index.html` in the `HTML Files` folder
3. The website will open in your default browser

### Step 2: Create an Account

- Click "Sign Up" button
- Enter username, email, and password
- Click "Register"
- You'll be automatically logged in

### Step 3: Test Accounts

Pre-configured test accounts:

- **Username**: `testuser` | **Password**: `test123`
- **Username**: `demo` | **Password**: `demo123`

## Features Overview

### 1. Home Page (index.html)

- Platform overview
- Feature highlights
- Quick navigation
- Theme toggle (🌙/☀️)

### 2. Challenges (challenges.html)

**How to solve a challenge:**

1. Browse available challenges
2. Click "Solve Challenge" on any challenge card
3. Review problem description and sample I/O
4. Write your solution in the code editor
5. Click "Run Code" to test manually
6. Click "Submit" to run against all test cases
7. Get instant feedback and earn points!

**Features:**

- Difficulty levels: Easy, Medium, Hard
- Real-time code execution
- AI hints available
- Automatic test case validation
- Points system (10 pts per solved challenge)

**Sample Challenges:**

- Two Sum (Easy)
- Reverse String (Easy)
- Fibonacci Sequence (Medium)
- Sort Array (Medium)
- Binary Tree Traversal (Hard)

### 3. Tutorials (tutorials.html)

**Interactive coding tutorials:**

1. Click on a tab: HTML, CSS, JavaScript, or Python
2. Write code in the left textarea
3. Click "Run" to see output
4. Modify code and experiment!

**Languages:**

- HTML: Web page structure
- CSS: Web page styling
- JavaScript: Interactive scripts (fully functional)
- Python: Needs external compiler (Replit, Colab)

### 4. Leaderboard (leaderboard.html)

**Track Your Progress:**

- View global rankings
- Filter by time period
- See user statistics:
  - Total points
  - Challenges solved
  - Success accuracy rate
- Top 3 get medals: 🥇 🥈 🥉

### 5. Resources (resources.html)

**External Learning Platforms:**

- LeetCode - Coding interview prep
- CodeChef - Competitive programming
- W3Schools - Web development
- GeeksforGeeks - Data structures & algorithms
- HackerRank - Multi-domain challenges
- YouTube - Free tutorials
- Official documentation links

### 6. Login (login.html)

**User Authentication:**

- Create new account
- Login to existing account
- Session management
- Persistent login (via LocalStorage)

### 7. AI Assistant (Chatbox)

**24/7 Learning Support:**

1. Click the 💬 button in bottom-right
2. Ask programming questions
3. Get instant responses about:
   - Programming languages
   - Algorithms & data structures
   - Best practices
   - Interview prep
   - And more!

**Example Questions:**

- "How do I solve two sum?"
- "Explain recursion"
- "What is leetcode?"
- "Interview tips"
- "How to start learning Python?"

## Code Execution

### JavaScript (Full Support)

```javascript
// ✅ Fully functional in browser
function twoSum(nums, target) {
  let map = {};
  for (let i = 0; i < nums.length; i++) {
    let complement = target - nums[i];
    if (complement in map) {
      return [map[complement], i];
    }
    map[nums[i]] = i;
  }
  return [];
}
```

### Python, Java, C++ (Server Required)

- Currently displays recommendations
- Can integrate with:
  - Replit API
  - JDoodle API
  - Ideone API
  - AWS Lambda
  - Google Cloud Functions

## Leaderboard System

### How Points Are Earned

- 10 points per challenge solved (all test cases pass)
- Points awarded once per challenge
- Accuracy percentage calculated

### User Statistics

- Rank: Based on total points
- Points: Cumulative score
- Challenges: Total solved
- Accuracy: Success rate percentage

### Example:

```
Rank 1: testuser - 50 pts - 5 challenges - 100% accuracy
Rank 2: newuser - 30 pts - 3 challenges - 90% accuracy
```

## LocalStorage Data

### What Gets Saved

- User accounts & credentials
- Login sessions
- Theme preference (light/dark)
- Leaderboard scores
- Attempt history

### Data Size

- ~2-5 MB total (varies with users)
- Automatically managed
- Can be cleared in browser settings

### Access Data (DevTools)

1. Press F12 to open Developer Tools
2. Go to Application/Storage tab
3. Click LocalStorage
4. Select the website URL
5. View key-value pairs

## Customization

### Add New Challenge

Edit `JavaScript Files/challenges.js`:

```javascript
{
  id: 6,
  title: "Palindrome Check",
  description: "Check if a string is a palindrome.",
  difficulty: "easy",
  tags: ["string"],
  sampleInput: '"racecar"',
  sampleOutput: 'true',
  starterCode: `function isPalindrome(s) {
  // Your code here
}`,
  timeComplexity: "O(n)",
  spaceComplexity: "O(1)"
}
```

### Change Theme Colors

Edit `CSS Files/theme.css`:

```css
:root {
  --primary-color: #007bff; /* Main blue */
  --secondary-color: #6c757d; /* Gray */
  --accent-color: #ff9800; /* Orange */
  --background-color: #f5f5f5; /* Light gray */
  --text-color: #333; /* Dark text */
}

.dark-mode {
  --primary-color: #1e3a8a; /* Dark blue */
  --background-color: #111827; /* Very dark */
  --text-color: #f9fafb; /* Light text */
}
```

### Add Resource

Edit `HTML Files/resources.html` - Add card in resources-grid:

```html
<div class="resource-card">
  <div class="resource-icon">
    <i class="fas fa-graduation-cap"></i>
  </div>
  <h3>Coursera</h3>
  <p>Learn from top universities and companies.</p>
  <a href="https://coursera.com" target="_blank" class="btn">Visit</a>
</div>
```

## Browser Support

| Feature           | Chrome | Firefox | Safari | Edge |
| ----------------- | ------ | ------- | ------ | ---- |
| Core Features     | ✅     | ✅      | ✅     | ✅   |
| Dark Mode         | ✅     | ✅      | ✅     | ✅   |
| Code Execution    | ✅     | ✅      | ✅     | ✅   |
| LocalStorage      | ✅     | ✅      | ✅     | ✅   |
| Responsive Design | ✅     | ✅      | ✅     | ✅   |

## Troubleshooting

### Problem: Page won't load

**Solution:**

- Check file path is correct
- Use absolute path or web server
- Try different browser
- Clear browser cache (Ctrl+Shift+Delete)

### Problem: Code won't execute

**Solution:**

- Ensure JavaScript is enabled
- Check browser console for errors (F12)
- Verify syntax is correct
- Try simple test first

### Problem: Data not saving

**Solution:**

- Check if LocalStorage is enabled
- Not in private/incognito mode?
- Browser storage limits reached?
- Clear old data and retry

### Problem: Theme not changing

**Solution:**

- Clear browser cache
- Check if dark mode toggle works
- Verify CSS files loaded
- Try different browser

### Problem: Chatbot not responding

**Solution:**

- Check internet connection
- Reload page
- Clear LocalStorage
- Try simpler question first

## File Structure

```
Hack-repo/
├── HTML Files/
│   ├── index.html              (Homepage)
│   ├── challenges.html         (Coding challenges)
│   ├── tutorials.html          (Interactive tutorials)
│   ├── leaderboard.html        (Rankings)
│   ├── resources.html          (External links)
│   └── login.html              (User auth)
├── CSS Files/
│   ├── style.css               (Main styles - 900+ lines)
│   ├── theme.css               (Color variables)
│   ├── responsive.css          (Mobile responsive)
│   └── chatbox.css             (Chatbot styles)
├── JavaScript Files/
│   ├── main.js                 (Navigation & UI)
│   ├── auth.js                 (User authentication)
│   ├── challenges.js           (Challenge management)
│   ├── editor.js               (Code editor & compiler)
│   ├── leaderboard.js          (Leaderboard logic)
│   └── chatbox.js              (AI assistant)
├── Additional Resources/
│   ├── icons/                  (Icon files)
│   └── images/                 (Background images)
└── README.md                   (Documentation)
```

## Performance Tips

1. **First Load**: ~2 seconds
2. **Code Execution**: <100ms (JavaScript)
3. **Mobile**: Optimized for 3G+ speeds
4. **Storage**: Automatically managed

## Security Considerations

⚠️ **Not for Production**

- Passwords stored in LocalStorage (unencrypted)
- Client-side validation only
- No authentication server
- Perfect for education/demo

**For Production, Add:**

- Backend authentication server
- Password hashing (bcrypt)
- HTTPS encryption
- Rate limiting
- Input validation
- CSRF protection

## Testing Checklist

- [ ] Homepage loads correctly
- [ ] Navigation works on all pages
- [ ] Can create new account
- [ ] Can login with credentials
- [ ] Can solve a challenge
- [ ] Leaderboard shows scores
- [ ] Dark mode toggles
- [ ] Mobile layout works
- [ ] Tutorial code runs
- [ ] Chatbot responds
- [ ] Resources links work
- [ ] Logout works

## Next Steps

1. **Explore Challenges**: Try all 5 challenges
2. **View Leaderboard**: Check top performers
3. **Practice Tutorials**: Learn HTML/CSS/JS
4. **Ask AI**: Use chatbot for help
5. **Check Resources**: Explore LeetCode/CodeChef

## AI Assistant — Server & Dataset Setup

To connect the chatbox to a real LLM (OpenAI) and make it learning-based with your own dataset (science & commerce university-level materials), follow these steps:

1. Copy the server .env example and add your key:
   - `cp server/.env.example server/.env` and set `OPENAI_API_KEY`
2. Install server deps and run the server:
   - `cd server && npm install && npm start`
   - Server runs on port `5173` by default and exposes `/api/chat` and `/api/ingest`.
3. Prepare dataset:
   - Create a `data/` folder at repo root.
   - Add `.txt` or `.md` files containing your university-level science & commerce materials (organize by subject/semester).
4. Ingest dataset (embeddings)
   - Option A: Run ingestion script locally: `node server/ingest.js` (ensures `.env` is present)
   - Option B: Call HTTP: `POST http://localhost:5173/api/ingest { "folder": "data" }`
   - The script creates `server/embeddings.json` which the server uses for retrieval.
5. Start the site (open `HTML Files/index.html`) while the server is running.
6. Interact via chatbox: the client will call `/api/chat` with your question; server runs retrieval (RAG) and queries OpenAI to produce an answer enriched with context from your dataset.

Notes & Tips:

- Security: Do NOT expose your OpenAI key in client-side code. Keep it on the server (.env) only.
- Fallback: If the server is offline, chatbox uses the local knowledge base fallback (no network required).
- Free alternatives: You can use Hugging Face Inference API (requires token) or self-host open-source LLMs for fully free hosting (resource intensive).
- Chunking: The ingestion script now performs automatic chunking (default ~1200 chars with ~200 overlap) and stores metadata per chunk (`source`, `subject`, `chunk_id`) to improve retrieval relevance.
- Mock embeddings fallback: If `OPENAI_API_KEY` is not set the ingestion script will generate deterministic mock embeddings so you can test locally; for production-quality embeddings set `OPENAI_API_KEY` and re-run `node server/ingest.js`.
- Sample data: If `data/` is missing, `node server/ingest.js` will create small sample `science_university.md` and `commerce_university.md` files so you can test the full flow immediately.

## Support Resources

- **README.md**: Full documentation
- **Browser Console** (F12): Error messages
- **DevTools Storage**: View LocalStorage
- **Comments in Code**: Implementation details

## Quick Reference

### Keyboard Shortcuts

- F12: Open DevTools
- Ctrl+Shift+Delete: Clear browser data
- Ctrl+A: Select all code
- Ctrl+Shift+K: Delete line (in DevTools)

### Common URLs

- LeetCode: leetcode.com
- CodeChef: codechef.com
- W3Schools: w3schools.com
- Replit: replit.com
- GitHub: github.com

---

**Enjoy learning with Hack Hub! 🚀**

Built with ❤️ using HTML, CSS, and JavaScript
