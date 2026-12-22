// Validation rules shared by the add form (TaskForm) and the edit form
// (TaskEditForm), so both always follow the same rules.

export const MAX_TITLE_LENGTH = 100

// Today as "YYYY-MM-DD" in the user's own time zone, the same format a
// date input uses. (toISOString() would use UTC and can be a day off.)
export function getTodayString() {
  const today = new Date()
  const year = today.getFullYear()
  const month = String(today.getMonth() + 1).padStart(2, '0')
  const day = String(today.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

// Returns an object with a message for each field that has a problem.
// An empty object means everything is fine.
//
// originalDueDate is only passed when editing: an overdue task may keep
// its old date, but the date cannot be changed to a different past day.
export function validateTask(title, dueDate, originalDueDate) {
  const errors = {}
  const cleanTitle = title.trim()

  if (cleanTitle === '') {
    errors.title = 'Please enter a task title.'
  } else if (cleanTitle.length > MAX_TITLE_LENGTH) {
    errors.title = `Keep the title under ${MAX_TITLE_LENGTH} characters.`
  }

  const isUnchangedDate = dueDate === originalDueDate

  if (dueDate === '') {
    errors.dueDate = 'Please pick a due date.'
  } else if (dueDate < getTodayString() && !isUnchangedDate) {
    // "YYYY-MM-DD" strings compare correctly as plain text
    errors.dueDate = 'The due date cannot be in the past.'
  }

  return errors
}
