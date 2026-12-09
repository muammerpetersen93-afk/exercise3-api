// TODO: Create an empty array and use forEach() and push() to fill it with { title, genre } objects
const BASE_URL = 'https://matthew-dean-brown.github.io/lifechoices_api/'
const bookTitlesAndGenres = []
books.forEach(book => {
  bookTitlesAndGenres.push({ title: book.title, genre: book.genre })
})

// TODO: Use map() to build an array of member full names
const memberFullNames = members.map(member => `${member.firstName} ${member.lastName}`)

// TODO: Build an array of all the genres, with no duplicates
const uniqueGenres = [...new Set(books.map(book => book.genre))]

// TODO: Build an array of the books that are out of stock (available is 0)
const outOfStockBooks = books.filter(book => book.available === 0)

// TODO: Build an array of overdue loans: not yet returned and due before today
const overdueLoans = loans.filter(loan => !loan.returned && new Date(loan.due) < new Date())
const container = document.getElementById('overdue-loans-container')
// TODO: Combine the members and loans to build an array of { name, totalLoans } objects
const memberLoanCounts = members.map(member => {
  const dueLoans = loans.filter(loan => loan.memberId === member.id).length
  return { name: `${member.firstName} ${member.lastName}`, totalLoans: dueLoans }
})
console.log(memberLoanCounts)
// BONUS TODO: Use template literals to display one of your arrays as an HTML list on a web
const bookListHTML = `<ul>
  ${books.map(book => `<li>${book.title} - ${book.genre}</li>`).join('')}
</ul>
`
const memberListHTML = `<ul>
  ${members.map(member => `<li>${member.firstName} ${member.lastName}</li>`).join('')}
</ul>
`




