
describe('login spec', () => {
	it('Successfully login', () => {
		cy.visit('/');
		cy.login("test@test.com", "test");
		cy.contains('Добро пожаловать test@test.com').should('be.visible');
	})

	it('Wrong login', () => {
		cy.visit('/');
		cy.contains('Log in').click();
		cy.get('#mail').type(' ');
		cy.get('#pass').type('test');
		cy.contains('Submit').click();
		cy.get('#mail').then($el => $el[0].checkValidity()).should('be.false');
	})

	it('Empty password', () => {
		cy.visit('/');
		cy.contains('Log in').click();
		cy.get('#mail').type('test@test.com');
		//cy.get('#pass').type('f');
		cy.contains('Submit').click();
		cy.get('#pass').then($el => $el[0].checkValidity()).should('be.false');
	})

});



describe("Favorite Books Testing", () => {

beforeEach(() => {
	cy.viewport(
		Cypress.config("viewportWidth"),
		Cypress.config("viewportHeight")
	);
	cy.visit("/");
	cy.login("test@test.com", "test");
})

	it('Add book to favorites through "Add New"', () => {

		cy.contains('Add new').click();
		//cy.addBookFavorite("Ключевые процессы тестирования",
		//	"Оптимизация ресурсов и временных затрат на тестировании — важная и острая тема для команд разработки.",
		//	"Рекс Блэк");
		cy.get('[name="title"]').type('Ключевые процессы тестирования');
        cy.get('#description').type('Оптимизация ресурсов и временных затрат на тестировании — важная и острая тема для команд разработки.');
        cy.get('[name="authors"]').type('Рекс Блэк');
        cy.get('[name="favorite"]').check();
        cy.contains("Submit").click();
		cy.contains("Favorites").click();
		cy.contains("Ключевые процессы тестирования").should("be.visible");

	});

	it('Deleting a book from favorites', () => {

		cy.contains("Books list").click();
		cy.contains("Favorites").click();
		cy.contains("Ключевые процессы тестирования").contains("Delete from favorite").click();
		cy.contains("Ключевые процессы тестирования").should("not.exist");

	});

	it('Add book to favorites through "Add to favorite"', () => {

		cy.contains("Ключевые процессы тестирования").contains("Add to favorite").click();
		cy.contains("Favorites").click();
		cy.contains("Ключевые процессы тестирования").should("be.visible");
	});


})