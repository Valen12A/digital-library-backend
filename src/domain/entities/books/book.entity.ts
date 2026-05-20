export class Book {
    constructor(
        public readonly id: string,
        public title: string,
        public author: string,
        public isAvailable: boolean,
        public publishedDate: Date,
        public genre: string,
        public summary: string,
        public price: string,
        public numberOfPages: number,
        public language: string,
        public editorial: string,
        public portada: string,
    ) { }

    borrowBook() {
        if (!this.isAvailable) throw new Error('Book is already borrowed');
        this.isAvailable = false;
    }
}