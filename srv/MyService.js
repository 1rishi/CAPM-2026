const cds = require('@sap/cds');
const { Books } = cds.entities;

module.exports = srv => {

    const db = cds.db;

    srv.on('READ', 'BooksSet', async (req) => {

        const result = await db.run(SELECT.from(Books));
        return result;
    });

    srv.on('hello', async (req) => {
        const name = req.data.name;
        return 'Hello, ' + name + '!';
    });

    srv.on(['CREATE', 'UPDATE'], 'BooksSet', async (req) => {
        if (!req.data.title || !req.data.title.trim()) {
            req.error(400, 'Title is required and cannot be empty');
            return;
        }
        const result = await db.run(INSERT.into(Books).entries(req.data));
        return result;
    });

    //actions 
srv.on('getAuthor', async (req) => {
   
    return {author: 'Rishi'};
});

    srv.on('setPrice', async (req) => {
        const tx = cds.tx(req);
        const ID = req.params[0].ID;
        // if (ID === '11111111-1111-1111-1111-111111111111') {
        //     return req.error(400, 'Cannot update price for this book');

        // } // Assuming the ID is passed as a parameter in the request
        // else {
        await tx.run(UPDATE(Books).set({ price: { '+=': 1000 }, NOTE: 'Price updated' }).where({ ID }));
        // }
    });

    // srv.on('UPDATE', 'BooksSet', async (req) => {   
    //     const result = await db.run(UPDATE(BooksSet).set(req.data).where({ ID: req.data.ID }));
    //     return result;
    // });

    srv.on('DELETE', 'BooksSet', async (req) => {
        const result = await db.run(DELETE.from(BooksSet).where({ ID: req.data.ID }));
        return result;
    });

}