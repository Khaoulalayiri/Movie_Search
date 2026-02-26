import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import Search from "./Search"

test("Search fonctionne", async () => {
  const mockSetQuery = jest.fn()  // fausse fonction pour observer les appels
  const user = userEvent.setup()

  render(<Search query="Mario" setQuery={mockSetQuery} />)

  // Vérifie que l'input contient "Mario"
  const input = screen.getByPlaceholderText("Rechercher un film...")
   
  // vérifie que le texte affiché est correct
  expect(input.value).toBe("Mario")

  // Simule taper "Avengers"
  // Pour tester le changement de texte
  await user.clear(input) // vide l'input
  await user.type(input, "Avengers") 

  // Vérifie que setQuery a été appelé
  expect(mockSetQuery).toHaveBeenLastCalledWith("Avengers")
})

// si l'utilisateur tape "Avengers"
// A → setQuery("A")
// v → setQuery("Av")
// e → setQuery("Ave")
// n → setQuery("Aven")
// g → setQuery("Aveng")
// e → setQuery("Avenge")
// r → setQuery("Avenger")
// s → setQuery("Avengers")
