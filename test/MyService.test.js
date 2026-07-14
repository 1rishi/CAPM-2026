const cds = require('@sap/cds')

const { GET, POST, expect, defaults } = cds.test (__dirname+'/..')
defaults.auth = { username: 'alice', password: '' }

describe('MyService OData APIs', () => {

  it('serves MyService.BooksSet', async () => {
    const { data } = await GET `/MyService/BooksSet ${{ params: { $select: 'ID,title' } }}`
    expect(data.value).to.containSubset([
      {"ID":"12041398-aea0-4094-bf5a-41bf68f90583","title":"title-12041398"},
    ])
  })

})
