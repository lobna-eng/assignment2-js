
var quotes = [
  {
    quote: " Be yourself everyone else is already taken",
    author: "Oscar Wilde",
  },

  {
    quote: "So many books, so little time. ",
    author: "Frank Zappa",
  },
  {
    quote: " A room without books is like a body without a soul.",
    author: "Marcus Tullius Cicero ",
  },
  {
    quote: "You only live once, but if you do it right, once is enough. ",
    author: " Mae West",
  },
  {
    quote: "Be the change that you wish to see in the world. ",
    author: "Mahatma Gandhi ",
  },
  {
    quote: "If you tell the truth, you do not have to remember anything. ",
    author: " Mark Twain",
  },
  {
    quote:
      "To live is the rarest thing in the world. Most people exist, that is all. ",
    author: "Oscar Wilde ",
  },
  {
    quote: " Always forgive your enemies; nothing annoys them so much",
    author: "scar Wilde ",
  },
  {
    quote:
      " Live as if you were to die tomorrow. Learn as if you were to live forever.",
    author: " Mahatma Gandhi",
  },
  {
    quote:
      "Insanity is doing the same thing, over and over again, but expecting different results. ",
    author: "Narcotics Anonymous ",
  },
  {
    quote:
      " It is better to be hated for what you are than to be loved for what you are not",
    author: " Andre Gide, Autumn Leaves ",
  },
  {
    quote:
      "Not all of us can do great things. But we can do small things with great love ",
    author: " Mother Teresa",
  },
    {
    quote: "You miss 100% of the shots you don't take.",
    author: "Wayne Gretzky",
  },
  {
    quote: "The best way to get started is to quit talking and begin doing.",
    author: "Walt Disney",
  },
  {
    quote: "Don't let yesterday take up too much of today.",
    author: "Will Rogers",
  }
];

// console.log(quotes); length12
  var oldRandomIndex = -1;//to not exclude any number from start
function newQuote() {
  //generate random index
  //assign random index in another variable(old)
  //compare between the current random index and old one
  //while equal generate another one
  //if not equal
  //print the quote and author related to this random index

  var currentRandomIndex = Math.floor(Math.random() * quotes.length);

  while (currentRandomIndex == oldRandomIndex) {
    currentRandomIndex = Math.floor(Math.random() * quotes.length);
  }
oldRandomIndex=currentRandomIndex;
// console.log(currentRandomIndex);

document.getElementById('quote').innerHTML = `"${quotes[currentRandomIndex].quote}"`;
document.getElementById('author').innerHTML='--'+quotes[currentRandomIndex].author;

}

