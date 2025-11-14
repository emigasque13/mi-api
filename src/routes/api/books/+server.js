let books = [
{ id: 1, title: "1984", author: "George Orwell" },
{ id: 2, title: "Brave New World", author: "Aldous Huxley" }
];
export async function GET() {
return new Response(JSON.stringify(books), { status: 200 });
}

export async function POST({ request }) {
const data = await request.json();
const newBook = { id: Date.now(), ...data }; // generate id
books.push(newBook);
return new Response(JSON.stringify(newBook), { status: 201 });
}