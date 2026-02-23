/// <reference types="cypress" />

describe('Testes para a página de candidatura', () => {

    beforeEach(() => {
        cy.visit('https://ebac-jobs-e2e-bay.vercel.app/')        
        cy.get('.Vaga_vagaLink__DeFkk').first().click() 

    })

    it('Deve carregar o formulário de inscrição', () => {  
        cy.get('input').should('have.length', 7)
        cy.screenshot('formulario-candidatura')
    })

    it('Deve preencher o formulário de inscrição', () => {   
        cy.get('input[name="nome-completo"]').type('Nicolas Dias')
        cy.get('input[name="email"]').type('nicolas.nd@hotmail.com.com')
        cy.get('input[name="telefone"]').type('34 99999 9999')
        cy.get('input[name="endereco"]').type('Rua dos Testes, 345, apto 678, bairo Teste, Belo Horizonte - MG')
        cy.get('#mac').check()
        cy.get('select[name="escolaridade"]').select('pos-graduado')
        cy.get('.Aplicacao_button__tw2AE').click() 
        cy.screenshot('formulario-candidatura-preenchido')
        
        cy.on('window:alert', (str) => {
            expect(str).contain('Obrigado')
        })
    })

})