const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/bookstore")
.then(() => console.log("✅ MongoDB connected"))
.catch(err => console.error("❌ Error connecting:", err));

const bookSchema = new mongoose.Schema({
  title: String,
  author: String,
  price: Number
}, {timestamps: true});

const Book = mongoose.model("Book", bookSchema);

async function run() {
  // 1. Add book
  const b1 = new Book({title:"DSA", author:"Narasimha", price:500});
  await b1.save();

  // 2. Fetch all
  console.log("All Books:", await Book.find());

  // 3. Find one
  console.log("Find DSA:", await Book.findOne({title:"DSA"}));

  // 4. Update
  console.log("Updated:", await Book.findOneAndUpdate(
    {title:"DSA"}, {price:600}, {new:true}
  ));
}
run();
