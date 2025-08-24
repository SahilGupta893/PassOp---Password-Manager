// Simple script to update GitHub username
// Run this script to update your GitHub profile link

const fs = require('fs');
const path = require('path');

function updateGitHubUsername(username) {
  const navbarPath = path.join(__dirname, 'src', 'components', 'Navbar.jsx');
  
  try {
    let content = fs.readFileSync(navbarPath, 'utf8');
    content = content.replace(
      /href="https:\/\/github\.com\/YOUR_USERNAME"/,
      `href="https://github.com/${username}"`
    );
    
    fs.writeFileSync(navbarPath, content, 'utf8');
    console.log(`✅ GitHub username updated to: ${username}`);
    console.log(`🔗 Your GitHub profile link: https://github.com/${username}`);
  } catch (error) {
    console.error('❌ Error updating GitHub username:', error.message);
  }
}

// Usage: node update-github.js YOUR_USERNAME
const username = process.argv[2];
if (username) {
  updateGitHubUsername(username);
} else {
  console.log('❌ Please provide your GitHub username');
  console.log('Usage: node update-github.js YOUR_USERNAME');
  console.log('Example: node update-github.js john-doe');
}
