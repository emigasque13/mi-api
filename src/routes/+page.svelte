<script>
import { onMount } from 'svelte';
let books = [];
let title = "";
let author = "";
// Edit state
let editingId = null;
let editTitle = "";
let editAuthor = "";
// Fetch books on component mount
onMount(async () => {
const response = await fetch('/api/books');
books = await response.json();
});
// Add new book
async function addBook() {
const response = await fetch("/api/books", {
method: "POST",
headers: { "Content-Type": "application/json" },
body: JSON.stringify({ title, author }),
});
const newBook = await response.json();
books = [...books, newBook];
title = "";
author = "";
}
// Delete book
async function deleteBook(id, titleToDelete) {
if (confirm(`¿Estás seguro de eliminar "${titleToDelete}"?`)) {
await fetch(`/api/books/${id}`, { method: 'DELETE' });
books = books.filter(book => book.id !== id);
}
}
// Edit book functions
function startEdit(book) {
editingId = book.id;
editTitle = book.title;
editAuthor = book.author;
}
async function saveEdit() {
const response = await fetch(`/api/books/${editingId}`, {
method: 'PUT',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify({ title: editTitle, author: editAuthor })
});
const updatedBook = await response.json();
books = books.map(book => book.id === editingId ? updatedBook : book);
editingId = null;
}
function cancelEdit() {
editingId = null;
}
</script>
<!-- Add Book Form -->
<div class="bg-white shadow-md rounded-lg p-4 mb-6 border">
<h2 class="text-lg font-semibold mb-2">Agregar libro</h2>
<div class="flex flex-col gap-2">
<input bind:value={title} placeholder="Título" class="p-2 border
rounded" />
<input bind:value={author} placeholder="Autor" class="p-2 border
rounded" />
<button on:click={addBook} class="bg-blue-500 text-white px-3 py-1
rounded hover:bg-blue-600 mt-2">Agregar</button>
</div>
</div>
<!-- Books List -->
{#each books as book}
<div class="bg-white shadow-md rounded-lg p-4 mb-4 border">
{#if editingId === book.id}
<!-- Edit mode -->
<div class="space-y-3">
<input bind:value={editTitle} class="w-full p-2 border rounded" />
<input bind:value={editAuthor} class="w-full p-2 border rounded" />
<div class="flex gap-2">
<button on:click={saveEdit} class="bg-green-500 text-white px-3
py-1 rounded hover:bg-green-600">Guardar</button>
<button on:click={cancelEdit} class="bg-gray-500 text-white px-3
py-1 rounded hover:bg-gray-600">Cancelar</button>
</div>
</div>
{:else}
<!-- View mode -->
<div class="flex justify-between items-start">
<div>
<h3 class="text-xl font-semibold text-gray-800">{book.title}</h3>
<p class="text-gray-600">Autor: {book.author}</p>
</div>
<div class="flex gap-2">
<button
on:click={() => startEdit(book)}
class="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-
yellow-600"
>Editar</button>
<button
on:click={() => deleteBook(book.id, book.title)}
class="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
>Eliminar</button>
</div>
</div>
{/if}
</div>
{/each}
