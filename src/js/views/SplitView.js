export class SplitView {
    constructor() {

    }

    render() {
        const form = this.createForm()
        return form
    }
    
    createForm() {
        const form = document.createElement('form')
        this.addElementsToForm(form)

        return form
    }

    addElementsToForm(form){
        this.addNameOfExpenseEditorToForm(form)
        this.addAmountEditorToForm(form)
        this.addPersonEditorToForm(form)

        this.addSaveSplitButton(form)

        return form
    }

    addNameOfExpenseEditorToForm(form) {
        const inputName = document.createElement('input')
        inputName.type = 'text'
        inputName.placeholder = 'Name of expense'
        inputName.name = 'name'
        form.appendChild(inputName)
    }

    addPersonEditorToForm(form) {
        const inputName = document.createElement('input')
        inputName.type = 'text'
        inputName.placeholder = 'Name of person'
        inputName.name = 'person'
        form.appendChild(inputName)
    }

    addAmountEditorToForm(form) {
        const inputAmount = document.createElement('input')
        inputAmount.type = 'number'
        inputAmount.placeholder = 0
        inputAmount.name = 'amount'
        form.appendChild(inputAmount)
    }

    addSaveSplitButton(form) {
        const submitButton = document.createElement('button')
        submitButton.type = 'submit'
        submitButton.textContent = 'Save Split'
        form.appendChild(submitButton)
    }
}