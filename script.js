
// Nigerian quotes 
const quotes = [
    {
        quote: "A child who asks questions never misses the way.",
        author: "Nigerian Proverb"
    },
    {
        quote: "No matter how far a stream flows, it never forgets its source.",
        author: "African Proverb"
    },
    {
        quote: "The patient dog eats the fattest bone.",
        author: "Nigerian Saying"
    },
    {
        quote: "When there is unity, there is strength.",
        author: "Nigerian Proverb"
    },
    {
        quote: "A good name is better than riches.",
        author: "Nigerian Proverb"
    },
    {
        quote: "Little by little, a little becomes a lot.",
        author: "African Proverb"
    },
    {
        quote: "If you want to go fast, go alone. If you want to go far, go together.",
        author: "African Proverb"
    },
    {
        quote: "The sun will shine on those who stand before it shines on those who kneel under them.",
        author: "Nigerian Proverb"
    }
];

// Get HTML elements
const quoteText = document.getElementById("quote");
const authorText = document.getElementById("author");
const generateBtn = document.getElementById("generateBtn");

// Function to generate random quote
function generateQuote() {

    // Generate a random number
    const randomIndex = Math.floor(Math.random() * quotes.length);

    // Select a random quote
    const selectedQuote = quotes[randomIndex];

    // Display the quote and author
    quoteText.textContent = selectedQuote.quote;
    authorText.textContent = "- " + selectedQuote.author;
}

// Add click event to button
generateBtn.addEventListener("click", generateQuote);
