// Do your work here...

console.log('Hello, world!');

// Fungsi untuk menyimpan data ke localStorage
function saveData(books) {
    localStorage.setItem("books", JSON.stringify(books));
}

// Fungsi untuk mengambil data dari localStorage
function loadData() {
    const data = localStorage.getItem("books");
    return data ? JSON.parse(data) : [];
}

// Inisialisasi data buku
let books = loadData();

// Mengambil elemen formulir
const bookForm = document.getElementById("bookForm");
const bookTitleInput = document.getElementById("bookFormTitle");
const bookAuthorInput = document.getElementById("bookFormAuthor");
const bookYearInput = document.getElementById("bookFormYear");
const bookIsCompleteCheckbox = document.getElementById("bookFormIsComplete");

// Mengambil elemen rak buku
const incompleteBookshelfList = document.getElementById("incompleteBookList");
const completeBookshelfList = document.getElementById("completeBookList");

// Fungsi untuk menambahkan atau mengedit buku
function addBook() {
    const title = bookTitleInput.value.trim();
    const author = bookAuthorInput.value.trim();
    const year = parseInt(bookYearInput.value);
    const isComplete = bookIsCompleteCheckbox.checked;

    // Validasi input
    const currentYear = new Date().getFullYear();
    if (!title || !author || isNaN(year) || year < 0 || year > currentYear) {
        alert("Mohon masukkan data yang valid! Tahun harus antara 0 dan " + currentYear);
        return;
    }

    // Jika ada ID edit, lakukan pengeditan
    if (bookForm.dataset.editId) {
        const bookId = parseInt(bookForm.dataset.editId);
        const bookIndex = books.findIndex((book) => book.id === bookId);
        if (bookIndex !== -1) {
            books[bookIndex].title = title;
            books[bookIndex].author = author;
            books[bookIndex].year = year;
            books[bookIndex].isComplete = isComplete;
        }
        delete bookForm.dataset.editId; // Hapus ID edit setelah pengeditan
    } else {
        // Penambahan buku baru
        const id = new Date().getTime();
        const newBook = {
            id: id,
            title: title,
            author: author,
            year: year,
            isComplete: isComplete,
        };
        books.push(newBook);
    }

    saveData(books);
    displayBooks();
    clearForm();
}

// Fungsi untuk membersihkan formulir
function clearForm() {
    bookTitleInput.value = "";
    bookAuthorInput.value = "";
    bookYearInput.value = "";
    bookIsCompleteCheckbox.checked = false;

    // Kembali ke teks tombol awal
    const submitButton = bookForm.querySelector('button[type="submit"]');
    submitButton.innerText = "Masukkan Buku ke rak";
}

// Fungsi untuk menampilkan buku di rak
function displayBooks() {
    incompleteBookshelfList.innerHTML = "";
    completeBookshelfList.innerHTML = "";

    books.forEach((book) => {
        const bookElement = createBookElement(book);
        if (book.isComplete) {
            completeBookshelfList.appendChild(bookElement);
        } else {
            incompleteBookshelfList.appendChild(bookElement);
        }
    });

    // Menampilkan pesan jika rak kosong
    if (incompleteBookshelfList.innerHTML === "") {
        incompleteBookshelfList.innerHTML = "<p>Tidak ada buku dalam rak ini</p>";
    }
    if (completeBookshelfList.innerHTML === "") {
        completeBookshelfList.innerHTML = "<p>Tidak ada buku dalam rak ini</p>";
    }
}

/// Fungsi untuk membuat elemen buku
function createBookElement(book) {
    const bookElement = document.createElement("div");
    bookElement.classList.add("book-item");
    bookElement.dataset.bookid = book.id; 
    bookElement.dataset.testid = "bookItem"; // Tambahkan atribut data-testid="bookItem"

    bookElement.innerHTML = `
        <h3 data-testid="bookItemTitle">${book.title}</h3>
        <p data-testid="bookItemAuthor">Penulis: ${book.author}</p>
        <p data-testid="bookItemYear">Tahun: ${book.year}</p>
        <div>
            <button class="btn-selesai" data-testid="bookItemIsCompleteButton" onclick="toggleComplete(${book.id})">
                ${book.isComplete ? "Belum selesai dibaca" : "Selesai dibaca"}
            </button>
            <button class="btn-hapus" data-testid="bookItemDeleteButton" onclick="removeBook(${book.id})">Hapus</button>
            <button class="btn-edit" data-testid="bookItemEditButton" onclick="editBook(${book.id})">Edit</button>
        </div>
    `;

    return bookElement;
}

// Fungsi untuk mengubah status selesai dibaca buku
function toggleComplete(bookId) {
    const bookIndex = books.findIndex((book) => book.id === bookId);
    if (bookIndex !== -1) {
        books[bookIndex].isComplete = !books[bookIndex].isComplete;
        saveData(books);
        displayBooks();
    }
}

// Fungsi untuk menghapus buku
function removeBook(bookId) {
    if (!confirm("Apakah Anda yakin ingin menghapus buku ini?")) return;
    books = books.filter((book) => book.id !== bookId);
    saveData(books);
    displayBooks();
}

// Fungsi untuk mengedit buku
function editBook(bookId) {
    const book = books.find((book) => book.id === bookId);
    if (book) {
        bookTitleInput.value = book.title;
        bookAuthorInput.value = book.author;
        bookYearInput.value = book.year;
        bookIsCompleteCheckbox.checked = book.isComplete;

        // Ubah tombol menjadi "Simpan Perubahan"
        const submitButton = bookForm.querySelector('button[type="submit"]');
        submitButton.innerText = "Simpan Perubahan";
        bookForm.dataset.editId = book.id; // Simpan ID buku yang sedang diedit
    }
}

// Fungsi untuk mencari buku
function searchBooks() {
    const searchQuery = document.getElementById("searchBookTitle").value.toLowerCase();
    const filteredBooks = books.filter((book) =>
        book.title.toLowerCase().includes(searchQuery)
    );
    displayFilteredBooks(filteredBooks);
}

// Fungsi untuk menampilkan buku yang difilter
function displayFilteredBooks(filteredBooks) {
    incompleteBookshelfList.innerHTML = "";
    completeBookshelfList.innerHTML = "";

    filteredBooks.forEach((book) => {
        const bookElement = createBookElement(book);
        if (book.isComplete) {
            completeBookshelfList.appendChild(bookElement);
        } else {
            incompleteBookshelfList.appendChild(bookElement);
        }
    });

    // Menampilkan pesan jika tidak ada buku yang ditemukan
    if (filteredBooks.length === 0) {
        incompleteBookshelfList.innerHTML = "<p>Tidak ada buku yang ditemukan</p>";
        completeBookshelfList.innerHTML = "<p>Tidak ada buku yang ditemukan</p>";
    }
}

// Menambahkan event listener ke formulir
bookForm.addEventListener("submit", function (event) {
    event.preventDefault();
    addBook();
});

// Menambahkan event listener ke formulir pencarian
document.getElementById("searchBook").addEventListener("submit", function (event) {
    event.preventDefault();
    searchBooks();
});

// Menampilkan buku saat halaman dimuat
displayBooks();