
const one = document.querySelector("button");
const two = document.querySelector("h2");

const data = [
    "The best way to predict the future is to create it. – Peter Drucker",
    "Success is not final, failure is not fatal. – Winston Churchill",
    "Believe you can and you're halfway there. – Theodore Roosevelt",
    "Don't watch the clock; do what it does. Keep going. – Sam Levenson",
    "Opportunities don't happen, you create them. – Chris Grosser",
    "You miss 100% of the shots you don't take. – Wayne Gretzky",
    "Dream big and dare to fail. – Norman Vaughan",
    "Great things never come from comfort zones.",
    "Your only limit is your mind.",
    "Work hard in silence, let success make the noise.",
    "Every expert was once a beginner.",
    "Small steps every day lead to big results.",
    "Never give up on your dreams.",
    "Be yourself; everyone else is already taken. – Oscar Wilde",
    "Action is the foundational key to all success. – Pablo Picasso",
    "Stay hungry, stay foolish. – Steve Jobs",
    "Learning never exhausts the mind. – Leonardo da Vinci",
    "Difficult roads often lead to beautiful destinations.",
    "Success comes to those who work for it.",
    "Your future depends on what you do today."
];

one.addEventListener("click", () => {
    const index = Math.floor(Math.random() * data.length);
    two.textContent = data[index];
});
