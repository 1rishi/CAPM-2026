namespace fioricapm.db;

using {Country} from '@sap/cds/common';

entity Books  {
    key ID            : UUID;

        @Common: {Label: 'Book Title'}
        title         : String(100);

        @Common: {Label: 'Author Name'}
        author        : String(100);

        @Common: {Label: 'Book Price'}
        price         : Decimal(10, 2);

        @Common: {Label: 'Published Date'}
        publishedDate : DateTime;

        @Common: {Label: 'Gender'}
        gender        : allgender;

        @Common: {Label: 'Age Group'}
        ageGroup      : booksagegroup;

        @Common: {Label: 'Country of Publication'}
        country       : Country;
        chapters      : Composition of many Chapters
                            on chapters.books = $self;
}

type allgender     : String enum {
    Male = 'M';
    Female = 'F';
}

type booksagegroup : String enum {
    Kids = 'Kids';
    Adults = 'Adults';
}

entity Chapters {
    key ID    : UUID;
        title : String(100);
        pages : Integer;
        books : Association to Books;
}

entity genderVH {
    key code : String(1);
        text : String(20);
}

entity ageGroupVH {
    key code : String(10);
        text : String(20);
}


entity Employee {
    key ID        : UUID;
    @Common : { Label: 'First Name' }
        firstName : String(100);
    @Common : { Label: 'Last Name' }
        lastName  : String(100);
    @Common : { Label: 'Email' }
        email     : String(100);
    @Common : { Label: 'Phone Number' }
        phone     : String(20);
    @Common : { Label: 'Hire Date' }    
        hireDate  : DateTime;
    @Common : { Label: 'Salary' }
        salary    : Decimal(10, 2);
    @Common : { Label: 'Country' }
        country   : Country;
}