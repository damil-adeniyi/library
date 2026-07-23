const library = [
	{
		id: crypto.randomUUID(),
		title: 'The Hobbit',
		author: 'J.R.R. Tolkien',
		pages: 310,
		read: 'Read',
	},
	{
		id: crypto.randomUUID(),
		title: 'The Lord of the Rings',
		author: 'J.R.R. Tolkien',
		pages: 1178,
		read: 'Read',
	},
	{
		id: crypto.randomUUID(),
		title: 'The Lord of the Rings: The Two Towers',
		author: 'J.R.R. Tolkien',
		pages: 352,
		read: 'Read',
	},
	{
		id: crypto.randomUUID(),
		title: 'A Game of Thrones',
		author: 'George R.R. Martin',
		pages: 694,
		read: 'Read',
	},
	{
		id: crypto.randomUUID(),
		title: 'A Storm of Swords',
		author: 'George R.R. Martin',
		pages: 973,
		read: 'Read',
	},
	{
		id: crypto.randomUUID(),
		title: "Harry Potter and the Philosopher's Stone",
		author: 'J.K. Rowling',
		pages: 223,
		read: 'Read',
	},
	{
		id: crypto.randomUUID(),
		title: 'Harry Potter and the Chamber of Secrets',
		author: 'J.K. Rowling',
		pages: 251,
		read: 'Read',
	},
	{
		id: crypto.randomUUID(),
		title: 'Harry Potter and the Prisoner of Azkaban',
		author: 'J.K. Rowling',
		pages: 317,
		read: 'Not Read',
	},
	{
		id: crypto.randomUUID(),
		title: 'It',
		author: 'Stephen King',
		pages: 1138,
		read: 'Read',
	},
];

class Book {
	constructor(title, author, pages, read) {
		this.id = crypto.randomUUID();
		this.title = title;
		this.author = author;
		this.pages = pages;
		this.read = read;
	}

	toggleReadStatus() {
		if (this.read === 'Read') {
			this.read = 'Not Read';
			console.log('Read status toggled to Not Read');
		} else {
			this.read = 'Read';
			console.log('Read status toggled to Read');
		}
	}
}

function addBookToLibrary(title, author, pages, read) {
	const newBook = new Book(title, author, pages, read);
	let add = library.push(newBook);
	console.log(library);
}

const submitBtn = document.querySelector('#submit-btn');

function displayBook() {
	const bookCont = document.querySelector('.books');

	bookCont.innerHTML = '';

	library.forEach((book) => {
		const bookCard = document.createElement('div');
		bookCard.classList.add('book');

		bookCard.setAttribute('data-id', book.id);

		bookCard.innerHTML = `
            <div class="book-title tag"><strong>Title:</strong><h4>${book.title}</h4>
            </div>
            <div class="book-author tag"><strong>Author:</strong><h4> ${book.author}</h4></div>
            <div class="book-pages tag"><strong>Pages:</strong><h4> ${book.pages}</h4></div>
            <div class="book-read tag"><strong>Status:</strong><h4 class='status-text'> ${book.read}</h4></div>
            <div><button class="status status-remove">Remove Book</button> <button class="status status-read">Read Status</button></div>
            `;

		// 1. Target the specific buttons inside this individual card wrapper
		const readBtn = bookCard.querySelector('.status-read');
		const removeBtn = bookCard.querySelector('.status-remove');

		// 2. Wire up the Read Status toggle event
		readBtn.addEventListener('click', () => {
			if (typeof book.toggleReadStatus === 'function') {
				book.toggleReadStatus(); // Runs your prototype function
			} else {
				// Fallback for hardcoded objects not instantiated via 'new Book()'
				book.read = book.read === 'Read' ? 'Not Read' : 'Read';
			}

			displayBook(); // Refresh screen view with new state
		});

		removeBtn.addEventListener('click', (e) => {
			// Retrieve the unique ID string from the parent card element
			const targetId = bookCard.getAttribute('data-id');

			// Find the array index where the book object matches this ID
			const targetIndex = library.findIndex((item) => item.id === targetId);

			if (targetIndex !== -1) {
				library.splice(targetIndex, 1); // Mutate array data safely
				displayBook(); // Re-render modern UI view layout
			}
		});

		bookCont.appendChild(bookCard);
	});
}

displayBook();

// create Book btn

