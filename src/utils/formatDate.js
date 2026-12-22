// Turns "2027-01-10" into "Sun 10 Jan 2027".
//
// new Date("2027-01-10") would be read as midnight UTC, which can show the
// day before in some time zones. Building the date from its parts uses the
// user's own time zone instead.
function formatDate(dateString) {
  const parts = dateString.split('-')
  const year = Number(parts[0])
  const month = Number(parts[1])
  const day = Number(parts[2])

  // Months in JavaScript dates count from 0 (January = 0)
  const date = new Date(year, month - 1, day)

  return date.toLocaleDateString('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export default formatDate
