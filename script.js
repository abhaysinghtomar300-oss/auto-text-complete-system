class TrieNode {
  constructor() {
    this.children = {};
    this.isEndOfWord = false;
  }
}

class Trie {
  constructor() {
    this.root = new TrieNode();
  }

  insert(word) {
    let node = this.root;
    for (let char of word.toLowerCase()) {  // Store everything in lowercase to make it case insensitive
      if (!node.children[char]) {
        node.children[char] = new TrieNode();
      }
      node = node.children[char];
    }
    node.isEndOfWord = true;
  }

  searchPrefix(prefix) {
    let node = this.root;
    for (let char of prefix.toLowerCase()) {  // Search using lowercase input
      if (!node.children[char]) {
        return null;
      }
      node = node.children[char];
    }
    return node;
  }

  autocomplete(prefix) {
    const results = [];
    const node = this.searchPrefix(prefix);
    if (!node) return results;

    const dfs = (node, currentWord) => {
      if (node.isEndOfWord) {
        results.push(currentWord);
      }
      for (let char in node.children) {
        dfs(node.children[char], currentWord + char);
      }
    };

    dfs(node, prefix);
    return results;
  }
}

// Initialize the Trie and add words
const trie = new Trie();
const words = ["apple", "app", "application", "banana", "band", "bandana", "cat", "catalog", "caterpillar", "aditya", "money", "abhay", "shivam", "virat kohli", "christiano ronaldo", "justin bieber", "hrithik roshan", "tom cruise","Sunny"];
words.forEach(word => trie.insert(word));

// DOM Elements
const input = document.getElementById("autocomplete-input");
const suggestionsList = document.getElementById("suggestions-list");

// Update the suggestions list
const updateSuggestions = (suggestions) => {
suggestionsList.innerHTML = ""; // Clear previous suggestions
suggestions.forEach(suggestion => {
  const li = document.createElement("li");
  li.textContent = suggestion;
  li.addEventListener("click", () => {
    input.value = suggestion; // Set clicked suggestion as input value
    suggestionsList.innerHTML = ""; // Clear suggestions
  });
  suggestionsList.appendChild(li);
});
};

// Handle input event
input.addEventListener("input", () => {
const query = input.value.trim();
if (query) {
  const suggestions = trie.autocomplete(query);
  updateSuggestions(suggestions);
} else {
  suggestionsList.innerHTML = ""; // Clear suggestions if input is empty
}
});

  