const createBook = document.querySelector('#create-nb');
const bookForm = document.querySelector('form');
const formBtn = document.querySelector('#submit-btn');
const bookTitle = document.querySelector('#book-title');
const bookTitleError = document.querySelector('.title-error');
const author = document.querySelector('#book-author');
const authorError = document.querySelector('.author-error');
const pages = document.querySelector('#book-pages');
const pagesError = document.querySelector('.pages-error');
const read = document.querySelector('#book-read');
const readError = document.querySelector('.read-error');

// toggle visibility of the book form
createBook.addEventListener('click', function () {
	bookForm.classList.toggle('book-form-f');
	// createBook.style.display = 'none';
});

// title validation
bookTitle.addEventListener('input', (event) => {
	if (bookTitle.validity.valid) {
		bookTitleError.textContent = ''; // Remove the message content
		bookTitleError.className = 'title-error'; // Removes the `active` class
	} else {
		// If there is still an error, show the correct error
		showErrorTitle();
	}
});

function showErrorTitle() {
	if (bookTitle.validity.valueMissing) {
		// If empty
		bookTitleError.textContent = 'Please enter the book title.';
	} else if (bookTitle.validity.tooShort) {
		// If the value is too short,
		bookTitleError.textContent = `Title should be at least ${bookTitle.minLength} characters; you entered ${bookTitle.value.length}.`;
	}
	// Add the `active` class
	bookTitleError.className = 'title-error active';
}

// author validation
author.addEventListener('input', (event) => {
	if (author.validity.valid) {
		authorError.textContent = ''; // Remove the message content
		authorError.className = 'author-error'; // Removes the `active` class
	} else {
		// If there is still an error, show the correct error
		showErrorAuthor();
	}
});

function showErrorAuthor() {
	if (author.validity.valueMissing) {
		// If empty
		authorError.textContent = "Please enter the author's name.";
	} else if (author.validity.tooShort) {
		// If the value is too short,
		authorError.textContent = `Author's name should be at least ${author.minLength} characters; you entered ${author.value.length}.`;
	}
	// Add the `active` class
	authorError.className = 'author-error active';
}

// pages validation
pages.addEventListener('input', (event) => {
	if (pages.validity.valid) {
		pagesError.textContent = ''; // Remove the message content
		pagesError.className = 'pages-error'; // Removes the `active` class
	} else {
		// If there is still an error, show the correct error
		showErrorPages();
	}
});

function showErrorPages() {
	if (pages.validity.valueMissing) {
		// If empty
		pagesError.textContent = 'Please enter the number of pages.';
	} else if (pages.validity.rangeUnderflow) {
		// If the value is too short,
		pagesError.textContent = `pages's name should be at least ${pages.min} characters; you entered ${pages.value}.`;
	}
	// Add the `active` class
	pagesError.className = 'pages-error active';
}

// read validation
read.addEventListener('input', (event) => {
	if (read.validity.valid) {
		readError.textContent = ''; // Remove the message content
		readError.className = 'read-error'; // Removes the `active` class
	} else {
		// If there is still an error, show the correct error
		showErrorRead();
	}
});

function showErrorRead() {
	if (read.validity.valueMissing) {
		// If empty
		readError.textContent = 'Please enter your Read Status.';
	}
	// Add the `active` class
	readError.className = 'read-error active';
}

// booking form
bookForm.addEventListener('submit', function (e) {
	// if the title field is invalid
	if (!bookTitle.validity.valid) {
		// display an appropriate error message
		showErrorTitle();
		// prevent form submission
		e.preventDefault();
	}

	// if the author field is invalid
	if (!author.validity.valid) {
		// display an appropriate error message
		showErrorAuthor();
		// prevent form submission
		e.preventDefault();
	}

	// if the pages field is invalid
	if (!pages.validity.valid) {
		// display an appropriate error message
		showErrorPages();
		// prevent form submission
		e.preventDefault();
	}

	// if the pages field is invalid
	if (!read.validity.valid) {
		// display an appropriate error message
		showErrorRead();
		// prevent form submission
		e.preventDefault();
	}

	if (
		bookTitle.validity.valid &&
		author.validity.valid &&
		pages.validity.valid &&
		read.validity.valid
	) {
		e.preventDefault();

		const title = document.querySelector('#book-title').value;
		const bookAuthor = document.querySelector('#book-author').value;
		const bookPages = document.querySelector('#book-pages').value;
		const bookRead = document.querySelector('#book-read').value;

		addBookToLibrary(title, bookAuthor, bookPages, bookRead);

        displayBook();
        bookForm.reset();
	}

	
});
