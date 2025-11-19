class LibraryItem{
    constructor(title, id, isAvailable){
        this.title = title;
        this.id = id;
        this.isAvailable = true;
    }
    checkOut() {
    if (this.isAvailable) {
      this.isAvailable = false;
      console.log(`${this.title} (ID: ${this.id}) has been checked out.`);
    } else {
      console.log(`${this.title} This item has already been checked out.`);
    }
  }

  returnItem() {
    this.isAvailable = true;
    console.log(`${this.title} has been returned and is ready for checkout.`);
  }
}

class Book extends LibraryItem{
    constructor(title, id, author, genre,isAvailable){
        super(title, id, isAvailable);
        this.author = author;
        this.genre = genre;
    }    
}
class Magazine extends LibraryItem{
    constructor(title, id, issueNumber, publisher,isAvailable){
        super(title, id, isAvailable);
        this.issueNumber = issueNumber;
        this.publisher = publisher;
    }   
}
class DVD extends LibraryItem{
    constructor(title, id, director, duration,isAvailable){
        super(title, id, isAvailable);
        this.director = director;
        this.duration = duration;
    }   
}

let book1= new Book("Brimstone Bound","B001","Helen Harper","Romance");
let magazine1= new Magazine("Essence: Black Excellence ","M001","45","Essence Communications Inc.");
let dvd1= new DVD("Tropic Thunder","D001","Ben Stiller","107 minutes");
console.log(book1);
console.log(magazine1);
console.log(dvd1);  
book1.checkOut();
book1.returnItem();
magazine1.checkOut();
dvd1.checkOut();
dvd1.checkOut();
dvd1.returnItem();
console.log(`Is ${dvd1.title} available?:  ${dvd1.isAvailable}`);
console.log(`Is ${magazine1.title} available?:  ${magazine1.isAvailable}`);